import { describe, expect, it } from 'vitest';
import type { Combat } from '../../src/game/combat';
import { type BadgeSwipe, GLITCHES } from '../../src/game/badge';
import { CoffeeTask } from '../../src/game/coffee';
import { SushiOrder } from '../../src/game/sushi';
import { Rng } from '../../src/core/rng';
import { CONFIG } from '../../src/data/config';
import { BOARD_BLOCK, ENEMIES } from '../../src/data/enemies';
import { CARDS } from '../../src/data/cards';
import { setup, run, coffeeOf, shellsOf, sushiOf, badgeOf, captchaOf, checkoutOf, grillOf, slideOf } from './helpers';

const COFFEE_MOVE = ENEMIES.slavesCeo.specials.find((m) => m.task === 'coffee')!;

describe("the Boss's coffee", () => {
  it('lays the cup, the spoon and the fork on the tray in a different order from one order to the next', () => {
    const trays = Array.from({ length: 20 }, (_, seed) => new CoffeeTask(new Rng(seed)).tray);
    for (const tray of trays) expect([...tray].sort()).toEqual(['cup', 'fork', 'spoon']);
    expect(new Set(trays.map((tr) => tr.join())).size).toBeGreaterThan(1);
  });

  /** The machine's coffee move is up first, then it idles for good. */
  const coffeeFight = (): Combat => {
    const idle = { id: 'wait', intent: 'idle', windup: 9999 } as const;
    const c = setup({
      enemy: { ...ENEMIES.slavesCeo, main: idle, specials: [COFFEE_MOVE], every: 1 },
      hp: 80,
      maxHp: 80,
    });
    c.skipEnemyMove();
    return c;
  };
  /** Keys in the code, then puts in coins the slot takes until the price is paid. */
  const pay = (c: Combat): void => {
    const task = coffeeOf(c);
    for (const key of task.code) expect(c.coffee({ kind: 'key', key })).toBe('ok');
    while (task.phase === 'coins') c.coffee({ kind: 'coin', id: task.coins.find((x) => !x.used && task.fits(x))!.id });
  };
  /** Does the whole chore with the right moves, up to pressing start (the fork on the tray is a mistake: it costs seconds). */
  const doChore = (c: Combat): void => {
    const task = coffeeOf(c);
    pay(c);
    expect(c.coffee({ kind: 'item', item: 'fork' })).toBe('wrong');
    // The spoon waits for the cup.
    expect(c.coffee({ kind: 'item', item: 'spoon' })).toBe('wrong');
    expect(c.coffee({ kind: 'item', item: 'cup' })).toBe('ok');
    expect(c.coffee({ kind: 'item', item: 'spoon' })).toBe('ok');
    for (let i = 0; i < task.sugar; i++) c.coffee({ kind: 'sugar', by: 1 });
    expect(c.coffee({ kind: 'start' })).toBe('ok');
  };

  it('a window covers the belt and the sleeve; doing the chore in time cancels the move and stuns the machine', () => {
    const c = coffeeFight();
    const phases: string[] = [];
    const said: string[] = [];
    c.events.on((e) => {
      if (e.type === 'task') phases.push(e.phase);
      if (e.type === 'speech') said.push(e.key);
    });
    expect(c.chore).toBeNull();
    run(c, CONFIG.introTime + 0.1);
    expect(c.chore?.phase).toBe('code');
    const uid = c.belt[0].card.uid;
    expect(c.isCovered(uid)).toBe(true);
    expect(c.playCard(uid)).toBe(false);
    expect(c.stash(uid)).toBe(false);
    // Out of order, a step does nothing and costs nothing.
    const before = c.enemy.timer;
    expect(c.coffee({ kind: 'start' })).toBe('ignored');
    expect(c.enemy.timer).toBe(before);
    doChore(c);
    expect(c.chore?.phase).toBe('brew');
    run(c, CONFIG.coffee.brewTime + CONFIG.coffee.doneHold + 0.1);
    expect(c.chore).toBeNull();
    expect(c.hero.hp).toBe(80);
    expect(c.has('enemy', 'stun')).toBe(true);
    expect(phases).toEqual(['open', 'wrong', 'wrong', 'done']);
    expect(said).toEqual(['enemy.slavesCeo.order', 'enemy.slavesCeo.calm']);
    expect(c.isCovered(uid)).toBe(false);
  });

  it('a mistake takes seconds off the countdown, up to a cap; when it runs out the hit lands and the window closes', () => {
    const c = coffeeFight();
    const phases: string[] = [];
    c.events.on((e) => {
      if (e.type === 'task') phases.push(e.phase);
    });
    run(c, CONFIG.introTime + 0.1);
    const task = coffeeOf(c);
    const wrong = (task.code[0] % CONFIG.coffee.keys) + 1;
    const t0 = c.enemy.timer;
    expect(c.coffee({ kind: 'key', key: wrong })).toBe('wrong');
    expect(c.enemy.timer).toBeCloseTo(t0 + CONFIG.coffee.penalty, 5);
    for (let i = 0; i < 10; i++) c.coffee({ kind: 'key', key: wrong });
    expect(task.fined).toBe(CONFIG.coffee.penaltyMax);
    expect(task.keysDone).toBe(0);
    run(c, COFFEE_MOVE.windup);
    expect(c.hero.hp).toBeLessThan(80);
    expect(phases).toContain('close');
    expect(phases.filter((x) => x === 'wrong')).toHaveLength(11);
  });

  it('no handful of coins fewer than the minimum ever makes the price, and a price has cents', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const task = new CoffeeTask(new Rng(seed));
      const n = task.coins.length;
      for (let mask = 1; mask < 1 << n; mask++) {
        const picked = task.coins.filter((_, i) => mask & (1 << i));
        if (picked.reduce((sum, x) => sum + x.value, 0) === task.price)
          expect(picked.length, `seed ${seed}`).toBeGreaterThanOrEqual(CONFIG.coffee.minCoins);
      }
      expect(task.price).toBeGreaterThanOrEqual(CONFIG.coffee.price[0]);
      expect(task.price).toBeLessThanOrEqual(CONFIG.coffee.price[1]);
    }
  });

  it('the slot only takes coins the purse can still make the price with, so any order of good coins pays up', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const task = new CoffeeTask(new Rng(seed));
      for (const key of task.code) task.act({ kind: 'key', key });
      for (const coin of task.coins) {
        if (task.phase !== 'coins') break;
        const was = task.paid;
        const fits = task.fits(coin);
        expect(task.act({ kind: 'coin', id: coin.id }), `seed ${seed}`).toBe(fits ? 'ok' : 'wrong');
        if (!fits) expect(task.paid).toBe(was);
      }
      expect(task.paid, `seed ${seed}`).toBe(task.price);
      expect(task.phase).toBe('place');
    }
  });
});

