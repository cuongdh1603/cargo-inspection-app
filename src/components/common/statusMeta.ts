export type StatusTone = 'green' | 'amber' | 'red' | 'blue' | 'neutral';

export interface StatusMeta {
  label: string;
  icon: string;
  tone: StatusTone;
}

const statusMetaMap: Record<string, StatusMeta> = {
  // Flight status
  OPEN: { label: 'Open', icon: 'pi-folder-open', tone: 'neutral' },
  READY_FOR_COMPLETION: { label: 'Ready for completion', icon: 'pi-verified', tone: 'blue' },
  COMPLETED: { label: 'Completed', icon: 'pi-check-circle', tone: 'green' },

  // Shared: inspection / flight / photo / AI / checklist
  NOT_STARTED: { label: 'Not started', icon: 'pi-circle', tone: 'neutral' },
  IN_PROGRESS: { label: 'In progress', icon: 'pi-spinner', tone: 'blue' },
  BLOCKED: { label: 'Blocked', icon: 'pi-ban', tone: 'red' },
  UPLOADING: { label: 'Uploading', icon: 'pi-cloud-upload', tone: 'blue' },
  AI_REVIEW: { label: 'AI review', icon: 'pi-sparkles', tone: 'blue' },
  RETAKE_REQUIRED: { label: 'Retake required', icon: 'pi-camera', tone: 'amber' },
  MANUAL_REVIEW_REQUIRED: { label: 'Manual review', icon: 'pi-user', tone: 'amber' },
  REWORK_REQUIRED: { label: 'Rework required', icon: 'pi-wrench', tone: 'red' },
  PASS: { label: 'Pass', icon: 'pi-check-circle', tone: 'green' },
  UNSERVICEABLE: { label: 'Unserviceable', icon: 'pi-shield', tone: 'red' },

  // Upload status
  LOCAL: { label: 'Local', icon: 'pi-desktop', tone: 'neutral' },
  QUEUED: { label: 'Queued', icon: 'pi-hourglass', tone: 'blue' },
  UPLOADED: { label: 'Uploaded', icon: 'pi-cloud-upload', tone: 'blue' },
  FAILED: { label: 'Failed', icon: 'pi-exclamation-triangle', tone: 'red' },

  // AI result
  PENDING: { label: 'Pending', icon: 'pi-clock', tone: 'blue' },

  // Checklist result
  ISSUE: { label: 'Issue found', icon: 'pi-exclamation-circle', tone: 'red' },
  NOT_APPLICABLE: { label: 'N/A', icon: 'pi-minus-circle', tone: 'neutral' },
};

export function getStatusMeta(status: string): StatusMeta {
  return statusMetaMap[status] ?? { label: status, icon: 'pi-question-circle', tone: 'neutral' };
}
