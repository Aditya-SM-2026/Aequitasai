# AequitasAI — Site Audit & Fix Plan

Two independent reviews: a senior UI/UX designer and a prospective-customer panel (three buyer personas). Findings below are **reconciled**, not concatenated. Items marked **[BOTH]** were found independently by both reviews — treat those as high confidence. Items marked **[VERIFIED]** were confirmed in the code directly.

---

## The diagnosis

The site has a positioning failure and a credibility failure, in that order.

**Positioning.** AequitasAI is an AI software *development company* that happens to own three products. The site is built as a three-product startup. Nav is `Products / Pricing / Contact`. There is no services page, no case studies, no process, no team, no About. A founder who arrives wanting a custom build finds no path in — and the contact form actively tells him he's in the wrong place ("Tell us which product fits", and the blank-message error literally reads *"Tell us which product you're interested in"*).

The one sentence that would win that buyer already exists on the site: **"We're an AI development company, not a subscription."** It's the headline of the pricing page. The second-best is the last 12 words of the homepage: *"or whether you need something new entirely."* Both are buried. The revenue engine is a footnote.

**Credibility.** A file named `proof-section.jsx` contains zero proof. No customer, no logo, no number, no outcome, no name, no face, no screenshot of any of the three products. The hero claims agents are *"already running inside real teams"* and never names one. Meanwhile the page carries a cartoon spaceship on an infinite loop, a three-layer starfield, and a draggable googly-eyed robot that says *"I'll keep watching you 👀"* — while `PRODUCT.md`, your own brand doc, bans mascots and hype and says "serious enough for legal buyers."

All three buyer personas bounced. None of them bounced because of the writing — the writing is the best thing here.

**What's genuinely good and must survive any rewrite:**
- `"AI that leaves the demo and gets to work."`
- `"Stop paying engineers to babysit tests."`
- `"QA teams don't lose time writing tests — they lose it rewriting the same ones every time the UI changes."`
- `"No flaky AI in the loop — every run executes deterministically, so a red test always means a real bug."` — the QA persona called this the single most persuasive sentence on the site
- `"Have an AI problem worth solving properly?"`
- The FAQ, entirely. `"Is this one company or three?"` is exactly the right question.
- The ALITA console graphic — the only artifact on the site that looks like a real product.

---

## P0 — Blockers. Nothing else matters until these ship.

### 0. The contact form does not send. **[VERIFIED]**
`src/features/contact/components/contact-hero.jsx:29-39`

```js
const handleSubmit = (e) => {
  e.preventDefault();
  const newErrors = validateForm();
  if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
  setSubmitted(true);              // ← that's it
  setFormData({ name: '', email: '', message: '' });
  setErrors({});
};
```

No `fetch`, no form `action`, no `mailto`, no endpoint. It then displays *"Message sent. We read every message — we'll get back to you shortly."* Every prospect who has ever used your only CTA has been thanked and discarded. If the site has been live, every inbound lead is gone.

Wire it to something today — Formspree, Resend, a serverless function, anything. Add a real `hello@aequitas.ai` beside it as a fallback.

### 1. Make the custom-build business visible **[BOTH]**
- Rewrite the hero sub to name it (copy below).
- Add a **"What we build for you"** section directly under the hero — 6 plain-language capability tiles.
- Add `What we build` to the nav in position 2.
- Fix the contact form's framing (H1, placeholder, and that error string).

### 2. Put evidence where `proof-section.jsx` is **[BOTH]**
The vendor logo band (Claude / OpenAI / Gemini / AWS / Azure / GCP) sits in the exact slot where every B2B buyer expects client logos. One persona clocked it immediately and said it felt like being handled — *"those are your suppliers, not your customers."*

Replace with **Selected work**: 3 anonymized case studies — Situation / What we built / Stack / Outcome / Timeline. If you have no clients yet, say so plainly. *"We're early. Here's what we built for ourselves, and here's what we'll build for you"* beats silence by a wide margin. Move "any model, any cloud" to one quiet line in the process section — it's a real differentiator, just not proof.

