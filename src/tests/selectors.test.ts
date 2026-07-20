import { describe, expect, it } from 'vitest';
import { checklistTemplate } from '../data/checklist';
import { requiredPhotoTypes } from '../data/photoTypes';
import { canCompleteFlight, canCompleteInspection } from '../store/selectors';
import type { AppState } from '../store/types';
import type { Flight, Inspection, PhotoEvidence, Uld } from '../types/domain';

function buildInspection(overrides: Partial<Inspection> = {}): Inspection {
  return {
    id: 'inspection-1',
    flightId: 'flight-1',
    uldId: 'uld-1',
    status: 'IN_PROGRESS',
    currentStep: 2,
    identityConfirmed: true,
    checklist: checklistTemplate.map((t) => ({ itemCode: t.code, result: 'PASS', note: '' })),
    photoIds: [],
    findingIds: [],
    correctiveActionIds: [],
    supervisorDecisionIds: [],
    ...overrides,
  };
}

function buildState(overrides: Partial<AppState> = {}): AppState {
  return {
    flights: [],
    ulds: [],
    inspections: [],
    photos: [],
    findings: [],
    correctiveActions: [],
    supervisorDecisions: [],
    ...overrides,
  } as unknown as AppState;
}

function passingPhoto(inspectionId: string, photoType: string): PhotoEvidence {
  return {
    id: `photo-${photoType}`,
    inspectionId,
    photoType,
    previewUrl: '/demo-images/sample.svg',
    source: 'SAMPLE',
    uploadStatus: 'UPLOADED',
    uploadProgress: 100,
    aiResult: 'PASS',
    createdAt: new Date().toISOString(),
    isSuperseded: false,
  };
}

describe('canCompleteInspection', () => {
  it('cannot complete an inspection while required photos are missing', () => {
    const inspection = buildInspection();
    // Only capture the first required photo type; the rest are missing.
    const photos = [passingPhoto(inspection.id, requiredPhotoTypes[0].code)];
    const state = buildState({ inspections: [inspection], photos });

    expect(canCompleteInspection(state, inspection.id)).toBe(false);
  });

  it('can complete an inspection once every required photo has passed', () => {
    const inspection = buildInspection({ status: 'PASS' });
    const photos = requiredPhotoTypes.map((rt) => passingPhoto(inspection.id, rt.code));
    const state = buildState({ inspections: [inspection], photos });

    expect(canCompleteInspection(state, inspection.id)).toBe(true);
  });
});

describe('canCompleteFlight', () => {
  function buildFlight(assignedUldIds: string[]): Flight {
    return {
      id: 'flight-1',
      flightNumber: 'VN215',
      flightDate: '2026-07-16',
      origin: 'HAN',
      destination: 'SGN',
      aircraftType: 'Airbus A321',
      departureTime: '14:30',
      status: 'IN_PROGRESS',
      assignedUldIds,
    };
  }

  function buildUld(id: string, inspectionId: string): Uld {
    return { id, code: id.toUpperCase(), type: 'AKE Container', ownerCode: 'VN', flightId: 'flight-1', inspectionId };
  }

  it('cannot complete a flight while any ULD inspection lacks a final decision', () => {
    const flight = buildFlight(['uld-1', 'uld-2']);
    const ulds = [buildUld('uld-1', 'inspection-1'), buildUld('uld-2', 'inspection-2')];
    const inspections = [
      buildInspection({ id: 'inspection-1', uldId: 'uld-1', status: 'PASS', finalDecision: 'PASS' }),
      buildInspection({ id: 'inspection-2', uldId: 'uld-2', status: 'IN_PROGRESS' }),
    ];
    const state = buildState({ flights: [flight], ulds, inspections });

    expect(canCompleteFlight(state, flight.id)).toBe(false);
  });

  it('can complete a flight once every assigned ULD has a final decision', () => {
    const flight = buildFlight(['uld-1', 'uld-2']);
    const ulds = [buildUld('uld-1', 'inspection-1'), buildUld('uld-2', 'inspection-2')];
    const inspections = [
      buildInspection({ id: 'inspection-1', uldId: 'uld-1', status: 'PASS', finalDecision: 'PASS' }),
      buildInspection({ id: 'inspection-2', uldId: 'uld-2', status: 'UNSERVICEABLE', finalDecision: 'UNSERVICEABLE' }),
    ];
    const state = buildState({ flights: [flight], ulds, inspections });

    expect(canCompleteFlight(state, flight.id)).toBe(true);
  });
});
