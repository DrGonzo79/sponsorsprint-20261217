# Architecture

```text
Next.js static UI ── local typed fixture ── deterministic pitch engine
      │
      └─ production contract: POST /api/v1/pitches/generate
                              │
                         FastAPI validation
                              │
                    deterministic score + offer
```

GitHub Pages serves only the exported frontend. The demo performs the same deterministic calculation locally so it remains interactive without pretending the FastAPI service is deployed. FastAPI is runnable in source, tests, and Docker. A production service would add a database and constrained model adapter behind the versioned API.

