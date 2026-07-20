import { InputTextarea } from 'primereact/inputtextarea';
import type { ChecklistAnswer, ChecklistItemTemplate, ChecklistResult } from '../../types/domain';
import { getStatusMeta } from '../common/statusMeta';

const options: { value: ChecklistResult; label: string }[] = [
  { value: 'PASS', label: 'Pass' },
  { value: 'ISSUE', label: 'Issue' },
  { value: 'NOT_APPLICABLE', label: 'N/A' },
];

export function ChecklistItem({
  template,
  answer,
  onChange,
}: {
  template: ChecklistItemTemplate;
  answer: ChecklistAnswer;
  onChange: (result: ChecklistResult, note?: string) => void;
}) {
  const meta = answer.result ? getStatusMeta(answer.result) : null;

  return (
    <div className="sf-surface" style={{ padding: '0.9rem' }}>
      <div className="flex justify-content-between align-items-start gap-3 flex-wrap">
        <div style={{ flex: '1 1 260px' }}>
          <div className="flex align-items-center gap-2" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
            {meta && <i className={`pi ${meta.icon}`} style={{ color: `var(--sf-${meta.tone === 'neutral' ? 'text-muted' : meta.tone})` }} />}
            {template.title}
          </div>
          <div className="sf-muted" style={{ fontSize: '0.8rem', marginTop: 3 }}>
            {template.explanation}
          </div>
        </div>

        <div className="flex gap-1" role="group" aria-label={`${template.title} result`}>
          {options.map((opt) => {
            const active = answer.result === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange(opt.value, answer.note)}
                className="sf-focusable"
                style={{
                  border: active ? '1px solid var(--sf-blue)' : '1px solid var(--sf-border)',
                  background: active ? 'var(--sf-blue-bg)' : 'transparent',
                  color: active ? 'var(--sf-blue)' : 'var(--sf-text-muted)',
                  borderRadius: 8,
                  padding: '0.4rem 0.7rem',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {answer.result === 'ISSUE' && (
        <InputTextarea
          value={answer.note ?? ''}
          onChange={(e) => onChange('ISSUE', e.target.value)}
          placeholder="Optional note about the issue"
          rows={2}
          className="w-full mt-3"
          style={{ fontSize: '0.82rem' }}
        />
      )}
    </div>
  );
}
