# Product Requirements — ULD SafeFlow Demo

## 1. Product overview

ULD SafeFlow Demo is a desktop-first responsive React web application that simulates the operational flow used to inspect Unit Load Devices before loading them onto an aircraft.

The application is educational. It helps beginners understand the relationship between flights, ULDs, visual inspection, evidence photos, AI-assisted review, corrective action, supervisor approval, and final clearance.

## 2. Target users

- New cargo operation employees.
- Airline or ground-handling trainees.
- Product stakeholders learning about ULD workflows.
- Developers demonstrating an aviation safety concept.

## 3. Out of scope

- Real airline integrations.
- Real AI computer vision.
- Real dangerous goods validation.
- Real aircraft weight and balance calculation.
- Real ULD structural damage limits.
- Real regulatory certification.
- Authentication against enterprise systems.

## 4. Core entities

### Flight

- ID
- Flight number
- Date
- Origin
- Destination
- Aircraft type
- Departure time
- Inspection progress
- Status

### ULD

- ID
- ULD code
- ULD type
- Owner code
- Assigned flight
- Inspection status
- Required photo count
- Current issue count

### Inspection

- ID
- Flight ID
- ULD ID
- Checklist answers
- Photos
- AI findings
- Human review decision
- Final status

### Photo evidence

- ID
- Photo type
- Preview URL
- Source: camera or upload
- Upload status
- AI status
- AI result
- Timestamp

## 5. Main status model

### Flight status

- `OPEN`
- `IN_PROGRESS`
- `READY_FOR_COMPLETION`
- `COMPLETED`
- `BLOCKED`

### ULD inspection status

- `NOT_STARTED`
- `IN_PROGRESS`
- `UPLOADING`
- `AI_REVIEW`
- `RETAKE_REQUIRED`
- `MANUAL_REVIEW_REQUIRED`
- `REWORK_REQUIRED`
- `PASS`
- `UNSERVICEABLE`

### Photo upload status

- `LOCAL`
- `QUEUED`
- `UPLOADING`
- `UPLOADED`
- `FAILED`

### AI result

- `PENDING`
- `PASS`
- `RETAKE_REQUIRED`
- `MANUAL_REVIEW_REQUIRED`
- `REWORK_REQUIRED`

## 6. Functional requirements

### FR-01 — Welcome and learning introduction

The app must show:

- A simple explanation of ULD.
- The purpose of inspection.
- The four simulated stages: Identify, Inspect, Analyze, Clear.
- A button to start the demo.

### FR-02 — Flight selection

The user can:

- Select a mock flight from a list.
- Search by flight number.
- Simulate scanning a flight barcode.
- View route, aircraft type, departure time, and ULD progress.

### FR-03 — Flight overview

The screen must show:

- Total assigned ULDs.
- Passed ULDs.
- ULDs awaiting review.
- Blocked ULDs.
- Cards for each assigned ULD.

### FR-04 — ULD identification

The user can:

- Select an assigned ULD.
- Simulate scanning its code.
- View ULD type and owner code.
- Confirm that the selected ULD belongs to the flight.

### FR-05 — Guided checklist

The demo checklist should include:

1. Identification plate is readable.
2. Outer panels have no visible major damage.
3. Door or curtain is properly closed.
4. Locking points are present and engaged.
5. Net or restraint equipment is correctly attached.
6. No visible leakage or loose cargo.

Each item supports:

- Pass
- Issue found
- Not applicable
- Optional note

### FR-06 — Guided photo capture

The app must request a fixed set of demo photos:

- Full front view
- ULD identification plate
- Door and locking points
- Left side
- Right side
- Restraint or net detail

The user can:

- Capture from a browser webcam when permission and hardware are available.
- Upload one or more images from the computer.
- Drag and drop image files into the evidence area.
- Use a bundled sample image for a guided demo.
- Preview, delete, replace, or recapture an image.

### FR-07 — Local quality simulation

After selecting an image, the app simulates:

- Checking blur.
- Checking brightness.
- Checking whether the target is visible.
- Compressing the image.

A configurable mock result determines whether the image is accepted locally.

### FR-08 — Asynchronous upload

Each photo must independently move through:

`QUEUED → UPLOADING → UPLOADED → AI_REVIEW`

The UI must remain usable while photos are processed.

A failed upload must support retry.

### FR-09 — AI simulation

The demo supports four outcomes:

#### PASS

No issue is detected.

#### RETAKE_REQUIRED

The photo is too blurry, dark, overexposed, or incomplete.

#### MANUAL_REVIEW_REQUIRED

AI confidence is insufficient. The inspection waits for supervisor review.

#### REWORK_REQUIRED

A simulated operational issue is detected, such as a locking point not fully engaged.

### FR-10 — Finding visualization

For an AI issue, show:

- Finding title.
- Short beginner-friendly explanation.
- Severity.
- Confidence percentage.
- Highlighted region overlay on the image.
- Recommended next action.

### FR-11 — Corrective action

For `REWORK_REQUIRED`, the user must:

- Read the suggested action.
- Mark the physical correction as completed.
- Capture a replacement photo.
- Resubmit only the affected photo.

The old photo remains visible in inspection history.

### FR-12 — Supervisor review

A desktop-friendly supervisor page must show pending cases.

The supervisor can choose:

- Approve as PASS.
- Request another photo.
- Require rework.
- Mark ULD unserviceable.

A reason is required for every decision.

### FR-13 — ULD completion

An inspection can be completed only when:

- All checklist items are answered.
- All required photos exist.
- No upload is pending or failed.
- No AI task is pending.
- No retake or rework item remains open.
- Final ULD status is PASS or UNSERVICEABLE.

### FR-14 — Flight completion

The flight can be completed when every assigned ULD has a final status.

The summary must distinguish:

- Passed ULDs.
- Unserviceable ULDs.
- Replaced or removed ULDs, if included in a scenario.

### FR-15 — Demo reset

The user can reset:

- The current ULD inspection.
- The selected flight.
- The entire demo dataset.

## 7. Educational content

Each page should include a small “Why this matters” panel using beginner-friendly language.

Avoid presenting demo rules as legally binding requirements.

## 8. Non-functional requirements

- Desktop-first web design optimized for 1280 px and wider screens.
- Responsive layout for laptops and large tablets from approximately 768 px width.
- The application may collapse to a single-column layout on narrow screens, but a phone-specific interface is not required.
- Trainee and supervisor experiences must share a consistent web application shell.
- No backend required.
- All state can be simulated locally.
- Application must work after page refresh.
- Accessible button labels and keyboard navigation.
- Clear distinction between operational status and AI result.
