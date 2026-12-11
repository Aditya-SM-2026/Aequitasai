# Aequitas AI Product Knowledge

This file consolidates clear product knowledge for the three Aequitas AI products: IRIS, ALITA, and LISA. It is written as a product reference for sales, onboarding, content, demos, and internal alignment.

## Portfolio Overview

Aequitas AI is positioned as a multi-product AI company and custom AI systems builder. The three current products are presented as systems that began as real workflow problems and became standalone product lines.

The portfolio:

- IRIS: agentic engineering delivery for software, platform, internal tooling, data, and enterprise IT teams.
- ALITA: self-healing test automation for QA, release engineering, SaaS, ecommerce, and enterprise software teams.
- LISA: case-bound legal AI inside CouncilGPT for litigation, in-house legal, corporate counsel, and legal operations teams.

Shared product philosophy:

- The product should do real work, not just produce chat responses.
- The system should be grounded in the client's own data, tools, files, workflows, and approvals.
- The product should fit into existing environments instead of forcing a platform migration.
- Each deployment is scoped around a client's actual operating reality rather than sold only as a generic self-serve subscription.
- The company avoids generic AI positioning. The copy emphasizes mechanisms, execution, data boundaries, reviewability, and concrete workflows.

Shared go-to-market pattern:

- The primary conversion is a deployment or scoping conversation.
- The products are framed as configurable systems rather than fixed packaged subscriptions.
- The strongest positioning is that Aequitas can build custom AI systems, with IRIS, ALITA, and LISA serving as proof of systems already built.

## Product Matrix

| Product | Category | Core buyer | Core promise | Primary workflow |
| --- | --- | --- | --- | --- |
| IRIS | Agentic delivery for engineering teams | CTOs, engineering leaders, platform teams, DevOps, data engineering, enterprise IT | An AI engineer that finishes tickets and backlog work inside the client's environment | Request -> company context -> agent execution -> reviewable software output |
| ALITA | Self-healing test automation | QA leaders, release engineering, product engineering, enterprise software teams | Regression coverage that adapts when the product changes | Capture flow -> create test -> run deterministically -> detect drift -> approve repair |
| LISA | Case-bound legal AI | Litigation teams, in-house counsel, corporate counsel, legal ops | Legal research and drafting grounded in the matter's actual file | Select matter -> load record -> research/extract/draft -> attorney review |

## IRIS

### Short Definition

IRIS is Aequitas AI's agentic engineering delivery system. It is positioned as an AI engineer that can plan, edit, run, verify, and move real engineering work toward reviewable output inside a client's environment.

### One-Line Positioning

An AI engineer that finishes the ticket, not just the suggestion.

### Category

Agentic delivery for engineering teams.

### Primary Claim

Most AI coding tools suggest snippets or explain what to do. IRIS works across the surrounding lifecycle of engineering work: project context, files, commands, APIs, internal tools, documentation, approval rules, and delivery process.

### What IRIS Is

IRIS is a secure work layer around a client's codebases, tools, APIs, documentation, and delivery process. The user brings a business or engineering goal. IRIS scopes the work, uses connected context and tools, executes steps, checks its work, and produces output that a team can review and use.

The product should be understood as an agentic system built around a company's engineering backlog, not a generic coding chatbot.

### Problem It Solves

Engineering teams have a large volume of valuable work that is too important to ignore but hard to prioritize:

- Internal dashboards.
- One-off scripts.
- Data pipelines.
- Integration glue.
- Workflow automation.
- Platform chores.
- Operational fixes.
- Long-tail backlog tickets.

Generic AI tools can explain implementation approaches, but humans still have to connect systems, run commands, fix errors, fit the result to the team's environment, and complete the delivery process. IRIS is meant to close the gap between suggestion and finished work.

### Target Users

IRIS is primarily for:

- Engineering leaders.
- Platform teams.
- DevOps teams.
- Internal tooling teams.
- Data engineering teams.
- Enterprise IT teams.
- Business teams that need internal tools or automation but do not want every workflow to become a full software project first.

### Core User Value

IRIS helps companies:

- Turn long-tail engineering tasks into finished work without waiting for extra headcount.
- Keep company context, tools, and approvals inside a controlled workspace.
- Adapt the data layer, model layer, and toolchain to the client's own environment.
- Remove backlog work that gets stuck between systems, owners, and priorities.
- Produce visible, reviewable progress instead of static AI advice.

### Primary Workflows

IRIS can support:

