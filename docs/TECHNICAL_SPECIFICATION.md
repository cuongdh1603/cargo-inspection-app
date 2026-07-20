# Technical Specification — ULD SafeFlow Demo

## 1. Architecture

The app is a frontend-only simulation.

```text
React UI
  ├── Router
  ├── Global demo store
  ├── Mock repositories
  ├── Mock upload service
  ├── Mock AI service
  ├── Local persistence
  └── Timer/event orchestration
```

## 2. Recommended libraries

```json
{
  "dependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest",
    "react": "latest",
    "react-dom": "latest",
    "react-router-dom": "latest",
    "primereact": "latest",
    "primeicons": "latest",
    "primeflex": "latest",
    "zustand": "latest",
    "zod": "latest",
    "date-fns": "latest",
    "uuid": "latest"
  }
}
```

Use versions compatible with the selected Node.js version. Do not blindly use `latest` in the final committed package file.

## 3. TypeScript domain types

```ts
export type FlightStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'READY_FOR_COMPLETION'
  | 'COMPLETED'
  | 'BLOCKED';

export type InspectionStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'UPLOADING'
  | 'AI_REVIEW'
  | 'RETAKE_REQUIRED'
  | 'MANUAL_REVIEW_REQUIRED'
  | 'REWORK_REQUIRED'
  | 'PASS'
  | 'UNSERVICEABLE';

export type UploadStatus =
  | 'LOCAL'
  | 'QUEUED'
  | 'UPLOADING'
  | 'UPLOADED'
  | 'FAILED';

export type AiResult =
  | 'PENDING'
  | 'PASS'
  | 'RETAKE_REQUIRED'
  | 'MANUAL_REVIEW_REQUIRED'
  | 'REWORK_REQUIRED';

export interface Flight {
  id: string;
  flightNumber: string;
  flightDate: string;
  origin: string;
  destination: string;
  aircraftType: string;
  departureTime: string;
  status: FlightStatus;
  assignedUldIds: string[];
}

export interface Uld {
  id: string;
  code: string;
  type: string;
  ownerCode: string;
  flightId: string;
  inspectionId: string;
}

export interface ChecklistAnswer {
  itemCode: string;
  result: 'PASS' | 'ISSUE' | 'NOT_APPLICABLE' | null;
  note?: string;
}

export interface PhotoEvidence {
  id: string;
  inspectionId: string;
  photoType: string;
  previewUrl: string;
  source: 'CAMERA' | 'UPLOAD' | 'SAMPLE';
  uploadStatus: UploadStatus;
  uploadProgress: number;
  aiResult: AiResult;
  aiConfidence?: number;
  supersedesPhotoId?: string;
  createdAt: string;
}

export interface AiFinding {
  id: string;
  photoId: string;
  code: string;
  title: string;
  description: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  confidence: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  recommendedAction: string;
  resolved: boolean;
}

export interface Inspection {
  id: string;
  flightId: string;
  uldId: string;
  status: InspectionStatus;
  currentStep: number;
  identityConfirmed: boolean;
  checklist: ChecklistAnswer[];
  photoIds: string[];
  findingIds: string[];
  finalDecision?: 'PASS' | 'UNSERVICEABLE';
}
```

## 4. Global store

Use Zustand with these slices:

- `flightSlice`
- `uldSlice`
- `inspectionSlice`
- `photoSlice`
- `aiSlice`
- `demoControlSlice`
- `notificationSlice`

Required actions:

- `selectFlight`
- `confirmUldIdentity`
- `answerChecklistItem`
- `addPhoto`
- `removePhoto`
- `replacePhoto`
- `startUpload`
- `retryUpload`
- `startAiAnalysis`
- `applyAiResult`
- `submitSupervisorDecision`
- `completeInspection`
- `completeFlight`
- `resetDemo`

## 5. Mock upload service

Create a promise-based service.

Behavior:

- Emits progress every 150–300 ms.
- Supports independent uploads.
- Supports a forced network failure scenario.
- Uses an idempotent job ID.
- On retry, keeps the same photo ID.

Suggested API:

```ts
uploadPhoto(
  photo: PhotoEvidence,
  options: {
    shouldFail: boolean;
    onProgress: (progress: number) => void;
  }
): Promise<{ storageKey: string }>;
```

## 6. Mock AI service

Suggested API:

```ts
analyzePhoto(
  photo: PhotoEvidence,
  scenario: DemoScenario
): Promise<AiAnalysisResponse>;
```

Supported scenarios:

- `AUTO_PASS`
- `BLURRY_RETAKE`
- `LOW_CONFIDENCE`
- `LOCK_NOT_ENGAGED`
- `NETWORK_FAILURE`

AI response should include:

- Result.
- Confidence.
- Optional finding.
- Optional bounding box.
- Beginner explanation.
- Recommended action.

## 7. State transition rules

### Photo

```text
LOCAL
→ QUEUED
→ UPLOADING
→ UPLOADED
→ AI PENDING
→ AI FINAL RESULT
```

Upload failure:

```text
UPLOADING → FAILED → QUEUED → UPLOADING
```

### Inspection

```text
NOT_STARTED
→ IN_PROGRESS
→ UPLOADING
→ AI_REVIEW
→ PASS
```

Alternative paths:

```text
AI_REVIEW → RETAKE_REQUIRED → IN_PROGRESS
AI_REVIEW → MANUAL_REVIEW_REQUIRED → PASS or REWORK_REQUIRED or UNSERVICEABLE
AI_REVIEW → REWORK_REQUIRED → IN_PROGRESS
```

## 8. Derived selectors

Implement selectors instead of duplicating status logic:

- `getFlightProgress(flightId)`
- `getInspectionMissingChecklistItems(inspectionId)`
- `getInspectionMissingPhotoTypes(inspectionId)`
- `getInspectionPendingJobs(inspectionId)`
- `getInspectionOpenFindings(inspectionId)`
- `canCompleteInspection(inspectionId)`
- `canCompleteFlight(flightId)`

## 9. Persistence

Persist only serializable data.

Do not persist object URLs created by `URL.createObjectURL` without handling restoration.

For the demo, sample images may use static files under `public/demo-images`.

Persist:

- Flights.
- ULDs.
- Inspections.
- Checklist answers.
- Simulated photo metadata.
- Findings.
- User progress.

## 10. Error handling

- Use PrimeReact Toast for transient messages.
- Use inline error messages for actionable failures.
- Do not hide failed jobs.
- Ensure asynchronous timers are cleaned up on reset and unmount.
- Prevent duplicate AI processing for the same photo.

## 11. Testing

Minimum tests:

- Inspection cannot complete with missing photos.
- Upload retry changes FAILED to UPLOADED.
- Retake replaces an old photo but preserves history.
- Manual approval changes inspection to PASS.
- Rework blocks completion.
- Flight completes only after all ULD inspections are final.
