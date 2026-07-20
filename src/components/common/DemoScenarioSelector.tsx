import { demoScenarioOptions } from '../../data/scenarios';
import { useAppStore } from '../../store';

export function DemoScenarioSelector() {
  const nextScenario = useAppStore((s) => s.demoControl.nextScenario);
  const setNextScenario = useAppStore((s) => s.setNextScenario);

  return (
    <div className="flex flex-column gap-3">
      <div className="sf-disclaimer">
        <i className="pi pi-info-circle mr-2" />
        This panel controls what happens to the <strong>next photo you submit</strong>. After it
        is used once, the choice resets to Automatic pass.
      </div>

      <div className="flex flex-column gap-2">
        {demoScenarioOptions.map((option) => {
          const active = option.code === nextScenario;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setNextScenario(option.code)}
              className="sf-focusable"
              style={{
                textAlign: 'left',
                border: active ? '1px solid var(--sf-blue)' : '1px solid var(--sf-border)',
                background: active ? 'var(--sf-blue-bg)' : 'var(--sf-surface)',
                borderRadius: 10,
                padding: '0.7rem 0.85rem',
                cursor: 'pointer',
                color: 'var(--sf-text)',
              }}
            >
              <div className="flex align-items-center gap-2" style={{ fontWeight: 700, fontSize: '0.85rem' }}>
                <i className={`pi ${option.icon}`} style={{ color: active ? 'var(--sf-blue)' : 'var(--sf-text-muted)' }} />
                {option.label}
                {active && <i className="pi pi-check ml-auto" style={{ color: 'var(--sf-blue)' }} />}
              </div>
              <div className="sf-muted" style={{ fontSize: '0.75rem', marginTop: 4 }}>
                {option.description}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
