import { Button } from 'primereact/button';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { EducationalTip } from '../components/common/EducationalTip';
import { PageHeader } from '../components/layout/PageHeader';
import { InspectionContextPanel } from '../components/inspection/InspectionContextPanel';
import { InspectionStepper } from '../components/inspection/InspectionStepper';
import { ProcessingQueuePanel } from '../components/inspection/ProcessingQueuePanel';
import { AiFindingCard } from '../components/inspection/AiFindingCard';
import {
  canCompleteInspection,
  getCurrentPhotosForInspection,
  getInspectionMissingChecklistItems,
  getInspectionMissingPhotoTypes,
  getInspectionOpenFindings,
  getInspectionPendingJobs,
  useAppStore,
} from '../store';
import { AnalysisStep } from './inspectionSteps/AnalysisStep';
import { ChecklistStep } from './inspectionSteps/ChecklistStep';
import { CompleteStep } from './inspectionSteps/CompleteStep';
import { EvidenceStep } from './inspectionSteps/EvidenceStep';
import { IdentifyStep } from './inspectionSteps/IdentifyStep';

export function UldInspectionPage() {
  const { flightId = '', uldId = '' } = useParams();
  const navigate = useNavigate();
  const state = useAppStore();
  const selectUld = useAppStore((s) => s.selectUld);
  const confirmUldIdentity = useAppStore((s) => s.confirmUldIdentity);
  const answerChecklistItem = useAppStore((s) => s.answerChecklistItem);
  const setInspectionStep = useAppStore((s) => s.setInspectionStep);
  const addPhoto = useAppStore((s) => s.addPhoto);
  const replacePhoto = useAppStore((s) => s.replacePhoto);
  const removePhoto = useAppStore((s) => s.removePhoto);
  const retryUpload = useAppStore((s) => s.retryUpload);
  const markCorrectiveActionComplete = useAppStore((s) => s.markCorrectiveActionComplete);
  const completeInspection = useAppStore((s) => s.completeInspection);

  const flight = state.flights.find((f) => f.id === flightId);
  const uld = state.ulds.find((u) => u.id === uldId);
  const inspection = uld ? state.inspections.find((i) => i.id === uld.inspectionId) : undefined;

  useEffect(() => {
    if (uldId) selectUld(uldId);
  }, [uldId, selectUld]);

  if (!flight || !uld || !inspection) {
    return (
      <div className="sf-surface" style={{ padding: '2rem', textAlign: 'center' }}>
        <p>This flight or ULD could not be found.</p>
        <Button label="Back to flights" onClick={() => navigate('/flights')} />
      </div>
    );
  }

  const currentPhotos = getCurrentPhotosForInspection(state, inspection.id);
  const missingChecklist = getInspectionMissingChecklistItems(state, inspection.id);
  const missingPhotoTypes = getInspectionMissingPhotoTypes(state, inspection.id);
  const pendingJobs = getInspectionPendingJobs(state, inspection.id);
  const failedJobs = currentPhotos.filter((p) => p.uploadStatus === 'FAILED');
  const openFindings = getInspectionOpenFindings(state, inspection.id);
  const canComplete = canCompleteInspection(state, inspection.id);
  const inspectionFindings = state.findings.filter((f) =>
    currentPhotos.some((p) => p.id === f.photoId),
  );

  const step2Reachable = inspection.identityConfirmed && missingChecklist.length === 0;
  const step3Reachable = step2Reachable && missingPhotoTypes.length === 0;
  const step4Reachable = step3Reachable && canComplete;
  const maxReachedStep = inspection.identityConfirmed
    ? step4Reachable
      ? 4
      : step3Reachable
        ? 3
        : step2Reachable
          ? 2
          : 1
    : 0;
  const currentStep = Math.min(inspection.currentStep, maxReachedStep);

  function goToStep(step: number) {
    setInspectionStep(inspection!.id, step);
  }

  return (
    <div>
      <PageHeader
        title={`Inspecting ${uld.code}`}
        breadcrumbs={[
          { label: 'Flights', to: '/flights' },
          { label: flight.flightNumber, to: `/flights/${flight.id}` },
          { label: uld.code },
        ]}
      />

      <div className="mb-3">
        <InspectionStepper currentStep={currentStep} maxReachedStep={maxReachedStep} onSelect={goToStep} />
      </div>

      <div className="grid">
        <div className="col-12 lg:col-3">
          <InspectionContextPanel flight={flight} uld={uld} inspection={inspection} currentPhotos={currentPhotos} />
        </div>

        <div className="col-12 lg:col-6">
          {currentStep === 0 && (
            <IdentifyStep
              flight={flight}
              uld={uld}
              inspection={inspection}
              onConfirm={() => {
                confirmUldIdentity(inspection.id);
                goToStep(1);
              }}
            />
          )}
          {currentStep === 1 && (
            <ChecklistStep
              inspection={inspection}
              onAnswer={(itemCode, result, note) => answerChecklistItem(inspection.id, itemCode, result, note)}
            />
          )}
          {currentStep === 2 && (
            <EvidenceStep
              currentPhotos={currentPhotos}
              onCapture={(photoType, source, url) => addPhoto(inspection.id, photoType, source, url)}
              onReplace={(photoId, source, url) => replacePhoto(photoId, source, url)}
              onDelete={(photoId) => removePhoto(photoId)}
              onRetry={(photoId) => retryUpload(photoId)}
            />
          )}
          {currentStep === 3 && (
            <AnalysisStep
              inspectionId={inspection.id}
              currentPhotos={currentPhotos}
              findings={inspectionFindings}
              correctiveActions={state.correctiveActions.filter((c) => c.inspectionId === inspection.id)}
              onReplace={(photoId, source, url) => replacePhoto(photoId, source, url)}
              onMarkCorrectiveComplete={(findingId) => markCorrectiveActionComplete(inspection.id, findingId)}
            />
          )}
          {currentStep === 4 && (
            <CompleteStep
              flight={flight}
              inspection={inspection}
              currentPhotos={currentPhotos}
              findings={inspectionFindings}
              canComplete={canComplete}
              onComplete={() => completeInspection(inspection.id)}
            />
          )}

          <div className="flex justify-content-between mt-4">
            <Button
              label="Previous"
              icon="pi pi-arrow-left"
              text
              disabled={currentStep === 0}
              onClick={() => goToStep(Math.max(0, currentStep - 1))}
            />
            {currentStep < 4 && (
              <Button
                label="Next"
                icon="pi pi-arrow-right"
                iconPos="right"
                disabled={currentStep >= maxReachedStep}
                onClick={() => goToStep(Math.min(4, currentStep + 1))}
              />
            )}
          </div>
        </div>

        <div className="col-12 lg:col-3">
          <div className="flex flex-column gap-3">
            <ProcessingQueuePanel jobs={[...pendingJobs, ...failedJobs]} onRetry={retryUpload} />
            {openFindings.length > 0 && (
              <div className="flex flex-column gap-2">
                <div className="sf-muted" style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  Open findings
                </div>
                {openFindings.map((finding) => (
                  <AiFindingCard key={finding.id} finding={finding} />
                ))}
              </div>
            )}
            <EducationalTip>
              AI results, upload status, and the final decision are tracked separately. A photo can
              finish uploading long before AI — or a supervisor — decides what happens next.
            </EducationalTip>
          </div>
        </div>
      </div>
    </div>
  );
}
