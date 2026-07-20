// Mock local quality simulation (FR-07). Runs immediately in the browser
// before a photo is queued for upload: blur check, brightness check, target
// visibility check, then compression. This demo always accepts the photo
// locally — real rejection scenarios are simulated later by the AI service
// so the "why" is explained on one consistent results screen.
export interface LocalQualityStep {
  code: 'BLUR' | 'BRIGHTNESS' | 'TARGET_VISIBLE' | 'COMPRESSION';
  label: string;
}

export const localQualitySteps: LocalQualityStep[] = [
  { code: 'BLUR', label: 'Checking blur' },
  { code: 'BRIGHTNESS', label: 'Checking brightness' },
  { code: 'TARGET_VISIBLE', label: 'Checking that the ULD is visible' },
  { code: 'COMPRESSION', label: 'Compressing image' },
];

export interface LocalQualityResult {
  accepted: true;
}

export function runLocalQualityCheck(
  onStep?: (step: LocalQualityStep, index: number) => void,
): Promise<LocalQualityResult> {
  return new Promise((resolve) => {
    let index = 0;

    function next() {
      if (index >= localQualitySteps.length) {
        resolve({ accepted: true });
        return;
      }
      onStep?.(localQualitySteps[index], index);
      index += 1;
      setTimeout(next, 180 + Math.random() * 120);
    }

    next();
  });
}
