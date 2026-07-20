import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputTextarea } from 'primereact/inputtextarea';
import { RadioButton } from 'primereact/radiobutton';
import { useState } from 'react';
import type { SupervisorDecisionType } from '../../types/domain';

const decisionOptions: { value: SupervisorDecisionType; label: string; icon: string }[] = [
  { value: 'APPROVE_PASS', label: 'Approve as PASS', icon: 'pi-check-circle' },
  { value: 'REQUEST_PHOTO', label: 'Request another photo', icon: 'pi-camera' },
  { value: 'REQUIRE_REWORK', label: 'Require rework', icon: 'pi-wrench' },
  { value: 'MARK_UNSERVICEABLE', label: 'Mark ULD unserviceable', icon: 'pi-shield' },
];

export function SupervisorDecisionDialog({
  visible,
  onHide,
  onSubmit,
}: {
  visible: boolean;
  onHide: () => void;
  onSubmit: (decision: SupervisorDecisionType, reason: string) => void;
}) {
  const [decision, setDecision] = useState<SupervisorDecisionType>('APPROVE_PASS');
  const [reason, setReason] = useState('');

  function submit() {
    if (!reason.trim()) return;
    onSubmit(decision, reason.trim());
    setReason('');
    setDecision('APPROVE_PASS');
  }

  return (
    <Dialog header="Supervisor decision" visible={visible} onHide={onHide} style={{ width: 480 }} modal>
      <div className="flex flex-column gap-2 mb-3">
        {decisionOptions.map((opt) => (
          <label
            key={opt.value}
            className="flex align-items-center gap-2 sf-focusable"
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: 8,
              border: decision === opt.value ? '1px solid var(--sf-blue)' : '1px solid var(--sf-border)',
              background: decision === opt.value ? 'var(--sf-blue-bg)' : 'transparent',
              cursor: 'pointer',
            }}
          >
            <RadioButton
              name="decision"
              value={opt.value}
              onChange={(e) => setDecision(e.value)}
              checked={decision === opt.value}
            />
            <i className={`pi ${opt.icon}`} />
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{opt.label}</span>
          </label>
        ))}
      </div>

      <label style={{ fontSize: '0.78rem', fontWeight: 700 }} htmlFor="decision-reason">
        Reason (required)
      </label>
      <InputTextarea
        id="decision-reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        rows={3}
        className="w-full mt-1"
        placeholder="Explain the reason for this decision"
      />

      <div className="flex justify-content-end gap-2 mt-4">
        <Button label="Cancel" text onClick={onHide} />
        <Button label="Submit decision" disabled={!reason.trim()} onClick={submit} />
      </div>
    </Dialog>
  );
}