### 3. Delete the fake evidence **[BOTH]**
Buyers who spot one invented number discount everything else on the page. Both reviews flagged the same three:
- `92% stable · 14 healed · 3m run` on a fictional `nightly-regression · run #482` (`products-section.jsx:117`) — either label it `Illustrative — sample run` in small mono, or replace with a real anonymized run.
- The `outcomes` bands on product pages: **"Faster / Scoped / Flexible"**, **"Less / Trusted / Deployable"** rendered at 3xl in accent color inside a three-across metric grid. Adjectives in a stat frame. As one review put it: *you built the evidence furniture and left it empty — it reads as a confession.*
- `missionStats` (`principles-section.jsx:33-38`): `3 agentic OSs / Any model layer / Any cloud target / Custom skills` — three of four are not numbers.

If you want a stats band, use things you can defend: `4 wks — typical pilot` · `3 — products shipped` · `100% — code you own`.

### 4. Remove the mascot and the spaceship **[BOTH]** **[VERIFIED]**
- `index.css:468` — `animation: ship-flyby 8.5s ... infinite`. A rocket with a flame and a searchlight crosses the hero forever, over a three-layer starfield and a rotating moon blob. It is the largest moving thing on screen, so it beats your headline in the attention contest.
- Removed the previous floating assistant/mascot surface so the site stays focused on product content.

Worse, the robot is an AI company shipping fake AI: `atlas-client.js` only calls a real model if `VITE_ATLAS_API_URL` is set — otherwise it keyword-matches over three markdown files. A technical evaluator who asks it two real questions watches your "we build production AI" thesis die on your own homepage.

**Keep the idea, kill the costume.** The grounded-KB chat is good. Reskin as a plain bottom-right `Ask about our products` pill, single click, no face, no emoji, no drag — and wire it to a real model. Replace the hero's ambient motion with something that *is* the product: a slow real agent-log readout (`plan → edit file → run tests → 12 passed`) behind a scrim.

### 5. Delete the dead weight **[BOTH]**
| Delete | Why |
|---|---|
| `src/data/home-stats.json` | `"10,000+ Solar Panels Installed"`, `"5,000 Mwh Renewable Energy Generated"`. **[VERIFIED: no importer — not rendering, but one careless import from disaster.]** |
| `src/config/index.js` | Contains `name: 'Flora & Fauna'`, `support@florafauna.com`, `1-800-GREEN-99`. Another company's identity. Rewrite with real Aequitas details — the footer needs them. |
| `routes/login.jsx`, `routes/register.jsx`, `forms/auth-form.jsx` | Fully styled auth pages with "Sign in with Google" whose handlers are `void formData`. Contradicts FAQ #3 ("no self-serve signup"). |
| `routes/blog.jsx`, `routes/blog-single.jsx` | *"Writing is coming"* / *"Nothing published here yet."* Unlinked from nav and footer — the only way anyone finds them is a search result leading to an admission of emptiness. |
| `components/ui/neural-field.jsx` | 127 lines, zero imports. |
| ~20 template images in `public/images` | `about-image-1..5`, `blog-avatar-1`, `testimonial-photo-lg`, `team-members-photos`, `*-waves-*`. |
| `● All systems operational` (footer) | Links nowhere, monitors nothing, on a site with no signup. A trust badge cosplaying as a status page. |

**Also missing:** no 404 route and no `errorElement` in `router.jsx` — any stale or typo'd URL drops a prospect onto React Router's raw developer error screen.

### 6. Normalize the CTAs **[designer]**
Eight labels for one conversion event: *Get in touch · Talk to us · Start a deployment conversation · Get in touch instead · get in touch here · Scope IRIS for your company · Explore IRIS → · Send message*. It reads as six people wrote the site and makes the CTA unrecognizable as a repeated affordance.

Two labels site-wide: **`Book a call`** (primary) and **`See what we've built`** (secondary, hero only).

---

## P1 — Comprehension and funnel

### 7. Give the buyer a price signal **[BOTH — the hardest-hitting single fix]**
`Pricing` in the nav leads to a page that prices nothing: a headline saying you're not a subscription, then three cards repeating homepage taglines, each with a "Talk to us" button. The VP Engineering persona had $250k of budget authority and bounced here — *"I cannot tell if you're a $40k shop or a $2M shop, so I can't decide whether talking to you is worth an hour."*

Rename to **How we work** and make it earn the click: engagement models (Pilot / Build / Embedded), what a 4-week pilot includes, **real ranges** (*"pilots start at 4 weeks / $25k; builds typically run $60k–$250k over 8–16 weeks"*), what you own at the end, security and data handling.

One honest number converts better than a page explaining why there's no number.

