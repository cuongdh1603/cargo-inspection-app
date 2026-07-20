import type { PhotoEvidence } from '../../types/domain';
import { AsyncJobCard } from './AsyncJobCard';

export function ProcessingQueuePanel({
  jobs,
  onRetry,
}: {
  jobs: PhotoEvidence[];
  onRetry: (photoId: string) => void;
}) {
  if (jobs.length === 0) {
    return (
      <div className="sf-surface flex flex-column align-items-center justify-content-center gap-2" style={{ padding: '1.2rem' }}>
        <i className="pi pi-check-circle" style={{ color: 'var(--sf-green)', fontSize: '1.3rem' }} />
        <span className="sf-muted" style={{ fontSize: '0.8rem' }}>
          No background jobs running right now.
        </span>
      </div>
    );
  }

  return (
    <div className="sf-surface flex flex-column gap-2" style={{ padding: '0.9rem' }}>
      <div className="sf-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700 }}>
        Processing queue
      </div>
      {jobs.map((photo) => (
        <AsyncJobCard key={photo.id} photo={photo} onRetry={() => onRetry(photo.id)} />
      ))}
    </div>
  );
}
