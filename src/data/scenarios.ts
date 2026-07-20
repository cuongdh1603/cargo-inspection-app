import type { DemoScenario } from '../types/domain';

export interface DemoScenarioOption {
  code: DemoScenario;
  label: string;
  description: string;
  icon: string;
}

export const demoScenarioOptions: DemoScenarioOption[] = [
  {
    code: 'AUTO_PASS',
    label: 'Automatic pass',
    description: 'The next submitted photo is accepted by AI with no issue.',
    icon: 'pi-check-circle',
  },
  {
    code: 'BLURRY_RETAKE',
    label: 'Blurry image',
    description: 'The next photo is too blurry to evaluate and needs a retake.',
    icon: 'pi-camera',
  },
  {
    code: 'LOW_CONFIDENCE',
    label: 'Low AI confidence',
    description: 'AI cannot confidently decide, so the photo goes to supervisor review.',
    icon: 'pi-user',
  },
  {
    code: 'LOCK_NOT_ENGAGED',
    label: 'Lock not engaged',
    description: 'AI simulates finding a locking point that is not fully engaged.',
    icon: 'pi-wrench',
  },
  {
    code: 'NETWORK_FAILURE',
    label: 'Network upload failure',
    description: 'The next upload fails partway through and must be retried.',
    icon: 'pi-wifi',
  },
];

export const defaultScenario: DemoScenario = 'AUTO_PASS';
