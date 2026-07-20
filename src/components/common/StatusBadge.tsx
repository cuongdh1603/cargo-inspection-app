import { getStatusMeta } from './statusMeta';

const toneStyles: Record<string, { bg: string; fg: string }> = {
  green: { bg: 'var(--sf-green-bg)', fg: 'var(--sf-green)' },
  amber: { bg: 'var(--sf-amber-bg)', fg: 'var(--sf-amber)' },
  red: { bg: 'var(--sf-red-bg)', fg: 'var(--sf-red)' },
  blue: { bg: 'var(--sf-blue-bg)', fg: 'var(--sf-blue)' },
  neutral: { bg: 'rgba(148,163,184,0.14)', fg: '#94a3b8' },
};

export interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const meta = getStatusMeta(status);
  const style = toneStyles[meta.tone];
  const padding = size === 'sm' ? '0.15rem 0.5rem' : '0.3rem 0.7rem';
  const fontSize = size === 'sm' ? '0.7rem' : '0.78rem';

  return (
    <span
      className="inline-flex align-items-center gap-2"
      style={{
        background: style.bg,
        color: style.fg,
        borderRadius: 999,
        padding,
        fontSize,
        fontWeight: 600,
        whiteSpace: 'nowrap',
        border: `1px solid ${style.fg}33`,
      }}
    >
      <i className={`pi ${meta.icon}`} style={{ fontSize: size === 'sm' ? '0.7rem' : '0.8rem' }} />
      {meta.label}
    </span>
  );
}
