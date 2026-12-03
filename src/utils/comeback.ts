export type BlockerTypeId = 'overwhelmed' | 'invisible-progress' | 'setback' | 'drained';

export interface ComebackGuidance {
  id: BlockerTypeId;
  label: string;
  reframeHeadline: string;
  truthStatement: string;
  microStep: string;
  evidenceNote: string;
}

export const COMEBACK_STORAGE_KEY = 'nexora-comeback-count';

export const COMEBACK_GUIDANCE_LIST: ComebackGuidance[] = [
  {
    id: 'overwhelmed',
    label: 'The project feels too massive',
    reframeHeadline: 'Shrink the horizon to the next single file, page, or test.',
    truthStatement:
      'Overwhelm happens when your brain tries to carry the finished architecture all at once instead of today’s single brick.',
    microStep:
      'Pick one tiny deliverable you can finish in 10 minutes—one paragraph, one function, or one sketch—and ignore the rest until the timer ends.',
    evidenceNote:
      'Research on implementation intentions shows concrete "next physical action" framing significantly reduces procrastination under ambiguity.',
  },
  {
    id: 'invisible-progress',
    label: 'Progress feels slow or invisible',
    reframeHeadline: 'Foundational work looks quiet right before everything connects.',
    truthStatement:
      'Every meaningful technical, creative, or academic build spends weeks below the surface wiring structure before visible polish clicks into place.',
    microStep:
      'List three things your project can do today that did not exist two weeks ago, then complete one small improvement to verify forward motion.',
    evidenceNote:
      'Visible milestone logs combat the recency bias that makes long-horizon work feel stagnant mid-build.',
  },
  {
    id: 'setback',
    label: 'Hit a tough bug, rejection, or mistake',
    reframeHeadline: 'A failed attempt gave you diagnostic data you did not have yesterday.',
    truthStatement:
      'Major projects rarely progress in straight lines. Bugs, harsh feedback, and false starts narrow down what actually works.',
    microStep:
      'Separate the flawed draft from your identity: write down the single root cause in one plain sentence, then test one calm fix.',
    evidenceNote:
      'Iterative engineering postmortems turn setbacks into repeatable checklists rather than reasons to abandon core goals.',
  },
  {
    id: 'drained',
    label: 'Energy and focus feel depleted',
    reframeHeadline: 'Pause to refuel before deciding anything permanent about quitting.',
    truthStatement:
      'Never judge a long-term project’s worth at your lowest energy point of the week. Fatigue disguises itself as doubt.',
    microStep:
      'Take 2 minutes of slow breathing, drink water, step outside for daylight, and write a 3-bullet "restart note" for tomorrow morning.',
    evidenceNote:
      'Brief physical recovery breaks restore prefrontal executive control faster than forcing low-energy screen hours.',
  },
];

export function getComebackGuidance(id: BlockerTypeId): ComebackGuidance {
  return COMEBACK_GUIDANCE_LIST.find((item) => item.id === id) ?? COMEBACK_GUIDANCE_LIST[0];
}

export function formatCountdownMmSs(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
