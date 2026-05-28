# Your AI Agent Has an 85% Memory Problem. Here's Why Nobody's Fixed It Yet.

*By [Author] • May 19, 2026*

---

Last month, something strange happened. Pinecone — the vector database company — shipped a product that basically says "vector search is not enough." A vector database company, telling the world their core product isn't sufficient for agents. That's like Coca-Cola launching a campaign about the benefits of water.

They're not alone. In the same few weeks:

- **SAP spent over €1 billion** on AI memory infrastructure. Not on chatbots. Not on LLMs. On *memory.*
- **Google** made "knowledge architecture" the headline at Cloud Next.
- **Cloudflare** shipped a memory product for agents.
- **Microsoft** doubled down on GraphRAG — graph-based reasoning for AI.

Every serious infrastructure vendor is suddenly racing to solve the same problem. And if you've built an agent that does real work, you've felt it.

Your agent opens a ticket. It retrieves the customer record. It checks the policy. It drafts a response. But along the way, it re-reads documents it already summarized last week. It re-asks the user for information the system already has. It burns through the token budget before useful work even starts.

Pinecone's research now puts a number on it: **up to 85% of agent compute is wasted on rediscovery.**

Eighty-five percent. Not 15%. Not "some inefficiency at the margins." The majority of what your agent spends is spent re-learning things it should already know.

That's not a model problem. That's a memory problem. And it's the defining infrastructure challenge of the agent era.

---

## The Chatbot Hangover

Here's the uncomfortable truth: nearly every memory system we're using for agents was built for the chatbot era.

Classic RAG — the kind most teams shipped in 2024 and 2025 — was designed for one job: question answering. A user types "How do I reset my password?" The system finds three semantically similar chunks in the help center docs. The model writes a paragraph. Done.

That loop works because the answer lives in a couple of paragraphs, and the user doesn't need the exact legal wording to reset their password.

Agents don't work like that.

An agent doesn't ask a question and stop. It runs a task. It cross-references definitions across 40 pages of contracts. It pulls the customer record *plus* the policy *plus* the entitlement *plus* the prior tickets — all assembled into the right shape. It needs the metric *plus* the source of truth *plus* the lineage *plus* the authorization to use it.

Classic RAG leaves the agent to assemble that bundle from scratch on every single run. That's where the 85% rediscovery tax kicks in. The agent refetches the same context. It re-summarizes documents — maybe correctly, maybe not. It asks the user for information the system already has. It blows the token budget before it does useful work.

And you don't get consistency along the way.

---

## Four Shapes, Zero Standards

The real problem goes deeper than "vector search isn't enough." The industry is waking up to the fact that *agent knowledge comes in fundamentally different shapes* — and each shape needs a fundamentally different retrieval primitive.

**Shape 1: Fuzzy Prose.** Chat logs, FAQs, knowledge base articles. This is what vector search was built for. Find the semantically similar thing. It works — for this shape.

**Shape 2: Structured Documents.** Legal contracts. Financial filings. Compliance documents. Here, structure *carries* meaning. The definition section can completely change what a clause means. A schedule 40 pages away can overwrite the general term you just retrieved. Vector search finds text that sounds right while losing the legal structure that makes it *correct.* A company called Page Index recently hit 98.7% accuracy on FinanceBench by ditching embeddings entirely — instead, they build a hierarchical tree of the document and let the model reason through the structure. No vectors. No similarity math. Just structure.

**Shape 3: Business Data in Tables.** ERP records. CRM data. Governed metrics. SAP didn't spend €1 billion on chatbots. They acquired Dreamio (lakehouse architecture, semantic layer, query federation across systems) and Prior Labs (tabular foundation models — their lead model TabPFN was published in *Nature*). SAP's bet: turning a spreadsheet into text and asking a language model to reason over it is the wrong abstraction. Agents need to reason over tables *as tables.*

**Shape 4: Relationships.** Which suppliers connect to which shipments? Which customers share a failure pattern? Which incidents trace back to the same root cause? These are graph questions, mathematically. You can't vector-search your way to a dependency chain. Microsoft's GraphRAG push is the most prominent attempt to handle this shape.

