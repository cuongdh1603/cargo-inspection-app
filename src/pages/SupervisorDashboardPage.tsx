import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { useAppStore } from '../store';
import type { Inspection } from '../types/domain';

function InspectionQueueTable({
  inspections,
  onOpen,
  emptyMessage,
}: {
  inspections: (Inspection & { flightNumber: string; uldCode: string })[];
  onOpen: (id: string) => void;
  emptyMessage: string;
}) {
  return (
    <DataTable
      value={inspections}
      className="sf-surface"
      emptyMessage={emptyMessage}
      onRowClick={(e) => onOpen((e.data as Inspection).id)}
      rowHover
      style={{ cursor: 'pointer' }}
    >
      <Column field="flightNumber" header="Flight" style={{ fontFamily: 'monospace', fontWeight: 700 }} />
      <Column field="uldCode" header="ULD" style={{ fontFamily: 'monospace' }} />
      <Column header="Status" body={(i: Inspection) => <StatusBadge status={i.status} size="sm" />} />
      <Column
        header="Started"
        body={(i: Inspection) => (i.startedAt ? new Date(i.startedAt).toLocaleString() : '—')}
      />
    </DataTable>
  );
}

export function SupervisorDashboardPage() {
  const state = useAppStore();
  const navigate = useNavigate();

  const enriched = useMemo(
    () =>
      state.inspections.map((inspection) => {
        const uld = state.ulds.find((u) => u.inspectionId === inspection.id);
        const flight = uld ? state.flights.find((f) => f.id === uld.flightId) : undefined;
        return { ...inspection, flightNumber: flight?.flightNumber ?? '—', uldCode: uld?.code ?? '—' };
      }),
    [state.inspections, state.ulds, state.flights],
  );

  const pendingReview = enriched.filter((i) => i.status === 'MANUAL_REVIEW_REQUIRED');
  const reworkQueue = enriched.filter((i) => i.status === 'REWORK_REQUIRED');
  const unserviceable = enriched.filter((i) => i.status === 'UNSERVICEABLE');
  const today = new Date().toDateString();
  const completedToday = enriched.filter(
    (i) => i.completedAt && new Date(i.completedAt).toDateString() === today,
  );

  return (
    <div>
      <PageHeader
        title="Supervisor dashboard"
        description="Review manual review cases, corrective action, and unserviceable ULDs across all flights."
      />

      <div className="grid mb-4">
        {[
          { label: 'Pending review', value: pendingReview.length, icon: 'pi-user', tone: 'amber' },
          { label: 'Rework queue', value: reworkQueue.length, icon: 'pi-wrench', tone: 'red' },
          { label: 'Unserviceable', value: unserviceable.length, icon: 'pi-shield', tone: 'red' },
          { label: 'Completed today', value: completedToday.length, icon: 'pi-check-circle', tone: 'green' },
        ].map((kpi) => (
          <div key={kpi.label} className="col-6 lg:col-3">
            <div className="sf-surface" style={{ padding: '1rem' }}>
              <div className="flex align-items-center gap-2 sf-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                <i className={`pi ${kpi.icon}`} style={{ color: `var(--sf-${kpi.tone})` }} />
                {kpi.label}
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: 4 }}>{kpi.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-column gap-4">
        <div>
          <div className="mb-2" style={{ fontWeight: 700 }}>Pending manual review</div>
          <InspectionQueueTable
            inspections={pendingReview}
            onOpen={(id) => navigate(`/supervisor/reviews/${id}`)}
            emptyMessage="No inspections are waiting for manual review."
          />
        </div>
        <div>
          <div className="mb-2" style={{ fontWeight: 700 }}>Rework queue</div>
          <InspectionQueueTable
            inspections={reworkQueue}
            onOpen={(id) => navigate(`/supervisor/reviews/${id}`)}
            emptyMessage="No ULDs currently require rework."
          />
        </div>
        <div>
          <div className="mb-2" style={{ fontWeight: 700 }}>Unserviceable cases</div>
          <InspectionQueueTable
            inspections={unserviceable}
            onOpen={(id) => navigate(`/supervisor/reviews/${id}`)}
            emptyMessage="No ULDs have been marked unserviceable."
          />
        </div>
      </div>
    </div>
  );
}
