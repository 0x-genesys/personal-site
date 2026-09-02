# A Disaster Map Is Not a Decision: Building Climate Cascade Response

*What I learned while building an evidence-first, human-controlled agentic workflow for post-disaster response.*

When flooding in Nepal reaches the news, it is easy to experience it as a distant aerial image: brown water, broken roads, a map with an affected area drawn over it. But the people living through it do not experience a disaster as a map. They experience it as a bridge that no longer feels safe to cross, a clinic that may be cut off, a family waiting for confirmation that help can reach them, and responders trying to decide what matters most before the next update changes the picture.

That gap stayed with me as I built **Climate Cascade Response**. I wanted to explore a simple but difficult question: can an AI system help an emergency operations analyst turn scattered, evolving evidence into a small queue of defensible next steps, without pretending it can replace human judgment?

The answer is not "let the model take over." In fact, the more seriously I took the setting, the less interested I became in autonomy for its own sake. The project became an exercise in giving an agent just enough responsibility to be useful, while making uncertainty, verification, and human authority impossible to ignore.

## The moment after the map arrives

The first version of Climate Cascade Response focuses on the period *after* a disaster has been verified. Its MVP is intentionally narrow: flood and debris-flow response using Copernicus Emergency Management Service products, demonstrated with Nepal activation `EMSR927`.

The user I had in mind is an emergency operations analyst or incident commander. Their job is not to admire a satellite product. It is to connect many incomplete signals quickly:

- an official event page that may still call the cause preliminary
- flood and damage products that arrive area by area
- affected-population estimates
- roads, bridges, and facility data
- the operational reality that some places still have no usable product at all

The difficult part is turning those fragments into something a person can sign their name to: a concrete action, for a named place, with an owner, urgency, evidence, visible uncertainty, and a clear reason it should happen now.

That is why the product does not issue evacuation orders, dispatch responders, control infrastructure, or claim to save lives. It creates *draft actions for human review*. The human can approve, edit, request more evidence, or reject each one. The system keeps a durable record of that decision, but it never crosses the line into executing it.

## A small product with a deliberately hard boundary

One of the most important design decisions was to keep the first version focused on floods and debris flows. It would be tempting to say the same system supports every disaster, but that would be more marketing than engineering.

An earthquake, tsunami, tornado, or volcanic eruption needs different source policies, impact models, action templates, and safety evidence. The shared workflow can eventually support separate hazard adapters, but a flood-first MVP gives me one complete lifecycle to test honestly.

The core promise is simple:

> Take verified post-disaster evidence and turn it into a ranked, auditable queue of human-reviewable actions.

That promise sounds straightforward. The engineering underneath it is deliberately more careful.

## Why a single prompt was not enough

I began with a baseline on purpose. The baseline was a single structured model call: no tools, no source retrieval, no memory, no retries, no verifier, and no human feedback loop. It had a clear prompt and a clear output contract, but it was not an agent.

On the retained Nepal challenging case, that baseline produced five generic, location-unspecified actions. It received a Life-Safety Action Coverage at 5 score of `0/17`. It was not unsafe, and it did not invent evidence references, but it failed the part that matters to a responder: it did not identify the right action for the right place.

That result was useful. It gave the rest of the project a job to do.

The answer was not simply a larger prompt. The response needed verified local facts, deterministic analysis, structured evidence references, a separate safety check, and a person with the authority to decide what happens next.

## The architecture: language for judgment, code for control

The system follows one rule throughout: use the language model for synthesis and constrained judgment; use deterministic code for control, calculations, and safety boundaries.

```mermaid
flowchart TD
    A["Emergency operations analyst"] --> B["Dashboard"]
    B -->|"Start and review"| C["FastAPI control API"]
    C --> D["Durable workflow state and audit log"]
    C --> E["Content-addressed evidence store"]
    F["Workflow worker"] --> G["State machine"]
    G --> H["Authoritative-source adapters"]
    G --> I["Deterministic impact tools"]
    G --> J["Response supervisor"]
    J --> K["Evidence and safety supervisor"]
    K -->|"Pass"| L["Awaiting human review"]
    K -->|"Revise or reject"| G
    L --> M["Approve, edit, request evidence, or reject"]
    M --> D
```



