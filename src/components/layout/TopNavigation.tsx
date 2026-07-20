import { Button } from 'primereact/button';
import { confirmDialog } from 'primereact/confirmdialog';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store';

export interface TopNavigationProps {
  onOpenNavDrawer: () => void;
  onToggleDemoDrawer: () => void;
}

export function TopNavigation({ onOpenNavDrawer, onToggleDemoDrawer }: TopNavigationProps) {
  const resetDemo = useAppStore((s) => s.resetDemo);
  const navigate = useNavigate();

  function handleFullReset() {
    confirmDialog({
      header: 'Reset entire demo?',
      message:
        'This clears every flight, ULD, and inspection back to the starting sample data. This cannot be undone.',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Reset demo',
      rejectLabel: 'Cancel',
      acceptClassName: 'p-button-danger',
      accept: () => {
        resetDemo('ALL');
        navigate('/');
      },
    });
  }

  return (
    <header
      className="flex align-items-center justify-content-between"
      style={{
        height: 60,
        padding: '0 1rem',
        borderBottom: '1px solid var(--sf-border)',
        background: 'var(--sf-surface)',
        flexShrink: 0,
      }}
    >
      <div className="flex align-items-center gap-3">
        <Button
          icon="pi pi-bars"
          text
          className="md:hidden"
          onClick={onOpenNavDrawer}
          aria-label="Open navigation"
        />
        <div className="flex align-items-center gap-2">
          <i className="pi pi-shield" style={{ color: 'var(--sf-green)', fontSize: '1.3rem' }} />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.95rem', lineHeight: 1.1 }}>ULD SafeFlow</div>
            <div className="sf-muted" style={{ fontSize: '0.65rem' }}>
              Training demo
            </div>
          </div>
        </div>
      </div>

      <div className="flex align-items-center gap-2">
        <span
          className="hidden md:inline-flex align-items-center gap-2 sf-muted"
          style={{ fontSize: '0.75rem' }}
        >
          <i className="pi pi-user" /> Trainee &amp; Supervisor demo
        </span>
        <Button
          label="Demo controls"
          icon="pi pi-sliders-h"
          severity="secondary"
          outlined
          size="small"
          onClick={onToggleDemoDrawer}
        />
        <Button
          label="Reset"
          icon="pi pi-refresh"
          severity="danger"
          outlined
          size="small"
          onClick={handleFullReset}
        />
      </div>
    </header>
  );
}