describe('the Board', () => {
  const idle = { id: 'wait', intent: 'idle', windup: 9999 } as const;
  /** The Board with its moves put away, so the phases can be walked through by damage alone. */
  const quietBoard = () =>
    setup({
      enemy: { ...ENEMIES.theBoard, main: idle, specials: [], phases: ENEMIES.theBoard.phases!.map((p) => ({ ...p, main: idle, specials: [] })) },
    });
  const hit = (c: Combat, n: number): void => {
    c.damage('hero', 'enemy', n, { raw: true }, 'hero');
  };

  it('loses a head at 200 and again at 100 HP: its pattern and its belt change each time', () => {
    const c = quietBoard();
    run(c, CONFIG.introTime);
    const seen: number[] = [];
    c.events.on((e) => {
      if (e.type === 'phase') seen.push(e.index);
    });
    expect(c.enemy.maxHp).toBe(300);
    expect(c.stacks('enemy', 'strength')).toBe(2);
    expect(c.beltRows).toBe(3);
    const slow = c.beltRate();
    c.enemy.block = 0;
    hit(c, 99);
    expect(c.enemy.phase).toBe(0);
    hit(c, 1);
    expect(c.enemy.hp).toBe(200);
    expect(c.enemy.phase).toBe(1);
    expect(c.beltRows).toBe(2);
    expect(c.rowsOpen).toBe(2);
    expect(c.belt.every((b) => b.row < 2)).toBe(true);
    expect(c.beltRate()).toBeGreaterThan(slow);
    expect(c.foe).toBe(c.enemy.def.phases![0]);
    expect(c.enemy.block).toBe(BOARD_BLOCK);
    c.enemy.block = 0;
    hit(c, 100);
    expect(c.enemy.phase).toBe(2);
    expect(c.beltRows).toBe(2);
    expect(c.foe).toBe(c.enemy.def.phases![1]);
    expect(c.enemy.block).toBe(BOARD_BLOCK);
    expect(seen).toEqual([1, 2]);
  });

  it('one big blow can take it through two phases at once', () => {
    const c = quietBoard();
    c.enemy.block = 0;
    hit(c, 250);
    expect(c.enemy.phase).toBe(2);
  });
});

