import { Button } from 'primereact/button';
import { requiredPhotoTypes } from '../../data/photoTypes';
import type { PhotoEvidence } from '../../types/domain';

function describe(photo: PhotoEvidence): { label: string; icon: string } {
  if (photo.uploadStatus === 'QUEUED') return { label: 'Waiting in queue', icon: 'pi-hourglass' };
  if (photo.uploadStatus === 'UPLOADING') return { label: `Uploading ${photo.uploadProgress}%`, icon: 'pi-cloud-upload' };
  if (photo.uploadStatus === 'FAILED') return { label: 'Upload failed', icon: 'pi-exclamation-triangle' };
  if (photo.uploadStatus === 'UPLOADED' && photo.aiResult === 'PENDING')
    return { label: 'AI reviewing photo', icon: 'pi-sparkles' };
  return { label: 'Done', icon: 'pi-check' };
}

export function AsyncJobCard({ photo, onRetry }: { photo: PhotoEvidence; onRetry: () => void }) {
  const typeInfo = requiredPhotoTypes.find((rt) => rt.code === photo.photoType);
  const { label, icon } = describe(photo);
  const failed = photo.uploadStatus === 'FAILED';

  return (
    <div
      className="flex align-items-center gap-3"
      style={{
        padding: '0.6rem 0.75rem',
        borderRadius: 10,
        border: `1px solid ${failed ? 'rgba(239,68,68,0.4)' : 'var(--sf-border)'}`,
        background: failed ? 'var(--sf-red-bg)' : 'var(--sf-surface-raised)',
      }}
    >
      <i
        className={`pi ${icon} ${!failed && photo.uploadStatus !== 'UPLOADED' ? 'pi-spin' : ''}`}
        style={{ color: failed ? 'var(--sf-red)' : 'var(--sf-blue)' }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{typeInfo?.title ?? photo.photoType}</div>
        <div className="sf-muted" style={{ fontSize: '0.72rem' }}>
          {label}
        </div>
      </div>
      {failed && <Button label="Retry" size="small" severity="danger" onClick={onRetry} />}
    </div>
  );
}
