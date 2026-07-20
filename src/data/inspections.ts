import type { Inspection } from '../types/domain';
import { checklistTemplate } from './checklist';
import { initialUlds } from './ulds';

function buildEmptyInspection(inspectionId: string, flightId: string, uldId: string): Inspection {
  return {
    id: inspectionId,
    flightId,
    uldId,
    status: 'NOT_STARTED',
    currentStep: 0,
    identityConfirmed: false,
    checklist: checklistTemplate.map((item) => ({
      itemCode: item.code,
      result: null,
      note: '',
    })),
    photoIds: [],
    findingIds: [],
    correctiveActionIds: [],
    supervisorDecisionIds: [],
  };
}

export const initialInspections: Inspection[] = initialUlds.map((uld) =>
  buildEmptyInspection(uld.inspectionId, uld.flightId, uld.id),
);
