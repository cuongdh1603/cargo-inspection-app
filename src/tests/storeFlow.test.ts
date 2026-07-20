import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checklistTemplate } from '../data/checklist';
import { requiredPhotoTypes } from '../data/photoTypes';
import { useAppStore } from '../store';
import { canCompleteInspection, getInspectionById } from '../store/selectors';

const INSPECTION_ID = 'inspection-001';

function getPhoto(photoId: string) {
  return useAppStore.getState().photos.find((p) => p.id === photoId)!;
}

async function addAndSettle(photoType: string, url = '/demo-images/sample.svg') {
  const photoId = useAppStore.getState().addPhoto(INSPECTION_ID, photoType, 'SAMPLE', url);
  await vi.runAllTimersAsync();
  return photoId;
}

beforeEach(() => {
  vi.useFakeTimers();
  useAppStore.getState().resetDemo('ALL');
  useAppStore.getState().confirmUldIdentity(INSPECTION_ID);
  for (const item of checklistTemplate) {
    useAppStore.getState().answerChecklistItem(INSPECTION_ID, item.code, 'PASS');
  }
});

afterEach(() => {
  vi.useRealTimers();
});

describe('upload retry', () => {
  it('changes a FAILED upload to UPLOADED after retry', async () => {
    useAppStore.getState().setNextScenario('NETWORK_FAILURE');
    const photoId = useAppStore.getState().addPhoto(INSPECTION_ID, 'FRONT_FULL', 'SAMPLE', '/demo-images/FRONT_FULL.svg');

    await vi.runAllTimersAsync();
    expect(getPhoto(photoId).uploadStatus).toBe('FAILED');

    useAppStore.getState().retryUpload(photoId);
    await vi.runAllTimersAsync();

    expect(getPhoto(photoId).uploadStatus).toBe('UPLOADED');
  });
});

describe('retake / replace photo', () => {
  it('supersedes the old photo but preserves it in history', async () => {
    const firstId = await addAndSettle('FRONT_FULL', '/demo-images/FRONT_FULL.svg');
    const secondId = await addAndSettle('FRONT_FULL', '/demo-images/FRONT_FULL_v2.svg');

    const state = useAppStore.getState();
    const first = state.photos.find((p) => p.id === firstId)!;
    const second = state.photos.find((p) => p.id === secondId)!;

    expect(first.isSuperseded).toBe(true);
    expect(second.isSuperseded).toBe(false);
    expect(second.supersedesPhotoId).toBe(firstId);
    // The original photo is still present in state — history is not deleted.
    expect(state.photos.some((p) => p.id === firstId)).toBe(true);
  });
});

describe('manual review approval', () => {
  it('moves the inspection to PASS once a supervisor approves the flagged photo', async () => {
    const otherTypes = requiredPhotoTypes.filter((rt) => rt.code !== 'RESTRAINT_DETAIL');
    for (const rt of otherTypes) {
      await addAndSettle(rt.code);
    }

    useAppStore.getState().setNextScenario('LOW_CONFIDENCE');
    const flaggedId = await addAndSettle('RESTRAINT_DETAIL');

    expect(getPhoto(flaggedId).aiResult).toBe('MANUAL_REVIEW_REQUIRED');
    expect(getInspectionById(useAppStore.getState(), INSPECTION_ID)?.status).toBe('MANUAL_REVIEW_REQUIRED');

    useAppStore.getState().submitSupervisorDecision(INSPECTION_ID, flaggedId, 'APPROVE_PASS', 'Reviewed manually, looks fine.');

    const state = useAppStore.getState();
    expect(getInspectionById(state, INSPECTION_ID)?.status).toBe('PASS');
    expect(canCompleteInspection(state, INSPECTION_ID)).toBe(true);
  });
});

describe('rework requirement', () => {
  it('blocks inspection completion until the corrective action is resolved', async () => {
    const otherTypes = requiredPhotoTypes.filter((rt) => rt.code !== 'DOOR_AND_LOCKS');
    for (const rt of otherTypes) {
      await addAndSettle(rt.code);
    }

    useAppStore.getState().setNextScenario('LOCK_NOT_ENGAGED');
    const flaggedId = await addAndSettle('DOOR_AND_LOCKS');

    expect(getPhoto(flaggedId).aiResult).toBe('REWORK_REQUIRED');

    const state = useAppStore.getState();
    expect(getInspectionById(state, INSPECTION_ID)?.status).toBe('REWORK_REQUIRED');
    expect(canCompleteInspection(state, INSPECTION_ID)).toBe(false);
  });
});
