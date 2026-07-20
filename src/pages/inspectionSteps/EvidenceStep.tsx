import { Dialog } from 'primereact/dialog';
import { useState } from 'react';
import { requiredPhotoTypes } from '../../data/photoTypes';
import { EducationalTip } from '../../components/common/EducationalTip';
import { EvidenceCapturePanel } from '../../components/inspection/EvidenceCapturePanel';
import { PhotoEvidenceCard } from '../../components/inspection/PhotoEvidenceCard';
import type { PhotoEvidence, PhotoSource } from '../../types/domain';

export function EvidenceStep({
  currentPhotos,
  onCapture,
  onReplace,
  onDelete,
  onRetry,
}: {
  currentPhotos: PhotoEvidence[];
  onCapture: (photoType: string, source: PhotoSource, previewUrl: string) => void;
  onReplace: (photoId: string, source: PhotoSource, previewUrl: string) => void;
  onDelete: (photoId: string) => void;
  onRetry: (photoId: string) => void;
}) {
  const firstMissing = requiredPhotoTypes.find(
    (rt) => !currentPhotos.some((p) => p.photoType === rt.code),
  );
  const [activeTypeCode, setActiveTypeCode] = useState(firstMissing?.code ?? requiredPhotoTypes[0].code);
  const [viewingPhoto, setViewingPhoto] = useState<PhotoEvidence | null>(null);

  const activeType = requiredPhotoTypes.find((rt) => rt.code === activeTypeCode)!;
  const activePhoto = currentPhotos.find((p) => p.photoType === activeTypeCode);
  const doneCount = requiredPhotoTypes.filter((rt) =>
    currentPhotos.some((p) => p.photoType === rt.code),
  ).length;

  const capturePanel = (
    <EvidenceCapturePanel
      photoType={activeType}
      existingPreviewUrl={activePhoto?.previewUrl}
      onCapture={(source, url) => {
        if (activePhoto) {
          onReplace(activePhoto.id, source, url);
        } else {
          onCapture(activeType.code, source, url);
        }
        const nextMissing = requiredPhotoTypes.find(
          (rt) => rt.code !== activeType.code && !currentPhotos.some((p) => p.photoType === rt.code),
        );
        if (nextMissing) setActiveTypeCode(nextMissing.code);
      }}
    />
  );

  return (
    <div className="flex flex-column gap-3">
      <EducationalTip>
        Every ULD needs {requiredPhotoTypes.length} independent photos. Each one uploads and gets
        reviewed on its own, so a problem with one photo never blocks the others.
      </EducationalTip>

      <div className="sf-surface flex align-items-center justify-content-between" style={{ padding: '0.75rem 1rem' }}>
        <span style={{ fontWeight: 700 }}>Required evidence</span>
        <span className="sf-muted">{doneCount} of {requiredPhotoTypes.length}</span>
      </div>

      <div className="grid">
        <div className="col-12 md:col-4">
          <div className="flex md:flex-column gap-2 sf-scroll-thin" style={{ overflowX: 'auto' }}>
            {requiredPhotoTypes.map((rt) => {
              const photo = currentPhotos.find((p) => p.photoType === rt.code);
              const active = rt.code === activeTypeCode;
              return (
                <button
                  key={rt.code}
                  type="button"
                  onClick={() => setActiveTypeCode(rt.code)}
                  className="sf-focusable flex align-items-center gap-2"
                  style={{
                    minWidth: 180,
                    textAlign: 'left',
                    border: active ? '1px solid var(--sf-blue)' : '1px solid var(--sf-border)',
                    background: active ? 'var(--sf-blue-bg)' : 'var(--sf-surface)',
                    borderRadius: 10,
                    padding: '0.6rem 0.75rem',
                    cursor: 'pointer',
                    color: 'var(--sf-text)',
                  }}
                >
                  <i
                    className={`pi ${photo ? 'pi-check-circle' : 'pi-circle'}`}
                    style={{ color: photo ? 'var(--sf-green)' : 'var(--sf-text-muted)' }}
                  />
                  <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{rt.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="col-12 md:col-8">{capturePanel}</div>
      </div>

      {currentPhotos.length > 0 && (
        <div>
          <div className="sf-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
            Captured evidence
          </div>
          <div className="flex flex-wrap gap-2">
            {currentPhotos.map((photo) => (
              <PhotoEvidenceCard
                key={photo.id}
                photo={photo}
                onView={() => setViewingPhoto(photo)}
                onDelete={() => onDelete(photo.id)}
                onRetry={() => onRetry(photo.id)}
                onReplace={() => setActiveTypeCode(photo.photoType)}
              />
            ))}
          </div>
        </div>
      )}

      <Dialog visible={Boolean(viewingPhoto)} onHide={() => setViewingPhoto(null)} header={viewingPhoto?.photoType} style={{ width: 560 }}>
        {viewingPhoto && (
          <img src={viewingPhoto.previewUrl} alt={viewingPhoto.photoType} style={{ width: '100%', borderRadius: 8 }} />
        )}
      </Dialog>
    </div>
  );
}
