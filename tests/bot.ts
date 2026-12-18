import { Combat } from '../src/game/combat';
import { MAIN_ACTS } from '../src/data/acts';
import { CARDS, cardKeywordsOf } from '../src/data/cards';
import { CONFIG } from '../src/data/config';
import { COFFEE_SERVICE } from '../src/data/coffee';
import { CoffeeTask } from '../src/game/coffee';
import { BadgeSwipe } from '../src/game/badge';
import { Captcha } from '../src/game/captcha';
import { CheckoutLane } from '../src/game/checkout';
import { GrillLine } from '../src/game/grill';
import { SlideDance } from '../src/game/slide';
import { MatchThree } from '../src/game/match3';
import { ShellGame } from '../src/game/shells';
import { SushiOrder } from '../src/game/sushi';
import {
  addPerk,
  advance,
  applyCombat,
  canPerk,
  canVend,
  canShred,
  canUpgrade,
  canEat,
  combatSetup,
  currentNode,
  eatDish,
  gainRelic,
  rollRelics,
  newRun,
  rest,
  rollRewards,
  shredCard,
  swapCard,
  upgradeCard,
  vend,
  type RunState,
} from '../src/game/run';
import type { CombatCard, HeroId } from '../src/game/types';

export interface BotOpts {
  /** Seconds between bot decisions (human reaction time). */
  reaction: number;
  /** Probability per decision of doing nothing (distraction / misreads). */
  sloppiness: number;
  /** The rank on the hero's career ladder to play at (default 0, the plain game). */
  level?: number;
  /** How many acts the run has (default the main ones; `ACT_DEFS.length` adds the weekend). */
  acts?: number;
  /** The acts laid out by hand (`ACT_SCRIPTS`) instead of dealt. */
  scripted?: number[];
}

const DT = 1 / 30;

/** A heuristic player: blocks before telegraphed hits, otherwise spends mana on damage. */
const CRYSTALS = ['coffee', 'italianEspresso'];
const BLOCKISH = [
  'bobTheBuilder',
  'spamFilter',
  'karlMarx',
  'pingPongTable',
  'wallStreet',
  'digitalDetox',
  'employeeOfTheMonth',
  'youShallNotPass',
  'secondBreakfast',
  'lookBusy',
  'hideTheEvidence',
  'plausibleDeniability',
  'hushMoney',
];
const DEBUFFS = ['karoshi', 'chainSmoking', 'waterCooler', 'blackFriday', 'walkout'];

/** Taps a second the bot gives Conveyor Sis's mana button (about what a thumb does). */
const TAPS_PER_SECOND = 4;
/** Turns a second the bot gives the Power Socket's crank knob, when it has nothing better to do (about what a thumb does). */
const CRANK_TURNS_PER_SECOND = 1.5;
/** The bot spends the act's ability in an ordinary fight only when its HP is under this share. */
const BOT_ABILITY_HP = 0.5;
/** Rust spots on the belt before the bot picks up the mop (a person lets a few pile up first), and how much grime one stroke takes off a spot (1 = all of it). */
const BOT_MOP_FROM = 6;
const BOT_MOP_STROKE = 0.5;

/** The Supervisor's backlog: the bot keeps the window open `MINIGAME_OPEN` seconds of every `MINIGAME_CYCLE` (the rest it plays its cards) and makes a move every `MINIGAME_GAP` seconds, a person's time to look at a board. */
const MINIGAME_CYCLE = 9;
const MINIGAME_OPEN = 6;
const MINIGAME_GAP = 1.6;
const lastMatchMove = new WeakMap<Combat, number>();

/** Makes a move on the board (a swap with a special in it first, otherwise any that is allowed) when it is time; returns whether the window is open (then the cards are out of reach). */
function botMatch(c: Combat, game: MatchThree, rnd: () => number): boolean {
  const open = c.time % MINIGAME_CYCLE < MINIGAME_OPEN;
  c.openMinigame(open);
  if (!open || c.time - (lastMatchMove.get(c) ?? -MINIGAME_GAP) < MINIGAME_GAP) return open;
  const swaps = game.swaps();
  const special = swaps.filter(([a, b]) => game.cells[a]?.special || game.cells[b]?.special);
  const pool = special.length ? special : swaps;
  const [a, b] = pool[Math.floor(rnd() * pool.length)];
  c.matchSwap(a, b);
  lastMatchMove.set(c, c.time);
  return true;
}

