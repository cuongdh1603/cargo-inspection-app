import { ConfirmDialog } from 'primereact/confirmdialog';
import { Sidebar } from 'primereact/sidebar';
import { useState, type ReactNode } from 'react';
import { NotificationToastBridge } from '../common/NotificationToastBridge';
import { DemoScenarioSelector } from '../common/DemoScenarioSelector';
import { DesktopSidebar } from './DesktopSidebar';
import { ResponsiveNavigationDrawer } from './ResponsiveNavigationDrawer';
import { TopNavigation } from './TopNavigation';

export function AppShell({ children }: { children: ReactNode }) {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [demoDrawerOpen, setDemoDrawerOpen] = useState(false);

  return (
    <div className="flex flex-column" style={{ height: '100vh', overflow: 'hidden' }}>
      <TopNavigation
        onOpenNavDrawer={() => setNavDrawerOpen(true)}
        onToggleDemoDrawer={() => setDemoDrawerOpen((v) => !v)}
      />
      <div className="flex flex-1" style={{ minHeight: 0 }}>
        <DesktopSidebar />
        <main
          className="flex-1 sf-scroll-thin"
          style={{ overflowY: 'auto', padding: '1.5rem' }}
        >
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>{children}</div>
        </main>
      </div>

      <ResponsiveNavigationDrawer visible={navDrawerOpen} onHide={() => setNavDrawerOpen(false)} />

      <Sidebar
        visible={demoDrawerOpen}
        onHide={() => setDemoDrawerOpen(false)}
        position="right"
        className="sf-demo-drawer"
        style={{ width: 340 }}
      >
        <div className="flex align-items-center gap-2 mb-3">
          <i className="pi pi-sliders-h" style={{ color: 'var(--sf-blue)' }} />
          <span style={{ fontWeight: 800 }}>Demo controls</span>
        </div>
        <DemoScenarioSelector />
      </Sidebar>

      <ConfirmDialog />
      <NotificationToastBridge />
    </div>
  );
}
