import { deriveFlightStatus, deriveInspectionStatus } from './deriveStatus';
import type { GetState, SetState } from './types';

/** Recomputes one inspection's derived status, then its parent flight's status. */
export function refreshInspection(get: GetState, set: SetState, inspectionId: string): void {
  const state = get();
  const inspection = state.inspections.find((i) => i.id === inspectionId);
  if (!inspection) return;

  const nextStatus = deriveInspectionStatus(inspection, state.photos);
  if (nextStatus !== inspection.status) {
    set({
      inspections: state.inspections.map((i) =>
        i.id === inspectionId ? { ...i, status: nextStatus } : i,
      ),
    });
  }

  const uld = state.ulds.find((u) => u.inspectionId === inspectionId);
  if (uld) {
    refreshFlight(get, set, uld.flightId);
  }
}

export function refreshFlight(get: GetState, set: SetState, flightId: string): void {
  const state = get();
  const flight = state.flights.find((f) => f.id === flightId);
  if (!flight) return;

  const nextStatus = deriveFlightStatus(flight, state.ulds, state.inspections);
  if (nextStatus !== flight.status) {
    set({
      flights: state.flights.map((f) => (f.id === flightId ? { ...f, status: nextStatus } : f)),
    });
  }
}

export function nowIso(): string {
  return new Date().toISOString();
}
