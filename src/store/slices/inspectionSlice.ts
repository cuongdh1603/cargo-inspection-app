import { initialInspections } from '../../data/inspections';
import { canCompleteInspection } from '../selectors';
import { nowIso, refreshInspection } from '../helpers';
import type {
  GetState,
  InspectionSliceActions,
  InspectionSliceState,
  SetState,
} from '../types';

export function createInspectionSlice(
  set: SetState,
  get: GetState,
): InspectionSliceState & InspectionSliceActions {
  return {
    inspections: initialInspections,

    answerChecklistItem: (inspectionId, itemCode, result, note) => {
      set((s) => ({
        inspections: s.inspections.map((i) =>
          i.id === inspectionId
            ? {
                ...i,
                checklist: i.checklist.map((c) =>
                  c.itemCode === itemCode ? { ...c, result, note: note ?? c.note } : c,
                ),
              }
            : i,
        ),
      }));
      refreshInspection(get, set, inspectionId);
    },

    setInspectionStep: (inspectionId, step) => {
      set((s) => ({
        inspections: s.inspections.map((i) =>
          i.id === inspectionId ? { ...i, currentStep: step } : i,
        ),
      }));
    },

    markCorrectiveActionComplete: (inspectionId, findingId) => {
      set((s) => ({
        correctiveActions: s.correctiveActions.map((c) =>
          c.inspectionId === inspectionId && c.findingId === findingId
            ? { ...c, markedCompleteAt: nowIso() }
            : c,
        ),
      }));
    },

    completeInspection: (inspectionId) => {
      const state = get();
      const inspection = state.inspections.find((i) => i.id === inspectionId);
      if (!inspection) return;
      if (!canCompleteInspection(state, inspectionId)) return;
      if (inspection.status !== 'PASS' && inspection.status !== 'UNSERVICEABLE') return;

      set((s) => ({
        inspections: s.inspections.map((i) =>
          i.id === inspectionId
            ? {
                ...i,
                finalDecision: i.status === 'UNSERVICEABLE' ? 'UNSERVICEABLE' : 'PASS',
                completedAt: nowIso(),
              }
            : i,
        ),
      }));

      const uld = get().ulds.find((u) => u.inspectionId === inspectionId);
      if (uld) {
        get().logActivity(uld.flightId, `Inspection completed for ULD ${uld.code}`, uld.id);
      }
      refreshInspection(get, set, inspectionId);
      get().pushNotification('success', 'Inspection complete', 'This ULD now has a final status.');
    },
  };
}
