import type { Rng } from '../core/rng';
import { BadgeSwipe } from './badge';
import { Captcha } from './captcha';
import { CheckoutLane } from './checkout';
import { CoffeeTask } from './coffee';
import { GrillLine } from './grill';
import { ShellGame } from './shells';
import { SlideDance } from './slide';
import { SushiOrder } from './sushi';
import type { CombatCard, Plate, TaskId } from './types';

/**
 * What every chore (`MoveDef.task`) has in common: pure state of something the hero does by hand while an enemy move charges, seeded by `combat.rng`.
 * `Combat` holds one at a time (`Combat.chore`) and only needs this much; the hand's own moves go through the chore's class (`Combat.coffee`, `Combat.pickShell`).
 */
export interface Chore {
  readonly id: TaskId;
  /** Where it stands; `'done'` once the hero has finished it (the move is off while the result is shown). */
  readonly phase: string;
  /** Whether its window covers the belt and the sleeve (belt cards and stashing are out of reach meanwhile). */
  readonly covers: boolean;
  /** The card the belt deals instead of the deck while the chore is on (its id and plate), given the cards riding it now; null lets the deck deal. */
  serve?(onBelt: readonly CombatCard[]): { id: string; plate?: Plate } | null;
  /** A multiplier on the belt's speed while the chore is on (the music follows it). */
  readonly beltMul?: number;
  /** Mistakes so far, and the seconds they have cost the hero (`Combat` adds them to the move's countdown). */
  errors: number;
  fined: number;
  /** Advances by simulated time; true once it is done and has been shown long enough. */
  tick(dt: number): boolean;
  /** Mistakes the clock made since this was last asked (a patty left to burn, a call left unanswered): `Combat` fines each one like a wrong touch, and the chore forgets them. */
  lapses?(): number;
}

/** One entry per `TaskId`: a new chore is a class, an entry here, a window and the config it names. */
export const CHORES: Record<TaskId, (rng: Rng) => Chore> = {
  coffee: (rng) => new CoffeeTask(rng),
  shells: (rng) => new ShellGame(rng),
  sushi: (rng) => new SushiOrder(rng),
  badge: (rng) => new BadgeSwipe(rng),
  checkout: (rng) => new CheckoutLane(rng),
  grill: (rng) => new GrillLine(rng),
  slide: (rng) => new SlideDance(rng),
  captcha: (rng) => new Captcha(rng),
};
