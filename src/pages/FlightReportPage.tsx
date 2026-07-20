import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable, type DataTableExpandedRows } from 'primereact/datatable';
import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { requiredPhotoTypes } from '../data/photoTypes';
import { PageHeader } from '../components/layout/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { getAllPhotosForInspection, getFlightProgress, useAppStore } from '../store';
import type { Inspection } from '../types/domain';

export function FlightReportPage() {
  const { flightId = '' } = useParams();
  const navigate = useNavigate();
  const state = useAppStore();

  const flight = state.flights.find((f) => f.id === flightId);
  const ulds = useMemo(
    () => state.ulds.filter((u) => flight?.assignedUldIds.includes(u.id)),
    [state.ulds, flight],
  );
  const rows = useMemo(
    () =>
      ulds.map((uld) => ({
        uld,
        inspection: state.inspections.find((i) => i.id === uld.inspectionId),
      })),
    [ulds, state.inspections],
  );
  const activity = state.activityLog.filter((a) => a.flightId === flightId);
  const [expandedRows, setExpandedRows] = useState<DataTableExpandedRows>({});

  if (!flight) {
    return (
      <div className="sf-surface" style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Flight not found.</p>
        <Button label="Back to flights" onClick={() => navigate('/flights')} />
      </div>
    );
  }

  const progress = getFlightProgress(state, flightId);

  function exportJson() {
    if (!flight) return;
    const payload = {
      flight,
      ulds,
      inspections: ulds.map((u) => state.inspections.find((i) => i.id === u.inspectionId)),
      photos: ulds.flatMap((u) => getAllPhotosForInspection(state, u.inspectionId)),
      findings: state.findings.filter((f) =>
        ulds.some((u) => getAllPhotosForInspection(state, u.inspectionId).some((p) => p.id === f.photoId)),
      ),
      activity,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${flight.flightNumber}-report.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <PageHeader
        title={`Report — Flight ${flight.flightNumber}`}
        breadcrumbs={[{ label: 'Flights', to: '/flights' }, { label: flight.flightNumber, to: `/flights/${flight.id}` }, { label: 'Report' }]}
        actions={<Button label="Export JSON" icon="pi pi-download" outlined onClick={exportJson} />}
      />

      <div className="sf-disclaimer mb-4">
        This report is generated from simulated demo data for training purposes only.
      </div>

      <div className="grid mb-4">
        {[
          { label: 'Total ULDs', value: progress.total, icon: 'pi-th-large', tone: 'blue' },
          { label: 'Passed', value: progress.passed, icon: 'pi-check-circle', tone: 'green' },
          { label: 'Blocked / unserviceable', value: progress.blocked, icon: 'pi-ban', tone: 'red' },
          { label: 'Awaiting review', value: progress.awaitingReview, icon: 'pi-user', tone: 'amber' },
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

      <DataTable
        value={rows}
        className="sf-surface mb-4"
        dataKey="uld.id"
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data as DataTableExpandedRows)}
        rowExpansionTemplate={(row: { uld: (typeof rows)[number]['uld']; inspection?: Inspection }) => (
          <div style={{ padding: '0.75rem 1rem' }}>
            <div className="sf-muted" style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>
              Evidence
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {requiredPhotoTypes.map((rt) => {
                const photo = row.inspection
                  ? getAllPhotosForInspection(state, row.inspection.id).find(
                      (p) => p.photoType === rt.code && !p.isSuperseded,
                    )
                  : undefined;
                return (
                  <span key={rt.code} className="flex align-items-center gap-1" style={{ fontSize: '0.78rem' }}>
                    <StatusBadge status={photo?.aiResult ?? 'PENDING'} size="sm" />
                    {rt.title}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      >
        <Column expander style={{ width: '3rem' }} />
        <Column header="ULD" body={(r: (typeof rows)[number]) => r.uld.code} style={{ fontFamily: 'monospace', fontWeight: 700 }} />
        <Column header="Type" body={(r: (typeof rows)[number]) => r.uld.type} />
        <Column
          header="Final status"
          body={(r: (typeof rows)[number]) => (
            <StatusBadge status={r.inspection?.finalDecision ?? r.inspection?.status ?? 'NOT_STARTED'} size="sm" />
          )}
        />
        <Column
          header="Completed"
          body={(r: (typeof rows)[number]) =>
            r.inspection?.completedAt ? new Date(r.inspection.completedAt).toLocaleString() : '—'
          }
        />
      </DataTable>

      <div className="sf-surface" style={{ padding: '1rem' }}>
        <div className="sf-muted mb-2" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
          Inspection timeline
        </div>
        {activity.length === 0 ? (
          <p className="sf-muted" style={{ fontSize: '0.82rem' }}>No activity recorded yet.</p>
        ) : (
          <div className="flex flex-column gap-2">
            {activity
              .slice()
              .reverse()
              .map((entry) => (
                <div key={entry.id} className="flex justify-content-between" style={{ fontSize: '0.8rem' }}>
                  <span>{entry.message}</span>
                  <span className="sf-muted">{new Date(entry.timestamp).toLocaleString()}</span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
