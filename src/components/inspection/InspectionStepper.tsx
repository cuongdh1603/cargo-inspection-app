export const inspectionStepLabels = ['Identify', 'Checklist', 'Evidence', 'Analysis', 'Complete'];

export interface InspectionStepperProps {
  currentStep: number;
  maxReachedStep: number;
  onSelect: (step: number) => void;
}

export function InspectionStepper({ currentStep, maxReachedStep, onSelect }: InspectionStepperProps) {
  return (
    <div className="flex align-items-center sf-surface" style={{ padding: '0.85rem 1rem', gap: 4 }}>
      {inspectionStepLabels.map((label, index) => {
        const reachable = index <= maxReachedStep;
        const isCurrent = index === currentStep;
        const isDone = index < currentStep;

        return (
          <div key={label} className="flex align-items-center" style={{ flex: 1 }}>
            <button
              type="button"
              disabled={!reachable}
              onClick={() => reachable && onSelect(index)}
              className="sf-focusable flex align-items-center gap-2"
              style={{
                background: 'transparent',
                border: 'none',
                cursor: reachable ? 'pointer' : 'not-allowed',
                opacity: reachable ? 1 : 0.45,
                padding: '0.3rem 0.4rem',
              }}
            >
              <span
                className="flex align-items-center justify-content-center"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  background: isDone
                    ? 'var(--sf-green)'
                    : isCurrent
                      ? 'var(--sf-blue)'
                      : 'rgba(148,163,184,0.18)',
                  color: isDone || isCurrent ? '#0b1220' : 'var(--sf-text-muted)',
                }}
              >
                {isDone ? <i className="pi pi-check" style={{ fontSize: '0.7rem' }} /> : index + 1}
              </span>
              <span
                className="hidden sm:inline"
                style={{
                  fontSize: '0.82rem',
                  fontWeight: isCurrent ? 700 : 500,
                  color: isCurrent ? 'var(--sf-text)' : 'var(--sf-text-muted)',
                }}
              >
                {label}
              </span>
            </button>
            {index < inspectionStepLabels.length - 1 && (
              <div style={{ flex: 1, height: 1, background: 'var(--sf-border)', margin: '0 4px' }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
