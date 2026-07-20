# Claude Code Implementation Prompt

Build a complete React TypeScript demo application named **ULD SafeFlow Demo**.

Read and follow these files before coding:

- `docs/PRODUCT_REQUIREMENTS.md`
- `docs/USER_FLOW.md`
- `docs/UI_SPECIFICATION.md`
- `docs/TECHNICAL_SPECIFICATION.md`
- `docs/MOCK_DATA_AND_SCENARIOS.md`
- `docs/PROJECT_STRUCTURE.md`

The project is an educational simulation for beginners learning about Unit Load Device inspection in airline cargo operations. It is not a production safety system.

## Technical requirements

- Use React, TypeScript, and Vite.
- Use PrimeReact, PrimeIcons, and PrimeFlex.
- Use React Router.
- Use Zustand for global state.
- Use Zod where runtime validation is useful.
- Do not build a backend.
- Persist demo progress using localStorage or IndexedDB.
- Keep domain state separate from UI components.
- Implement derived selectors for completion rules.
- Build a desktop-first responsive web layout optimized for laptop and desktop browsers.
- Support large tablets and narrow browser windows, but do not create a phone-specific mobile application shell.
- Use strict TypeScript and avoid `any`.

## Required pages

1. Welcome and ULD introduction.
2. Flight list.
3. Flight overview with assigned ULDs.
4. Guided ULD inspection workspace.
5. Supervisor dashboard.
6. Supervisor review detail.
7. Flight report.
8. Learning page.

## Required ULD inspection steps

1. Confirm ULD identity.
2. Complete checklist.
3. Capture all required photos.
4. Upload and AI simulation.
5. Resolve retake, manual review, or rework.
6. Complete inspection.

## Mock asynchronous behavior

Every photo must be processed independently:

```text
LOCAL → QUEUED → UPLOADING → UPLOADED → AI_REVIEW → FINAL_RESULT
```

Implement progress indicators and retry for failed uploads.

## AI demo outcomes

Support the following configurable scenarios:

- Automatic PASS.
- Blurry photo requiring retake.
- Low-confidence result requiring supervisor review.
- Lock not engaged requiring corrective action and reinspection.
- Network failure requiring retry.

The demo control panel must allow choosing the outcome of the next submitted image.

## Important business behavior

- One ULD inspection contains multiple required photos.
- Do not model one photo as one ULD.
- Preserve original evidence when a replacement photo is submitted.
- Do not allow inspection completion while required photos, checklist answers, uploads, AI results, or corrective actions are incomplete.
- Do not allow flight completion until every ULD has a final status.
- Distinguish AI result, upload status, inspection status, and final operational decision.
- Use beginner-friendly explanations throughout the UI.

## UI direction

- Desktop-first operational web interface.
- Dark slate/navy theme.
- Green for PASS.
- Amber for pending/manual review.
- Red for blocking issues.
- Blue for upload and AI processing.
- Use a persistent top header and left navigation sidebar on desktop.
- Use a wide inspection workspace with separate context, evidence, and status areas.
- Use visible icons and text for every status; do not rely on color alone.
- Add small “Why this matters” information panels.

## Code quality

- Create reusable components.
- Keep mock service logic outside React components.
- Clean up timers on reset and unmount.
- Prevent duplicate uploads and duplicate AI jobs.
- Add loading, empty, and error states.
- Include several focused tests for completion rules and state transitions.

## Final deliverables

- Working Vite application.
- All pages and flows described above.
- Mock data and sample images.
- A root README with setup and demo instructions.
- No placeholder TODOs in the primary flow.
