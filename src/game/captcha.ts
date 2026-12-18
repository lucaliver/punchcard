import type { Rng } from '../core/rng';
import { CONFIG } from '../data/config';
import type { Chore } from './chore';

/** What a square can show (each has its icon and the request that names it, `task.captcha.ask.<id>`). */
export const CAPTCHA_KINDS = ['scissors', 'cup', 'stapler', 'plant', 'pizza', 'floppy'] as const;
export type CaptchaKind = (typeof CAPTCHA_KINDS)[number];

/** `ignored`: nothing to do with that now (no penalty). */
export type CaptchaResult = 'ok' | 'wrong' | 'ignored';
export type CaptchaAction = { kind: 'tile'; i: number } | { kind: 'verify' };

/**
 * The Algorithm's chore (`MoveDef.task` = 'captcha'): prove you are human. A grid of squares, each showing something from the office: select every square that
 * shows what it asks for, and only those, then Verify. A wrong answer is a mistake and a new grid is dealt; `rounds` right answers and it is done.
 * Pure state, driven by `Combat.captcha` (which turns a `wrong` into lost seconds) and ticked by simulated time.
 */
export class Captcha implements Chore {
  readonly id = 'captcha' as const;
  readonly covers = true;
  phase: 'pick' | 'done' = 'pick';
  /** Right answers so far, and how many it takes. */
  passed = 0;
  readonly rounds: number;
  /** What the grid asks for, its squares (row by row) and the ones selected. */
  ask: CaptchaKind = CAPTCHA_KINDS[0];
  tiles: CaptchaKind[] = [];
  readonly picked = new Set<number>();
  /** Grids dealt so far (the window draws a new one when this changes). */
  deals = 0;
  errors = 0;
  /** Seconds the mistakes have cost so far. */
  fined = 0;
  /** Seconds since it was done. */
  private t = 0;

  constructor(private readonly rng: Rng) {
    this.rounds = CONFIG.captcha.rounds;
    this.deal();
  }

  /** Selects a square, or lets it go again. */
  toggle(i: number): CaptchaResult {
    if (this.phase === 'done' || i < 0 || i >= this.tiles.length) return 'ignored';
    if (this.picked.has(i)) this.picked.delete(i);
    else this.picked.add(i);
    return 'ok';
  }

  /** Verify: right when the selection is exactly the squares that show what was asked. A wrong one deals a new grid. */
  verify(): CaptchaResult {
    if (this.phase === 'done') return 'ignored';
    const right = this.tiles.every((k, i) => (k === this.ask) === this.picked.has(i));
    if (!right) {
      this.deal();
      return 'wrong';
    }
    this.passed++;
    if (this.passed >= this.rounds) {
      this.phase = 'done';
      this.t = 0;
    } else this.deal();
    return 'ok';
  }

  /** True once the finished test has been shown long enough. */
  tick(dt: number): boolean {
    if (this.phase !== 'done') return false;
    this.t += dt;
    return this.t >= CONFIG.captcha.doneHold;
  }

  /** A new grid: something else to look for (never the same thing twice in a row), on `targets` ([min, max]) of the squares. */
  private deal(): void {
    const c = CONFIG.captcha;
    const ask = this.rng.pick(CAPTCHA_KINDS.filter((k) => k !== this.ask || !this.deals));
    const others = CAPTCHA_KINDS.filter((k) => k !== ask);
    const n = this.rng.int(c.targets[0], c.targets[1]);
    this.ask = ask;
    this.tiles = this.rng.shuffle([
      ...Array.from({ length: n }, () => ask),
      ...Array.from({ length: c.size * c.size - n }, () => this.rng.pick(others)),
    ]);
    this.picked.clear();
    this.deals++;
  }
}
