import type { Machine } from './machines';

/** A machine New can create on: saved, and not known to be offline. */
export function reachable(machine: Machine): boolean {
  return machine.current || machine.state !== 'dimmed';
}

/**
 * The machine New starts on, until the person picks one. One machine picked in home's chips (All
 * off) wins: New was pressed on that machine. Under All, New starts on the last machine it created
 * on while that one can take a create, else on the machine the phone is on. A repository's own +
 * names a repository on the machine the phone is on, so it starts there. `fromLastPick` says the
 * last pick decided it, so the sheet's "was your last pick" line describes what is selected.
 */
export function startingNewMachine({ saved, all, lastNew, fromRepository = false }: {
  saved: readonly Machine[];
  /** All machines is selected in home's chips (and shown: two or more saved). */
  all: boolean;
  lastNew: string | null;
  fromRepository?: boolean;
}): { key: string | undefined; fromLastPick: boolean } {
  const current = saved.find(machine => machine.current);
  const last = saved.find(machine => machine.key === lastNew);
  if (all && !fromRepository && last && reachable(last)) return { key: last.key, fromLastPick: true };
  return { key: current?.key, fromLastPick: false };
}
