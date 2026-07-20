import { requiredPhotoTypes } from '../../data/photoTypes';
import type { Flight, Inspection, PhotoEvidence, Uld } from '../../types/domain';

export function InspectionContextPanel({
  flight,
  uld,
  inspection,
  currentPhotos,
}: {
  flight: Flight;
  uld: Uld;
  inspection: Inspection;
  currentPhotos: PhotoEvidence[];
}) {
  const checklistDone = inspection.checklist.filter((c) => c.result !== null).length;
  const checklistTotal = inspection.checklist.length;

  return (
    <div className="flex flex-column gap-3">
      <div className="sf-surface" style={{ padding: '0.9rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700 }}>
          Flight
        </div>
        <div style={{ fontWeight: 800, fontFamily: 'monospace' }}>{flight.flightNumber}</div>
        <div className="sf-muted" style={{ fontSize: '0.78rem' }}>
          {flight.origin} &rarr; {flight.destination} &middot; {flight.departureTime}
        </div>
      </div>

      <div className="sf-surface" style={{ padding: '0.9rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700 }}>
          ULD identity
        </div>
        <div style={{ fontWeight: 800, fontFamily: 'monospace' }}>{uld.code}</div>
        <div className="sf-muted" style={{ fontSize: '0.78rem' }}>
          {uld.type} &middot; Owner {uld.ownerCode}
        </div>
      </div>

      <div className="sf-surface" style={{ padding: '0.9rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700, marginBottom: 6 }}>
          Checklist progress
        </div>
        <div className="flex align-items-center gap-2">
          <div style={{ flex: 1, height: 6, borderRadius: 4, background: 'rgba(148,163,184,0.18)' }}>
            <div
              style={{
                width: `${checklistTotal ? (checklistDone / checklistTotal) * 100 : 0}%`,
                height: '100%',
                borderRadius: 4,
                background: 'var(--sf-blue)',
              }}
            />
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>
            {checklistDone}/{checklistTotal}
          </span>
        </div>
      </div>

      <div className="sf-surface" style={{ padding: '0.9rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>
          Required evidence
        </div>
        <div className="flex flex-column gap-2">
          {requiredPhotoTypes.map((rt) => {
            const photo = currentPhotos.find((p) => p.photoType === rt.code);
            const done = Boolean(photo && photo.aiResult === 'PASS');
            const attention =
              photo && (photo.aiResult === 'RETAKE_REQUIRED' || photo.aiResult === 'REWORK_REQUIRED');
            return (
              <div key={rt.code} className="flex align-items-center gap-2" style={{ fontSize: '0.8rem' }}>
                <i
                  className={`pi ${done ? 'pi-check-circle' : attention ? 'pi-exclamation-circle' : photo ? 'pi-clock' : 'pi-circle'}`}
                  style={{
                    color: done
                      ? 'var(--sf-green)'
                      : attention
                        ? 'var(--sf-red)'
                        : photo
                          ? 'var(--sf-blue)'
                          : 'var(--sf-text-muted)',
                  }}
                />
                <span className={done ? '' : 'sf-muted'}>{rt.title}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
