import type { AiFinding } from '../../types/domain';

const severityColor: Record<AiFinding['severity'], string> = {
  INFO: 'var(--sf-blue)',
  WARNING: 'var(--sf-amber)',
  CRITICAL: 'var(--sf-red)',
};

export function AiFindingCard({ finding }: { finding: AiFinding }) {
  const color = severityColor[finding.severity];

  return (
    <div
      className="sf-surface"
      style={{ padding: '0.85rem', borderLeft: `3px solid ${color}`, opacity: finding.resolved ? 0.6 : 1 }}
    >
      <div className="flex justify-content-between align-items-start gap-2">
        <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{finding.title}</div>
        <span style={{ fontSize: '0.7rem', fontWeight: 700, color }}>{finding.severity}</span>
      </div>
      <p className="sf-muted" style={{ fontSize: '0.8rem', margin: '0.4rem 0' }}>
        {finding.description}
      </p>
      <div className="flex align-items-center justify-content-between" style={{ fontSize: '0.72rem' }}>
        <span className="sf-muted">Confidence: {finding.confidence}%</span>
        {finding.resolved && (
          <span style={{ color: 'var(--sf-green)', fontWeight: 700 }}>
            <i className="pi pi-check mr-1" />
            Resolved
          </span>
        )}
      </div>
      <div
        className="mt-2"
        style={{ fontSize: '0.78rem', background: 'rgba(148,163,184,0.1)', borderRadius: 8, padding: '0.5rem 0.65rem' }}
      >
        <i className="pi pi-directions mr-2" style={{ color }} />
        {finding.recommendedAction}
      </div>
    </div>
  );
}
