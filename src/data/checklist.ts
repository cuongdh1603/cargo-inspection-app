import type { ChecklistItemTemplate } from '../types/domain';

export const checklistTemplate: ChecklistItemTemplate[] = [
  {
    code: 'IDENTIFICATION_READABLE',
    title: 'Identification is readable',
    explanation:
      'The ULD code must be visible so that the evidence is linked to the correct unit.',
  },
  {
    code: 'PANELS_VISUALLY_OK',
    title: 'No obvious major panel damage',
    explanation: 'Look for visible holes, severe deformation, or sharp protruding parts.',
  },
  {
    code: 'DOOR_CLOSED',
    title: 'Door or curtain is properly closed',
    explanation: 'The opening must be secured before the ULD can move to the next stage.',
  },
  {
    code: 'LOCKS_ENGAGED',
    title: 'Locking points are engaged',
    explanation: 'Each visible locking point should appear present and fully engaged.',
  },
  {
    code: 'RESTRAINT_ATTACHED',
    title: 'Net or restraint is attached',
    explanation: 'The restraint equipment should not appear loose or disconnected.',
  },
  {
    code: 'NO_LEAK_OR_LOOSE_CARGO',
    title: 'No visible leak or loose cargo',
    explanation: 'Visible leakage or unsecured cargo requires additional attention.',
  },
];
