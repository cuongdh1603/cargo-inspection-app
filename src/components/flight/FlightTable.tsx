import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { useNavigate } from 'react-router-dom';
import { useAppStore, getFlightProgress } from '../../store';
import type { Flight } from '../../types/domain';
import { StatusBadge } from '../common/StatusBadge';

export function FlightTable({ flights }: { flights: Flight[] }) {
  const navigate = useNavigate();
  const state = useAppStore();

  return (
    <DataTable
      value={flights}
      className="sf-surface"
      selectionMode="single"
      onSelectionChange={() => {}}
      onRowClick={(e) => navigate(`/flights/${(e.data as Flight).id}`)}
      emptyMessage="No flights match the current filters."
      rowHover
      style={{ cursor: 'pointer' }}
    >
      <Column field="flightNumber" header="Flight" style={{ fontFamily: 'monospace', fontWeight: 700 }} />
      <Column
        header="Route"
        body={(f: Flight) => (
          <span>
            {f.origin} <i className="pi pi-arrow-right mx-1" style={{ fontSize: '0.7rem' }} /> {f.destination}
          </span>
        )}
      />
      <Column field="aircraftType" header="Aircraft" />
      <Column header="Departure" body={(f: Flight) => `${f.flightDate} · ${f.departureTime}`} />
      <Column
        header="ULD progress"
        body={(f: Flight) => {
          const progress = getFlightProgress(state, f.id);
          return (
            <span className="sf-muted">
              {progress.passed}/{progress.total} passed
              {progress.awaitingReview > 0 && `, ${progress.awaitingReview} in review`}
              {progress.blocked > 0 && `, ${progress.blocked} blocked`}
            </span>
          );
        }}
      />
      <Column header="Status" body={(f: Flight) => <StatusBadge status={f.status} size="sm" />} />
    </DataTable>
  );
}
