# User Flow — ULD SafeFlow Demo

## 1. Primary trainee flow

```text
Welcome
→ Learn what a ULD is
→ Start demo
→ Select flight
→ Review assigned ULD list
→ Select or scan ULD
→ Confirm ULD identity
→ Complete inspection checklist
→ Capture required photos
→ Submit evidence
→ Background upload
→ AI simulation
   ├── PASS
   ├── RETAKE_REQUIRED
   ├── MANUAL_REVIEW_REQUIRED
   └── REWORK_REQUIRED
→ Resolve outstanding items
→ Complete ULD inspection
→ Continue with next ULD
→ Complete flight
→ View final report
```

## 2. PASS scenario

```text
Capture all required photos
→ Upload succeeds
→ AI returns PASS for all photos
→ ULD status becomes PASS
→ User confirms completion
```

Expected learning point: a ULD is cleared only after all evidence and checklist items are complete.

## 3. Retake scenario

```text
Capture lock photo
→ Local check accepts image
→ AI finds image too blurry
→ Status becomes RETAKE_REQUIRED
→ App explains why the image cannot be evaluated
→ User retakes only the lock photo
→ AI returns PASS
```

Expected learning point: an unclear image is not evidence that the ULD is safe or unsafe.

## 4. Manual review scenario

```text
Capture all photos
→ AI confidence is low on one photo
→ Inspection becomes MANUAL_REVIEW_REQUIRED
→ Supervisor opens review page
→ Supervisor reviews all related evidence
→ Supervisor approves PASS or requests retake
```

Expected learning point: AI supports human decision-making but does not replace accountable review.

## 5. Rework scenario

```text
AI detects a simulated unengaged locking point
→ ULD becomes REWORK_REQUIRED
→ App blocks final clearance for this ULD
→ User confirms that the locking point was corrected
→ User captures an after-correction photo
→ Replacement image is analyzed
→ ULD becomes PASS
```

Expected learning point: the app must track corrective action and reinspection, not simply overwrite the original evidence.

## 6. Unserviceable scenario

```text
Supervisor reviews a severe simulated issue
→ Supervisor selects Mark Unserviceable
→ ULD receives final status UNSERVICEABLE
→ Flight overview shows that the ULD cannot be cleared
→ Demo optionally assigns a replacement ULD
```

Expected learning point: completing an inspection does not always mean passing the ULD.

## 7. Network failure scenario

```text
User captures photos
→ Upload fails for one image
→ Other images continue processing
→ Failed item displays Retry
→ User retries
→ Upload and AI review complete
```

Expected learning point: independent asynchronous jobs prevent one network error from losing the entire inspection.

## 8. Navigation guard rules

- Do not allow ULD completion while required evidence is missing.
- Warn before leaving an inspection with unsaved local images.
- Keep completed inspections read-only unless the demo is reset.
- Allow navigation to another ULD while background jobs continue.
