import { Button } from 'primereact/button';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { requiredPhotoTypes } from '../data/photoTypes';
import { checklistTemplate } from '../data/checklist';
import { AiFindingCard } from '../components/inspection/AiFindingCard';
import { ImageFindingOverlay } from '../components/inspection/ImageFindingOverlay';
import { PageHeader } from '../components/layout/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { SupervisorDecisionDialog } from '../components/supervisor/SupervisorDecisionDialog';
import { getAllPhotosForInspection, getCurrentPhotosForInspection, useAppStore } from '../store';

export function SupervisorReviewDetailPage() {
  const { inspectionId = '' } = useParams();
  const navigate = useNavigate();
  const state = useAppStore();
  const submitSupervisorDecision = useAppStore((s) => s.submitSupervisorDecision);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  const inspection = state.inspections.find((i) => i.id === inspectionId);
  const uld = inspection ? state.ulds.find((u) => u.inspectionId === inspection.id) : undefined;
  const flight = uld ? state.flights.find((f) => f.id === uld.flightId) : undefined;

  const currentPhotos = getCurrentPhotosForInspection(state, inspectionId);
  const allPhotos = getAllPhotosForInspection(state, inspectionId);
  const [selectedId, setSelectedId] = useState<string | undefined>(
    currentPhotos.find((p) => p.aiResult === 'MANUAL_REVIEW_REQUIRED' || p.aiResult === 'REWORK_REQUIRED')?.id ??
      currentPhotos[0]?.id,
  );
  const selected = currentPhotos.find((p) => p.id === selectedId) ?? currentPhotos[0];
  const selectedFinding = selected ? state.findings.find((f) => f.photoId === selected.id) : undefined;
  const targetPhoto =
    currentPhotos.find((p) => p.aiResult === 'MANUAL_REVIEW_REQUIRED') ??
    currentPhotos.find((p) => p.aiResult === 'REWORK_REQUIRED') ??
    selected;

  if (!inspection || !uld || !flight) {
    return (
      <div className="sf-surface" style={{ padding: '2rem', textAlign: 'center' }}>
        <p>This inspection could not be found.</p>
        <Button label="Back to supervisor dashboard" onClick={() => navigate('/supervisor')} />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={`Review ${uld.code}`}
        breadcrumbs={[{ label: 'Supervisor', to: '/supervisor' }, { label: uld.code }]}
        description={`Flight ${flight.flightNumber} · ${flight.origin} → ${flight.destination}`}
        actions={<StatusBadge status={inspection.status} />}
      />

      <div className="grid">
        <div className="col-12 lg:col-7">
          <div className="sf-surface" style={{ padding: '1rem' }}>
            <div
              style={{
                height: 360,
                borderRadius: 10,
                background: '#000',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {selected && (
                <img
                  src={selected.previewUrl}
                  alt={selected.photoType}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    transform: `scale(${zoom})`,
                    transition: 'transform 0.15s',
                  }}
                />
              )}
              {selectedFinding && <ImageFindingOverlay boundingBox={selectedFinding.boundingBox} />}
            </div>

            <div className="flex align-items-center justify-content-between mt-2">
              <div className="flex gap-2 sf-scroll-thin" style={{ overflowX: 'auto' }}>
                {currentPhotos.map((photo) => {
                  const info = requiredPhotoTypes.find((rt) => rt.code === photo.photoType);
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(photo.id);
                        setZoom(1);
                      }}
                      className="sf-focusable"
                      style={{
                        border: photo.id === selected?.id ? '2px solid var(--sf-blue)' : '1px solid var(--sf-border)',
                        borderRadius: 8,
                        padding: 0,
                        width: 64,
                        height: 48,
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
              <div className="flex gap-1">
                <Button icon="pi pi-search-minus" text onClick={() => setZoom((z) => Math.max(1, z - 0.25))} aria-label="Zoom out" />
                <Button icon="pi pi-search-plus" text onClick={() => setZoom((z) => Math.min(3, z + 0.25))} aria-label="Zoom in" />
              </div>
            </div>
          </div>

          <div className="sf-surface mt-3" style={{ padding: '1rem' }}>
            <div className="sf-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
              Evidence history
            </div>
            <div className="flex flex-column gap-1">
              {allPhotos.map((photo) => {
                const info = requiredPhotoTypes.find((rt) => rt.code === photo.photoType);
                return (
                  <div key={photo.id} className="flex align-items-center gap-2" style={{ fontSize: '0.78rem', opacity: photo.isSuperseded ? 0.55 : 1 }}>
                    <StatusBadge status={photo.aiResult} size="sm" />
                    <span>{info?.title}</span>
                    {photo.isSuperseded && <span className="sf-muted">(replaced)</span>}
                    <span className="sf-muted" style={{ marginLeft: 'auto' }}>
                      {new Date(photo.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="col-12 lg:col-5">
          <div className="flex flex-column gap-3">
            <div className="sf-surface" style={{ padding: '0.9rem' }}>
              <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
                Checklist
              </div>
              <div className="flex flex-column gap-1 mt-1">
                {checklistTemplate.map((t) => {
                  const answer = inspection.checklist.find((c) => c.itemCode === t.code);
                  return (
                    <div key={t.code} className="flex align-items-center gap-2" style={{ fontSize: '0.78rem' }}>
                      <StatusBadge status={answer?.result ?? 'NOT_APPLICABLE'} size="sm" />
                      {t.title}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-column gap-2">
              <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
                AI findings
              </div>
              {state.findings.filter((f) => currentPhotos.some((p) => p.id === f.photoId)).length === 0 ? (
                <p className="sf-muted" style={{ fontSize: '0.82rem' }}>No findings for the current evidence.</p>
              ) : (
                state.findings
                  .filter((f) => currentPhotos.some((p) => p.id === f.photoId))
                  .map((finding) => <AiFindingCard key={finding.id} finding={finding} />)
              )}
            </div>

            <div className="sf-surface" style={{ padding: '0.9rem' }}>
              <div className="sf-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
                Decision
              </div>
              {inspection.finalDecision ? (
                <StatusBadge status={inspection.finalDecision} />
              ) : (
                <Button label="Make supervisor decision" icon="pi pi-user-edit" onClick={() => setDialogOpen(true)} />
              )}
            </div>
          </div>
        </div>
      </div>

      <SupervisorDecisionDialog
        visible={dialogOpen}
        onHide={() => setDialogOpen(false)}
        onSubmit={(decision, reason) => {
          submitSupervisorDecision(inspection.id, targetPhoto?.id, decision, reason);
          setDialogOpen(false);
        }}
      />
    </div>
  );
}