/** The next right move of the Boss's coffee. */
function botCoffee(c: Combat, task: CoffeeTask): void {
  if (task.phase === 'code') c.coffee({ kind: 'key', key: task.code[task.keysDone] });
  else if (task.phase === 'coins') {
    const coin = task.coins.find((x) => !x.used && task.fits(x));
    if (coin) c.coffee({ kind: 'coin', id: coin.id });
  } else if (task.phase === 'place') c.coffee({ kind: 'item', item: COFFEE_SERVICE[task.placed.length] });
  else if (task.phase === 'sugar') c.coffee(task.dial < task.sugar ? { kind: 'sugar', by: 1 } : { kind: 'start' });
}

/** How far along the belt a bomb travels before the bot stashes it (no hurry while it is far from the exit). */
const BOMB_STASH_AT = 0.6;
/** How far down the belt a curse with an exit penalty is paid for. */
const CURSE_PAY_AT = 0.6;
/** A curse that hurts if it slips off the belt and can never be paid for (the Leaver's bomb): it goes in the sleeve, as the game itself says. */
const isBomb = (c: Combat, card: CombatCard): boolean =>
  CARDS[card.id].type === 'curse' && c.cardCost(card) > c.hero.maxMana && cardKeywordsOf(card).includes('volatile');

export function botDecide(c: Combat, rnd: () => number, opts: BotOpts): void {
  for (let i = 0; c.manaTapOn && i < opts.reaction * TAPS_PER_SECOND; i++) c.tapMana();
  if (rnd() < opts.sloppiness) return;
  // The ability works once per act: the bot keeps it for the tough fights, or for when it is in trouble.
  if (c.abilityReady() && (c.enemy.def.tier !== 'normal' || c.hero.hp < c.hero.maxHp * BOT_ABILITY_HP)) c.useAbility();
  // The shell game: the bot keeps its eye on the right card and picks it as soon as the cards stop.
  if (c.chore instanceof ShellGame) {
    if (c.chore.phase === 'pick') c.pickShell(c.chore.prizePlace);
    return;
  }
  // The badge reader: a swipe at the middle of the zone each decision (the reader refuses the first good ones anyway).
  if (c.chore instanceof BadgeSwipe) {
    c.swipeBadge((c.chore.min + c.chore.max) / 2);
    return;
  }
  // The self-checkout: scan what is in the basket, lift out what the machine objects to, and wait for the assistance (cards are out of reach meanwhile).
  if (c.chore instanceof CheckoutLane) {
    if (c.chore.phase === 'scan') c.checkout({ kind: 'scan', item: 0 });
    else if (c.chore.phase === 'unexpected') c.checkout({ kind: 'lift' });
    return;
  }
  // The CAPTCHA: select the squares that show what it asks for, one per decision, let go of any other, then verify.
  if (c.chore instanceof Captcha) {
    const test = c.chore;
    const i = test.tiles.findIndex((k, n) => (k === test.ask) !== test.picked.has(n));
    c.captcha(i >= 0 ? { kind: 'tile', i } : { kind: 'verify' });
    return;
  }
  // The barbecue: tap whichever patty is ready (a person's eye is on all of them), cards are out of reach meanwhile.
  if (c.chore instanceof GrillLine) {
    const line = c.chore;
    const slot = line.slots.findIndex((p) => p && line.stateOf(p) === 'ready');
    if (slot >= 0) c.grill(slot);
    return;
  }
  // The dance floor: answer the call that is up (and keep still for a freeze), cards are out of reach meanwhile.
  if (c.chore instanceof SlideDance) {
    const call = c.chore.call;
    if (call && call !== 'freeze') c.slide(call);
    return;
  }
  // The coffee chore: one right move per decision (a person takes a moment for each), cards are out of reach meanwhile.
  if (c.chore instanceof CoffeeTask) {
    botCoffee(c, c.chore);
    return;
  }
  // The Supervisor's backlog: while its window is open the cards are out of reach.
  if (c.minigame instanceof MatchThree && botMatch(c, c.minigame, rnd)) return;
  // The Night Janitor's rust: once a few spots have slowed the belt, the mop goes over one of them per decision (a spot takes a couple of strokes), the cards wait.
  if (c.rustSpots.length >= BOT_MOP_FROM) {
    c.scrubRust(c.rustSpots[0].id, BOT_MOP_STROKE);
    return;
  }
  // The IT guy's window: it postpones it, and plays in the seconds that leaves.
  if (c.popup) {
    c.postponeUpdate();
    return;
  }

  const cards: { card: CombatCard; pos: number }[] = [
    ...c.belt.map((b) => ({ card: b.card, pos: b.pos })),
    ...c.sleeve.filter((x): x is CombatCard => !!x).map((card) => ({ card, pos: -1 })),
  ];
  const e = c.enemy;
  const rate = c.enemyTimeRate();
  const timeToHit = rate > 0 ? (e.move.windup - e.timer) / rate : Infinity;
  const incoming = c.intentDamage(e.move) * (e.move.hits ?? 1);
  // A human taps a petrified card a few times in a row: break one hex per decision.
  const hexed = c.belt.find((b) => b.card.hex && b.card.hex.left > 0 && !c.isCovered(b.card.uid));
  if (hexed) {
    for (let i = 0; i < 5; i++) c.playCard(hexed.card.uid);
    return;
  }
  // The Sushi Chef's slips: eat a piece a slip asks for now, the one nearest the exit first (one tap per decision, then the cards go on).
  if (c.chore instanceof SushiOrder) {
    const order = c.chore;
    const piece = c.belt.filter((b) => order.wants(b.card)).sort((x, y) => y.pos - x.pos)[0];
    if (piece) {
      c.playCard(piece.card.uid);
      return;
    }
  }
  const affordable = cards.filter(
    ({ card, pos }) =>
      !card.hex &&
      !CARDS[card.id].sushi &&
      c.isPlayable(card) &&
      !c.isPending(card) &&
      c.canAfford(card) &&
      !c.ruleBlock(card) &&
      (pos < 0 || !c.isCovered(card.uid)),
  );

  // A bomb on the belt goes in the sleeve before it reaches the exit; with no room there, a card kept there is played to make some.
  const bomb = c.belt.find((b) => isBomb(c, b.card));
  if (bomb && !c.sleeve.includes(null)) {
    const room = affordable.filter((x) => x.pos < 0).sort((a, b) => c.cardCost(a.card) - c.cardCost(b.card))[0];
    if (room) {
      c.playCard(room.card.uid);
      return;
    }
  } else if (bomb && bomb.pos > BOMB_STASH_AT) {
    c.stash(bomb.card.uid);
    return;
  }

  const playsCapped = c.has('enemy', 'chillOut');
  const score = ({ card, pos }: { card: CombatCard; pos: number }): number => {
    const def = CARDS[card.id];
    const v = c.cardVals(card);
    const cost = Math.max(1, c.cardCost(card));
    const urgency = pos > 0.75 ? 1.5 : 1;
    switch (def.type) {
      case 'curse':
        if (card.id === 'gatekeeping') return 30;
        // A curse that hurts when it falls off is paid for before it reaches the exit, as the card tells the player to.
        if (pos > CURSE_PAY_AT && cardKeywordsOf(card).includes('volatile')) return 50;
        return c.hero.mana >= c.hero.maxMana - 1 ? 2 : -1;
      case 'power':
        return 30;
      case 'defense':
      case 'skill': {
        if (card.id === 'firstAidKit') return c.hero.hp < c.hero.maxHp * 0.5 ? 40 : -1;
        if (CRYSTALS.includes(card.id)) return 40;
        const blockish = BLOCKISH.includes(card.id);
        if (blockish) {
          const need = incoming > c.hero.block && timeToHit < 1.6;
          return need ? 25 * urgency : c.hero.mana >= c.hero.maxMana ? 1.5 : -1;
        }
        return 6 * urgency;
      }
      default: {
        // Don't feed a Printer while it copies the damage it takes.
        if (c.enemy.move.absorb) return -1;
        if (DEBUFFS.includes(card.id)) return 9;
        if (card.id === 'toxicLeak') return c.stacks('enemy', 'poison') * 0.8;
        const dmg = def.dmg?.length ? c.previewHeroDamage(v[def.dmg[0]], def) * (card.id === 'replyAll' ? v[1] : 1) : 8;
        // When a rule spaces the cards out (Chill Out), plays are scarcer than mana: the biggest hit wins.
        return (playsCapped ? dmg : dmg / cost) * urgency;
      }
    }
  };

  const best = affordable
    .map((x) => ({ x, s: score(x) }))
    .filter((o) => o.s > 0)
    .sort((a, b) => b.s - a.s)[0];
  if (best) {
    c.playCard(best.x.card.uid);
    return;
  }
  // A shut-off belt (Power Socket): with nothing worth playing, the thumb turns the crank meanwhile.
  if (c.beltDead) {
    c.crankBelt(opts.reaction * CRANK_TURNS_PER_SECOND * CONFIG.crankTurn);
    return;
  }
  // Stash a strong card that's about to leave and can't be afforded yet.
  const leaving = c.belt.find((b) => b.pos > 0.8 && c.cardCost(b.card) >= 2 && CARDS[b.card.id].type !== 'curse');
  if (leaving && c.sleeve.includes(null)) c.stash(leaving.card.uid);
}

