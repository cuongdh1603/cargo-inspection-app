import { initialFlights } from '../../data/flights';
import { canCompleteFlight } from '../selectors';
import type { FlightSliceActions, FlightSliceState, GetState, SetState } from '../types';

export function createFlightSlice(
  set: SetState,
  get: GetState,
): FlightSliceState & FlightSliceActions {
  return {
    flights: initialFlights,
    selectedFlightId: null,

    selectFlight: (flightId) => {
      set({ selectedFlightId: flightId });
    },

    completeFlight: (flightId) => {
      const state = get();
      if (!canCompleteFlight(state, flightId)) return;

      set((s) => ({
        flights: s.flights.map((f) => (f.id === flightId ? { ...f, status: 'COMPLETED' } : f)),
      }));

      const flight = get().flights.find((f) => f.id === flightId);
      if (flight) {
        get().logActivity(flightId, `Flight ${flight.flightNumber} completed.`);
      }
      get().pushNotification('success', 'Flight completed', 'All ULDs have a final status.');
    },
  };
}