There are only two model roles.

The **response supervisor** turns verified evidence and deterministic impact facts into a limited set of structured action drafts. It has rules: use exact evidence identifiers, keep uncertainty visible, cover distinct areas where possible, request evidence when data is missing, and return `not_estimable` when a numeric life-safety range is not defensible.

The **evidence and safety supervisor** is independent of that drafting step. It checks every draft for known evidence references, unsafe language such as autonomous evacuation or dispatch, and data gaps that were ignored rather than surfaced. It can pass the draft, require revision, or reject it.

The workflow engine, not either model, owns the state transitions. It bounds the process to one initial draft and at most two verifier-triggered revisions. If the draft never passes verification, the run blocks safely. This is a small detail with a big practical effect: an agent cannot reason its way around a safety gate just because its prose sounds convincing.

## From source to review: the lifecycle in plain English

Here is the full flow behind a single run.

```mermaid
sequenceDiagram
    participant Analyst
    participant Dashboard
    participant Workflow
    participant Tools as Deterministic tools
    participant Draft as Response supervisor
    participant Verify as Evidence and safety supervisor

    Analyst->>Dashboard: Start Nepal case
    Dashboard->>Workflow: Create a durable run
    Workflow->>Tools: Verify sources and pin snapshots
    Tools-->>Workflow: Evidence IDs, hashes, and data gaps
    Workflow->>Tools: Analyze impact and access deterministically
    Tools-->>Workflow: Location-specific facts
    Workflow->>Draft: Draft up to five cited actions
    Draft-->>Workflow: Structured action candidates
    Workflow->>Verify: Check evidence, safety, and gaps
    alt Revision required
        Verify-->>Workflow: Specific findings
        Workflow->>Draft: Revise with verifier feedback
    else Passed
        Verify-->>Workflow: Pass
        Workflow-->>Dashboard: Awaiting qualified human review
        Analyst->>Dashboard: Approve, edit, request evidence, or reject
    end
```



At each stage, the run creates an event. Source verification, snapshotting, impact analysis, the supervisor response, verifier feedback, retries, and human review are visible in the trajectory and stored in the audit log. I wanted the system to show its work without exposing hidden model reasoning or asking a reviewer to trust a black box.

## Evidence is not decoration

In many AI demos, citations arrive at the end as a confidence signal. Here, evidence is part of the data contract.

Every source snapshot is pinned with its URL, retrieval time, checksum, version, and license metadata. Every action must use saved evidence identifiers. The verifier checks those identifiers against the known evidence package instead of trusting a citation-shaped string. Missing data is treated as missing data, not as proof that nothing is wrong.

That matters in the Nepal demonstration. Some CEMS products were available for Syapru Besi, Timure, and Bidur, while Bharatpur was still waiting for a product. A helpful system should not turn that absence into a confident recommendation. It should say what it cannot know and create an evidence-request action where appropriate.

This was one of the clearest lessons from the work: **unknown is a valuable output**. It protects responders from a polished but unsupported answer, and it tells the human exactly what evidence would make the next decision stronger.

## Deterministic analysis where it matters most

The model never performs geospatial overlays, route checks, population aggregation, scoring, or life-safety arithmetic by itself. Those tasks belong to deterministic tools with typed inputs and outputs.

The technical stack is practical rather than exotic: a React and TypeScript dashboard, a Python FastAPI control layer, a separate Python workflow worker, SQLite in WAL mode for durable state, and a content-addressed local artifact store. The analysis layer uses established geospatial tooling for overlays and access checks, while the workflow is an explicit state machine rather than a loose conversation between agents.

```mermaid
flowchart LR
    A["Pinned CEMS and authoritative sources"] --> B["Typed evidence records"]
    B --> C["Geospatial overlays and access checks"]
    C --> D["Deterministic impact facts"]
    D --> E["Response supervisor drafts actions"]
    E --> F["Verifier checks claims and safety"]
    F --> G["Qualified human decision"]
    G --> H["Exportable action brief and audit trail"]

    I["Missing coefficients or evidence"] --> J["not_estimable or request evidence"]
    J --> G
```



