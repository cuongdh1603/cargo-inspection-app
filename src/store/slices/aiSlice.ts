import { analyzePhoto } from '../../services/aiService';
import { generateId } from '../../services/ids';
import type { AiFinding, CorrectiveAction } from '../../types/domain';
import { nowIso, refreshInspection } from '../helpers';
import type { AiSliceActions, AiSliceState, GetState, SetState } from '../types';

export function createAiSlice(set: SetState, get: GetState): AiSliceState & AiSliceActions {
  return {
    findings: [],
    supervisorDecisions: [],

    startAiAnalysis: (photoId) => {
      const photo = get().photos.find((p) => p.id === photoId);
      if (!photo) return;

      analyzePhoto(photoId, photo.photoType, photo.appliedScenario ?? 'AUTO_PASS').then(
        (response) => {
          const stillCurrent = get().photos.find((p) => p.id === photoId);
          if (!stillCurrent || stillCurrent.isSuperseded) return;
          get().applyAiResult(photoId, response);
        },
      );
    },

    applyAiResult: (photoId, response) => {
      const photo = get().photos.find((p) => p.id === photoId);
      if (!photo) return;

      let findingId: string | undefined;
      const newFindings: AiFinding[] = [];
      const newCorrectiveActions: CorrectiveAction[] = [];

      if (response.finding) {
        findingId = generateId('finding');
        newFindings.push({
          id: findingId,
          photoId,
          code: response.finding.code,
          title: response.finding.title,
          description: response.finding.description,
          severity: response.finding.severity,
          confidence: response.confidence,
          boundingBox: response.finding.boundingBox,
          recommendedAction: response.finding.recommendedAction,
          resolved: false,
        });

        if (response.result === 'REWORK_REQUIRED') {
          newCorrectiveActions.push({
            id: generateId('corrective'),
            inspectionId: photo.inspectionId,
            findingId,
            photoType: photo.photoType,
          });
        }
      }

      set((s) => ({
        photos: s.photos.map((p) =>
          p.id === photoId
            ? { ...p, aiResult: response.result, aiConfidence: response.confidence }
            : p,
        ),
        findings: [...s.findings, ...newFindings],
        correctiveActions: [...s.correctiveActions, ...newCorrectiveActions],
        inspections: s.inspections.map((i) =>
          i.id === photo.inspectionId
            ? { ...i, findingIds: findingId ? [...i.findingIds, findingId] : i.findingIds }
            : i,
        ),
      }));

      refreshInspection(get, set, photo.inspectionId);

      if (response.result === 'PASS') {
        get().pushNotification('success', 'Photo accepted', response.explanation);
      } else if (response.result === 'RETAKE_REQUIRED') {
        get().pushNotification('warn', 'Retake needed', response.explanation);
      } else if (response.result === 'MANUAL_REVIEW_REQUIRED') {
        get().pushNotification('info', 'Sent to supervisor review', response.explanation);
      } else if (response.result === 'REWORK_REQUIRED') {
        get().pushNotification('error', 'Corrective action required', response.explanation);
      }
    },

    submitSupervisorDecision: (inspectionId, photoId, decision, reason) => {
      const decisionId = generateId('decision');
      const inspection = get().inspections.find((i) => i.id === inspectionId);
      if (!inspection) return;

      set((s) => ({
        supervisorDecisions: [
          ...s.supervisorDecisions,
          {
            id: decisionId,
            inspectionId,
            decision,
            reason,
            decidedAt: nowIso(),
            decidedBy: 'Supervisor (demo)',
          },
        ],
        inspections: s.inspections.map((i) =>
          i.id === inspectionId
            ? { ...i, supervisorDecisionIds: [...i.supervisorDecisionIds, decisionId] }
            : i,
        ),
      }));

      if (decision === 'MARK_UNSERVICEABLE') {
        set((s) => ({
          inspections: s.inspections.map((i) =>
            i.id === inspectionId
              ? {
                  ...i,
                  status: 'UNSERVICEABLE',
                  finalDecision: 'UNSERVICEABLE',
                  completedAt: nowIso(),
                }
              : i,
          ),
        }));
        get().pushNotification('error', 'ULD marked unserviceable', reason);
        refreshInspection(get, set, inspectionId);
        const uld = get().ulds.find((u) => u.inspectionId === inspectionId);
        if (uld) {
          get().logActivity(uld.flightId, `ULD ${uld.code} marked UNSERVICEABLE: ${reason}`, uld.id);
        }
        return;
      }

      if (!photoId) return;

      if (decision === 'APPROVE_PASS') {
        set((s) => ({
          photos: s.photos.map((p) => (p.id === photoId ? { ...p, aiResult: 'PASS' } : p)),
          findings: s.findings.map((f) => (f.photoId === photoId ? { ...f, resolved: true } : f)),
        }));
      } else if (decision === 'REQUEST_PHOTO') {
        set((s) => ({
          photos: s.photos.map((p) => (p.id === photoId ? { ...p, aiResult: 'RETAKE_REQUIRED' } : p)),
        }));
      } else if (decision === 'REQUIRE_REWORK') {
        const photo = get().photos.find((p) => p.id === photoId);
        const existingFinding = get().findings.find((f) => f.photoId === photoId && !f.resolved);
        let findingId = existingFinding?.id;

        if (!findingId && photo) {
          findingId = generateId('finding');
          set((s) => ({
            findings: [
              ...s.findings,
              {
                id: findingId!,
                photoId,
                code: 'SUPERVISOR_REWORK',
                title: 'Supervisor requested rework',
                description: reason,
                severity: 'CRITICAL',
                confidence: 100,
                recommendedAction: reason,
                resolved: false,
              },
            ],
            correctiveActions: [
              ...s.correctiveActions,
              {
                id: generateId('corrective'),
                inspectionId,
                findingId: findingId!,
                photoType: photo.photoType,
              },
            ],
          }));
        }

        set((s) => ({
          photos: s.photos.map((p) => (p.id === photoId ? { ...p, aiResult: 'REWORK_REQUIRED' } : p)),
        }));
      }

      refreshInspection(get, set, inspectionId);
      const uld = get().ulds.find((u) => u.inspectionId === inspectionId);
      if (uld) {
        get().logActivity(uld.flightId, `Supervisor decision for ULD ${uld.code}: ${decision}`, uld.id);
      }
    },
  };
}
