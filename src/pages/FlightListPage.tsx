import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { useMemo, useState } from 'react';
import { FlightCard } from '../components/flight/FlightCard';
import { FlightTable } from '../components/flight/FlightTable';
import { PageHeader } from '../components/layout/PageHeader';
import { getFlightProgress, useAppStore } from '../store';
import type { FlightStatus } from '../types/domain';

const statusFilterOptions: { label: string; value: FlightStatus | 'ALL' }[] = [
  { label: 'All statuses', value: 'ALL' },
  { label: 'Open', value: 'OPEN' },
  { label: 'In progress', value: 'IN_PROGRESS' },
  { label: 'Ready for completion', value: 'READY_FOR_COMPLETION' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Blocked', value: 'BLOCKED' },
];

export function FlightListPage() {
  const state = useAppStore();
  const flights = state.flights;
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<FlightStatus | 'ALL'>('ALL');

  const filtered = useMemo(
    () =>
      flights.filter((f) => {
        const matchesSearch = f.flightNumber.toLowerCase().includes(search.trim().toLowerCase());
        const matchesStatus = statusFilter === 'ALL' || f.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [flights, search, statusFilter],
  );

  const totals = flights.reduce(
    (acc, f) => {
      const progress = getFlightProgress(state, f.id);
      acc.uldCount += progress.total;
      acc.passed += progress.passed;
      acc.awaitingReview += progress.awaitingReview;
      acc.blocked += progress.blocked;
      return acc;
    },
    { uldCount: 0, passed: 0, awaitingReview: 0, blocked: 0 },
  );

  function simulateScan() {
    if (flights.length === 0) return;
    const random = flights[Math.floor(Math.random() * flights.length)];
    setSearch(random.flightNumber);
  }

  return (
    <div>
      <PageHeader
        title="Flights"
        description="Select a flight to review its assigned ULDs and begin an inspection."
      />

      <div className="grid mb-4">
        {[
          { label: 'Flights today', value: flights.length, icon: 'pi-send', tone: 'blue' },
          { label: 'ULDs passed', value: totals.passed, icon: 'pi-check-circle', tone: 'green' },
          { label: 'Awaiting review', value: totals.awaitingReview, icon: 'pi-user', tone: 'amber' },
          { label: 'Blocked', value: totals.blocked, icon: 'pi-ban', tone: 'red' },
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

      <div className="flex flex-wrap gap-2 align-items-center mb-3 sf-surface" style={{ padding: '0.75rem' }}>
        <span className="p-input-icon-left" style={{ flex: '1 1 220px' }}>
          <i className="pi pi-search" />
          <InputText
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by flight number"
            className="w-full"
          />
        </span>
        <Dropdown
          value={statusFilter}
          options={statusFilterOptions}
          onChange={(e) => setStatusFilter(e.value)}
          style={{ minWidth: 200 }}
        />
        <Button label="Simulate scan" icon="pi pi-camera" outlined onClick={simulateScan} />
      </div>

      <div className="hidden md:block">
        <FlightTable flights={filtered} />
      </div>
      <div className="grid md:hidden">
        {filtered.map((flight) => (
          <div key={flight.id} className="col-12 sm:col-6">
            <FlightCard flight={flight} progress={getFlightProgress(state, flight.id)} />
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-12 sf-muted" style={{ padding: '1rem' }}>
            No flights match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}