describe('the shell game', () => {
  const audit = ENEMIES.theBoard.phases![1].specials[0];
  /** The audit is up first, then the Board idles for good. */
  const auditFight = (move = audit): Combat => {
    const c = setup({
      enemy: {
        ...ENEMIES.theBoard,
        belt: undefined,
        phases: undefined,
        start: [],
        main: { id: 'wait', intent: 'idle', windup: 9999 },
        specials: [move],
        every: 1,
      },
    });
    c.skipEnemyMove();
    return c;
  };
  /** Runs until the cards have been shuffled and wait for a pick. */
  const untilPick = (c: Combat): void => {
    for (let i = 0; i < 60 * 30 && c.chore?.phase !== 'pick'; i++) c.tick(1 / 60);
  };

  it('a window covers the belt and the sleeve; the right card in time cancels the move and stuns the Board', () => {
    const c = auditFight();
    const said: string[] = [];
    c.events.on((e) => {
      if (e.type === 'speech') said.push(e.key);
    });
    run(c, CONFIG.introTime + 0.1);
    const game = shellsOf(c);
    expect(game.phase).toBe('show');
    expect(c.isCovered(c.belt[0].card.uid)).toBe(true);
    expect(c.pickShell(0)).toBe('ignored');
    untilPick(c);
    expect([...game.slots].sort()).toEqual([0, 1, 2]);
    expect(c.pickShell(game.prizePlace)).toBe('ok');
    run(c, CONFIG.shells.doneHold + 0.1);
    expect(c.chore).toBeNull();
    expect(c.hero.hp).toBe(80);
    expect(c.has('enemy', 'stun')).toBe(true);
    expect(said).toEqual(['enemy.theBoard.order', 'enemy.theBoard.calm']);
  });

  it('a wrong card costs seconds and starts the round again; when the countdown runs out the hit lands', () => {
    const c = auditFight();
    run(c, CONFIG.introTime + 0.1);
    untilPick(c);
    const game = shellsOf(c);
    const t0 = c.enemy.timer;
    expect(c.pickShell((game.prizePlace + 1) % 3)).toBe('wrong');
    expect(c.enemy.timer).toBeCloseTo(t0 + CONFIG.shells.penalty, 5);
    expect(game.phase).toBe('reveal');
    run(c, CONFIG.shells.revealTime + 0.1);
    expect(game.phase).toBe('show');
    expect(game.round).toBe(1);
    run(c, audit.windup);
    expect(c.hero.hp).toBeLessThan(80);
    expect(c.chore).toBeNull();
  });

  it('the penalty stops at its cap', () => {
    const c = auditFight({ ...audit, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const game = shellsOf(c);
    for (let i = 0; i < 10; i++) {
      untilPick(c);
      c.pickShell((game.prizePlace + 1) % 3);
      run(c, CONFIG.shells.revealTime + 0.1);
    }
    expect(game.fined).toBe(CONFIG.shells.penaltyMax);
  });
});

describe("the Sushi Chef's slips", () => {
  const omakase = ENEMIES.sushiChef.specials.find((m) => m.task === 'sushi')!;
  /** The Omakase is up first, then the Chef idles for good. */
  const omakaseFight = (move = omakase): Combat => {
    const c = setup({
      enemy: { ...ENEMIES.sushiChef, main: { id: 'wait', intent: 'idle', windup: 9999 }, specials: [move], every: 1 },
      hp: 80,
      maxHp: 80,
    });
    c.skipEnemyMove();
    return c;
  };
  const plates = (c: Combat) => c.belt.filter((b) => CARDS[b.card.id].sushi);
  type Wanted = { id: string; plate?: string };
  type BeltCard = Combat['belt'][number]['card'];
  /** Runs until a plate like this one rides the belt (a trap has no plate). */
  const untilOn = (c: Combat, want: Wanted): BeltCard => {
    const is = (b: Combat['belt'][number]) => b.card.id === want.id && b.card.plate === want.plate;
    for (let i = 0; i < 60 * 40 && !c.belt.some(is); i++) c.tick(1 / 60);
    return c.belt.find(is)!.card;
  };
  /** A dish no slip asks for on a plate none asks for. */
  const stray = (order: SushiOrder): Wanted => {
    const dish = Object.keys(CARDS).find((id) => CARDS[id].sushi === 'piece' && !order.slips.flat().some((p) => p.id === id))!;
    return { id: dish, plate: 'pink' };
  };
  /** Eats both slips, one right piece at a time (the first slip's first). */
  const eatAll = (c: Combat): void => {
    const order = sushiOf(c);
    while (order.phase === 'eat') expect(c.playCard(untilOn(c, order.wanted[0]).uid)).toBe(true);
  };

  it('two slips of dishes on coloured plates; the belt serves nothing but sushi and covers nothing: the cards already there and the sleeve stay in reach', () => {
    const c = omakaseFight();
    run(c, CONFIG.introTime + 0.1);
    const order = sushiOf(c);
    expect(order.slips).toHaveLength(CONFIG.sushi.slips);
    for (const slip of order.slips) expect(slip).toHaveLength(CONFIG.sushi.length);
    expect(order.slips.flat().every((p) => CARDS[p.id].sushi === 'piece' && ['pink', 'blue', 'yellow'].includes(p.plate))).toBe(true);
    expect(order.covers).toBe(false);
    const before = c.belt.map((b) => b.card.uid);
    expect(before.length).toBeGreaterThan(0);
    expect(c.isCovered(before[0])).toBe(false);
    run(c, 6);
    const fresh = c.belt.filter((b) => !before.includes(b.card.uid));
    expect(fresh.length).toBeGreaterThan(0);
    expect(fresh.every((b) => CARDS[b.card.id].sushi)).toBe(true);
    // Every dish dealt (but the fugu) has a plate colour.
    expect(fresh.every((b) => CARDS[b.card.id].sushi === 'trap' || b.card.plate)).toBe(true);
    expect(c.stash(before.find((uid) => c.belt.some((b) => b.card.uid === uid))!)).toBe(true);
  });

  it('either slip can be served by a piece, the plate matters, and finishing both cancels the move and stuns the Chef', () => {
    const c = omakaseFight({ ...omakase, windup: 999 });
    const said: string[] = [];
    c.events.on((e) => {
      if (e.type === 'speech') said.push(e.key);
    });
    run(c, CONFIG.introTime + 0.1);
    const order = sushiOf(c);
    // The right dish on the wrong plate is wrong.
    const [first] = order.wanted;
    const plate = (['pink', 'blue', 'yellow'] as const).find((p) => !order.wanted.some((w) => w.id === first.id && w.plate === p))!;
    expect(c.playCard(c.addTempCard(first.id, 'belt', false, 0, { plate }).uid)).toBe(false);
    expect(order.errors).toBe(1);
    // The second slip can be served before the first.
    const second = order.wanted[1];
    if (!(second.id === first.id && second.plate === first.plate)) {
      expect(c.playCard(untilOn(c, second).uid)).toBe(true);
      expect(order.eaten).toEqual([0, 1]);
    }
    eatAll(c);
    expect(order.phase).toBe('done');
    expect(order.eatenCount).toBe(order.total);
    expect(plates(c)).toHaveLength(0);
    run(c, CONFIG.sushi.doneHold + 0.1);
    expect(c.chore).toBeNull();
    // (the one wrong plate bit; the move itself never landed)
    expect(c.hero.hp).toBe(80 - CONFIG.sushi.wrongHp);
    expect(c.has('enemy', 'stun')).toBe(true);
    expect(said).toEqual(['enemy.sushiChef.order', 'enemy.sushiChef.calm']);
    run(c, 8);
    expect(plates(c)).toHaveLength(0);
  });

  it('the belt speeds up with every piece eaten, and is back to normal when the order is done', () => {
    const c = omakaseFight({ ...omakase, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const order = sushiOf(c);
    const base = c.beltRate() / CONFIG.sushi.beltFrom;
    expect(c.beltRate()).toBeCloseTo(base * CONFIG.sushi.beltFrom, 5);
    let last = c.beltRate();
    while (order.eatenCount < order.total - 1) {
      expect(c.playCard(untilOn(c, order.wanted[0]).uid)).toBe(true);
      expect(c.beltRate()).toBeGreaterThan(last);
      last = c.beltRate();
    }
    expect(last).toBeLessThan(base * CONFIG.sushi.beltTo);
    expect(last).toBeGreaterThan((base * (CONFIG.sushi.beltFrom + CONFIG.sushi.beltTo)) / 2);
    c.playCard(untilOn(c, order.wanted[0]).uid);
    expect(order.phase).toBe('done');
    expect(c.beltRate()).toBeCloseTo(base, 5);
  });

  it('a wrong plate costs HP and seconds (the seconds up to a cap) and stays on the belt', () => {
    const c = omakaseFight({ ...omakase, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const order = sushiOf(c);
    const { id, plate } = stray(order);
    const piece = c.addTempCard(id, 'belt', false, 0, { plate: plate as 'pink' });
    const t0 = c.enemy.timer;
    const hp = c.hero.hp;
    expect(c.playCard(piece.uid)).toBe(false);
    expect(c.enemy.timer).toBeCloseTo(t0 + CONFIG.sushi.penalty, 5);
    expect(c.hero.hp).toBe(hp - CONFIG.sushi.wrongHp);
    expect(order.errors).toBe(1);
    expect(c.belt.some((b) => b.card.uid === piece.uid)).toBe(true);
    for (let i = 0; i < 10; i++) c.playCard(piece.uid);
    expect(order.fined).toBe(CONFIG.sushi.penaltyMax);
    expect(order.eatenCount).toBe(0);
  });

  it('a piece a slip asks for riding off the belt costs seconds and is dealt again; the order is never starved, nothing reaches the deck', () => {
    const c = omakaseFight({ ...omakase, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const order = sushiOf(c);
    const hp = c.hero.hp;
    for (let i = 0; i < 4; i++) {
      run(c, 12);
      untilOn(c, order.wanted[0]);
    }
    expect(c.hero.hp).toBe(hp);
    expect(order.errors).toBeGreaterThan(0);
    expect(order.fined).toBeLessThanOrEqual(CONFIG.sushi.penaltyMax);
    expect(order.eatenCount).toBe(0);
    expect([...c.draw, ...c.discard, ...c.exhaust].some((x) => CARDS[x.id].sushi)).toBe(false);
  });

  it('the fugu is never on a slip; eating it bites, costs seconds and is gone, and the belt deals strays more as the order goes on', () => {
    const c = omakaseFight({ ...omakase, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const order = sushiOf(c);
    expect(order.slips.flat().every((p) => CARDS[p.id].sushi === 'piece')).toBe(true);
    c.addTempCard('sushiFugu', 'belt');
    const fugu = c.belt.find((b) => b.card.id === 'sushiFugu')!.card;
    const hp = c.hero.hp;
    const t0 = c.enemy.timer;
    expect(c.playCard(fugu.uid)).toBe(false);
    expect(c.hero.hp).toBe(hp - CARDS.sushiFugu.vals[0]);
    expect(c.enemy.timer).toBeCloseTo(t0 + CONFIG.sushi.penalty, 5);
    expect(c.belt.some((b) => b.card.uid === fugu.uid)).toBe(false);
    expect(order.eatenCount).toBe(0);
    const strays = (eaten: number): number => {
      const o = new SushiOrder(new Rng(5));
      for (let i = 0; i < eaten; i++) o.eat(o.wanted[0].id, o.wanted[0].plate);
      const left = o.slips.flatMap((sl, k) => sl.slice(o.eaten[k]));
      let n = 0;
      for (let i = 0; i < 3000; i++) {
        const p = o.serve([])!;
        if (!left.some((x) => x.id === p.id && x.plate === p.plate)) n++;
      }
      return n;
    };
    expect(strays(CONFIG.sushi.slips * CONFIG.sushi.length - 1)).toBeGreaterThan(strays(0) * 1.5);
  });

  it('when the countdown runs out the hit lands, the slips go and the pieces with them', () => {
    const c = omakaseFight();
    run(c, CONFIG.introTime + 0.1);
    run(c, 3);
    expect(plates(c).length).toBeGreaterThan(0);
    run(c, omakase.windup);
    expect(c.hero.hp).toBeLessThan(80);
    expect(c.chore).toBeNull();
    expect(plates(c)).toHaveLength(0);
  });

  it('sushi cannot be stashed or played by the cards that play a type', () => {
    const c = omakaseFight({ ...omakase, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const piece = untilOn(c, sushiOf(c).wanted[0]);
    expect(c.stash(piece.uid)).toBe(false);
    c.playBelt('skill');
    expect(c.belt.some((b) => b.card.uid === piece.uid)).toBe(true);
    expect(sushiOf(c).eatenCount).toBe(0);
  });
});

describe("the Punch Clock's badge reader", () => {
  const swipeMove = ENEMIES.punchClock.specials.find((m) => m.task === 'badge')!;
  /** The badge swipe is up first, then the clock idles for good. */
  const swipeFight = (move = swipeMove, seed = 42): Combat => {
    const c = setup({
      enemy: { ...ENEMIES.punchClock, start: [], main: { id: 'wait', intent: 'idle', windup: 9999 }, specials: [move], every: 1 },
      hp: 80,
      maxHp: 80,
      seed,
    });
    c.skipEnemyMove();
    return c;
  };
  /** The speed the reader takes best right now. */
  const right = (r: BadgeSwipe): number => (r.min + r.max) / 2;
  /** Swipes at the right speed until the reader gives in (it refuses the first good ones). */
  const swipeUntilRead = (c: Combat): number => {
    const reader = badgeOf(c);
    let n = 0;
    while (reader.phase === 'swipe' && n < 10) {
      c.swipeBadge(right(reader));
      n++;
    }
    return n;
  };

  it('a window covers the belt and the sleeve; the move is a chore of the Punch Clock', () => {
    const c = swipeFight();
    const said: string[] = [];
    c.events.on((e) => {
      if (e.type === 'speech') said.push(e.key);
    });
    run(c, CONFIG.introTime + 0.1);
    expect(badgeOf(c).phase).toBe('swipe');
    expect(c.isCovered(c.belt[0].card.uid)).toBe(true);
    expect(said).toEqual(['enemy.punchClock.order']);
  });

  it('it never reads the first swipe, however right it is, and gives in once the refusals are used up', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const c = swipeFight(swipeMove, seed);
      run(c, CONFIG.introTime + 0.1);
      const reader = badgeOf(c);
      expect(c.swipeBadge(right(reader))).toBe('glitch');
      expect(reader.last?.glitch && GLITCHES.includes(reader.last.glitch)).toBe(true);
      const tries = swipeUntilRead(c) + 1;
      expect(reader.phase).toBe('done');
      expect(tries).toBeGreaterThanOrEqual(CONFIG.badge.glitches[0] + 1);
      expect(tries).toBeLessThanOrEqual(CONFIG.badge.glitches[1] + 1);
    }
  });

  it('a swipe too slow or too fast is refused and says so', () => {
    const c = swipeFight();
    run(c, CONFIG.introTime + 0.1);
    const reader = badgeOf(c);
    expect(c.swipeBadge(reader.min * 0.5)).toBe('slow');
    expect(reader.last?.kind).toBe('slow');
    expect(c.swipeBadge(reader.max * 1.5)).toBe('fast');
    expect(reader.last?.kind).toBe('fast');
    expect(reader.errors).toBe(2);
  });

  it('the zone drifts after a refusal, within its limits, and a read badge is celebrated, ends the chore and stuns the clock', () => {
    const c = swipeFight();
    run(c, CONFIG.introTime + 0.1);
    const reader = badgeOf(c);
    const zones = new Set<string>();
    for (let i = 0; i < 12; i++) {
      c.swipeBadge(0);
      zones.add(reader.min.toFixed(4));
      expect(reader.min).toBeGreaterThanOrEqual(CONFIG.badge.target[0] * (1 - CONFIG.badge.tolerance) - 1e-9);
      expect(reader.max).toBeLessThanOrEqual(CONFIG.badge.target[1] * (1 + CONFIG.badge.tolerance) + 1e-9);
      expect(reader.max).toBeLessThan(CONFIG.badge.scale);
    }
    expect(zones.size).toBeGreaterThan(1);
    swipeUntilRead(c);
    expect(c.swipeBadge(right(reader))).toBe('ignored');
    run(c, CONFIG.badge.doneHold + 0.1);
    expect(c.chore).toBeNull();
    // Only the refusals hurt: the read badge itself costs nothing and the move never lands.
    expect(c.hero.hp).toBe(80 - reader.errors * CONFIG.badge.wrongHp);
    expect(c.has('enemy', 'stun')).toBe(true);
  });

  it('a refusal costs seconds, up to a cap, and a little blood; when the countdown runs out the hit lands', () => {
    const c = swipeFight({ ...swipeMove, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const reader = badgeOf(c);
    const t0 = c.enemy.timer;
    c.swipeBadge(0);
    expect(c.enemy.timer).toBeCloseTo(t0 + CONFIG.badge.penalty, 5);
    expect(c.hero.hp).toBe(80 - CONFIG.badge.wrongHp);
    for (let i = 0; i < 10; i++) c.swipeBadge(0);
    expect(reader.fined).toBe(CONFIG.badge.penaltyMax);
    const d = swipeFight();
    run(d, CONFIG.introTime + swipeMove.windup + 0.1);
    expect(d.hero.hp).toBeLessThan(80);
    expect(d.chore).toBeNull();
    expect(d.swipeBadge(1)).toBeNull();
  });
});

describe("the Algorithm's CAPTCHA", () => {
  const testMove = ENEMIES.algorithm.specials.find((m) => m.task === 'captcha')!;
  /** The CAPTCHA move is up first, then the Algorithm idles for good. */
  const testFight = (seed = 42): Combat => {
    const c = setup({
      enemy: { ...ENEMIES.algorithm, start: [], main: { id: 'wait', intent: 'idle', windup: 9999 }, specials: [testMove], every: 1 },
      hp: 80,
      maxHp: 80,
      seed,
    });
    c.skipEnemyMove();
    run(c, CONFIG.introTime + 0.1);
    return c;
  };
  /** Selects what the grid asks for, and only that. */
  const answer = (c: Combat): void => {
    const test = captchaOf(c);
    test.tiles.forEach((k, i) => {
      if (k === test.ask) c.captcha({ kind: 'tile', i });
    });
  };

  it('a window covers the belt and the sleeve; every grid shows what it asks for on a few squares', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const c = testFight(seed);
      const test = captchaOf(c);
      expect(c.isCovered(c.belt[0].card.uid)).toBe(true);
      expect(test.tiles).toHaveLength(CONFIG.captcha.size ** 2);
      const n = test.tiles.filter((k) => k === test.ask).length;
      expect(n).toBeGreaterThanOrEqual(CONFIG.captcha.targets[0]);
      expect(n).toBeLessThanOrEqual(CONFIG.captcha.targets[1]);
    }
  });

  it('the right squares pass a test and a new grid asks for something else; enough of them call the move off and stun the enemy', () => {
    const c = testFight();
    const test = captchaOf(c);
    for (let round = 0; round < CONFIG.captcha.rounds; round++) {
      const asked = test.ask;
      answer(c);
      expect(c.captcha({ kind: 'verify' })).toBe('ok');
      if (round < CONFIG.captcha.rounds - 1) expect(test.ask).not.toBe(asked);
    }
    expect(test.phase).toBe('done');
    run(c, CONFIG.captcha.doneHold + 0.1);
    expect(c.chore).toBeNull();
    expect(c.has('enemy', 'stun')).toBe(true);
    expect(c.hero.hp).toBe(80);
  });

  it('a square too many, or one missed, is a wrong answer: a new grid, seconds off the countdown and a little blood', () => {
    const c = testFight();
    const test = captchaOf(c);
    answer(c);
    const extra = test.tiles.findIndex((k) => k !== test.ask);
    c.captcha({ kind: 'tile', i: extra });
    const deals = test.deals;
    expect(c.captcha({ kind: 'verify' })).toBe('wrong');
    expect(test.deals).toBe(deals + 1);
    expect(test.picked.size).toBe(0);
    expect(test.passed).toBe(0);
    expect(test.fined).toBe(CONFIG.captcha.penalty);
    expect(c.hero.hp).toBe(80 - CONFIG.captcha.wrongHp);
    // Selecting a square twice lets it go again.
    expect(c.captcha({ kind: 'tile', i: 0 })).toBe('ok');
    expect(c.captcha({ kind: 'tile', i: 0 })).toBe('ok');
    expect(test.picked.size).toBe(0);
    expect(c.captcha({ kind: 'tile', i: 99 })).toBe('ignored');
  });
});

describe("the Self-Checkout's till", () => {
  const scanMove = ENEMIES.selfCheckout.specials.find((m) => m.task === 'checkout')!;
  /** The unexpected-item move is up first, then the till idles for good. */
  const tillFight = (move = scanMove, seed = 42): Combat => {
    const c = setup({
      enemy: { ...ENEMIES.selfCheckout, start: [], main: { id: 'wait', intent: 'idle', windup: 9999 }, specials: [move], every: 1 },
      hp: 80,
      maxHp: 80,
      seed,
    });
    c.skipEnemyMove();
    return c;
  };
  /** Scans, lifts and waits like a patient customer until the basket is empty. */
  const bagEverything = (c: Combat): void => {
    const lane = checkoutOf(c);
    for (let i = 0; i < 200 && lane.phase !== 'done'; i++) {
      if (lane.phase === 'scan') c.checkout({ kind: 'scan', item: 0 });
      else if (lane.phase === 'unexpected') c.checkout({ kind: 'lift' });
      else run(c, 0.2);
    }
  };

  it('a window covers the belt and the sleeve; the move is a chore of the Self-Checkout', () => {
    const c = tillFight();
    const said: string[] = [];
    c.events.on((e) => {
      if (e.type === 'speech') said.push(e.key);
    });
    run(c, CONFIG.introTime + 0.1);
    const lane = checkoutOf(c);
    expect(lane.basket).toHaveLength(CONFIG.checkout.items);
    expect(c.isCovered(c.belt[0].card.uid)).toBe(true);
    expect(said).toEqual(['enemy.selfCheckout.order']);
  });

  it('a scan bags the item; the machine objects to one of them, which has to be lifted out, and then asks for patience', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const c = tillFight(scanMove, seed);
      run(c, CONFIG.introTime + 0.1);
      const lane = checkoutOf(c);
      let objections = 0;
      for (let i = 0; i < 100 && lane.phase !== 'done'; i++) {
        if (lane.phase === 'scan') {
          expect(c.checkout({ kind: 'scan', item: 0 })).toBe('ok');
          if (checkoutOf(c).phase === 'unexpected') {
            objections++;
            const flagged = lane.bagged[lane.bagged.length - 1];
            // Nothing can be scanned until the item is out; lifting it puts it back in the basket and calls for the assistance.
            expect(c.checkout({ kind: 'scan', item: 0 })).toBe('wrong');
            expect(c.checkout({ kind: 'lift' })).toBe('ok');
            expect(lane.basket).toContain(flagged);
            expect(lane.phase).toBe('assist');
            // Touching anything while it thinks is a mistake; waiting out the assistance is not.
            expect(c.checkout({ kind: 'scan', item: 0 })).toBe('wrong');
            run(c, CONFIG.checkout.assist + 0.1);
            expect(lane.phase).toBe('scan');
          }
        }
      }
      expect(lane.phase).toBe('done');
      expect(objections).toBeGreaterThanOrEqual(CONFIG.checkout.trips[0]);
      expect(objections).toBeLessThanOrEqual(CONFIG.checkout.trips[1]);
    }
  });

  it('the fight notes every till it asked for: done in time or dropped, with its mistakes and what they cost', () => {
    const c = tillFight();
    run(c, CONFIG.introTime + 0.1);
    const lane = checkoutOf(c);
    while (lane.phase === 'scan') c.checkout({ kind: 'scan', item: 0 });
    expect(c.checkout({ kind: 'scan', item: 0 })).toBe('wrong');
    bagEverything(c);
    run(c, CONFIG.checkout.doneHold + 0.1);
    expect(c.stats.chores).toEqual([{ id: 'checkout', done: true, errors: 1, fined: CONFIG.checkout.penalty }]);
    expect(c.stats.takenBy.chore).toBe(CONFIG.checkout.wrongHp);
    expect(c.stats.lastHurtBy).toBe('chore');
    const late = tillFight();
    run(late, CONFIG.introTime + scanMove.windup + 0.1);
    expect(late.stats.chores).toEqual([{ id: 'checkout', done: false, errors: 0, fined: 0 }]);
  });

  it('lifting with nothing wrong, or scanning an empty place, is ignored and costs nothing', () => {
    const c = tillFight();
    run(c, CONFIG.introTime + 0.1);
    const lane = checkoutOf(c);
    expect(c.checkout({ kind: 'lift' })).toBe('ignored');
    expect(c.checkout({ kind: 'scan', item: 99 })).toBe('ignored');
    expect(lane.errors).toBe(0);
    expect(c.hero.hp).toBe(80);
  });

  it('an empty basket ends the chore with a celebration and stuns the till; only the mistakes hurt', () => {
    const c = tillFight();
    run(c, CONFIG.introTime + 0.1);
    const lane = checkoutOf(c);
    c.checkout({ kind: 'lift' });
    bagEverything(c);
    expect(lane.phase).toBe('done');
    expect(lane.bagged).toHaveLength(CONFIG.checkout.items);
    expect(c.checkout({ kind: 'scan', item: 0 })).toBe('ignored');
    run(c, CONFIG.checkout.doneHold + 0.1);
    expect(c.chore).toBeNull();
    expect(c.hero.hp).toBe(80 - lane.errors * CONFIG.checkout.wrongHp);
    expect(c.has('enemy', 'stun')).toBe(true);
  });

  it('a mistake costs seconds, up to a cap, and a little blood; when the countdown runs out the hit lands', () => {
    const c = tillFight({ ...scanMove, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const lane = checkoutOf(c);
    const t0 = c.enemy.timer;
    // A lift when nothing is wrong is ignored, so make a real mistake: scan while the machine is waiting for assistance.
    for (let i = 0; i < 3 && lane.phase === 'scan'; i++) c.checkout({ kind: 'scan', item: 0 });
    while (lane.phase === 'scan') c.checkout({ kind: 'scan', item: 0 });
    expect(lane.phase).toBe('unexpected');
    const before = c.hero.hp;
    expect(c.checkout({ kind: 'scan', item: 0 })).toBe('wrong');
    expect(c.hero.hp).toBe(before - CONFIG.checkout.wrongHp);
    expect(c.enemy.timer).toBeCloseTo(t0 + CONFIG.checkout.penalty, 5);
    for (let i = 0; i < 10; i++) c.checkout({ kind: 'scan', item: 0 });
    expect(lane.fined).toBe(CONFIG.checkout.penaltyMax);
    const d = tillFight();
    run(d, CONFIG.introTime + scanMove.windup + 0.1);
    expect(d.hero.hp).toBeLessThan(80);
    expect(d.chore).toBeNull();
    expect(d.checkout({ kind: 'lift' })).toBeNull();
  });
});

describe("the Barbecue Dad's grill", () => {
  const flipMove = ENEMIES.grillDad.specials.find((m) => m.task === 'grill')!;
  /** The burgers move is up first, then the dad idles for good. */
  const grillFight = (move = flipMove, seed = 42): Combat => {
    const c = setup({
      enemy: { ...ENEMIES.grillDad, start: [], main: { id: 'wait', intent: 'idle', windup: 9999 }, specials: [move], every: 1 },
      hp: 80,
      maxHp: 80,
      seed,
    });
    c.skipEnemyMove();
    return c;
  };
  /** Taps whatever is ready, like a patient cook, until the plate is full. */
  const cookEverything = (c: Combat): void => {
    const line = grillOf(c);
    for (let i = 0; i < 2000 && line.phase !== 'done'; i++) {
      const slot = line.slots.findIndex((p) => p && line.stateOf(p) === 'ready');
      if (slot >= 0) c.grill(slot);
      run(c, 0.05);
    }
  };

  it('a window covers the belt and the sleeve; the grill holds a few burgers and the dad says what he wants', () => {
    const c = grillFight();
    const said: string[] = [];
    c.events.on((e) => {
      if (e.type === 'speech') said.push(e.key);
    });
    run(c, CONFIG.introTime + 0.1);
    const line = grillOf(c);
    expect(line.slots.filter(Boolean)).toHaveLength(CONFIG.grill.slots);
    expect(c.isCovered(c.belt[0].card.uid)).toBe(true);
    expect(said).toEqual(['enemy.grillDad.order']);
  });

  it('a side is raw, then ready for a short window, then burnt', () => {
    const c = grillFight();
    run(c, CONFIG.introTime + 0.1);
    const line = grillOf(c);
    const patty = line.slots[0]!;
    patty.t = 0;
    expect(line.stateOf(patty)).toBe('raw');
    patty.t = patty.cook + 0.01;
    expect(line.stateOf(patty)).toBe('ready');
    patty.t = patty.cook + CONFIG.grill.window + 0.01;
    expect(line.stateOf(patty)).toBe('burnt');
  });

  it('a ready side is flipped, the second one served; a raw one is a mistake that costs seconds and blood', () => {
    const c = grillFight({ ...flipMove, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const line = grillOf(c);
    const patty = line.slots[0]!;
    patty.t = 0;
    const [hp, timer] = [c.hero.hp, c.enemy.timer];
    expect(c.grill(0)).toBe('raw');
    expect(c.hero.hp).toBe(hp - CONFIG.grill.wrongHp);
    expect(c.enemy.timer).toBeCloseTo(timer + CONFIG.grill.penalty, 5);
    patty.t = patty.cook + 0.1;
    expect(c.grill(0)).toBe('flip');
    expect(patty.side).toBe(1);
    expect(patty.done).toEqual([true, false]);
    expect(line.stateOf(patty)).toBe('raw');
    patty.t = patty.cook + 0.1;
    expect(c.grill(0)).toBe('serve');
    expect(line.served).toBe(1);
  });

  it('a patty left to burn is a mistake of its own (once), and binning it afterwards is free and brings a fresh one', () => {
    const c = grillFight({ ...flipMove, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const line = grillOf(c);
    const patty = line.slots[1]!;
    patty.t = patty.cook + CONFIG.grill.window - 0.01;
    const [hp, timer] = [c.hero.hp, c.enemy.timer];
    run(c, 0.1);
    expect(line.stateOf(patty)).toBe('burnt');
    expect(c.hero.hp).toBe(hp - CONFIG.grill.wrongHp);
    expect(c.enemy.timer).toBeGreaterThanOrEqual(timer + CONFIG.grill.penalty);
    run(c, 0.5);
    expect(c.hero.hp).toBe(hp - CONFIG.grill.wrongHp);
    expect(c.grill(1)).toBe('binned');
    expect(c.hero.hp).toBe(hp - CONFIG.grill.wrongHp);
    expect(line.slots[1]).not.toBe(patty);
    expect(line.stateOf(line.slots[1]!)).toBe('raw');
    expect(line.served).toBe(0);
  });

  it('the grill never holds more burgers than are left to serve, and an empty slot ignores a tap', () => {
    const c = grillFight({ ...flipMove, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const line = grillOf(c);
    for (let n = 0; n < CONFIG.grill.patties - 1; n++) {
      const patty = line.slots.find(Boolean)!;
      const slot = line.slots.indexOf(patty);
      patty.done = [true, false];
      patty.side = 1;
      patty.t = patty.cook + 0.1;
      expect(c.grill(slot)).toBe('serve');
      expect(line.slots.filter(Boolean).length).toBeLessThanOrEqual(CONFIG.grill.patties - line.served);
    }
    const empty = line.slots.findIndex((p) => !p);
    expect(empty).toBeGreaterThanOrEqual(0);
    expect(c.grill(empty)).toBe('ignored');
  });

  it('serving them all in time cancels the move and stuns the dad', () => {
    const c = grillFight();
    run(c, CONFIG.introTime + 0.1);
    const line = grillOf(c);
    cookEverything(c);
    expect(line.served).toBe(CONFIG.grill.patties);
    expect(c.grill(0)).toBe('ignored');
    run(c, CONFIG.grill.doneHold + 0.1);
    expect(c.chore).toBeNull();
    expect(c.has('enemy', 'stun')).toBe(true);
    expect(c.hero.hp).toBe(80 - line.errors * CONFIG.grill.wrongHp);
  });

  it('a move that is left to land hurts, and the grill goes with it', () => {
    const c = grillFight();
    run(c, CONFIG.introTime + flipMove.windup + 0.1);
    expect(c.hero.hp).toBeLessThan(80);
    expect(c.chore).toBeNull();
    expect(c.grill(0)).toBeNull();
  });
});

describe("the Wedding DJ's dance floor", () => {
  const danceMove = ENEMIES.weddingDj.specials.find((m) => m.task === 'slide')!;
  /** The slide is up first, then the DJ idles for good. */
  const danceFight = (move = danceMove, seed = 42): Combat => {
    const c = setup({
      enemy: { ...ENEMIES.weddingDj, start: [], main: { id: 'wait', intent: 'idle', windup: 9999 }, specials: [move], every: 1, onHalf: undefined },
      hp: 80,
      maxHp: 80,
      seed,
    });
    c.skipEnemyMove();
    return c;
  };
  /** Answers every call at once, like a dancer who knows the song (and stands still for a freeze). */
  const dance = (c: Combat): void => {
    const d = slideOf(c);
    for (let i = 0; i < 2000 && d.phase !== 'done'; i++) {
      if (d.call && d.call !== 'freeze') c.slide(d.call);
      run(c, 0.05);
    }
  };

  it('a window covers the belt and the sleeve; the DJ shouts the calls one by one, never the same twice in a row, with a couple of freezes', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const c = danceFight(danceMove, seed);
      run(c, CONFIG.introTime + 0.1);
      const d = slideOf(c);
      expect(d.calls).toHaveLength(CONFIG.slide.calls);
      expect(d.calls.filter((x) => x === 'freeze')).toHaveLength(CONFIG.slide.freezes);
      d.calls.forEach((x, i) => {
        if (x !== 'freeze' && d.calls[i - 1] === x) throw new Error(`seed ${seed}: ${x} twice in a row`);
      });
      expect(d.calls[0]).not.toBe('freeze');
    }
    const c = danceFight();
    run(c, CONFIG.introTime + 0.1);
    expect(c.isCovered(c.belt[0].card.uid)).toBe(true);
  });

  it('there is silence before the first call; a button then is ignored, the right one answers it and the next call follows after a gap', () => {
    const c = danceFight();
    run(c, CONFIG.introTime + 0.1);
    const d = slideOf(c);
    expect(d.call).toBeNull();
    expect(c.slide('left')).toBe('ignored');
    run(c, CONFIG.slide.gap + 0.1);
    const first = d.call!;
    expect(first).not.toBe('freeze');
    const wrong = (['left', 'right', 'back', 'hop'] as const).find((s) => s !== first)!;
    const hp = c.hero.hp;
    expect(c.slide(wrong)).toBe('wrong');
    expect(c.hero.hp).toBe(hp - CONFIG.slide.wrongHp);
    expect(c.slide(first as 'left')).toBe('ok');
    expect(d.answered).toBe(1);
    expect(d.call).toBeNull();
  });

  it('a call left unanswered is a mistake of its own, and the dance moves on', () => {
    const c = danceFight({ ...danceMove, windup: 999 });
    run(c, CONFIG.introTime + CONFIG.slide.gap + 0.1);
    const d = slideOf(c);
    const [hp, timer] = [c.hero.hp, c.enemy.timer];
    run(c, d.window + 0.2);
    expect(c.hero.hp).toBe(hp - CONFIG.slide.wrongHp);
    expect(c.enemy.timer).toBeGreaterThanOrEqual(timer + CONFIG.slide.penalty);
    expect(d.index).toBe(1);
  });

  it('a freeze asks for nothing: it passes by itself, and a touch is a mistake that starts it again', () => {
    const c = danceFight({ ...danceMove, windup: 999 });
    run(c, CONFIG.introTime + 0.1);
    const d = slideOf(c);
    // Skip ahead to the first freeze.
    while (d.calls[d.index] !== 'freeze') {
      run(c, CONFIG.slide.gap + 0.05);
      c.slide(d.call as 'left');
    }
    run(c, CONFIG.slide.gap + 0.05);
    expect(d.call).toBe('freeze');
    run(c, CONFIG.slide.freeze - 0.5);
    const hp = c.hero.hp;
    expect(c.slide('hop')).toBe('wrong');
    expect(c.hero.hp).toBe(hp - CONFIG.slide.wrongHp);
    expect(d.t).toBe(0);
    const at = d.index;
    run(c, CONFIG.slide.freeze - 0.2);
    expect(d.index).toBe(at);
    run(c, 0.4);
    expect(d.index).toBe(at + 1);
    expect(c.hero.hp).toBe(hp - CONFIG.slide.wrongHp);
  });

  it('the DJ speeds up: the last call gives less time than the first', () => {
    const c = danceFight();
    run(c, CONFIG.introTime + 0.1);
    const d = slideOf(c);
    expect(d.window).toBeCloseTo(CONFIG.slide.window[0], 5);
    d.index = d.calls.length - 1;
    expect(d.window).toBeCloseTo(CONFIG.slide.window[1], 5);
  });

  it('the whole dance in time cancels the move and stuns the DJ', () => {
    const c = danceFight();
    run(c, CONFIG.introTime + 0.1);
    const d = slideOf(c);
    dance(c);
    expect(d.answered).toBe(CONFIG.slide.calls);
    expect(c.slide('left')).toBe('ignored');
    run(c, CONFIG.slide.doneHold + 0.1);
    expect(c.chore).toBeNull();
    expect(c.has('enemy', 'stun')).toBe(true);
    expect(c.hero.hp).toBe(80 - d.errors * CONFIG.slide.wrongHp);
  });

  it('a move left to land hurts, and the dance goes with it', () => {
    const c = danceFight();
    run(c, CONFIG.introTime + danceMove.windup + 0.1);
    expect(c.hero.hp).toBeLessThan(80);
    expect(c.chore).toBeNull();
    expect(c.slide('left')).toBeNull();
  });
});
