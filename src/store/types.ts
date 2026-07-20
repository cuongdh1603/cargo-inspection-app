import type {
  ActivityLogEntry,
  AiAnalysisResponse,
  AiFinding,
  AppNotification,
  ChecklistResult,
  CorrectiveAction,
  DemoScenario,
  Flight,
  Inspection,
  PhotoEvidence,
  PhotoSource,
  SupervisorDecisionRecord,
  SupervisorDecisionType,
  Uld,
} from '../types/domain';

export type ResetScope = 'INSPECTION' | 'FLIGHT' | 'ALL';

export interface FlightSliceState {
  flights: Flight[];
  selectedFlightId: string | null;
}

export interface FlightSliceActions {
  selectFlight: (flightId: string) => void;
  completeFlight: (flightId: string) => void;
}

export interface UldSliceState {
  ulds: Uld[];
  selectedUldId: string | null;
}

export interface UldSliceActions {
  selectUld: (uldId: string) => void;
  confirmUldIdentity: (inspectionId: string) => void;
}

export interface InspectionSliceState {
  inspections: Inspection[];
}

export interface InspectionSliceActions {
  answerChecklistItem: (
    inspectionId: string,
    itemCode: string,
    result: ChecklistResult,
    note?: string,
  ) => void;
  setInspectionStep: (inspectionId: string, step: number) => void;
  completeInspection: (inspectionId: string) => void;
  markCorrectiveActionComplete: (inspectionId: string, findingId: string) => void;
}

export interface PhotoSliceState {
  photos: PhotoEvidence[];
}

export interface PhotoSliceActions {
  addPhoto: (
    inspectionId: string,
    photoType: string,
    source: PhotoSource,
    previewUrl: string,
  ) => string;
  replacePhoto: (
    oldPhotoId: string,
    source: PhotoSource,
    previewUrl: string,
  ) => string | undefined;
  removePhoto: (photoId: string) => void;
  startUpload: (photoId: string) => void;
  retryUpload: (photoId: string) => void;
}

export interface AiSliceState {
  findings: AiFinding[];
  supervisorDecisions: SupervisorDecisionRecord[];
}

export interface AiSliceActions {
  startAiAnalysis: (photoId: string) => void;
  applyAiResult: (photoId: string, response: AiAnalysisResponse) => void;
  submitSupervisorDecision: (
    inspectionId: string,
    photoId: string | undefined,
    decision: SupervisorDecisionType,
    reason: string,
  ) => void;
}

export interface DemoControlSliceState {
  demoControl: {
    nextScenario: DemoScenario;
  };
  activityLog: ActivityLogEntry[];
}

export interface DemoControlSliceActions {
  setNextScenario: (scenario: DemoScenario) => void;
  logActivity: (flightId: string, message: string, uldId?: string) => void;
  resetDemo: (scope: ResetScope, id?: string) => void;
}

export interface NotificationSliceState {
  notifications: AppNotification[];
}

export interface NotificationSliceActions {
  pushNotification: (
    severity: AppNotification['severity'],
    summary: string,
    detail?: string,
  ) => void;
  dismissNotification: (id: string) => void;
}

export interface CorrectiveActionSliceState {
  correctiveActions: CorrectiveAction[];
}

export type AppState = FlightSliceState &
  FlightSliceActions &
  UldSliceState &
  UldSliceActions &
  InspectionSliceState &
  InspectionSliceActions &
  PhotoSliceState &
  PhotoSliceActions &
  AiSliceState &
  AiSliceActions &
  DemoControlSliceState &
  DemoControlSliceActions &
  NotificationSliceState &
  NotificationSliceActions &
  CorrectiveActionSliceState;

export type SetState = (
  partial: Partial<AppState> | ((state: AppState) => Partial<AppState>),
) => void;
export type GetState = () => AppState;
