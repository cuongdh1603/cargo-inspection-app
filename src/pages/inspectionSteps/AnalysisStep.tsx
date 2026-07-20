import { Button } from 'primereact/button';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { requiredPhotoTypes } from '../../data/photoTypes';
import { AiFindingCard } from '../../components/inspection/AiFindingCard';
import { CorrectiveActionPanel } from '../../components/inspection/CorrectiveActionPanel';
import { EvidenceCapturePanel } from '../../components/inspection/EvidenceCapturePanel';
import { ImageFindingOverlay } from '../../components/inspection/ImageFindingOverlay';
import { StatusBadge } from '../../components/common/StatusBadge';
import type { AiFinding, CorrectiveAction, PhotoEvidence, PhotoSource } from '../../types/domain';

export function AnalysisStep({
  inspectionId,
  currentPhotos,
  findings,
  correctiveActions,
  onReplace,
  onMarkCorrectiveComplete,
}: {
  inspectionId: string;
  currentPhotos: PhotoEvidence[];
  findings: AiFinding[];
  correctiveActions: CorrectiveAction[];
  onReplace: (photoId: string, source: PhotoSource, previewUrl: string) => void;
  onMarkCorrectiveComplete: (findingId: string) => void;
}) {
  const navigate = useNavigate();
  const needsAttention = currentPhotos.find(
    (p) => p.aiResult === 'REWORK_REQUIRED' || p.aiResult === 'RETAKE_REQUIRED' || p.aiResult === 'MANUAL_REVIEW_REQUIRED',
  );
  const [selectedId, setSelectedId] = useState(needsAttention?.id ?? currentPhotos[0]?.id);

  useEffect(() => {
    if (!currentPhotos.some((p) => p.id === selectedId)) {
      setSelectedId(currentPhotos[0]?.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPhotos.map((p) => p.id).join(',')]);

  const selected = currentPhotos.find((p) => p.id === selectedId);
  const selectedFinding = selected ? findings.find((f) => f.photoId === selected.id) : undefined;
  const selectedCorrective = selectedFinding
    ? correctiveActions.find((c) => c.findingId === selectedFinding.id)
    : undefined;
  const typeInfo = selected && requiredPhotoTypes.find((rt) => rt.code === selected.photoType);

  if (currentPhotos.length === 0) {
    return <p className="sf-muted">Capture evidence photos to see analysis results here.</p>;
  }

  return (
    <div className="grid">
      <div className="col-12 lg:col-7">
        <div className="sf-surface" style={{ padding: '1rem' }}>
          <div
            style={{
              height: 320,
              borderRadius: 10,
              background: '#000',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {selected && (
              <img
                src={selected.previewUrl}
                alt={typeInfo?.title}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            )}
            {selectedFinding && <ImageFindingOverlay boundingBox={selectedFinding.boundingBox} />}
          </div>

          <div className="flex gap-2 mt-3 sf-scroll-thin" style={{ overflowX: 'auto' }}>
            {currentPhotos.map((photo) => {
              const info = requiredPhotoTypes.find((rt) => rt.code === photo.photoType);
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedId(photo.id)}
                  className="sf-focusable"
                  style={{
                    border: photo.id === selectedId ? '2px solid var(--sf-blue)' : '1px solid var(--sf-border)',
                    borderRadius: 8,
                    padding: 0,
                    width: 72,
                    height: 54,
                    flexShrink: 0,
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                  title={info?.title}
                >
                  <img src={photo.previewUrl} alt={info?.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="col-12 lg:col-5">
        {selected && (
          <div className="flex flex-column gap-3">
            <div className="sf-surface" style={{ padding: '0.9rem' }}>
              <div className="flex justify-content-between align-items-center">
                <span style={{ fontWeight: 700 }}>{typeInfo?.title}</span>
                <StatusBadge status={selected.aiResult} size="sm" />
              </div>
              {typeof selected.aiConfidence === 'number' && (
                <div className="sf-muted mt-1" style={{ fontSize: '0.78rem' }}>
                  AI confidence: {selected.aiConfidence}%
                </div>
              )}
            </div>

            {selected.aiResult === 'PENDING' && (
              <div className="sf-surface flex align-items-center gap-2" style={{ padding: '0.9rem' }}>
                <i className="pi pi-spinner pi-spin" style={{ color: 'var(--sf-blue)' }} />
                <span className="sf-muted" style={{ fontSize: '0.82rem' }}>AI is still reviewing this photo.</span>
              </div>
            )}

            {selected.aiResult === 'PASS' && (
              <div className="sf-surface flex align-items-center gap-2" style={{ padding: '0.9rem', color: 'var(--sf-green)' }}>
                <i className="pi pi-check-circle" />
                <span style={{ fontSize: '0.82rem' }}>No issue detected for this photo.</span>
              </div>
            )}

            {selected.aiResult === 'RETAKE_REQUIRED' && (
              <div className="flex flex-column gap-3">
                {selectedFinding && <AiFindingCard finding={selectedFinding} />}
                {typeInfo && (
                  <EvidenceCapturePanel
                    photoType={typeInfo}
                    onCapture={(source, url) => onReplace(selected.id, source, url)}
                  />
                )}
              </div>
            )}

            {selected.aiResult === 'MANUAL_REVIEW_REQUIRED' && (
              <div className="flex flex-column gap-3">
                {selectedFinding && <AiFindingCard finding={selectedFinding} />}
                <div className="sf-surface" style={{ padding: '0.9rem' }}>
                  <p className="sf-muted" style={{ fontSize: '0.82rem' }}>
                    AI could not confidently decide on this photo. It is waiting for a supervisor to
                    review it.
                  </p>
                  <Button
                    label="Open supervisor review"
                    icon="pi pi-user"
                    outlined
                    onClick={() => navigate(`/supervisor/reviews/${inspectionId}`)}
                  />
                </div>
              </div>
            )}

            {selected.aiResult === 'REWORK_REQUIRED' && selectedFinding && (
              <CorrectiveActionPanel
                finding={selectedFinding}
                correctiveAction={selectedCorrective}
                onMarkComplete={() => onMarkCorrectiveComplete(selectedFinding.id)}
                onCapture={(source, url) => onReplace(selected.id, source, url)}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
