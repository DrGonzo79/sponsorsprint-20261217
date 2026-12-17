# SponsorSprint

A runnable prototype for turning a small-college athlete's verified evidence into a specific local sponsor pitch, offer, and follow-up cadence. All demo names and metrics are fictional.

## Run

Requires Node **26.15.0** and Python **3.13.18**.

```bash
npm ci
npm run dev
uv sync --frozen --directory api
uv run --directory api uvicorn api.main:app --reload
```

## Verify

```bash
npm run typecheck
npm run test:e2e
npm run build
npm audit --audit-level=high
uv run --directory api pytest
```

The GitHub Pages demo is frontend-only. The Python/FastAPI domain API is tested locally and in CI but is **not publicly deployed**. No paid API, real contact data, automated outreach, or compliance approval is included.

## Source

Derived analysis of IdeaBrowser's free Idea of the Day for 2026-12-17. See [research notes](research/notes.md), [product plan](docs/PRODUCT.md), [Office Hours](docs/OFFICE_HOURS.md), and [CEO review](docs/CEO_REVIEW.md).