### 8. Stop hiding your best facts **[customer — sharp catch]** **[VERIFIED]**
`Playwright` and `SAP GUI` appear in `home-faq.json`, `products.json`, and the hidden chatbot knowledge base — **but not once in `product-details.json`**, i.e. not on the ALITA product page itself.

Your summary page carries the concrete, checkable, differentiating facts, and your deep page softens them into *"Deterministic run path — execution is designed to be repeatable."* That's backwards. The QA persona noticed she was hunting: *"You took your best evidence out of your deep page and left it on the summary."*

The chatbot KB is the strongest writing you own — *"tests compile to real Playwright scripts and run on Playwright's own runner"*, *"distributed across a fleet of workers"*, *"no heavy per-seat licensing"*, *"micro-VM isolation."* Put it on the pages.

### 9. Kill the buzzword layer **[BOTH]**
Ban from all copy: **"agentic OS"**, **"agentic solution architecture"**, **"agentic operating layer"**, **"deployment-ready agentic operating layers"**, **"orbit"**, **"mission"**.

*"It is a customizable agentic solution architecture for engineering teams"* is four abstract nouns stacked, and the VP persona's reaction was diagnostic: *"that's what a vendor writes when they don't have a case study."* Compare your own panel copy, which is excellent: *"Reads and writes files, runs commands, calls your APIs."* Write that way everywhere.

### 10. Fix the homepage's scroll economics **[designer]**
Screen 1 hero → Screen 2 delivers one sentence (*"Three problems. Three systems in orbit."*) plus an orbit diagram naming zero problems → Screens 3-5 one product each. Five viewports to finish the lineup, seven to reach anything about custom work.

Cut the orbit intro to a ~240px 3-up index. Cap product panels at `78svh`. Target: hero + services + all three products inside four screens.

### 11. Rebuild the product panels **[designer]**
Copy is split across three absolutely-positioned corners (kicker top-left, statement bottom-left, paragraph bottom-right). The eye lands on the giant wordmark and then has no path. Rebuild as one left-aligned column, `max-width: 34rem`: kicker → name → claim → detail → chips → `See how IRIS works →`. Alternate the *column side* between panels; never fragment one message across opposite corners.

**Mobile bug:** `index.css:1541-1565` — `.product-story-statement { bottom: 8.5rem }` and `.product-story-detail { bottom: 1.25rem }` are both absolute with `width: auto`. A 3-4 line paragraph plus a wrapping chip row exceeds 8.5rem on a 375px viewport and the two blocks collide. At `max-width: 767px`, drop absolute positioning for normal flex flow.

### 12. Replace the stock photography **[BOTH]**
IRIS gets *"server hardware glowing green in a dark data center."* LISA gets *"legal professionals reviewing a document together at a table."* ALITA gets a real-looking console. `PRODUCT.md` names stock photos of generic people as an anti-reference — and stock photos are what you use when you have no product to show, which is precisely the doubt you need to kill.

Same problem on product page heroes: the animated ring diagram (`Request → Company context → Agent execution → Delivery`) is a generic flowchart that would describe any software ever built, sitting in the highest-value real estate on your deepest page. Use a real terminal transcript for IRIS and a redacted extraction view for LISA. The ALITA console proves you can do this.

### 13. Ship the pages a buyer needs before they'll contact you **[BOTH]**
- **`/company`** — faces, names, backgrounds, location. For a small unknown vendor asking for repo access or privileged case files, this is the highest-leverage trust asset you have. Currently: no About, no team, no address, no email, no phone, no LinkedIn anywhere on the site.
- **`/privacy`, `/terms`, `/security`** — hosting, data residency, retention, training-data policy, sub-processors, SOC 2 status, DPA availability. **A legal-tech product with no privacy policy cannot pass vendor review.** The Legal Ops persona stopped there and could not proceed regardless of how good LISA is.
- **`/work`** and `/work/:slug` — case studies.
- **`/what-we-build`** — capability catalog, sample engagements, what a pilot produces, what you own.

### 14. Fix the contact page **[BOTH]**
- H1: `Tell us which product fits.` → **`Tell us what you're trying to build.`**
- Sub: *"Whether it's IRIS, ALITA, LISA, or something we haven't built yet — we'll come back within one business day."*
- Fields: Name · Work email · **Company** · **"What do you need?"** `[Custom AI build] [IRIS] [ALITA] [LISA] [Not sure yet]` · Message
- Fix the error string `"Tell us which product you're interested in"` → `"Tell us a bit about what you need"`
- Add a real email + calendar link + a stated response window.

