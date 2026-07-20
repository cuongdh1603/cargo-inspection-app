import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';
import { checklistTemplate } from '../../data/checklist';
import { requiredPhotoTypes } from '../../data/photoTypes';
import { StatusBadge } from '../../components/common/StatusBadge';
import type { AiFinding, Flight, Inspection, PhotoEvidence } from '../../types/domain';

export function CompleteStep({
  flight,
  inspection,
  currentPhotos,
  findings,
  canComplete,
  onComplete,
}: {
  flight: Flight;
  inspection: Inspection;
  currentPhotos: PhotoEvidence[];
  findings: AiFinding[];
  canComplete: boolean;
  onComplete: () => void;
}) {
  const navigate = useNavigate();
  const issuesRaised = inspection.checklist.filter((c) => c.result === 'ISSUE').length;
  const resolvedFindings = findings.filter((f) => f.resolved).length;

  return (
    <div className="flex flex-column gap-3">
      <div className="sf-surface" style={{ padding: '1rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
          Checklist summary
        </div>
        <div className="grid mt-1">
          {checklistTemplate.map((t) => {
            const answer = inspection.checklist.find((c) => c.itemCode === t.code);
            return (
              <div key={t.code} className="col-12 sm:col-6 flex align-items-center gap-2" style={{ fontSize: '0.82rem' }}>
                <StatusBadge status={answer?.result ?? 'NOT_APPLICABLE'} size="sm" />
                {t.title}
              </div>
            );
          })}
        </div>
        {issuesRaised > 0 && (
          <p className="sf-muted mt-2" style={{ fontSize: '0.78rem' }}>
            {issuesRaised} checklist issue{issuesRaised === 1 ? '' : 's'} noted with a comment.
          </p>
        )}
      </div>

      <div className="sf-surface" style={{ padding: '1rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
          Evidence summary
        </div>
        <div className="grid mt-1">
          {requiredPhotoTypes.map((rt) => {
            const photo = currentPhotos.find((p) => p.photoType === rt.code);
            return (
              <div key={rt.code} className="col-12 sm:col-6 flex align-items-center gap-2" style={{ fontSize: '0.82rem' }}>
                <StatusBadge status={photo?.aiResult ?? 'PENDING'} size="sm" />
                {rt.title}
              </div>
            );
          })}
        </div>
      </div>

      <div className="sf-surface" style={{ padding: '1rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
          Findings and corrective action
        </div>
        {findings.length === 0 ? (
          <p className="sf-muted" style={{ fontSize: '0.82rem' }}>No AI findings were raised for this ULD.</p>
        ) : (
          <p className="sf-muted" style={{ fontSize: '0.82rem' }}>
            {findings.length} finding{findings.length === 1 ? '' : 's'} raised, {resolvedFindings} resolved.
          </p>
        )}
      </div>

      <div className="sf-surface flex align-items-center justify-content-between flex-wrap gap-3" style={{ padding: '1.1rem' }}>
        <div>
          <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
            Final ULD decision
          </div>
          <div style={{ marginTop: 6 }}>
            <StatusBadge status={inspection.finalDecision ?? inspection.status} />
          </div>
        </div>
        <div className="flex gap-2">
          <Button label="Back to flight" icon="pi pi-arrow-left" outlined onClick={() => navigate(`/flights/${flight.id}`)} />
          <Button
            label={inspection.finalDecision ? 'Inspection complete' : 'Complete inspection'}
            icon="pi pi-check"
            disabled={!canComplete || Boolean(inspection.finalDecision)}
            onClick={onComplete}
          />
        </div>
      </div>
    </div>
  );
}