export function simulateCombat(c: Combat, rnd: () => number, opts: BotOpts, maxTime = 300): void {
  let acc = 0;
  while (!c.result && c.time < maxTime) {
    c.tick(DT);
    acc += DT;
    if (acc >= opts.reaction) {
      acc = 0;
      botDecide(c, rnd, opts);
    }
  }
}

export interface RunOutcome {
  won: boolean;
  act: number;
  floor: number;
  /** The enemy that ended a lost run. */
  killer?: string;
  hp: number;
  combatTimes: number[];
  /** Every fight the run had: who, how it ended, how long it took and how much HP it cost. */
  fights: { enemy: string; act: number; won: boolean; time: number; hpLost: number }[];
}

export function simulateRun(hero: HeroId, seed: number, opts: BotOpts): RunOutcome {
  let s = seed;
  const rnd = (): number => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
  const run: RunState = newRun(hero, seed, opts.scripted ?? [], [], opts.acts ?? MAIN_ACTS, opts.level ?? 0);
  const combatTimes: number[] = [];
  const fights: RunOutcome['fights'] = [];
  for (;;) {
    const node = currentNode(run);
    if (node.type === 'promotion') {
      // Crystals first: they grow the mana the rest of the deck needs.
      const card = run.deck.find((c) => c.id === 'italianEspresso' || c.id === 'coffee');
      if (card && canPerk(card, 'fastTrack')) addPerk(run, card.uid, 'fastTrack');
      run.cleared = true;
    } else if (node.type === 'tailor') {
      gainRelic(run, 'cargoPants');
      run.cleared = true;
    } else if (node.type === 'lostFound') {
      const [pick] = rollRelics(run);
      if (pick) gainRelic(run, pick);
      run.cleared = true;
    } else if (node.type === 'vending') {
      if (canVend(run, 'rare') && run.hp > run.maxHp * 0.7) vend(run, 'rare');
      run.cleared = true;
    } else if (node.type === 'crossTraining' || node.type === 'restructuring' || node.type === 'wheel' || node.type === 'lottery') {
      // Off-class cards, a reshuffled deck and a raffle's luck don't help the bot's plan: it walks past.
      run.cleared = true;
    } else if (node.type === 'copy') {
      // Thin the deck: shred a plain starter card (never a mana crystal).
      const weak = run.deck.find((c) => CARDS[c.id].starterOnly);
      if (weak && canShred(run)) shredCard(run, weak.uid);
      run.cleared = true;
    } else if (node.type === 'lunch') {
      // Two helpings: the lasagna when hurt, the recipe otherwise.
      if (canEat(run, 'lasagna') && run.hp < run.maxHp * 0.8) eatDish(run, 'lasagna');
      else {
        const up = run.deck.find(canUpgrade);
        if (up) eatDish(run, 'recipe', up.uid);
      }
      eatDish(run, 'tiramisu');
      run.cleared = true;
    } else if (node.type === 'rest') {
      if (run.hp < run.maxHp * 0.65) rest(run);
      else {
        const up = run.deck.find((c) => canUpgrade(c) && !['defense', 'skill'].includes(CARDS[c.id].type)) ?? run.deck.find(canUpgrade);
        if (up) upgradeCard(run, up.uid);
        run.cleared = true;
      }
    } else {
      // The bot never begs: a defeat is a defeat, so win rates stay comparable.
      const c = new Combat({ ...combatSetup(run), canBeg: false });
      simulateCombat(c, rnd, opts);
      combatTimes.push(c.time);
      fights.push({ enemy: node.enemy!, act: node.act, won: c.result === 'win', time: c.time, hpLost: c.hero.maxHp - c.hero.hp });
      applyCombat(run, c);
      if (c.result === 'lose' || !c.result) return { won: false, act: node.act, floor: node.floor, killer: node.enemy, hp: 0, combatTimes, fights };
      if (c.result === 'win' && node.type !== 'boss') {
        const picks = rollRewards(run, node.type === 'elite' ? 'elite' : 'fight');
        // Swap the best offer in for a plain starter card (never a mana crystal).
        const pick = picks.find((p) => p.def.rarity !== 'common') ?? picks[0];
        const out = run.deck.find((d) => CARDS[d.id].starterOnly);
        if (pick && out) swapCard(run, out.uid, pick.def.id, pick.up);
      }
    }
    if (!advance(run)) return { won: true, act: node.act, floor: node.floor, hp: run.hp, combatTimes, fights };
  }
}