Four shapes. Four completely different retrieval primitives. And no one — *no one* — solves the assembly problem.

---

## The "Pick a Database First" Trap

Here's how most teams approach memory today:

They pick a database first. Pinecone. Neo4j. Weaviate. Chroma. Somebody. And then they figure out what to store.

This is backwards. It's why so many agent projects get into trouble a few months in.

The database is determinative of the shape of what you retrieve. If you pick Pinecone first, your agent sees everything as a vector search problem — even when it needs a graph traversal. If you pick Neo4j first, everything becomes a relationship problem — even when it needs a sub-millisecond KV lookup for a user preference.

The right question isn't "which database should I use?" It's **"what does my agent need to receive, in what form, to do its job reliably?"**

Write down the bundle your agent needs. A customer support refund agent doesn't need "relevant context" — it needs the customer record, the plan, the region, the product version, the purchase history, the applicable refund policy, the refund threshold, any prior exceptions for this customer, the current ticket, the approved response language, and whether the agent is allowed to issue the refund or only draft a recommendation.

That's a bundle. Every field in it represents a choice: where does this come from, who's allowed to see it, is the source authoritative or just relevant, how fresh does it need to be, what happens if it's missing?

When you write that bundle out, three things happen. You realize most fields don't live in one system. You realize some need to be governed, not just retrieved. And you realize the work your agent actually does is *assembling and reasoning over the bundle* — not searching for documents.

---

## The Assembly Problem

Pinecone is solving vectors. Page Index is solving documents. SAP is solving tables. Microsoft is solving graphs. Cloudflare is solving... something in between, locked inside their ecosystem.

Every single vendor is solving *one shape.* And the transcript that prompted this post puts it bluntly: *"The database is determinative of the shape of what you retrieve. If you pick the database before you know what your agent needs to do and receive data on, you're constraining the agent to whatever the database is good at."*

The assembly problem — taking those four shapes and turning them into the single coherent bundle an agent actually needs — is unsolved.

And there's a clock on it.

The "memory era" has a start date. Production agents hit the world in December 2025, and every memory system we had was built for chatbots. The infrastructure response is happening *right now.* SAP's billion-euro check. Pinecone's pivot. Google's knowledge architecture. Cloudflare's memory product. Microsoft's GraphRAG. All in a few months.

The teams that win this memory battle won't be the ones chasing the most fashionable retrieval technique. They'll be the ones who took the time to think about what their agent actually needs before they went on a database shopping spree.

And the window to define the standard — for someone to build the layer that spans all four shapes and makes them invisible to the developer — is 2026. After that, the ecosystem fragments. Habits lock in. Switching costs go up.

---

## What We're Building

We're not going to tell you to pick a database. We're not going to sell you a vector store. We're not going to tell you that your problem is a graph problem or a document problem or a table problem.

We're building **Ember.**

Ember is the memory layer that doesn't ask you to choose a shape. You define what your agent needs — the bundle. We handle which primitives deliver it. You get back a single coherent context, assembled from whatever shapes were required, with every piece of data carrying its provenance: where it came from, how confident we are in it, whether it's a confirmed fact or an agent's inference.

It's MCP-native — which means any MCP-compatible agent plugs into it with three lines of config. No SDK install. No vendor lock-in. No "which database should I use" paralysis.

And it's designed for the reality that most agent builders are living in: you don't have one type of data. You have conversations, documents, user preferences, entity relationships, and governed business data. Your agent needs all of them, assembled correctly, within the token budget, every time.

The "database of databases" for agent memory. The Redis for the AI era. The layer that makes the 85% rediscovery tax disappear.

We're putting it out there in weeks, not months. If you're building agents and feeling the memory problem — you know where to find us.

---

*Ember is in early development. Follow along or get early access at [Ember.ai] — or find us on the MCP marketplace soon.*

*If this resonated, you'll find deeper analysis — the full competitive landscape, the economic model, and the four worked-out agent bundles — in our research. Links below.*
