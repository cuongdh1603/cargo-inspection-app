import type { RequiredPhotoType } from '../types/domain';

export const requiredPhotoTypes: RequiredPhotoType[] = [
  {
    code: 'FRONT_FULL',
    title: 'Full front view',
    instruction: 'Keep the entire front face of the ULD inside the guide frame.',
  },
  {
    code: 'IDENTIFICATION_PLATE',
    title: 'Identification plate',
    instruction: 'Move close enough so that the ULD code is readable.',
  },
  {
    code: 'DOOR_AND_LOCKS',
    title: 'Door and locking points',
    instruction: 'Show all visible locking points and the closed door or curtain.',
  },
  {
    code: 'LEFT_SIDE',
    title: 'Left side',
    instruction: 'Capture the full side panel and lower edge.',
  },
  {
    code: 'RIGHT_SIDE',
    title: 'Right side',
    instruction: 'Capture the full side panel and lower edge.',
  },
  {
    code: 'RESTRAINT_DETAIL',
    title: 'Restraint detail',
    instruction: 'Capture the net, strap, hook, or restraint attachment clearly.',
  },
];
