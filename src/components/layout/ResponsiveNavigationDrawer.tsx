import { Sidebar } from 'primereact/sidebar';
import { NavLink } from 'react-router-dom';
import { primaryNavItems } from './navItems';

export interface ResponsiveNavigationDrawerProps {
  visible: boolean;
  onHide: () => void;
}

export function ResponsiveNavigationDrawer({ visible, onHide }: ResponsiveNavigationDrawerProps) {
  return (
    <Sidebar visible={visible} onHide={onHide} className="sf-nav-drawer" showCloseIcon>
      <div className="flex align-items-center gap-2 mb-4">
        <i className="pi pi-shield" style={{ color: 'var(--sf-green)', fontSize: '1.3rem' }} />
        <span style={{ fontWeight: 800 }}>ULD SafeFlow</span>
      </div>
      <nav className="flex flex-column gap-1">
        {primaryNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={onHide}
            className={({ isActive }) => (isActive ? 'sf-nav-active' : '')}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '0.7rem 0.85rem',
              borderRadius: 8,
              textDecoration: 'none',
              color: isActive ? '#fff' : 'var(--sf-text-muted)',
              background: isActive ? 'var(--sf-blue)' : 'transparent',
              fontWeight: 600,
            })}
          >
            <i className={`pi ${item.icon}`} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </Sidebar>
  );
}
