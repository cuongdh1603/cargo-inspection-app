import { NavLink } from 'react-router-dom';
import { primaryNavItems } from './navItems';

export function DesktopSidebar() {
  return (
    <aside
      className="hidden md:flex flex-column justify-content-between"
      style={{
        width: 232,
        flexShrink: 0,
        borderRight: '1px solid var(--sf-border)',
        background: 'var(--sf-surface)',
        height: '100%',
        padding: '1rem 0.75rem',
      }}
    >
      <nav className="flex flex-column gap-1">
        {primaryNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex align-items-center gap-2 sf-focusable${isActive ? ' sf-nav-active' : ''}`
            }
            style={({ isActive }) => ({
              padding: '0.6rem 0.75rem',
              borderRadius: 8,
              textDecoration: 'none',
              color: isActive ? '#fff' : 'var(--sf-text-muted)',
              background: isActive ? 'var(--sf-blue)' : 'transparent',
              fontSize: '0.88rem',
              fontWeight: 600,
            })}
          >
            <i className={`pi ${item.icon}`} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sf-disclaimer" style={{ fontSize: '0.68rem' }}>
        Educational simulation only. Not a certified airline safety system.
      </div>
    </aside>
  );
}
