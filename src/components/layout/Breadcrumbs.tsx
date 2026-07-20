import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex align-items-center gap-2 sf-muted" style={{ fontSize: '0.78rem' }}>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex align-items-center gap-2">
          {index > 0 && <i className="pi pi-angle-right" style={{ fontSize: '0.65rem' }} />}
          {item.to ? (
            <Link to={item.to} className="sf-focusable" style={{ color: 'var(--sf-text-muted)', textDecoration: 'none' }}>
              {item.label}
            </Link>
          ) : (
            <span style={{ color: 'var(--sf-text)' }}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
