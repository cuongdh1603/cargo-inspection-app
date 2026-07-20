import type { CorrectiveActionSliceState, GetState, SetState } from '../types';

export function createCorrectiveActionSlice(
  _set: SetState,
  _get: GetState,
): CorrectiveActionSliceState {
  return {
    correctiveActions: [],
  };
}
