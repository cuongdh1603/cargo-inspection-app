// Core domain types for the ULD SafeFlow Demo.
// This is an educational simulation only — it does not model real airline rules.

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

export type UploadStatus = 'LOCAL' | 'QUEUED' | 'UPLOADING' | 'UPLOADED' | 'FAILED';

export type AiResult =
  | 'PENDING'
  | 'PASS'
  | 'RETAKE_REQUIRED'
  | 'MANUAL_REVIEW_REQUIRED'
  | 'REWORK_REQUIRED';

export type ChecklistResult = 'PASS' | 'ISSUE' | 'NOT_APPLICABLE';

export type PhotoSource = 'CAMERA' | 'UPLOAD' | 'SAMPLE';

export type FindingSeverity = 'INFO' | 'WARNING' | 'CRITICAL';

export type DemoScenario =
  | 'AUTO_PASS'
  | 'BLURRY_RETAKE'
  | 'LOW_CONFIDENCE'
  | 'LOCK_NOT_ENGAGED'
  | 'NETWORK_FAILURE';

export type SupervisorDecisionType =
  | 'APPROVE_PASS'
  | 'REQUEST_PHOTO'
  | 'REQUIRE_REWORK'
  | 'MARK_UNSERVICEABLE';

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

export interface ChecklistItemTemplate {
  code: string;
  title: string;
  explanation: string;
}

export interface ChecklistAnswer {
  itemCode: string;
  result: ChecklistResult | null;
  note?: string;
}

export interface RequiredPhotoType {
  code: string;
  title: string;
  instruction: string;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PhotoEvidence {
  id: string;
  inspectionId: string;
  photoType: string;
  previewUrl: string;
  source: PhotoSource;
  uploadStatus: UploadStatus;
  uploadProgress: number;
  uploadJobId?: string;
  aiResult: AiResult;
  aiConfidence?: number;
  supersedesPhotoId?: string;
  createdAt: string;
  isSuperseded: boolean;
  appliedScenario?: DemoScenario;
}

export interface AiFinding {
  id: string;
  photoId: string;
  code: string;
  title: string;
  description: string;
  severity: FindingSeverity;
  confidence: number;
  boundingBox?: BoundingBox;
  recommendedAction: string;
  resolved: boolean;
}

export interface CorrectiveAction {
  id: string;
  inspectionId: string;
  findingId: string;
  photoType: string;
  markedCompleteAt?: string;
  replacementPhotoId?: string;
}

export interface SupervisorDecisionRecord {
  id: string;
  inspectionId: string;
  decision: SupervisorDecisionType;
  reason: string;
  decidedAt: string;
  decidedBy: string;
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
  correctiveActionIds: string[];
  supervisorDecisionIds: string[];
  finalDecision?: 'PASS' | 'UNSERVICEABLE';
  startedAt?: string;
  completedAt?: string;
}

export interface AiAnalysisResponse {
  result: AiResult;
  confidence: number;
  finding?: {
    code: string;
    title: string;
    description: string;
    severity: FindingSeverity;
    boundingBox?: BoundingBox;
    recommendedAction: string;
  };
  explanation: string;
}

export interface ActivityLogEntry {
  id: string;
  flightId: string;
  uldId?: string;
  message: string;
  timestamp: string;
}

export type NotificationSeverity = 'success' | 'info' | 'warn' | 'error';

export interface AppNotification {
  id: string;
  severity: NotificationSeverity;
  summary: string;
  detail?: string;
  createdAt: string;
}
