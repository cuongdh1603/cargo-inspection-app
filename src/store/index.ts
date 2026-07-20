import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createAiSlice } from './slices/aiSlice';
import { createCorrectiveActionSlice } from './slices/correctiveActionSlice';
import { createDemoControlSlice } from './slices/demoControlSlice';
import { createFlightSlice } from './slices/flightSlice';
import { createInspectionSlice } from './slices/inspectionSlice';
import { createNotificationSlice } from './slices/notificationSlice';
import { createPhotoSlice } from './slices/photoSlice';
import { createUldSlice } from './slices/uldSlice';
import type { AppState } from './types';

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...createFlightSlice(set, get),
      ...createUldSlice(set, get),
      ...createInspectionSlice(set, get),
      ...createPhotoSlice(set, get),
      ...createAiSlice(set, get),
      ...createCorrectiveActionSlice(set, get),
      ...createDemoControlSlice(set, get),
      ...createNotificationSlice(set, get),
    }),
    {
      name: 'uld-safeflow-demo',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        flights: state.flights,
        selectedFlightId: state.selectedFlightId,
        ulds: state.ulds,
        selectedUldId: state.selectedUldId,
        inspections: state.inspections,
        photos: state.photos,
        findings: state.findings,
        supervisorDecisions: state.supervisorDecisions,
        correctiveActions: state.correctiveActions,
        demoControl: state.demoControl,
        activityLog: state.activityLog,
      }),
    },
  ),
);

export type { AppState } from './types';
export * from './selectors';
