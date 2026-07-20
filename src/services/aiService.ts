// Mock AI review service. Returns a scripted response based on the demo
// scenario selected in the demo control drawer. No real computer vision runs.
import type { AiAnalysisResponse, DemoScenario } from '../types/domain';

interface ActiveJob {
  timeoutId: ReturnType<typeof setTimeout>;
  promise: Promise<AiAnalysisResponse>;
}

const activeJobs = new Map<string, ActiveJob>();

const MIN_DELAY_MS = 900;
const MAX_DELAY_MS = 1800;

function randomDelay(): number {
  return MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
}

function randomConfidence(min: number, max: number): number {
  return Math.round(min + Math.random() * (max - min));
}

function buildResponse(scenario: DemoScenario, photoType: string): AiAnalysisResponse {
  switch (scenario) {
    case 'BLURRY_RETAKE':
      return {
        result: 'RETAKE_REQUIRED',
        confidence: randomConfidence(20, 40),
        finding: {
          code: 'IMAGE_TOO_BLURRY',
          title: 'Image is too blurry to evaluate',
          description:
            'The photo is out of focus, so the AI cannot confirm what it shows. An unclear image is not evidence that the ULD is safe or unsafe — it simply cannot be evaluated.',
          severity: 'WARNING',
          recommendedAction: 'Retake this photo. Hold the camera steady and make sure the area is well lit.',
        },
        explanation:
          'This result means the photo quality was too low to analyze, not that a problem was found on the ULD.',
      };

    case 'LOW_CONFIDENCE':
      return {
        result: 'MANUAL_REVIEW_REQUIRED',
        confidence: randomConfidence(45, 68),
        finding: {
          code: 'LOW_AI_CONFIDENCE',
          title: 'AI confidence is too low for an automatic decision',
          description:
            'The AI could not reach a confident automatic decision for this photo. A human supervisor will look at the evidence before the ULD can move forward.',
          severity: 'INFO',
          recommendedAction: 'Wait for supervisor review, or continue with other photos.',
        },
        explanation:
          'AI assists the inspection but does not replace accountable human review when confidence is low.',
      };

    case 'LOCK_NOT_ENGAGED':
      return {
        result: 'REWORK_REQUIRED',
        confidence: randomConfidence(78, 94),
        finding: {
          code: 'LOCK_NOT_ENGAGED',
          title: 'A locking point may not be fully engaged',
          description:
            'The AI simulation detected a locking point that does not appear fully closed. This is treated as an operational issue that must be corrected before the ULD can be cleared.',
          severity: 'CRITICAL',
          boundingBox: { x: 0.32, y: 0.41, width: 0.22, height: 0.18 },
          recommendedAction:
            'Physically inspect and re-engage the locking point, then capture a replacement photo of the door and locks.',
        },
        explanation:
          'REWORK_REQUIRED blocks final clearance until the physical issue is corrected and re-photographed — the app never overwrites the original evidence.',
      };

    case 'NETWORK_FAILURE':
    case 'AUTO_PASS':
    default:
      return {
        result: 'PASS',
        confidence: randomConfidence(90, 99),
        explanation: `No issue was detected for the ${photoType.replace(/_/g, ' ').toLowerCase()} photo.`,
      };
  }
}

export function analyzePhoto(
  photoId: string,
  photoType: string,
  scenario: DemoScenario,
): Promise<AiAnalysisResponse> {
  const existing = activeJobs.get(photoId);
  if (existing) {
    return existing.promise;
  }

  let resolveFn!: (value: AiAnalysisResponse) => void;
  const promise = new Promise<AiAnalysisResponse>((resolve) => {
    resolveFn = resolve;
  });

  const timeoutId = setTimeout(() => {
    activeJobs.delete(photoId);
    resolveFn(buildResponse(scenario, photoType));
  }, randomDelay());

  activeJobs.set(photoId, { timeoutId, promise });

  return promise;
}

export function cancelAnalysis(photoId: string): void {
  const job = activeJobs.get(photoId);
  if (job) {
    clearTimeout(job.timeoutId);
    activeJobs.delete(photoId);
  }
}

export function cancelAllAnalysis(): void {
  for (const photoId of activeJobs.keys()) {
    cancelAnalysis(photoId);
  }
}

export function isAnalysisActive(photoId: string): boolean {
  return activeJobs.has(photoId);
}
