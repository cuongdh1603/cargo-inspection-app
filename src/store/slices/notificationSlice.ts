import { generateId } from '../../services/ids';
import { nowIso } from '../helpers';
import type {
  GetState,
  NotificationSliceActions,
  NotificationSliceState,
  SetState,
} from '../types';

export function createNotificationSlice(
  set: SetState,
  _get: GetState,
): NotificationSliceState & NotificationSliceActions {
  return {
    notifications: [],

    pushNotification: (severity, summary, detail) => {
      set((s) => ({
        notifications: [
          ...s.notifications,
          { id: generateId('notif'), severity, summary, detail, createdAt: nowIso() },
        ].slice(-6),
      }));
    },

    dismissNotification: (id) => {
      set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) }));
    },
  };
}
