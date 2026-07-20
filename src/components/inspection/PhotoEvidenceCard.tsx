import { Button } from 'primereact/button';
import { requiredPhotoTypes } from '../../data/photoTypes';
import type { PhotoEvidence } from '../../types/domain';
import { StatusBadge } from '../common/StatusBadge';

export function PhotoEvidenceCard({
  photo,
  onReplace,
  onDelete,
  onRetry,
  onView,
}: {
  photo: PhotoEvidence;
  onReplace: () => void;
  onDelete: () => void;
  onRetry: () => void;
  onView: () => void;
}) {
  const typeInfo = requiredPhotoTypes.find((rt) => rt.code === photo.photoType);
  const canDelete = photo.uploadStatus === 'LOCAL';
  const isBusy = photo.uploadStatus === 'QUEUED' || photo.uploadStatus === 'UPLOADING';

  return (
    <div className="sf-surface" style={{ padding: '0.6rem', width: 210 }}>
      <button
        type="button"
        onClick={onView}
        className="sf-focusable"
        style={{
          width: '100%',
          height: 120,
          padding: 0,
          border: 'none',
          borderRadius: 8,
          overflow: 'hidden',
          background: '#000',
          cursor: 'pointer',
        }}
      >
        <img
          src={photo.previewUrl}
          alt={typeInfo?.title ?? photo.photoType}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </button>

      <div style={{ fontWeight: 700, fontSize: '0.78rem', marginTop: 6 }}>
        {typeInfo?.title ?? photo.photoType}
      </div>

      <div className="flex flex-wrap gap-1 mt-1">
        <StatusBadge status={photo.uploadStatus} size="sm" />
        {photo.uploadStatus === 'UPLOADED' && <StatusBadge status={photo.aiResult} size="sm" />}
      </div>

      {isBusy && (
        <div style={{ height: 4, borderRadius: 4, background: 'rgba(148,163,184,0.18)', marginTop: 6 }}>
          <div
            style={{
              width: `${photo.uploadProgress}%`,
              height: '100%',
              borderRadius: 4,
              background: 'var(--sf-blue)',
              transition: 'width 0.2s',
            }}
          />
        </div>
      )}

      <div className="flex gap-1 mt-2">
        {photo.uploadStatus === 'FAILED' ? (
          <Button label="Retry" icon="pi pi-refresh" size="small" severity="danger" onClick={onRetry} />
        ) : (
          <Button label="Replace" icon="pi pi-camera" size="small" text onClick={onReplace} />
        )}
        {canDelete && (
          <Button icon="pi pi-trash" size="small" text severity="danger" onClick={onDelete} aria-label="Delete photo" />
        )}
      </div>
    </div>
  );
}
