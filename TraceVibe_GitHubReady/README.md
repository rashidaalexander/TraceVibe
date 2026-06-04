# TraceVibe

**See what your browser says before you say anything.**

TraceVibe is a dark, interactive browser privacy learning lab built with React, TypeScript, and Vite. It teaches browser fingerprinting and privacy exposure through visual lessons, local-only scans, beginner-friendly explanations, and multilingual docs.

It is inspired by the structure of modern learning repositories: polished website, clear stages, interactive labs, visual explanations, and a fast install path. It is not a stealth browser, bot bypass tool, or surveillance product.

## Why it exists

Most people do not understand how much context a normal browser exposes: canvas rendering, WebGL/GPU details, timezone, language order, platform, CPU hints, memory hints, and permission surfaces. TraceVibe turns those signals into a simple exposure report and teaches what each signal means.

## Features

- Dark polished landing page
- Interactive browser exposure scan
- Local-only fingerprint surface collection
- Risk score and plain-English explanations
- English and French UI toggle
- Learning path staged like a course
- PWA manifest
- JSON report schema
- Unit tests
- GitHub Actions CI
- Clean TypeScript codebase

## Quick start

```bash
npm install
npm run dev
```

Open the local Vite URL.

## Test

```bash
npm test
npm run build
```

## Learning path

| Stage | Lesson | Outcome |
|---|---|---|
| 1 | Read the Surface | Understand what browsers reveal by default |
| 2 | Run the Lab | Generate a local exposure card |
| 3 | Harden the Setup | Learn simple defensive privacy habits |

## What TraceVibe does not do

- It does not scan a full phone or laptop.
- It does not bypass bot detection.
- It does not collect personal data.
- It does not upload fingerprint data to a server.
- It does not promise anonymity.

## Repository structure

```text
TraceVibe/
  README.md
  package.json
  src/
    lib/fingerprint.ts
    main.tsx
    styles/app.css
  docs/
    en/
    fr/
  lessons/
    stage-1/
    stage-2/
    stage-3/
  schemas/
    trace-report.schema.json
  public/
    manifest.webmanifest
    diagrams/icon.svg
  .github/workflows/ci.yml
```

## Positioning

TraceVibe is for learners, privacy-conscious users, students, and junior security practitioners who want to understand browser exposure without drowning in theory.

It is meant to feel like a product, a course, and a portfolio piece at the same time.

## License

MIT