- Building and maintaining internal tools and dashboards.
- Writing and running data pipelines.
- Creating integration scripts.
- Automating repetitive engineering workflows.
- Creating glue code between disconnected systems.
- Handling platform or operations backlog items.
- Working on multi-day engineering implementation tasks without losing context.

### Operating Loop

The product detail page defines the IRIS loop as:

1. Understand: map the company's backlog, systems, data sources, approval flow, and engineering constraints.
2. Connect: attach the relevant codebases, tools, documents, APIs, and internal knowledge.
3. Operate: IRIS plans, executes, checks, and iterates inside the agreed workspace.
4. Deliver: the team receives usable outputs, visible progress, and a repeatable operating pattern.

The blueprint language is:

- Capture the task: start with a real business or engineering need.
- Work inside context: use connected project knowledge, files, and operating rules.
- Return usable work: shape the result for review, use, and repetition.

### Capabilities

Company-scoped workspaces:

Each engagement is configured around the client's projects, files, systems, and permission boundaries.

Tool-using engineering agent:

IRIS can work across files, commands, APIs, internal tools, documentation, and workflows instead of staying inside a prompt box.

Custom skills and connectors:

Aequitas can add the skills, integrations, and operating steps required for the client's engineering process.

Persistent project context:

Work can continue across sessions, so multi-day implementation tasks do not restart from zero.

Human-controlled execution:

Approval points, access boundaries, and operating rules are designed around the client's security expectations.

Model and cloud flexibility:

The system can align with the model provider and deployment environment the company already trusts.

### Configurable Layers

Data layer:

Repositories, documents, tickets, APIs, databases, storage, and knowledge bases can be swapped per client.

Model layer:

The product can use the model provider the company prefers, including Claude, OpenAI, Gemini, or approved internal models.

Deployment layer:

IRIS can be deployed into a client's preferred environment, including major clouds or controlled private infrastructure.

Workflow layer:

Custom approvals, tools, skills, reporting, and guardrails are added around the exact business process.

### Security And Trust Notes

IRIS is designed to run in isolated project environments with controlled access boundaries:

- Every project runs isolated.
- Projects have no path to the open internet.
- Access is gated and permissioned.
- The design goal is to let teams grant real work access without opening the wider company.

The public technology note says IRIS is built on the Claude Agent SDK, isolated micro-VM sandboxes, and durable cloud workspaces. The product details also describe it as model-flexible or model-agnostic, so public copy should avoid implying Claude is the only possible model unless that is specifically intended.

### Differentiation

IRIS is different from autocomplete-style coding assistants because it is not limited to inline suggestions. It handles the work around the code: sandboxed execution, internal tooling, integration work, context persistence, and reviewable delivery.

Strong contrast:

- Autocomplete assistant: suggests snippets.
- IRIS: works inside the lifecycle and returns usable software output.

### Business Fit By Persona

For engineering leaders:

A practical way to remove backlog without creating a new team for every internal problem.

For platform teams:

A configurable agent layer that can fit existing security, tooling, and operational boundaries.

For business teams:

Faster internal tooling and automation without translating every request into a full software project first.

### Product Attributes

Key product attributes:

- Micro-VM isolation per project with no open egress.
- Multi-day workspaces that keep context.
- Any model: Claude, OpenAI, Gemini, or private.

### Stack Summary

Model-agnostic agent layer, secure workspaces, custom tools, client-controlled deployment.

The shorter product card says:

Model-flexible agent layer, secure workspaces, custom company tools.

### Recommended Messaging Guardrails

Use:

- "Agentic delivery for engineering teams."
- "An engineering agent that wraps around your stack and clears real backlog."
- "Does real work, not just chat."
- "Plans, edits, runs, and verifies inside your codebases and tools."

Avoid:

- Vague "AI developer productivity" claims.
- Promising fully autonomous production deployment without review.
- Implying IRIS replaces engineering teams.
- Unsupported metrics such as exact time savings unless backed by a client result.

## ALITA

### Short Definition

ALITA is Aequitas AI's self-healing test automation system. It helps teams create tests from descriptions or recorded flows, runs them through a deterministic execution path, and proposes human-reviewable repairs when the UI changes.

### One-Line Positioning

Stop paying engineers to babysit tests.

### Category

Self-healing test automation.

### Primary Claim

QA teams lose large amounts of time maintaining tests after the UI changes. ALITA separates business intent from brittle execution details so regression coverage can survive product change.

### What ALITA Is

ALITA is a test automation system built around a company's QA and release process. It supports authoring tests from plain language or recorded click-throughs, running them consistently, collecting evidence, detecting drift, and proposing fixes that humans approve.

