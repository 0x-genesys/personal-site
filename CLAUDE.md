---
name: professional-portfolio-redesign
description: >
  Design and build a professional freelance portfolio website for Karan Ahuja (karanahuja.net).
  Target audience: tech-industry clients needing AI, ML, backend, and systems engineering consulting.
  Use when redesigning or building a freelance portfolio site for Karan's AI engineering practice.
  Triggers: "redesign my portfolio", "build a freelance site", "professional website",
  "portfolio redesign", "consulting website", "freelance portfolio".
---

# Professional Portfolio Redesign

Design and build a high-end freelance portfolio website for Karan Ahuja, an AI Engineer and Staff Software Engineer (ex-Walmart) offering AI/ML consulting services to tech companies.

## Design Direction

**Vibe:** Dark-mode-first, technical, minimal — think Linear/Vercel meets a senior engineer's workspace. Not corporate, not flashy. Confident in what it says.

### Visual Principles

- **Dark theme primary** (#0a0a0f background, #1a1a2e cards, white text with #e0e0e0 body)
- **Accent color:** Electric purple (#7c3aed) with subtle gradient on CTAs and active states
- **Typography:** Inter or Geist for body, JetBrains Mono for code/data displays
- **Whitespace-heavy:** Generous padding, no clutter, scroll-driven reveals
- **Micro-interactions:** Fade-in on scroll, hover state on project cards, smooth section transitions
- **No stock photos, no illustrations.** Use code blocks, terminal mockups, and data visualizations instead
- **Framer Motion or Framer-like animations** for section reveals (parallax headers, staggered list fades)

### Layout Structure

#### 1. Hero (above fold, no scroll needed to see the hook)
- Large monospaced header: `<AI Engineer / Systems Architect />`
- Subtitle: "Bridging theoretical ML and production-ready systems."
- One-line credibility: "Staff Engineer ex-Walmart. Built systems handling 15K TPS and $400M in revenue."
- Two CTAs: "View Projects" (primary) + "Get in Touch" (secondary, outline style)
- Background: very subtle animated grid or noise texture (low opacity)
- Scroll indicator: thin line with pulsing dot at bottom

#### 2. Trusted By / Credibility Strip
- Minimal horizontal strip: "Built at" + logotypes of Walmart, Urban Company, Springworks, Blockwala
- No colors, just outlines/desaturated versions. Clickable links to company pages.

#### 3. What I Do (services)
- Three cards in a row (stack on mobile):
  - **AI Engineering** — LLM orchestration, agent systems, RAG pipelines, model fine-tuning
  - **Systems Architecture** — Scalable backends, distributed systems, MLOps pipelines
  - **AI Consulting** — Architecture reviews, technical strategy, team mentoring
- Each card: icon (simple line icon), title, 2-line description, subtle hover lift effect

#### 4. Selected Work (projects)
- 4 featured projects in a card grid (2x2 on desktop):
  - **Project Neo** — Custom 256M-parameter Transformer, Apple Silicon training, GQA + LoRA
  - **Project Apex** — Algorithmic trading system, +172% returns, LSTM/RNN architecture
  - **Medical Assistant** — HIPAA-compliant multimodal AI, BioBERT + MedCLIP, <10ms RAG
  - **Springrole** — Blockchain verification platform, 50K users, ERC20 ICO
- Each card: title, subtitle, tech stack tags (pill-shaped), link arrow, subtle image/preview on hover
- "View All Projects" → /projects page

#### 5. Experience Timeline
- Vertical timeline, right-aligned text, left line indicator
- Reverse chronological (Walmart → Springworks → Blockwala → Urban Company)
- Each entry: company, role, date, 2-line summary, external link if available
- Hover state: highlight the timeline dot

#### 6. Skills (compact)
- Don't show a competency chart. Instead, group skills by domain in a compact list:
  - **AI/ML:** PyTorch, Transformers, LangChain, RAG, MCP, Prompt Engineering
  - **Backend:** Node.js, Python, Java, Kafka, Redis, Docker, Kubernetes
  - **Data:** PostgreSQL, MongoDB, FAISS, Pinecone, Elasticsearch
  - **DevOps:** AWS, Terraform, CI/CD, Jenkins, GitHub Actions
  - **Frontend:** React, Next.js, Express.js
- Render as tag clouds or compact rows, not bars or percentages

#### 7. Social Proof / About Excerpt
- 2-column layout: short bio text on left, personal touch on right
- Left: 3-paragraph bio excerpt (use about.md content — lead with AI engineering, mention Walmart/Urban Company background, end with open-to-collaborate)
- Right: personal photo placeholder or a typewriter-style "Fun facts" block (INFJ, Leica photographer, chess player, pitbull dad)
- End with: "I'm based in Bangalore and open to consulting engagements. Let's talk."

#### 8. Footer
- Minimal: name, email link, social icons (GitHub, LinkedIn, Twitter), copyright
- All icons are simple outline SVGs, hover fills with accent color

## Technical Specs

### Stack
- **Framework:** Next.js 15+ with App Router, TypeScript, Tailwind CSS
- **Styling:** Tailwind with custom config (dark theme, accent color, custom fonts)
- **Animations:** Framer Motion for scroll reveals, hover states, transitions
- **Content:** All data from `/app/data/` — about.md, projects.js, resume/ positions.js, skills.js, contact.js, routes.js
- **Hosting:** Deploy to S3 + CloudFront + Route53 (same as current)
- **Build:** Vercel or direct S3 deployment with `npm run build`
- **Font:** Inter (Google Fonts) + JetBrains Mono for code blocks
- **Icons:** Lucide React or custom SVGs

### Performance Requirements
- Lighthouse score > 95 on Performance, Accessibility, Best Practices, SEO
- No external fonts blocking render — use `font-display: swap`
- Images optimized (WebP format), lazy-loaded below fold
- Total page weight target: < 200KB (gzipped)

### SEO
- Semantic HTML (proper h1-h6 hierarchy)
- JSON-LD structured data for Person schema (name, job title, URL, sameAs social links)
- Open Graph + Twitter Card meta tags
- Sitemap.xml and robots.txt
- Canonical URL: https://karanahuja.net

### Responsive Breakpoints
- Desktop: 1200px+ (3-column layouts)
- Tablet: 768px-1199px (2-column)
- Mobile: < 768px (single column, hamburger nav if needed)

## Implementation Order

1. **Setup:** Next.js project, Tailwind config, font imports, global styles
2. **Layout shell:** Header (sticky nav with smooth scroll links), Footer, responsive container
3. **Hero section:** Typewriter/gradient text animation, CTAs, scroll indicator
4. **Credibility strip:** Company logotypes in muted style
5. **Services section:** Three-card grid with hover animations
6. **Projects section:** Card grid with tech tags, linked to Medium/GitHub
7. **Experience timeline:** Vertical timeline with reverse-chronological entries
8. **Skills section:** Compact domain-grouped tag lists
9. **About/Bio section:** Two-column layout with social links
10. **Footer:** Minimal with social icons and email
11. **Polish:** Micro-interactions, scroll animations, responsive testing
12. **Deploy:** S3 + CloudFront + Route53 (update DNS if needed)

## Data Sources

All content lives in `/Users/karanahuja/Coding_workload/personal-site/app/data/`:
- **about.md** — Full bio, history, interests, travel info, fun facts
- **projects.js** — 7 projects with titles, descriptions, links, images, dates
- **resume/positions.js** — 9 employment entries (Walmart ×2, Springworks, Blockwala, Urban Company, PayU, Google)
- **resume/degrees.js** — B.E. CS, Manipal Institute of Technology (2009–2013)
- **resume/certificates.js** — 5 certificates (DeepLearning.AI ×4, IIT Kharagpur ×1)
- **resume/skills.js** — 30+ skills organized by competency level and category
- **contact.js** — Social links: GitHub, Facebook, Instagram, LinkedIn, Angel List, Twitter, Email
- **routes.js** — Site navigation structure
- **stats.js** — Visitor stats (can be repurposed)

### Key Content to Feature
- **Headline credibility:** Staff Engineer at Walmart, built $400M platform, 15K TPS systems
- **Top projects:** Project Neo (custom LLM), Project Apex (trading system), Medical Assistant (HIPAA AI), Springrole (blockchain)
- **Key differentiators:** Deep ML + systems engineering + startup founder experience
- **Contact:** karan.ahuja2014@gmail.com | LinkedIn: karanahuja24 | GitHub: 0x-genesys

## Don't Do

- ❌ No competency progress bars or percentage charts
- ❌ No stock photos, AI illustrations, or decorative blobs
- ❌ No "Hello World" or generic bootstrap templates
- ❌ No light-mode default (dark-first only)
- ❌ No cluttered navigation — max 5-6 nav items
- ❌ No carousels or sliders
- ❌ No testimonials from companies you can't name-drop
- ❌ No contact forms that send to unknown endpoints — use `mailto:` or Calendly link
- ❌ Don't skip mobile testing — most clients will view on phone first
