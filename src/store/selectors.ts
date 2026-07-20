import { requiredPhotoTypes } from '../data/photoTypes';
import type { AiFinding, ChecklistAnswer, Inspection, PhotoEvidence, Uld } from '../types/domain';
import { getCurrentPhotos } from './deriveStatus';
import type { AppState } from './types';

export function getInspectionById(state: AppState, inspectionId: string): Inspection | undefined {
  return state.inspections.find((i) => i.id === inspectionId);
}

export function getUldByInspectionId(state: AppState, inspectionId: string): Uld | undefined {
  return state.ulds.find((u) => u.inspectionId === inspectionId);
}

export function getCurrentPhotosForInspection(
  state: AppState,
  inspectionId: string,
): PhotoEvidence[] {
  return getCurrentPhotos(inspectionId, state.photos);
}

export function getAllPhotosForInspection(state: AppState, inspectionId: string): PhotoEvidence[] {
  return state.photos.filter((p) => p.inspectionId === inspectionId);
}

export function getInspectionMissingChecklistItems(
  state: AppState,
  inspectionId: string,
): ChecklistAnswer[] {
  const inspection = getInspectionById(state, inspectionId);
  if (!inspection) return [];
  return inspection.checklist.filter((c) => c.result === null);
}

export function getInspectionMissingPhotoTypes(state: AppState, inspectionId: string): string[] {
  const current = getCurrentPhotosForInspection(state, inspectionId);
  return requiredPhotoTypes
    .filter((rt) => !current.some((p) => p.photoType === rt.code))
    .map((rt) => rt.code);
}

export function getInspectionPendingJobs(state: AppState, inspectionId: string): PhotoEvidence[] {
  const current = getCurrentPhotosForInspection(state, inspectionId);
  return current.filter(
    (p) =>
      p.uploadStatus === 'QUEUED' ||
      p.uploadStatus === 'UPLOADING' ||
      (p.uploadStatus === 'UPLOADED' && p.aiResult === 'PENDING'),
  );
}

export function getInspectionFailedUploads(state: AppState, inspectionId: string): PhotoEvidence[] {
  const current = getCurrentPhotosForInspection(state, inspectionId);
  return current.filter((p) => p.uploadStatus === 'FAILED');
}

export function getInspectionOpenFindings(state: AppState, inspectionId: string): AiFinding[] {
  const current = getCurrentPhotosForInspection(state, inspectionId);
  const currentPhotoIds = new Set(current.map((p) => p.id));
  return state.findings.filter((f) => currentPhotoIds.has(f.photoId) && !f.resolved);
}

export function getInspectionRetakePhotos(state: AppState, inspectionId: string): PhotoEvidence[] {
  return getCurrentPhotosForInspection(state, inspectionId).filter(
    (p) => p.aiResult === 'RETAKE_REQUIRED',
  );
}

export function getInspectionManualReviewPhotos(
  state: AppState,
  inspectionId: string,
): PhotoEvidence[] {
  return getCurrentPhotosForInspection(state, inspectionId).filter(
    (p) => p.aiResult === 'MANUAL_REVIEW_REQUIRED',
  );
}

export function getInspectionReworkPhotos(state: AppState, inspectionId: string): PhotoEvidence[] {
  return getCurrentPhotosForInspection(state, inspectionId).filter(
    (p) => p.aiResult === 'REWORK_REQUIRED',
  );
}

export function canCompleteInspection(state: AppState, inspectionId: string): boolean {
  const inspection = getInspectionById(state, inspectionId);
  if (!inspection) return false;
  if (inspection.finalDecision) return true;

  if (inspection.status === 'UNSERVICEABLE') return true;

  if (getInspectionMissingChecklistItems(state, inspectionId).length > 0) return false;
  if (getInspectionMissingPhotoTypes(state, inspectionId).length > 0) return false;
  if (getInspectionPendingJobs(state, inspectionId).length > 0) return false;
  if (getInspectionFailedUploads(state, inspectionId).length > 0) return false;
  if (getInspectionOpenFindings(state, inspectionId).length > 0) return false;
  if (getInspectionRetakePhotos(state, inspectionId).length > 0) return false;
  if (getInspectionManualReviewPhotos(state, inspectionId).length > 0) return false;
  if (getInspectionReworkPhotos(state, inspectionId).length > 0) return false;

  return inspection.status === 'PASS';
}

export interface FlightProgress {
  total: number;
  passed: number;
  awaitingReview: number;
  blocked: number;
  notStarted: number;
  inProgress: number;
}

export function getFlightProgress(state: AppState, flightId: string): FlightProgress {
  const flight = state.flights.find((f) => f.id === flightId);
  if (!flight) {
    return { total: 0, passed: 0, awaitingReview: 0, blocked: 0, notStarted: 0, inProgress: 0 };
  }

  const ulds = state.ulds.filter((u) => flight.assignedUldIds.includes(u.id));
  const progress: FlightProgress = {
    total: ulds.length,
    passed: 0,
    awaitingReview: 0,
    blocked: 0,
    notStarted: 0,
    inProgress: 0,
  };

  for (const uld of ulds) {
    const inspection = getInspectionById(state, uld.inspectionId);
    if (!inspection) continue;
    switch (inspection.status) {
      case 'PASS':
        progress.passed += 1;
        break;
      case 'UNSERVICEABLE':
        progress.blocked += 1;
        break;
      case 'MANUAL_REVIEW_REQUIRED':
        progress.awaitingReview += 1;
        break;
      case 'REWORK_REQUIRED':
      case 'RETAKE_REQUIRED':
        progress.blocked += 1;
        break;
      case 'NOT_STARTED':
        progress.notStarted += 1;
        break;
      default:
        progress.inProgress += 1;
    }
  }

  return progress;
}

export function canCompleteFlight(state: AppState, flightId: string): boolean {
  const flight = state.flights.find((f) => f.id === flightId);
  if (!flight) return false;
  if (flight.assignedUldIds.length === 0) return false;

  return flight.assignedUldIds.every((uldId) => {
    const uld = state.ulds.find((u) => u.id === uldId);
    if (!uld) return false;
    const inspection = getInspectionById(state, uld.inspectionId);
    return Boolean(inspection?.finalDecision);
  });
}