It should be understood as more than a recorder. ALITA is coverage that keeps itself alive as the product changes.

### Problem It Solves

Regression suites often become fragile, expensive, and slow to update:

- A changed selector can break a still-valid flow.
- A redesigned page can make automation fail even when the product works.
- Engineers must determine whether the failure is a real product bug or automation drift.
- Legacy record-and-playback suites break frequently.
- Enterprise test suites can carry heavy per-seat licensing costs.
- Manual maintenance makes coverage itself the job.

ALITA's thesis is that business intent should remain stable even when UI implementation details move.

### Target Users

ALITA is primarily for:

- QA teams.
- Release engineering teams.
- SaaS product teams.
- Ecommerce teams.
- Enterprise software teams.
- Teams testing web, desktop, legacy, or enterprise application environments.

### Core User Value

ALITA helps companies:

- Reduce engineering time spent rewriting tests after redesigns.
- Create a repeatable author-run-review-heal workflow.
- Trust regression runs because execution is deterministic.
- Deploy workers where the product actually runs.
- Maintain broader coverage without a growing maintenance burden.
- Keep humans in control of test behavior changes.

### Primary Workflows

ALITA can support:

- Nightly regression suites.
- Critical checkout, onboarding, billing, search, settings, and account flows.
- Replacing brittle record-and-playback test suites.
- Testing legacy Windows applications.
- Testing SAP GUI and other enterprise app surfaces.
- Generating versioned tests from business descriptions.
- Capturing a tester's walkthrough and turning it into reusable coverage.
- Reviewing evidence for failed, healed, or running tests.

### Operating Loop

The product detail page defines the ALITA loop as:

1. Capture intent: describe a user journey, record it, or compose the steps a release process must protect.
2. Create coverage: turn business intent into versioned, reviewable automation.
3. Run reliably: execute tests through a consistent path with evidence captured for review.
4. Repair drift: when the interface changes, the team reviews ALITA's proposed fix and keeps the suite current.

The blueprint language is:

- Capture the journey: turn the customer or operator path into coverage.
- Run for release signal: execute the same journey consistently.
- Handle UI change: propose repairs instead of making engineers rebuild tests.

### Capabilities

Plain-language authoring:

Teams can describe the business flow they need covered instead of hand-writing every automation step.

Recorded workflow capture:

A tester can walk through a flow once, and ALITA turns the intent into reusable coverage.

Deterministic run path:

Execution is designed to be repeatable, so failures are easier to trust and investigate.

Human-approved healing:

When the UI changes, ALITA proposes updates for review instead of silently changing test behavior.

Worker deployment flexibility:

Automation can run where the product lives: web, desktop, enterprise apps, or dedicated test machines.

Scale controls:

Large suites can be searched, organized, scheduled, and reviewed with clear ownership, status, and auditability.

### Configurable Layers

Application layer:

Configure ALITA around the apps, environments, login flows, data rules, and release process the company already uses.

Execution layer:

Place workers in environments that can safely reach the product under test.

Approval layer:

Match healing, review, and promotion steps to the client's QA governance.

Reporting layer:

Surface status, evidence, and release signals for each stakeholder.

### Execution Model

ALITA has a key trust boundary:

- AI is used for authoring and proposing repairs.
- AI is not in the execution path during deterministic test runs.
- A red test should mean a real bug or a real review-worthy issue, not random model behavior.

Tests compile to real Playwright scripts and run on Playwright's runner. Key execution attributes:

- Playwright real scripts on the real runner.
- Zero AI in the execution path.
- Web plus SAP and legacy desktop apps.

### Differentiation

ALITA is different from legacy enterprise test suites and brittle record-and-playback tools because:

- Tests can be authored with AI from descriptions or recorded flows.
- Runs are deterministic once tests exist.
- UI drift creates repair proposals instead of silent changes.
- Human review stays in the loop.
- It can run across web, legacy Windows apps, SAP GUI, and controlled enterprise environments.
- It avoids heavy per-seat licensing positioning, though exact pricing claims should be backed by a formal commercial model.

Strong contrast:

- Legacy recorders: capture selectors and break during redesigns.
- ALITA: captures business intent, compiles reliable tests, and proposes repairs when implementation details move.

### Business Fit By Persona

For QA teams:

Create and maintain more coverage without hand-editing brittle scripts every sprint.

For release leaders:

Understand what failed, what healed, and what still needs human review before release.

For enterprise teams:

