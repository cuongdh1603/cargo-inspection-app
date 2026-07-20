import type { ReactNode } from 'react';

export interface EducationalTipProps {
  title?: string;
  children: ReactNode;
}

export function EducationalTip({ title = 'Why this matters', children }: EducationalTipProps) {
  return (
    <div
      className="flex gap-3 p-3"
      style={{
        background: 'var(--sf-blue-bg)',
        border: '1px solid rgba(59,130,246,0.35)',
        borderRadius: 10,
      }}
    >
      <i className="pi pi-lightbulb" style={{ color: 'var(--sf-blue)', fontSize: '1.1rem', marginTop: 2 }} />
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--sf-blue)' }}>{title}</div>
        <div className="sf-muted" style={{ fontSize: '0.82rem', marginTop: 2, lineHeight: 1.5 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
