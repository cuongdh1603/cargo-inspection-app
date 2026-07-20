import { useNavigate } from 'react-router-dom';
import type { Flight } from '../../types/domain';
import { StatusBadge } from '../common/StatusBadge';
import type { FlightProgress } from '../../store/selectors';

export function FlightCard({ flight, progress }: { flight: Flight; progress: FlightProgress }) {
  const navigate = useNavigate();

  return (
    <div
      className="sf-surface sf-focusable"
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/flights/${flight.id}`)}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/flights/${flight.id}`)}
      style={{ padding: '1rem', cursor: 'pointer' }}
    >
      <div className="flex justify-content-between align-items-start mb-2">
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.05rem', fontFamily: 'monospace' }}>
            {flight.flightNumber}
          </div>
          <div className="sf-muted" style={{ fontSize: '0.8rem' }}>
            {flight.origin} &rarr; {flight.destination} &middot; {flight.aircraftType}
          </div>
        </div>
        <StatusBadge status={flight.status} size="sm" />
      </div>
      <div className="flex justify-content-between align-items-center sf-muted" style={{ fontSize: '0.78rem' }}>
        <span>
          <i className="pi pi-clock mr-1" />
          {flight.flightDate} &middot; {flight.departureTime}
        </span>
        <span>
          {progress.passed}/{progress.total} passed
        </span>
      </div>
    </div>
  );
}
