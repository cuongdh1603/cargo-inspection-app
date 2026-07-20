import { Toast } from 'primereact/toast';
import { useEffect, useRef } from 'react';
import { useAppStore } from '../../store';

export function NotificationToastBridge() {
  const toastRef = useRef<Toast>(null);
  const notifications = useAppStore((s) => s.notifications);
  const dismissNotification = useAppStore((s) => s.dismissNotification);
  const shown = useRef(new Set<string>());

  useEffect(() => {
    for (const notification of notifications) {
      if (shown.current.has(notification.id)) continue;
      shown.current.add(notification.id);
      toastRef.current?.show({
        severity: notification.severity,
        summary: notification.summary,
        detail: notification.detail,
        life: 4500,
      });
      const id = notification.id;
      setTimeout(() => dismissNotification(id), 4600);
    }
  }, [notifications, dismissNotification]);

  return <Toast ref={toastRef} position="bottom-right" />;
}