### 15. Fix FAQ #3 **[customer]**
> **"Can we try IRIS, ALITA, or LISA today?"** → *"Yes — tell us the problem you're trying to solve and we'll scope a pilot around it. There's no self-serve signup."*

That's a **no** wearing a **yes** costume, and the persona said she resented it slightly. Say the real thing: *"Not self-serve. We start with a scoping call, then a paid pilot — typically 4 weeks."*

**Add three FAQ entries:**
- *"Do you only sell these three products?"* → "No — most of our work is custom. IRIS, ALITA and LISA are what we built when we needed them ourselves. If your problem doesn't match one, we build the system that does."
- *"Who owns what you build?"* → "You do. Code, prompts, evals, infra config."
- *"What does an engagement cost?"* → real ranges.

### 16. Structural fixes
- **Nav `Products` → dropdown** listing IRIS / ALITA / LISA with one-liners. Currently it's an anchor to `/#products` with **no hash-scroll handling anywhere in the app** — so from `/pricing` or `/products/iris` it dumps you at the top of the homepage. Same for "Back to products" and "Revisit the products."
- **Footer → four columns:** Products / What we build / Company (About, Work, How we work, Careers) / Legal (Privacy, Terms, Security), plus email and LinkedIn.
- **Trim product pages from 9 sections to 6.** `outcomes`, `clientValue` and `capabilities` cover overlapping ground; `workflow` and the hero `diagram.flow` are the same steps twice on one page. Keep: Hero (+ real screenshot) → Problem → How it works → Capabilities → Who it's for + how we adapt → CTA.
- **Delete** the "Still have questions?" card (duplicates the final CTA two sections below) and the "Revisit the products" secondary CTA (sends the visitor *upward* at peak intent).

---

## P2 — System consistency

17. **Resolve the theme war.** **[VERIFIED]** `DESIGN.md` commits to dark. `theme.jsx:29-32` forces light on every load and calls `localStorage.removeItem('aequitas-theme')` — the toggle is wired to `applyLightTheme`, so it does nothing. Meanwhile the hero is hard-coded `#010200` and product panels are `oklch(0.035…)`. Result: black → white → black → white → white → white as you scroll. Three luminance flips. Commit to dark (correct for this audience, and it makes the ALITA console and any screenshot look native) and delete the light palette plus the ~40 `[data-theme="light"]` blocks. Both cannot stand.
18. **Three type steps only.** Currently four display sizes and four weights (500/680/760/900) across six sections — `mission-headline` hits **6.4rem** at `font-black` against a `DESIGN.md` cap of 4.5rem. Nothing reads as more important than anything else; everything is just big. H1 `clamp(2.5rem, 5vw+1rem, 4.5rem)` @600 · H2 `clamp(2rem, 3.5vw, 3.25rem)` @600 · H3 `1.125rem` @600. Drop `font-black`.
19. **Accent discipline.** Green, cyan and amber all appear as ambient background wash. When every surface is tinted, the accent stops meaning "this is the ALITA thing." Restrict accents to: the product's kicker dot, its wordmark, its chart data, its link hover.
20. **Drop `01 / 02 / 03` eyebrow scaffolding** — explicitly listed in your own `DESIGN.md` anti-patterns.
21. **One smooth-scroll system.** `index.css:3` has `scroll-behavior: smooth` *and* Lenis is active (duration 1.1). Anchors get both. Drop the native rule; reduce Lenis to ~0.8.
22. **Accessibility fixes that affect comprehension:** FAQ nests `<h3>` *and* the answer panel inside `<button>` (screen readers announce the whole Q+A as one control name; links in answers can never be clicked) — use `<h3><button>` + sibling panel. Orbit nodes have DOM order ≠ visual order, so tab focus jumps around the screen. Product panel text sits on photos with only a gradient scrim — contrast likely fails AA over the light regions of the IRIS photo. `.product-story-explore` is under the 44px touch target the site's own `pointer: coarse` rule tries to enforce.
23. **Add Open Graph / Twitter tags + a 1200×630 card.** Every link shared in Slack or LinkedIn currently renders as a bare URL. Update `<meta description>` to lead with services positioning.

---

## Copy rewrite pack

