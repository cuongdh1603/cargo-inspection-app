import { Button } from 'primereact/button';
import { requiredPhotoTypes } from '../../data/photoTypes';
import type { AiFinding, CorrectiveAction } from '../../types/domain';
import { AiFindingCard } from './AiFindingCard';
import { EvidenceCapturePanel } from './EvidenceCapturePanel';

export function CorrectiveActionPanel({
  finding,
  correctiveAction,
  onMarkComplete,
  onCapture,
}: {
  finding: AiFinding;
  correctiveAction?: CorrectiveAction;
  onMarkComplete: () => void;
  onCapture: (source: 'CAMERA' | 'UPLOAD' | 'SAMPLE', previewUrl: string) => void;
}) {
  const photoType = requiredPhotoTypes.find((rt) => rt.code === correctiveAction?.photoType);
  const markedComplete = Boolean(correctiveAction?.markedCompleteAt);

  return (
    <div className="flex flex-column gap-3">
      <AiFindingCard finding={finding} />

      {!markedComplete ? (
        <div className="sf-surface" style={{ padding: '0.9rem' }}>
          <p className="sf-muted" style={{ fontSize: '0.82rem' }}>
            Read the recommended action above, physically correct the issue on the ULD, then confirm
            below before capturing a replacement photo.
          </p>
          <Button label="Mark correction as completed" icon="pi pi-check" onClick={onMarkComplete} />
        </div>
      ) : photoType ? (
        <EvidenceCapturePanel photoType={photoType} onCapture={onCapture} />
      ) : null}
    </div>
  );
}
