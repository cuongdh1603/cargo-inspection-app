import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { useNavigate } from 'react-router-dom';
import type { Inspection, Uld } from '../../types/domain';
import { StatusBadge } from '../common/StatusBadge';

export function UldTable({
  ulds,
  inspectionsById,
}: {
  ulds: Uld[];
  inspectionsById: Record<string, Inspection | undefined>;
}) {
  const navigate = useNavigate();

  return (
    <DataTable
      value={ulds}
      className="sf-surface"
      onRowClick={(e) => {
        const uld = e.data as Uld;
        navigate(`/flights/${uld.flightId}/uld/${uld.id}`);
      }}
      emptyMessage="No ULDs match the current filters."
      rowHover
      style={{ cursor: 'pointer' }}
    >
      <Column field="code" header="ULD code" style={{ fontFamily: 'monospace', fontWeight: 700 }} />
      <Column field="type" header="Type" />
      <Column field="ownerCode" header="Owner" />
      <Column
        header="Photos"
        body={(u: Uld) => inspectionsById[u.inspectionId]?.photoIds.length ?? 0}
      />
      <Column
        header="Status"
        body={(u: Uld) => (
          <StatusBadge status={inspectionsById[u.inspectionId]?.status ?? 'NOT_STARTED'} size="sm" />
        )}
      />
    </DataTable>
  );
}
