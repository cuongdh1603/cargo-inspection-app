import { Button } from 'primereact/button';
import { useState } from 'react';
import { EducationalTip } from '../../components/common/EducationalTip';
import type { Flight, Inspection, Uld } from '../../types/domain';

export function IdentifyStep({
  flight,
  uld,
  inspection,
  onConfirm,
}: {
  flight: Flight;
  uld: Uld;
  inspection: Inspection;
  onConfirm: () => void;
}) {
  const [scanned, setScanned] = useState(false);

  return (
    <div className="flex flex-column gap-3">
      <div className="sf-surface" style={{ padding: '1.2rem' }}>
        <div className="sf-muted" style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
          Flight context
        </div>
        <div style={{ fontWeight: 800, fontSize: '1.1rem', marginTop: 4 }}>{flight.flightNumber}</div>
        <p className="sf-muted" style={{ fontSize: '0.85rem' }}>
          {flight.origin} &rarr; {flight.destination} &middot; {flight.aircraftType} &middot; departs{' '}
          {flight.departureTime}
        </p>

        <hr style={{ border: 'none', borderTop: '1px solid var(--sf-border)', margin: '1rem 0' }} />

        <div className="grid">
          <div className="col-6 md:col-3">
            <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700 }}>ULD CODE</div>
            <div style={{ fontFamily: 'monospace', fontWeight: 800 }}>{uld.code}</div>
          </div>
          <div className="col-6 md:col-3">
            <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700 }}>TYPE</div>
            <div style={{ fontWeight: 700 }}>{uld.type}</div>
          </div>
          <div className="col-6 md:col-3">
            <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700 }}>OWNER CODE</div>
            <div style={{ fontWeight: 700 }}>{uld.ownerCode}</div>
          </div>
          <div className="col-6 md:col-3">
            <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700 }}>ASSIGNMENT</div>
            <div style={{ fontWeight: 700, color: 'var(--sf-green)' }}>
              <i className="pi pi-check-circle mr-1" /> Matches flight
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <Button
            label={scanned ? 'Code scanned' : 'Simulate scan'}
            icon="pi pi-camera"
            outlined
            onClick={() => setScanned(true)}
          />
          <Button
            label={inspection.identityConfirmed ? 'Identity confirmed' : 'Confirm identity'}
            icon="pi pi-check"
            disabled={inspection.identityConfirmed}
            onClick={onConfirm}
          />
        </div>
      </div>

      <EducationalTip>
        Confirming identity links every photo and checklist answer you submit to the correct ULD,
        so evidence can never be mixed up between units.
      </EducationalTip>
    </div>
  );
}
