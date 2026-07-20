import { initialInspections } from '../../data/inspections';
import { initialFlights } from '../../data/flights';
import { initialUlds } from '../../data/ulds';
import { defaultScenario } from '../../data/scenarios';
import { cancelAllAnalysis, cancelAnalysis } from '../../services/aiService';
import { cancelAllUploads, cancelUpload } from '../../services/uploadService';
import { generateId } from '../../services/ids';
import { getCurrentPhotos } from '../deriveStatus';
import { refreshFlight, refreshInspection, nowIso } from '../helpers';
import type {
  DemoControlSliceActions,
  DemoControlSliceState,
  GetState,
  SetState,
} from '../types';

export function createDemoControlSlice(
  set: SetState,
  get: GetState,
): DemoControlSliceState & DemoControlSliceActions {
  return {
    demoControl: { nextScenario: defaultScenario },
    activityLog: [],

    setNextScenario: (scenario) => {
      set((s) => ({ demoControl: { ...s.demoControl, nextScenario: scenario } }));
    },

    logActivity: (flightId, message, uldId) => {
      set((s) => ({
        activityLog: [
          { id: generateId('activity'), flightId, uldId, message, timestamp: nowIso() },
          ...s.activityLog,
        ].slice(0, 100),
      }));
    },

    resetDemo: (scope, id) => {
      const state = get();

      if (scope === 'INSPECTION' && id) {
        const inspection = state.inspections.find((i) => i.id === id);
        if (!inspection) return;

        for (const p of getCurrentPhotos(id, state.photos)) {
          cancelUpload(p.id);
          cancelAnalysis(p.id);
        }

        const freshTemplate = initialInspections.find((i) => i.id === id);

        set((s) => ({
          photos: s.photos.filter((p) => p.inspectionId !== id),
          findings: s.findings.filter(
            (f) => !s.photos.some((p) => p.id === f.photoId && p.inspectionId === id),
          ),
          correctiveActions: s.correctiveActions.filter((c) => c.inspectionId !== id),
          supervisorDecisions: s.supervisorDecisions.filter((d) => d.inspectionId !== id),
          inspections: s.inspections.map((i) => (i.id === id && freshTemplate ? { ...freshTemplate } : i)),
        }));

        refreshInspection(get, set, id);
        get().pushNotification('info', 'Inspection reset', 'This ULD inspection was reset to the start.');
        return;
      }

      if (scope === 'FLIGHT' && id) {
        const flight = state.flights.find((f) => f.id === id);
        if (!flight) return;

        const uldsForFlight = state.ulds.filter((u) => u.flightId === id);
        for (const uld of uldsForFlight) {
          get().resetDemo('INSPECTION', uld.inspectionId);
        }

        const freshFlight = initialFlights.find((f) => f.id === id);
        set((s) => ({
          flights: s.flights.map((f) => (f.id === id && freshFlight ? { ...freshFlight } : f)),
        }));
        refreshFlight(get, set, id);
        get().pushNotification('info', 'Flight reset', 'This flight was reset to the start.');
        return;
      }

      // scope === 'ALL'
      cancelAllUploads();
      cancelAllAnalysis();
      set({
        flights: initialFlights.map((f) => ({ ...f })),
        ulds: initialUlds.map((u) => ({ ...u })),
        inspections: initialInspections.map((i) => ({ ...i, checklist: i.checklist.map((c) => ({ ...c })) })),
        photos: [],
        findings: [],
        correctiveActions: [],
        supervisorDecisions: [],
        activityLog: [],
        notifications: [],
        selectedFlightId: null,
        selectedUldId: null,
        demoControl: { nextScenario: defaultScenario },
      });
    },
  };
}
