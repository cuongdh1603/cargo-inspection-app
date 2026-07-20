import { Button } from 'primereact/button';
import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UldCard } from '../components/uld/UldCard';
import { UldTable } from '../components/uld/UldTable';
import { EducationalTip } from '../components/common/EducationalTip';
import { PageHeader } from '../components/layout/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { canCompleteFlight, getFlightProgress, useAppStore } from '../store';

export function FlightOverviewPage() {
  const { flightId = '' } = useParams();
  const navigate = useNavigate();
  const state = useAppStore();
  const completeFlight = useAppStore((s) => s.completeFlight);

  const flight = state.flights.find((f) => f.id === flightId);
  const ulds = useMemo(
    () => state.ulds.filter((u) => flight?.assignedUldIds.includes(u.id)),
    [state.ulds, flight],
  );
  const inspectionsById = useMemo(() => {
    const map: Record<string, (typeof state.inspections)[number] | undefined> = {};
    for (const uld of ulds) {
      map[uld.inspectionId] = state.inspections.find((i) => i.id === uld.inspectionId);
    }
    return map;
  }, [ulds, state.inspections]);

  const activity = state.activityLog.filter((a) => a.flightId === flightId).slice(0, 8);

  if (!flight) {
    return (
      <div className="sf-surface" style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Flight not found.</p>
        <Button label="Back to flights" onClick={() => navigate('/flights')} />
      </div>
    );
  }

  const progress = getFlightProgress(state, flightId);
  const canComplete = canCompleteFlight(state, flightId);

  return (
    <div>
      <PageHeader
        title={`Flight ${flight.flightNumber}`}
        breadcrumbs={[{ label: 'Flights', to: '/flights' }, { label: flight.flightNumber }]}
        description={`${flight.origin} → ${flight.destination} · ${flight.aircraftType} · departs ${flight.departureTime}`}
        actions={
          <>
            <StatusBadge status={flight.status} />
            <Button
              label="Complete flight"
              icon="pi pi-verified"
              disabled={!canComplete}
              onClick={() => completeFlight(flightId)}
            />
            <Button
              label="View report"
              icon="pi pi-file"
              outlined
              onClick={() => navigate(`/report/${flightId}`)}
            />
          </>
        }
      />

      <div className="grid mb-4">
        {[
          { label: 'Assigned ULDs', value: progress.total, icon: 'pi-th-large', tone: 'blue' },
          { label: 'Passed', value: progress.passed, icon: 'pi-check-circle', tone: 'green' },
          { label: 'Awaiting review', value: progress.awaitingReview, icon: 'pi-user', tone: 'amber' },
          { label: 'Blocked', value: progress.blocked, icon: 'pi-ban', tone: 'red' },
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

      {!canComplete && (
        <div className="mb-4">
          <EducationalTip>
            A flight can only be completed once every assigned ULD has a final status of PASS or
            UNSERVICEABLE. Open any ULD below to continue its inspection.
          </EducationalTip>
        </div>
      )}

      <div className="grid">
        <div className="col-12 lg:col-8">
          <div className="hidden md:block">
            <UldTable ulds={ulds} inspectionsById={inspectionsById} />
          </div>
          <div className="grid md:hidden">
            {ulds.map((uld) => (
              <div key={uld.id} className="col-12 sm:col-6">
                <UldCard uld={uld} inspection={inspectionsById[uld.inspectionId]} />
              </div>
            ))}
          </div>
        </div>

        <div className="col-12 lg:col-4">
          <div className="sf-surface" style={{ padding: '0.9rem' }}>
            <div className="sf-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>
              Recent activity
            </div>
            {activity.length === 0 ? (
              <p className="sf-muted" style={{ fontSize: '0.8rem' }}>No activity yet for this flight.</p>
            ) : (
              <div className="flex flex-column gap-2">
                {activity.map((entry) => (
                  <div key={entry.id} style={{ fontSize: '0.78rem' }}>
                    <div>{entry.message}</div>
                    <div className="sf-muted" style={{ fontSize: '0.68rem' }}>
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
