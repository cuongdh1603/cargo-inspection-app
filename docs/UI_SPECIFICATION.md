# UI Specification — ULD SafeFlow Demo

## 1. Design direction

- Desktop-first operational web interface.
- Optimized for laptop and desktop browsers at widths of 1280 px and above.
- Responsive for large tablets and narrow browser windows from approximately 768 px.
- Dark navy/slate background with high-contrast content surfaces.
- Green for passed or safe states.
- Amber for waiting or manual review.
- Red for issues that block clearance.
- Blue for upload and AI processing.
- Clear mouse and keyboard interactions, visible focus states, and accessible controls.
- Beginner-friendly labels with short explanations and contextual learning tips.
- Do not imitate a smartphone frame, mobile browser chrome, dynamic island, or fixed phone bottom action bar.

## 2. Application shell and navigation

Use one consistent responsive web application shell.

### Desktop layout

- Persistent left sidebar for primary navigation.
- Top header for page title, breadcrumbs, current demo role, language, and reset controls.
- Main content area with a maximum readable width where appropriate.
- Optional right-side demo control drawer for selecting mock AI outcomes.

Primary navigation:

- Overview
- Flights
- Current inspection
- Supervisor
- Reports
- Learning center

### Narrow layout

- Collapse the sidebar into a hamburger-controlled drawer.
- Preserve the same routes and information hierarchy.
- Stack multi-column workspaces vertically.
- A phone-specific bottom navigation is not required.

## 3. Pages

### `/`

Welcome and product overview page.

Recommended layout:

- Hero section with app logo, app name, short description, and Start demo button.
- Four-stage process displayed as a horizontal timeline: Identify, Inspect, Analyze, Clear.
- Introductory cards explaining what a ULD is, why inspection matters, and what the demo simulates.
- Demo disclaimer visible above the fold.

### `/flights`

Flight list page.

Recommended layout:

- Page toolbar with search, status filter, date selector, and Simulate scan button.
- KPI summary cards across the top.
- Flight data table or responsive card grid.

Flight fields:

- Flight number.
- Route.
- Aircraft type.
- Departure time.
- ULD progress.
- Pending review count.
- Blocked count.
- Current status.

### `/flights/:flightId`

Flight overview page.

Recommended layout:

- Flight header and operational summary.
- KPI cards for assigned, passed, awaiting review, and blocked ULDs.
- Filterable ULD table or card grid.
- Recent activity panel.
- Complete flight action displayed in the page toolbar or summary panel, not in a mobile sticky footer.

### `/flights/:flightId/uld/:uldId`

ULD inspection workspace.

Use a page-level stepper:

1. Identify
2. Checklist
3. Evidence
4. Analysis
5. Complete

On wide screens, use a three-area workspace:

- Left context rail: flight, ULD identity, step progress, and required evidence list.
- Center work area: active checklist, image capture/upload workspace, or analysis viewer.
- Right status rail: upload jobs, AI outcomes, findings, educational tips, and actions.

On medium screens, collapse the right status rail below the center work area.

### Identify step

- Flight context.
- ULD code.
- Type.
- Owner code.
- Assignment validation result.
- Simulate scan action.
- Confirm identity button.

### Checklist step

Use PrimeReact Accordion, Panel, or DataView components.

Each checklist item contains:

- Title.
- Beginner explanation.
- Segmented control: Pass / Issue / N/A.
- Optional note field.
- Status icon.

Show checklist completion progress in the left context rail.

### Evidence step

Use an evidence capture and upload workspace rather than a phone-style camera viewport.

Main elements:

- Required evidence progress, for example `4 of 6`.
- Selected evidence type and capture instructions.
- Large preview area with an optional framing guide overlay.
- Browser webcam action when supported.
- File picker action.
- Drag-and-drop upload zone.
- Sample image action.
- Thumbnail gallery with evidence type, upload status, AI status, replace, and delete actions.
- A dedicated processing queue panel that remains visible while the user continues working.

The webcam is optional. The complete demo must remain usable using uploaded files and bundled sample images.

### Analysis step

Recommended wide-screen layout:

Left or center:

- Large image viewer.
- Thumbnail strip.
- AI bounding box overlay.

Right:

- Overall inspection status.
- Timeline of background jobs.
- Finding cards.
- Confidence and severity.
- Required action panel.
- Beginner explanation of why the outcome occurred.

### Complete step

- Checklist summary.
- Evidence summary.
- Findings and corrective-action summary.
- Final ULD decision.
- Complete inspection button.
- Link back to the flight overview.

### `/supervisor`

Supervisor dashboard.

Use a desktop dashboard layout with:

- KPI cards.
- Pending review table.
- Rework queue.
- Unserviceable cases.
- Completed today.
- Filters for flight, status, and severity.

### `/supervisor/reviews/:inspectionId`

Review detail page.

Use a two-column desktop layout.

Left:

- Large image viewer.
- Thumbnail strip.
- Zoom controls.
- AI bounding box overlay.

Right:

- Flight and ULD information.
- Checklist.
- AI findings.
- Evidence history.
- Decision form.

Supervisor decisions:

- Approve as PASS.
- Request another photo.
- Require rework.
- Mark ULD unserviceable.

### `/report/:flightId`

Flight report page.

- Flight summary.
- KPI cards.
- ULD result table.
- Inspection timeline.
- Expandable evidence and finding details.
- Demo disclaimer.
- Export JSON button.

### `/learn`

Beginner learning center.

Topics:

- What is a ULD?
- Common ULD types.
- Why locks and restraint matter.
- Difference between retake, review, and rework.
- Role of AI and human review.

Use cards, diagrams, and short definitions rather than long uninterrupted text.

## 4. Reusable components

- `AppShell`
- `TopNavigation`
- `DesktopSidebar`
- `ResponsiveNavigationDrawer`
- `PageHeader`
- `Breadcrumbs`
- `FlightCard`
- `FlightTable`
- `UldCard`
- `UldTable`
- `StatusBadge`
- `InspectionStepper`
- `InspectionContextPanel`
- `ChecklistItem`
- `EvidenceCapturePanel`
- `EvidenceDropZone`
- `PhotoEvidenceCard`
- `AsyncJobCard`
- `ProcessingQueuePanel`
- `AiFindingCard`
- `ImageFindingOverlay`
- `CorrectiveActionPanel`
- `SupervisorDecisionDialog`
- `EducationalTip`
- `DemoScenarioSelector`

## 5. Status presentation

Never use only color. Every status must include text and an icon.

Examples:

- PASS — check circle.
- AI REVIEW — sparkles or loader.
- RETAKE — camera rotate.
- MANUAL REVIEW — user check.
- REWORK — wrench.
- UNSERVICEABLE — ban or shield alert.

Use status badges consistently in tables, cards, the processing queue, and report pages.

## 6. Demo scenario controls

Provide a developer/demo drawer on the right side of the web application. It allows selecting the result of the next submitted image:

- Automatic PASS.
- Blurry image.
- Low AI confidence.
- Lock not engaged.
- Network upload failure.

The drawer must be clearly marked `Demo controls`. It should be collapsible and hidden from the normal trainee flow unless enabled.

## 7. Responsive rules

- At 1280 px and above, show the full sidebar and multi-column inspection workspace.
- Between approximately 768 px and 1279 px, collapse secondary rails and allow panels to stack.
- Below 768 px, preserve core functionality in a single-column responsive web layout, but do not create a separate mobile design system.
- Tables may switch to cards on narrow widths.
- Avoid horizontally scrolling primary workflows where a stacked layout is possible.
