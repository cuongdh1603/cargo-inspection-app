// Mock, promise-based upload service. Simulates a chunked network upload
// with independent progress per photo. No real network calls are made.
import { generateId } from './ids';

export interface UploadOptions {
  shouldFail: boolean;
  onProgress: (progress: number) => void;
}

export interface UploadResult {
  storageKey: string;
}

interface ActiveJob {
  jobId: string;
  timeoutId: ReturnType<typeof setTimeout>;
  promise: Promise<UploadResult>;
}

const activeJobs = new Map<string, ActiveJob>();

const MIN_TICK_MS = 150;
const MAX_TICK_MS = 300;
const FAIL_AT_PROGRESS = 60;

function randomTick(): number {
  return MIN_TICK_MS + Math.random() * (MAX_TICK_MS - MIN_TICK_MS);
}

function randomStep(): number {
  return 8 + Math.random() * 14;
}

/**
 * Starts (or reuses) an upload job for a given photo. Calling this again for
 * a photo that already has an active job returns the same in-flight promise,
 * which keeps retries and duplicate submissions idempotent.
 */
export function uploadPhoto(photoId: string, options: UploadOptions): Promise<UploadResult> {
  const existing = activeJobs.get(photoId);
  if (existing) {
    return existing.promise;
  }

  const jobId = generateId('upload-job');
  let progress = 0;
  let resolveFn!: (value: UploadResult) => void;
  let rejectFn!: (reason: Error) => void;

  const promise = new Promise<UploadResult>((resolve, reject) => {
    resolveFn = resolve;
    rejectFn = reject;
  });

  const job: ActiveJob = { jobId, timeoutId: setTimeout(() => {}, 0), promise };
  activeJobs.set(photoId, job);

  function tick() {
    progress = Math.min(100, progress + randomStep());

    if (options.shouldFail && progress >= FAIL_AT_PROGRESS) {
      options.onProgress(FAIL_AT_PROGRESS);
      activeJobs.delete(photoId);
      rejectFn(new Error('Simulated network failure during upload.'));
      return;
    }

    options.onProgress(Math.round(progress));

    if (progress >= 100) {
      activeJobs.delete(photoId);
      resolveFn({ storageKey: `mock-storage/${photoId}/${jobId}` });
      return;
    }

    job.timeoutId = setTimeout(tick, randomTick());
  }

  job.timeoutId = setTimeout(tick, randomTick());

  return promise;
}

export function cancelUpload(photoId: string): void {
  const job = activeJobs.get(photoId);
  if (job) {
    clearTimeout(job.timeoutId);
    activeJobs.delete(photoId);
  }
}

export function cancelAllUploads(): void {
  for (const photoId of activeJobs.keys()) {
    cancelUpload(photoId);
  }
}

export function isUploadActive(photoId: string): boolean {
  return activeJobs.has(photoId);
}
