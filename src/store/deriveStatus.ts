import { requiredPhotoTypes } from '../data/photoTypes';
import type { Flight, Inspection, InspectionStatus, PhotoEvidence, Uld } from '../types/domain';

export function getCurrentPhotos(inspectionId: string, photos: PhotoEvidence[]): PhotoEvidence[] {
  return photos.filter((p) => p.inspectionId === inspectionId && !p.isSuperseded);
}

/**
 * Recomputes an inspection's status from its checklist and current (non-superseded)
 * photos. Locked/terminal inspections (finalDecision already set) are left untouched.
 */
export function deriveInspectionStatus(
  inspection: Inspection,
  photos: PhotoEvidence[],
): InspectionStatus {
  if (inspection.finalDecision) {
    return inspection.status;
  }
  if (!inspection.identityConfirmed) {
    return 'NOT_STARTED';
  }

  const current = getCurrentPhotos(inspection.id, photos);

  if (current.some((p) => p.uploadStatus === 'QUEUED' || p.uploadStatus === 'UPLOADING')) {
    return 'UPLOADING';
  }
  if (current.some((p) => p.uploadStatus === 'UPLOADED' && p.aiResult === 'PENDING')) {
    return 'AI_REVIEW';
  }
  if (current.some((p) => p.aiResult === 'REWORK_REQUIRED')) {
    return 'REWORK_REQUIRED';
  }
  if (current.some((p) => p.aiResult === 'MANUAL_REVIEW_REQUIRED')) {
    return 'MANUAL_REVIEW_REQUIRED';
  }
  if (current.some((p) => p.aiResult === 'RETAKE_REQUIRED')) {
    return 'RETAKE_REQUIRED';
  }

  const missingChecklist = inspection.checklist.some((c) => c.result === null);
  const missingPhotos = requiredPhotoTypes.some(
    (rt) => !current.some((p) => p.photoType === rt.code),
  );
  const hasFailedUpload = current.some((p) => p.uploadStatus === 'FAILED');

  if (
    !missingChecklist &&
    !missingPhotos &&
    !hasFailedUpload &&
    current.length > 0 &&
    current.every((p) => p.aiResult === 'PASS')
  ) {
    return 'PASS';
  }

  return 'IN_PROGRESS';
}

export function deriveFlightStatus(flight: Flight, ulds: Uld[], inspections: Inspection[]): Flight['status'] {
  if (flight.status === 'COMPLETED') {
    return 'COMPLETED';
  }

  const assigned = ulds.filter((u) => flight.assignedUldIds.includes(u.id));
  const relatedInspections = assigned
    .map((u) => inspections.find((i) => i.id === u.inspectionId))
    .filter((i): i is Inspection => Boolean(i));

  const allFinal =
    relatedInspections.length > 0 && relatedInspections.every((i) => Boolean(i.finalDecision));
  if (allFinal) {
    return 'READY_FOR_COMPLETION';
  }

  const anyStarted = relatedInspections.some((i) => i.status !== 'NOT_STARTED');
  return anyStarted ? 'IN_PROGRESS' : flight.status === 'BLOCKED' ? 'BLOCKED' : 'OPEN';
}