Run automation inside systems and environments that reflect the real product.

### Product Attributes

Key product attributes:

- Playwright scripts on the real runner.
- Zero AI in the execution path.
- Web, SAP GUI, and legacy desktop app support.

### Stack Summary

Agentic test authoring, deterministic execution, human-approved healing, distributed workers.

The shorter product card says:

Agentic authoring, deterministic test runs, distributed workers.

### Recommended Messaging Guardrails

Use:

- "Self-healing test automation."
- "Regression testing that adapts as your product changes."
- "Describe a flow or record it once."
- "Runs deterministically, with no AI in the execution path."
- "Proposes repairs for human approval."

Avoid:

- Saying ALITA silently fixes production tests without review.
- Saying every failure is always a product bug; stronger wording is that deterministic execution makes failures trustworthy and review-worthy.
- Presenting sample run numbers as real proof unless backed by customer data.
- Overstating platform coverage beyond what has actually been validated.

## LISA

### Short Definition

LISA is Aequitas AI's case-bound legal AI inside CouncilGPT. It reads the documents in a specific matter, extracts and summarizes facts, researches in context, and drafts legal work product grounded in the case record.

### One-Line Positioning

A research associate that has read every page of the matter.

### Category

Case-bound legal AI.

### Primary Claim

Legal AI is only useful when it is grounded in the matter's actual record. LISA is built around a case-bound workspace so answers, research, extraction, and drafting stay tied to the selected matter.

### What LISA Is

LISA is a legal research and drafting agent that works inside CouncilGPT, a case-bound workspace. It wraps around a firm's matters, documents, intake notes, review playbooks, and drafting workflows.

The product is not positioned as a generic legal chatbot. It is positioned as a matter-scoped legal operating layer that turns the actual case record into reviewable legal output.

### Problem It Solves

Legal work is slow because important answers are buried across case-specific documents:

- Pleadings.
- Contracts.
- Evidence.
- Intake notes.
- Case correspondence.
- Matter documents.
- Jurisdiction-specific research.
- Facts, parties, dates, and obligations across files.

Generic legal AI can research broadly and sound confident, but attorneys must still verify whether the answer is connected to the real case file. LISA's thesis is that the record should anchor the answer.

### Target Users

LISA is primarily for:

- Litigation practices.
- In-house legal teams.
- Corporate counsel.
- Legal operations teams.
- Attorneys reviewing and drafting from case files.
- Legal teams standardizing intake, review, extraction, and drafting workflows.

### Core User Value

LISA helps legal teams:

- Reduce time spent reading, extracting, and re-checking matter documents.
- Keep AI output tied to the active case instead of generic web knowledge.
- Customize workflows, templates, review playbooks, and drafting steps.
- Turn days of document review into hours.
- Produce structured extractions and `.docx` drafts.
- Keep attorney judgment in control through reviewable outputs.

### Primary Workflows

LISA can support:

- Matter-specific Q&A.
- Reading and summarizing documents in a case vault.
- Extracting standardized fields across many files.
- Identifying dates, parties, key facts, and relevant details.
- Researching against the actual case context.
- Drafting work product grounded in the record.
- Capturing voice intake notes.
- Structuring raw notes into case context.
- Running long background research or drafting jobs.
- Writing results back into the case workflow.

### Operating Loop

The product detail page defines the LISA loop as:

1. Select matter: the user works inside an active case, which controls what the agent can read and reference.
2. Load record: vault documents, notes, playbooks, and workflow state become case-specific context.
3. Run work: LISA researches, extracts, summarizes, or drafts with progress and results tied back to the matter.
4. Review output: attorneys verify, revise, and save grounded work product back into the case workflow.

The blueprint language is:

- Bind to the matter: start from the selected case, documents, notes, and known facts.
- Analyze in context: research, extract, and summarize against the real record.
- Produce work product: create outputs shaped for attorney review and continuation inside the case workflow.

### Capabilities

Matter-scoped workspace:

Documents, chat history, extracted data, and workflows stay tied to the selected case.

Vault-aware document work:

Uploaded PDFs, DOCX files, images, and text can be extracted, searched, reviewed, and used as grounding context.

Durable research jobs:

A user can start longer research or drafting work and return later to completed results.

Voice intake:

Dictated notes can become structured case context instead of scattered raw notes.

Review playbooks:

Teams can define the fields and formats they want extracted across large document sets.

Drafting workflows:

Templates, clauses, structured outputs, and document generation can be customized around the firm's process.

### Configurable Layers

Matter data:

Connect documents, intake notes, case fields, knowledge sources, and firm-specific templates.

Legal workflow:

Customize intake, review, drafting, approval, and handoff steps around the client's practice.

Model and hosting:

Align the AI provider and deployment environment with client policy and data requirements.

Practice skills:

Add domain skills for the legal team's recurring work, document types, and review standards.

### Case Boundary And Trust Notes

LISA is case-bound by design:

- Every answer is scoped to documents inside the selected matter.
- Nothing should bleed across cases.
- Output is grounded in the matter's actual facts.
- Drafts and structured extraction are written back into the case file.
- Long-running research can continue in the background.

LISA can be built with a per-case document vault, durable background jobs, configurable model choices, and hosting aligned to client requirements.

### Differentiation

LISA is different from general-purpose legal AI because it is not a broad research layer loosely connected to documents. It lives inside CouncilGPT and works from the selected matter's own vault.

Strong contrast:

- General legal AI: researches broadly and may require attorneys to reconnect answers to the case.
- LISA: starts with the matter record, uses case-specific files, and produces reviewable legal work product.

### Business Fit By Persona

For attorneys:

Ask case-specific questions, run research, draft from the record, and keep work tied to the matter.

For legal operations:

Standardize intake, document review, extraction fields, and repeatable matter workflows.

For leadership:

Move from generic AI experimentation to a deployable legal operating layer around real casework.

### Product Attributes

Key product attributes:

- Per-matter vault-scoped context with no bleed.
- Background durable long-running research.
- `.docx` drafts written to the case file.

### Stack Summary

Case-bound agent layer, document vault, review playbooks, drafting workflows.

The shorter product card says:

Case-bound agent layer, document vault, durable work queues.

### Recommended Messaging Guardrails

Use:

- "Case-bound legal AI."
- "A legal agent that works from the matter, not generic memory."
- "Grounded in the case vault."
- "Drafts reviewable work product from the actual record."
- "Attorney review stays in control."

Avoid:

- Suggesting LISA provides legal advice without attorney review.
- Saying it replaces lawyers or legal judgment.
- Implying broad open-web research is the core differentiator.
- Overstating privacy, compliance, or vendor-review status unless supporting policies exist.

## Cross-Product Differentiation

The three products share an agentic systems pattern but should remain distinct:

- IRIS is about engineering execution.
- ALITA is about test coverage durability.
- LISA is about matter-grounded legal work.

The clearest unifying message is:

Aequitas AI builds production AI systems inside clients' own workflows. IRIS, ALITA, and LISA are three systems already built from real operational problems.

The clearest separation is:

- IRIS turns engineering backlog into reviewable software.
- ALITA turns described or recorded flows into durable test coverage.
- LISA turns case files into reviewable legal work product.

## Product Naming And Identity

IRIS:

- Product accent: `iris`.
- Product identity: engineering, platform, agent execution.
- Mission: Engineering.

ALITA:

- Product accent: `alita`.
- Product identity: QA, release confidence, deterministic test execution.
- Mission: Test automation.

LISA:

- Product accent: `lisa`.
- Product identity: legal, matter-bound documents, draft output.
- Mission: Legal casework.

## Sales Discovery Notes

Useful discovery prompts for IRIS:

- What backlog work is important but repeatedly deprioritized?
- Which codebases, tools, APIs, and documents would the agent need?
- What approval gates are required before changes can be promoted?
- What environment restrictions apply?
- What counts as reviewable output for your team?

Useful discovery prompts for ALITA:

- Which flows are most critical before release?
- Which tests break most often due to UI drift?
- What environments must the workers reach?
- How does the team currently review failed tests and evidence?
- Who approves test repairs and promotions?

Useful discovery prompts for LISA:

- What matter types and document sets should the system support first?
- What fields or facts are repeatedly extracted?
- What work product should be drafted from the record?
- What review playbooks or templates already exist?
- What hosting, data boundary, and retention requirements apply?

## Short Product Summaries

IRIS:

IRIS is an agentic engineering delivery system that works inside a company's codebases, tools, APIs, documentation, and delivery process. It turns scoped engineering requests into reviewable software output under client-defined controls.

ALITA:

ALITA is a self-healing test automation system that turns plain descriptions or recorded flows into deterministic tests. When the UI changes, it proposes human-reviewable repairs so regression coverage stays useful.

LISA:

LISA is a case-bound legal AI inside CouncilGPT. It reads matter-specific documents, extracts and summarizes facts, researches in context, and drafts reviewable work product grounded in the actual case file.