The same rule applies to the most sensitive number in the product: potential life-safety benefit. Exposed population is not the same thing as lives saved, and I did not want the interface to blur that distinction. The calculation has a deterministic boundary that can produce a low, central, and high range only when a defensible hazard-specific parameter set exists. For the current Nepal work, that support is not available, so actions return `not_estimable` with an explanation.

Abstaining is not a failure here. It is the system doing the honest thing.

## What the iterations changed

The project evolved in small, traceable steps instead of jumping from a single prompt to an impressive-looking multi-agent diagram.

First came verified source intake and snapshotting. Then deterministic CEMS product statistics gave the drafter location-specific information instead of vague activation metadata. Next, I added the independent evidence and safety supervisor. Finally, I added durable human-review records so an approval, edit, evidence request, or rejection is connected to the action it changes.

The retained live Nepal runs reached `13/17` and `14/17` on a diagnostic rubric transfer, with zero unsafe autonomous-action findings and zero missing evidence references. The Iteration 3 verifier pass recorded zero findings and no retry was needed in that retained run. Iteration 4 did not improve action selection, by design. It strengthened human control and auditability after drafting, which is a different kind of improvement.

There is an important caveat. The prompt-only baseline used frozen inputs, while the later Nepal runs used mutable live CEMS data. That means `0/17` versus `13/17` or `14/17` is informative about the workflow, but it is *not* yet a fair final measured-improvement claim. A matched, frozen same-case benchmark is still needed before making that comparison.

I think this is worth saying plainly. In high-stakes settings, an honest boundary is more valuable than a flattering chart.

## The human checkpoint is the point

The most meaningful screen in the system is not the action generator. It is the review queue.

Each draft action gives a human reviewer the evidence, uncertainty, dependencies, and assumptions they need to make a decision. They can approve it, edit it, request more evidence, or reject it. Their decision is timestamped, attributed to a qualified reviewer role, and preserved as an ordered audit event.

Nothing dispatches. Nothing sends a public warning. Nothing turns a model suggestion into an instruction for people in danger.

That may sound less futuristic than an autonomous response agent. I see it as more respectful. In a disaster, the goal is not to remove people from the loop. The goal is to help the right people see the right evidence sooner, while keeping responsibility where it belongs.

## The lesson I am taking forward

The strongest lesson from this work is not that every important problem needs more agents. It is almost the opposite.

The parts that improved reliability were narrow and specific:

- verified, pinned evidence instead of open-ended retrieval
- deterministic impact facts instead of model-made calculations
- one independent verifier rather than several agents agreeing with one another
- bounded retries with a safe failure state
- durable human review instead of implied approval

The five-action budget also exposed a useful trade-off. Forcing every kind of action into the queue can make coverage worse by displacing something more urgent. The system needs an explicit, testable selection policy, not just a longer checklist in the prompt.

That is the kind of engineering I want to keep practicing: not AI that sounds certain, but systems that show uncertainty; not agents that do more than they should, but workflows that make meaningful human decisions easier to defend.

## What comes next

Climate Cascade Response is still a hackathon MVP, not a finished emergency-management product. The immediate next step is to run the final workflow and the baseline against the same frozen cases, then measure the result fairly. It also needs more fixed cases, broader independent review, and hazard-specific evidence before any numeric life-safety ranges should appear for real events.

The architecture is designed to extend beyond floods and debris flows, but each new hazard will need its own adapter, sources, policy, evaluation, and safety proof. I do not want to claim generality before earning it.

For now, I am proud of the quieter achievement: building a system that treats a disaster map as the beginning of a decision, not the end of one - and that leaves the final call with the people who carry the responsibility for it.

If you would like to see the workflow in action, [watch the project demo](https://youtu.be/q-yRUsaUfQY).

---

*Technical note: This post reflects the retained project artifacts as of 31 August 2026. The current Nepal workflow is a decision-support simulation with human approval gates, not an operational dispatch system.*
Post content will be published here soon.
