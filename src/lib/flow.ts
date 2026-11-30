/** The product is deliberately finite: fixed slots, two decisions, three thread states. */

export type Decision = 'like' | 'pass';
export type ThreadState = 'open' | 'awaiting' | 'closed';
export type ThreadEvent = 'send' | 'close';

export const PROMPT_SLOTS = 3;
export const CONTEXT_SLOTS = 3;

export function canDecide(remaining: number): boolean {
  return remaining > 0;
}

export function nextThreadState(current: ThreadState, event: ThreadEvent): ThreadState {
  if (event === 'close') return 'closed';
  return current === 'closed' ? 'closed' : 'awaiting';
}

export function threadVerb(state: ThreadState): string {
  if (state === 'awaiting') return 'their turn';
  if (state === 'closed') return 'closed';
  return 'your turn';
}
