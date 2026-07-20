# Mock Data and Scenarios — ULD SafeFlow Demo

## 1. Flights

```ts
export const flights = [
  {
    id: 'flight-vn215-20260716',
    flightNumber: 'VN215',
    flightDate: '2026-07-16',
    origin: 'HAN',
    destination: 'SGN',
    aircraftType: 'Airbus A321',
    departureTime: '14:30',
    status: 'OPEN',
    assignedUldIds: ['uld-ake12345vn', 'uld-ake67890vn', 'uld-dpe23011vn']
  },
  {
    id: 'flight-vj128-20260716',
    flightNumber: 'VJ128',
    flightDate: '2026-07-16',
    origin: 'DAD',
    destination: 'ICN',
    aircraftType: 'Airbus A330',
    departureTime: '18:10',
    status: 'OPEN',
    assignedUldIds: ['uld-aap55120vj', 'uld-ake44029vj']
  }
];
```

## 2. ULDs

```ts
export const ulds = [
  {
    id: 'uld-ake12345vn',
    code: 'AKE12345VN',
    type: 'AKE Container',
    ownerCode: 'VN',
    flightId: 'flight-vn215-20260716',
    inspectionId: 'inspection-001'
  },
  {
    id: 'uld-ake67890vn',
    code: 'AKE67890VN',
    type: 'AKE Container',
    ownerCode: 'VN',
    flightId: 'flight-vn215-20260716',
    inspectionId: 'inspection-002'
  },
  {
    id: 'uld-dpe23011vn',
    code: 'DPE23011VN',
    type: 'DPE Container',
    ownerCode: 'VN',
    flightId: 'flight-vn215-20260716',
    inspectionId: 'inspection-003'
  }
];
```

## 3. Required photo types

```ts
export const requiredPhotoTypes = [
  {
    code: 'FRONT_FULL',
    title: 'Full front view',
    instruction: 'Keep the entire front face of the ULD inside the guide frame.'
  },
  {
    code: 'IDENTIFICATION_PLATE',
    title: 'Identification plate',
    instruction: 'Move close enough so that the ULD code is readable.'
  },
  {
    code: 'DOOR_AND_LOCKS',
    title: 'Door and locking points',
    instruction: 'Show all visible locking points and the closed door or curtain.'
  },
  {
    code: 'LEFT_SIDE',
    title: 'Left side',
    instruction: 'Capture the full side panel and lower edge.'
  },
  {
    code: 'RIGHT_SIDE',
    title: 'Right side',
    instruction: 'Capture the full side panel and lower edge.'
  },
  {
    code: 'RESTRAINT_DETAIL',
    title: 'Restraint detail',
    instruction: 'Capture the net, strap, hook, or restraint attachment clearly.'
  }
];
```

## 4. Checklist

```ts
export const checklistTemplate = [
  {
    code: 'IDENTIFICATION_READABLE',
    title: 'Identification is readable',
    explanation: 'The ULD code must be visible so that the evidence is linked to the correct unit.'
  },
  {
    code: 'PANELS_VISUALLY_OK',
    title: 'No obvious major panel damage',
    explanation: 'Look for visible holes, severe deformation, or sharp protruding parts.'
  },
  {
    code: 'DOOR_CLOSED',
    title: 'Door or curtain is properly closed',
    explanation: 'The opening must be secured before the ULD can move to the next stage.'
  },
  {
    code: 'LOCKS_ENGAGED',
    title: 'Locking points are engaged',
    explanation: 'Each visible locking point should appear present and fully engaged.'
  },
  {
    code: 'RESTRAINT_ATTACHED',
    title: 'Net or restraint is attached',
    explanation: 'The restraint equipment should not appear loose or disconnected.'
  },
  {
    code: 'NO_LEAK_OR_LOOSE_CARGO',
    title: 'No visible leak or loose cargo',
    explanation: 'Visible leakage or unsecured cargo requires additional attention.'
  }
];
```

## 5. Demo scenarios

### Scenario A — Smooth pass

- All uploads succeed.
- All images pass AI analysis.
- Inspection completes automatically after user confirmation.

### Scenario B — Blurry lock photo

- `DOOR_AND_LOCKS` returns `RETAKE_REQUIRED`.
- Show finding: “The locking points are not clear enough to evaluate.”
- Replacement photo returns PASS.

### Scenario C — Low confidence

- `RESTRAINT_DETAIL` returns `MANUAL_REVIEW_REQUIRED`.
- Supervisor approves it as PASS.

### Scenario D — Lock not engaged

- `DOOR_AND_LOCKS` returns `REWORK_REQUIRED`.
- Bounding box highlights a simulated lock.
- User marks correction complete and submits a replacement photo.
- Replacement returns PASS.

### Scenario E — Network failure

- First upload attempt fails at approximately 60%.
- Retry succeeds.

### Scenario F — Unserviceable

- Supervisor marks a simulated severe panel issue as UNSERVICEABLE.
- Flight can be completed only after the demo marks the ULD removed or assigns a replacement.