### Hero
| | |
|---|---|
| Eyebrow — now | `Aequitas AI` (duplicates the logo 40px above) |
| Eyebrow — new | `AI software development` *(or drop entirely)* |
| H1 — now | AI that leaves the demo and gets to work. |
| **H1 — recommended** | **Keep it.** Both reviews rated it the best headline on the site. Fix positioning in the sub, not the H1. |
| H1 — alternative | We build the AI systems companies actually run. |
| Sub — now | Production AI agents for backlog, quality, and casework, already running inside real teams. |
| **Sub — new** | **We build custom AI systems for companies. Three of them are ours: IRIS clears engineering backlog, ALITA keeps regression suites alive, LISA drafts from the case file. The same team will build the fourth one around your problem.** |
| Primary CTA — now | See what we've built *(scrolls — your primary CTA is a scroll, not a conversion)* |
| **Primary CTA — new** | **Book a call** → `/contact` |
| Secondary CTA | **See what we've built** → `#products` |

⚠️ Drop `"already running inside real teams"` until you can name one. It's your headline claim and it's unsupported — the VP persona mentally downgraded the whole site to marketing by screen three because of it.

### Section headings
| Section | Now | New |
|---|---|---|
| Services *(new, position 2)* | — | `What we build` · **"Bring us the problem. We build the system around it."** · *"Most of our work is custom: agents that live inside a company's own tools, data and approvals."* |
| Products intro | "Three problems. Three systems in orbit." | `Our products` · **"Three systems we built for ourselves, now running for clients."** · *"The clearest proof of what we can build for you is what we've already shipped."* |
| Proof → Work | "Any model. Any cloud. Ready to deploy." | `Selected work` · **"What we've built for other teams."** |
| Principles → Process | "Agentic solution architectures, wrapped around your company." | `How an engagement runs` · **"Four weeks from your problem to something running."** |
| FAQ | "FAQ" | **"Straight answers."** |
| Final CTA | "Have an AI problem worth solving properly?" | **Keep verbatim.** |

### Process steps (replaces `01/02/03`)
| Now | New |
|---|---|
| `01` Wrap around your data | **Scope, week 1** — We sit with your team, map the workflow, the data and the approval boundaries, and tell you honestly whether AI is the right tool. |
| `02` Build company-specific skills | **Build, weeks 2-4** — We stand up a working system on your data, with the integrations and human approval points your process actually requires. |
| `03` Deploy on your stack | **Run, ongoing** — Ships into your cloud or ours, on the model you're allowed to use. You own the code. |

### Product copy
| | Now | New |
|---|---|---|
| IRIS category | One-stop AI for the full SDLC | **Agentic delivery for engineering teams** *(both "one-stop" and "full SDLC" are the over-claiming `PRODUCT.md` forbids)* |
| IRIS tagline | Give every team an AI engineer that can actually finish the work. | **An AI engineer that finishes the ticket, not just the sentence.** |
| IRIS panel | Backlog becomes shipped software. | **Backlog in. Working software out.** |
| ALITA category | Test automation, at a fraction of the cost | **Self-healing test automation** *("a fraction of" what? priced how?)* |
| ALITA tagline | Stop paying engineers to babysit tests. | **Keep verbatim.** Best product line on the site. |
| ALITA panel | Regression coverage that keeps itself alive. | **Your suite survives the redesign.** |
| LISA category | Legal AI built for casework | **Case-bound legal AI** |
| LISA tagline | Give every attorney a research associate that reads the whole case file. | **A research associate that has read every page of the matter.** |
| LISA panel | Case files turn into grounded work product. | **Answers from the case file. Never from the internet.** |

Also: **CouncilGPT is named three times and never explained.** Define it or cut it.

### Nav
| Now | New |
|---|---|
| Products *(anchor)* | **Products ▾** — IRIS · ALITA · LISA |
| — | **What we build** |
| Pricing | **How we work** |
| — | **Work** |
| — | **Company** |
| Contact | **Book a call** *(button, right-aligned)* |

### Footer
| Now | New |
|---|---|
| "A small engineering team building production AI systems…" | **"An AI software company. We build custom AI systems for other companies — and three of our own: IRIS, ALITA and LISA."** |
| `● All systems operational` | *Delete* |

---

## Target information architecture

