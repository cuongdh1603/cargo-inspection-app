import { useNavigate } from 'react-router-dom';
import type { Inspection, Uld } from '../../types/domain';
import { StatusBadge } from '../common/StatusBadge';

export function UldCard({ uld, inspection }: { uld: Uld; inspection?: Inspection }) {
  const navigate = useNavigate();
  const status = inspection?.status ?? 'NOT_STARTED';
  const photoCount = inspection?.photoIds.length ?? 0;

  return (
    <div
      className="sf-surface sf-focusable"
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/flights/${uld.flightId}/uld/${uld.id}`)}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/flights/${uld.flightId}/uld/${uld.id}`)}
      style={{ padding: '1rem', cursor: 'pointer' }}
    >
      <div className="flex justify-content-between align-items-start mb-2">
        <div>
          <div style={{ fontWeight: 800, fontFamily: 'monospace' }}>{uld.code}</div>
          <div className="sf-muted" style={{ fontSize: '0.8rem' }}>
            {uld.type} &middot; Owner {uld.ownerCode}
          </div>
        </div>
        <StatusBadge status={status} size="sm" />
      </div>
      <div className="sf-muted" style={{ fontSize: '0.78rem' }}>
        <i className="pi pi-images mr-1" />
        {photoCount} photo{photoCount === 1 ? '' : 's'} captured
      </div>
    </div>
  );
}
