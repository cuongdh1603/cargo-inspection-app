import { initialUlds } from '../../data/ulds';
import { nowIso, refreshInspection } from '../helpers';
import type { GetState, SetState, UldSliceActions, UldSliceState } from '../types';

export function createUldSlice(set: SetState, get: GetState): UldSliceState & UldSliceActions {
  return {
    ulds: initialUlds,
    selectedUldId: null,

    selectUld: (uldId) => {
      set({ selectedUldId: uldId });
    },

    confirmUldIdentity: (inspectionId) => {
      set((s) => ({
        inspections: s.inspections.map((i) =>
          i.id === inspectionId
            ? {
                ...i,
                identityConfirmed: true,
                status: i.status === 'NOT_STARTED' ? 'IN_PROGRESS' : i.status,
                startedAt: i.startedAt ?? nowIso(),
                currentStep: Math.max(i.currentStep, 1),
              }
            : i,
        ),
      }));

      const uld = get().ulds.find((u) => u.inspectionId === inspectionId);
      if (uld) {
        get().logActivity(uld.flightId, `Identity confirmed for ULD ${uld.code}`, uld.id);
      }
      refreshInspection(get, set, inspectionId);
    },
  };
}
