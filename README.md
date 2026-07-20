# ULD SafeFlow Demo

**ULD SafeFlow Demo** is a desktop-first responsive web application built with React that provides an educational simulation that demonstrates how an airline cargo team may inspect, photograph, submit, review, and approve Unit Load Devices (ULDs) before loading them onto an aircraft.

This project is intentionally designed as a demo for beginners. It does not implement real airline operational rules and must not be used as a production safety system.

## Primary goals

- Explain what a ULD is and why inspection matters.
- Simulate selecting a flight and its assigned ULDs.
- Guide the user through a browser-based inspection workspace for capturing, uploading, and reviewing evidence photos.
- Simulate asynchronous upload and AI analysis.
- Demonstrate PASS, RETAKE, MANUAL REVIEW, and REWORK outcomes.
- Demonstrate supervisor review and final flight completion.

## Stack

- React 18 + TypeScript + Vite
- PrimeReact, PrimeIcons, PrimeFlex
- React Router
- Zustand (global state, persisted to `localStorage`)
- Zod-ready domain types
- No backend — everything is simulated client-side

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`). The app works after a full page refresh — all demo progress is persisted to `localStorage` under the key `uld-safeflow-demo`.

Other scripts:

```bash
npm run build      # type-check and production build
npm run preview    # preview the production build
npm test           # run the vitest suite once
npm run test:watch # run vitest in watch mode
```

## Demo walkthrough

1. **Welcome** (`/`) — read the introduction, then **Start demo**.
2. **Flights** (`/flights`) — pick a sample flight (e.g. `VN215`).
3. **Flight overview** (`/flights/:flightId`) — open one of its assigned ULDs.
4. **Inspection workspace** (`/flights/:flightId/uld/:uldId`) — step through:
   - **Identify** — confirm the ULD matches the flight.
   - **Checklist** — answer the six guided checklist items.
   - **Evidence** — capture all six required photos using your webcam, an uploaded file, drag-and-drop, or the bundled **sample image** button.
   - **Analysis** — watch each photo move through upload and AI review; resolve any retake, manual review, or rework outcome.
   - **Complete** — review the summary and complete the inspection.
5. **Supervisor** (`/supervisor`) — review any ULD sent to manual review or rework, and approve, request another photo, require rework, or mark it unserviceable.
6. **Report** (`/report/:flightId`) — see the flight-level summary, timeline, and export the demo data as JSON.
7. **Learning center** (`/learn`) — background reading on ULDs, locks/restraints, and the retake/review/rework distinction.

### Demo controls

The **Demo controls** button in the top bar opens a drawer where you can choose the outcome of the **next submitted photo**:

- Automatic pass
- Blurry image (retake required)
- Low AI confidence (sent to supervisor)
- Lock not engaged (rework required)
- Network upload failure (retry required)

The choice is consumed by the next photo you submit and then resets to Automatic pass, so you can mix outcomes across a single inspection.

### Reset

The **Reset** button in the top bar clears the entire demo back to the sample data. Individual inspections and flights can also be reset from the demo control actions surfaced in their respective pages.

## Project structure

```text
src/
  types/        Domain types (Flight, Uld, Inspection, PhotoEvidence, AiFinding, ...)
  data/         Seed flights, ULDs, checklist template, required photo types, scenarios
  services/     Mock upload service, mock AI service, local quality check simulation
  store/        Zustand store (slices), derived selectors, status-derivation helpers
  components/   Reusable layout, common, flight, ULD, inspection, and supervisor components
  pages/        Top-level routed pages, including the ULD inspection step components
  tests/        Vitest unit tests for selectors and store orchestration
public/
  demo-images/  Bundled sample evidence photos (SVG) used by "Use sample image"
```

## Testing

`npm test` runs the Vitest suite, covering:

- An inspection cannot be completed while required photos are missing.
- A failed upload retried through `retryUpload` moves from `FAILED` to `UPLOADED`.
- Capturing a replacement photo supersedes the old one while preserving it in history.
- A supervisor's manual-review approval moves the inspection to `PASS`.
- A rework finding blocks inspection completion until resolved.
- A flight can only be completed once every assigned ULD has a final decision.

## Notes on scope

This is an educational simulation:

- No real computer vision or AI runs — outcomes are scripted via the demo controls.
- No real dangerous-goods, weight-and-balance, or structural-damage rules are modeled.
- No backend or authentication is involved; all state lives in the browser.