```
/                                    HOME
├─ Hero — "AI that leaves the demo and gets to work."
│    sub names the custom-build business
│    [Book a call] [See what we've built]
│    ambient: real agent-log readout (no ship, no stars, no moon)
├─ What we build for you             ★ NEW — the missing section
│    · Agents inside your own tools (repos, tickets, APIs, docs)
│    · Document & knowledge systems (extraction, search, drafting)
│    · QA and release automation
│    · Workflow automation for ops teams
│    · Model / cloud migration and AI platform work
│    · Discovery: "is AI even the right tool here?"
├─ Our products (proof of capability)
│    compact 3-up index (~240px), then one panel each at 78svh
│    IRIS → terminal transcript · ALITA → the console · LISA → redacted extraction
├─ Selected work                     ★ NEW — replaces "proof"
│    Situation · What we built · Stack · Outcome · Timeline
├─ How we work — Scope (wk 1) → Build (wks 2-4) → Run (ongoing)
│    one quiet line: "Any model. Any cloud. Your code, your infra."
├─ Who we are                        ★ NEW — 3-4 sentences + faces
├─ FAQ (+ the 3 new questions)
└─ Final CTA — "Have an AI problem worth solving properly?"

/what-we-build      ★ NEW      /work  /work/:slug   ★ NEW
/company            ★ NEW      /privacy /terms /security  ★ NEW (procurement blockers)
/how-we-work        ← replaces /pricing, with real ranges
/products/{iris,alita,lisa}   trimmed 9 → 6 sections, real screenshots
/contact            reframed for custom builds + actually sends
404                 ★ NEW — currently drops to React Router's dev error screen

DELETE: /login  /register  /blog  /blog/:slug
```

---

## Decisions only you can make

The plan forks on these four. Everything above assumes the recommended answer.

1. **Do you have real customers or referenceable work?** This is the single highest-leverage question. It decides whether "Selected work" is three case studies or an honest *"we're early"* panel. Both reviews independently said: **one named customer with a before/after and a number is worth more than every other fix combined.** If the answer is no, say so with confidence — the personas forgave being early, they did not forgive being vague.

2. **Dark or light?** `DESIGN.md` says dark, `theme.jsx` forces light, the hero and product panels ignore both. Recommendation: commit to dark. If leadership wants light, the hero and panels must be re-authored and `DESIGN.md` rewritten. Doing nothing keeps the black-white-black whiplash.

3. **Can you publish price ranges?** If yes, the pricing page becomes your best qualifier. If genuinely not, publish the *pilot* shape instead (duration, deliverable, what happens after) — that still lets a buyer self-qualify.

4. **Keep the ATLAS chat?** The grounded-KB idea is good and the KB is your best writing. But shipping a keyword-matcher as your AI is a real risk on an AI company's homepage. Either wire it to a live model and reskin it as a plain pill, or remove it until you can.

---

## Suggested sequence

**Week 1** — Fix the form (0). Hero + sub rewrite (1). Delete robot, ship, starfield (4). Delete dead files and routes (5). Normalize CTAs (6). Add the 404.
**Week 2** — "What we build for you" section + nav entry (1). Replace proof-section (2). Strip fake metrics (3). Rewrite contact page (14). Fix FAQ #3 + add 3 questions (15).
**Week 3** — `/how-we-work` with ranges (7). `/company` + `/privacy` + `/security` (13). Footer rebuild (16). Move Playwright/SAP/micro-VM facts onto the pages (8).
**Week 4** — Scroll economics (10). Product panel rebuild + mobile collision (11). Screenshots (12). Product page trim (16). Buzzword purge (9).
**Then** — P2 system consistency.

---

## Where the two reviews disagreed

Very little — which is why the diagnosis is trustworthy. Both independently landed on: invisible services business, zero proof, vendor logos misused as client logos, fabricated metrics, adjectives in stat frames, mascot harmful, pricing page prices nothing, contact form excludes custom-build buyers, dead template files, missing team/legal pages, buzzword saturation.

**Only the designer caught:** the infinite spaceship animation, the theme conflict, type-scale drift, the mobile panel collision, the double smooth-scroll, CTA label sprawl, tab-order problems.

**Only the customer caught:** the form not sending, Playwright/SAP missing from the ALITA page, FAQ #3's fake "yes", the "already running inside real teams" claim being load-bearing and unsupported, and that the KB behind the chatbot is better written than the site.

Neither disagreed with the other on any point.
