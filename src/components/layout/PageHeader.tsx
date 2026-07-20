import type { ReactNode } from 'react';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

export interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
}

export function PageHeader({ title, description, breadcrumbs, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-column gap-2 mb-4">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <div className="flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>{title}</h1>
          {description && (
            <p className="sf-muted" style={{ margin: '0.35rem 0 0', maxWidth: 640, fontSize: '0.9rem' }}>
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex align-items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
