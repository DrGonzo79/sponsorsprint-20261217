# CEO Review: SponsorSprint

Generated 2026-12-17 · Mode: **scope reduction** for a one-day public prototype

## Nuclear scope challenge

The pitch generator alone is a feature that Direct NIL, Athlon, or SA Score can copy in a quarter. The plan only deserves to exist if it tests the harder loop: **athlete evidence → local fit → specific ask → sent outreach → response outcome**. We therefore cut marketplace, payments, scraping, authentication, school administration, and real AI calls. We keep one complete, inspectable loop.

`generic media kit → SponsorSprint guided pack → observed send/reply data → regional target graph`

## Alternatives

1. **Static template generator (S/Low):** fastest, but proves almost nothing beyond formatting.
2. **Guided pitch studio (M/Medium, selected):** validates inputs, scores fit, produces a pitch and cadence, and lets the user mark a step sent.
3. **Two-sided marketplace (XL/High):** best 12-month architecture only after regional liquidity and consent are proven.

## Review findings

### 1. Architecture
Use one deterministic domain engine shared conceptually between browser fixtures and FastAPI. No paid model or hidden network dependency. Frontend demo falls back to local calculation because GitHub Pages cannot host Python.

### 2. Error and rescue map
- Missing/short fields → named validation message beside the form; generation blocked.
- Unsupported audience number → bounded numeric validation; no invented metrics.
- Backend unavailable → frontend demo remains explicit local simulation, never claims a server result.
- Duplicate submit → generation button disables during the loading transition.

### 3. Security and threat model
Treat all fields as untrusted text. No HTML interpolation, persistence, contact scraping, secrets, or external AI. Cap lengths and clamp numeric inputs. Demo business contacts are fictional.

### 4. Data flow and edge cases
Input → validation → deterministic fit/offer calculation → rendered pack → local follow-up state. Cover nil/empty, wrong numeric range, long text, and repeat generation. Navigation-away loses demo state by design and is labeled.

### 5. Code quality
Keep the scoring engine pure and typed. Keep page orchestration separate from fixtures. Avoid a generic “platform” abstraction.

### 6. Tests
Python integration tests cover valid, invalid, and low-fit cases. Playwright covers generation, validation, follow-up state, and 390px overflow. Typecheck and production export are required.

### 7. Observability
Prototype has no telemetry. A production pilot needs events for pack_started, pack_generated, pitch_copied, outreach_marked_sent, reply_recorded, and deal_value; alert on generation error rate and zero-send cohorts.

### 8. Database and state
No database in demo. Production tables: athletes, evidence_items, businesses, fit_assessments, pitch_versions, outreach_events, responses, compliance_reviews. Store consent and provenance with every claim.

### 9. API contract
`POST /api/v1/pitches/generate` returns normalized profile, fit score/reasons, ask, subject, body, and follow-up steps. Validation errors use HTTP 422. Version before adding model-driven generation.

### 10. Performance and scale
Deterministic generation is O(1). At 10x, business lookup quality—not compute—is the bottleneck. At 100x, partition target discovery by geography and cache verified public facts with expiry/provenance.

### 11. Design and UX
The athlete must see fit and ask before prose. Show fictional/demo labels, empty/loading/error/success states, keyboard focus, touch targets, and a clear “mark sent” interaction. Do not imply compliance approval.

## Decision summary

- **Strongest challenges:** weak direct demand proof; zero-search distribution; copyable generation feature.
- **Accepted:** one pitch-pack workflow, local demo fixtures, deterministic backend, send-state tracking, validation.
- **Deferred:** auth, real business discovery, AI provider, PDF export, school dashboard, payments, CRM integrations.
- **Not in scope:** scraping private contacts, automated outreach, compliance advice, public backend hosting.

