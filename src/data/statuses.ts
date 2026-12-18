import type { Combat } from '../game/combat';
import type { CardDef, CardType, Side, StatusDef, StatusVal, Tone } from '../game/types';
import { TEMP_STAFF } from './cards/necromancer';
import { CONFIG } from './config';

/** How long every card played brings the Light Sleeper's hit closer (seconds). */
export const WAKE_PER_CARD = 1;
/** The No Repeats Policy only covers cards played this close together (s), so a one-type deck is slowed, never locked. */
export const POLICY_WINDOW = 2;
/** Meticulous: two cards from the same belt row can't be played this close together (s), so an empty row never locks you. */
export const LANE_WINDOW = 4;
/** Assembly Line: how far along the belt a card must have ridden to be played (a share of its length). */
const ASSEMBLY_FROM = 0.5;
/** …so its shut stretch ends where the middle of a card that has just got there is. */
const ASSEMBLY_ZONE: [number, number] = [-1, ASSEMBLY_FROM - CONFIG.cardWidth / 2];
/** Searchlight: seconds the beam takes to cross the belt once (each stack makes it sweep that much faster). */
const SEARCH_SWEEP = 3.6;
/** Searchlight: how wide the beam is (a share of the belt). */
const SEARCH_WIDTH = 0.24;
/** The stretch of the belt the beam lights now: `e` counts the passes it has swept (it goes back and forth, starting at the side the cards come in from). */
const searchBeam = (s: StatusVal): [number, number] => {
  const p = (s.e ?? 0) % 2;
  const mid = SEARCH_WIDTH / 2 + (p < 1 ? p : 2 - p) * (1 - SEARCH_WIDTH);
  return [mid - SEARCH_WIDTH / 2, mid + SEARCH_WIDTH / 2];
};
/** Whether a `lockedZone` holds this card back: a belt card of the hero's (not pinned, not a curse: those can always be paid off) whose middle is inside it. */
const inLockedZone = (c: Combat, def: CardDef, uid: number, [from, to]: [number, number]): boolean => {
  const me = c.belt.find((b) => b.card.uid === uid);
  if (def.type === 'curse' || !me || me.pinned) return false;
  const mid = me.pos - CONFIG.cardWidth / 2;
  return mid >= from && mid < to;
};
/** Chill Out: seconds between two cards. */
export const CHILL_GAP = 1.5;
/** Micromanagement: seconds without playing a card before he cuts in. */
export const IDLE_LIMIT = 3;
/** Seconds before he cuts in that the red belt starts to blink. */
const IDLE_BLINK = 0.8;
/** Seconds since a card was last played or he last cut in. */
const idleFor = (c: Combat, s: StatusVal): number => c.time - Math.max(c.lastPlayedAt, s.e ?? 0);
/** Work-Life Balance and its mirror: for a while, every card of one type also does what the other type is for (`v` of it). */
const crossOver = (id: string, type: CardType, tone: Tone, run: (c: Combat, v: number) => void): StatusDef => ({
  id,
  tone,
  kind: 'timed',
  good: true,
  icon: 'seesaw',
  onCardPlayed: (c, side, def) => {
    if (def.type === type) run(c, c.stacks(side, id));
  },
});
/** Golden Parachute: the share of its max HP the enemy is back on its feet with, the Block it retires with and the Strength it gains. */
const PARACHUTE_HP = 0.4;
const PARACHUTE_BLOCK = 20;
const PARACHUTE_STRENGTH = 3;
/** Weak Spot: how long its target stays up, and the random wait (s) between the end of one and the next. */
export const WEAK_SPOT_TIME = 2;
const WEAK_SPOT_GAP = [5, 9];
/** Deferred Maintenance: a rust spot lands on the belt this often (s); this many stop the belt, and the slowdown follows an ease-in-out sine of their share (the mop warns from `RUST_WARN` of them). */
const RUST_EVERY = 2;
const RUST_MAX = 20;
const RUST_WARN = 0.75;
/** Update Needed: the window first covers the belt after `UPDATE_FIRST`s and again `UPDATE_EVERY`s after each update; Postpone brings it back in `UPDATE_POSTPONE` (min, max) seconds, `UPDATE_POSTPONE_MUL` times longer once the hero has updated; Update takes `UPDATE_TIME`s (eased out) to 90% and as many more for the rest, and the enemy gets `UPDATE_PATCH` Strength. */
const UPDATE_FIRST = 5;
export const UPDATE_EVERY = 20;
export const UPDATE_POSTPONE: [number, number] = [1, 3];
export const UPDATE_POSTPONE_MUL = 2;
export const UPDATE_TIME = 6;
export const UPDATE_PATCH = 1;
/** Performance Plan: how long its window lasts, and the most its Vulnerable can be stretched to (s). */
export const PLAN_CAP = 12;
/** Spending Freeze: the hero's max mana. */
export const SPENDING_FREEZE_CAP = 3;

/** Microsleep: awake this long (s), then asleep this long: its clock stops and it takes more damage. */
export const AWAKE = 7;
export const ASLEEP = 3;
/** Overtime Creep: +1 Strength this often (s). */
export const CREEP_EVERY = 10;
/** Low Battery: chirps this often (s). */
export const CHIRP_EVERY = 5;
/** Machine Learning: every this many cards slipping off the belt teach it +1 Strength. */
export const LEARN_EVERY = 3;
/** Flickering Lights: the lights go out on the hero this often (s), for this long (s); the belt reddens for the last `FLICKER_WARN` seconds before. */
export const FLICKER_EVERY = 16;
export const FLICKER_TIME = 8;
const FLICKER_WARN = 3;
/** Forced Smile: HP it heals every `SMILE_EVERY` seconds. */
export const SMILE_HEAL = 2;
export const SMILE_EVERY = 3;
/** Paradigm Shift: the belt turns around each time the enemy loses another 1/this of its max HP. */
export const PARADIGM_TURNS = 4;

/** Photo Op: she poses this often (s) and nothing touches her for `POSE_TIME` seconds. */
export const POSE_EVERY = 14;
export const POSE_TIME = 3;
/** Leaf Blower: the belt is blown back the other way this often (s), the belt reddens for the last `BLOW_WARN` seconds before. */
export const BLOW_EVERY = 20;
const BLOW_WARN = 3;

/** Good Cop, Bad Cop: they take turns every `COP_SHIFT` seconds, the good one first; the belt reddens for the last `COP_WARN` seconds before the bad one. */
export const COP_SHIFT = 8;
const COP_WARN = 2;
/** Which of the two is talking: the bad one on every second shift. */
const copBad = (s: StatusVal): boolean => Math.floor((s.e ?? 0) / COP_SHIFT) % 2 === 1;

/** House Rules: the building votes every `HOUSE_EVERY` seconds, and for the last `HOUSE_BAN` of them one kind of card (attacks, then skills, then defences, over and over) can't be played; it warns `HOUSE_WARN` seconds ahead. */
export const HOUSE_EVERY = 12;
export const HOUSE_BAN = 7;
const HOUSE_WARN = 2;
const HOUSE_TYPES = ['attack', 'skill', 'defense'] as const;
const houseClock = (c: Combat): number => c.enemy.statuses.houseRules?.e ?? 0;
/** The kind of card banned now, or null while the building isn't voting. */
export const houseBan = (c: Combat): (typeof HOUSE_TYPES)[number] | null => {
  const e = houseClock(c);
  return e % HOUSE_EVERY >= HOUSE_EVERY - HOUSE_BAN ? HOUSE_TYPES[Math.floor(e / HOUSE_EVERY) % HOUSE_TYPES.length] : null;
};

/** Clean Plate: HP healed for each card that slips off the belt (times the stacks). */
export const PLATE_HEAL = 3;
/** Flat Pack: another panel clicks into place this often (s). */
export const PANEL_EVERY = 6;

/** Forty Tabs Open: seconds between two Multitasking charges. */
export const TABS_EVERY = 4;
/** Free Coffee: seconds between two cups (each one gives its stacks in mana). */
export const COFFEE_EVERY = 6;

/** Forgotten Lunch: seconds between two helpings of Poison. */
export const LUNCH_EVERY = 5;
/** Hiring Spree: seconds between two temps dealt into the draw pile. */
export const HIRING_EVERY = 8;
/** Forklift Certified: the Block it gives (its stacks are the Strength) once the hero's HP falls below half. */
export const FORKLIFT_BLOCK = 20;

/** Clean Getaway: every this many cards falling off the belt give the Block. */
export const CLEAN_GETAWAY_EVERY = 2;

/** Days Without an Accident: seconds without losing HP for each helping of Strength. */
export const DAYS_EVERY = 5;
/** Recurring Meeting: seconds between two helpings of Strength, and between two Quick Syncs dealt onto the belt. */
export const MEETING_EVERY = 10;
export const MEETING_SYNC = 20;
/** Scope Creep: seconds between two upgrades. Cron Job: seconds between two free plays. */
export const SCOPE_EVERY = 8;
export const CRON_EVERY = 10;
/** The Union Remembers: HP lost for each helping of Poison. */
export const UNION_HP = 4;
/** Skim Off the Top: a card must cost this much (by its print) to pay the hero back. */
export const SKIM_FROM = 3;
/** Demo Day: seconds the belt stays stopped once the demo crashes. */
export const DEMO_CRASH = 5;

/** The card types, for a status that remembers the last one played. */
const CARD_TYPES: CardType[] = ['attack', 'defense', 'skill', 'power', 'curse'];

/** A status tick that runs `fn` once per whole second the status has been up (n = 1, 2, 3…). */
const everySecond =
  (fn: (c: Combat, side: Side, n: number, s: StatusVal) => void): NonNullable<StatusDef['tick']> =>
  (c, side, s, dt) => {
    const before = Math.floor((s.e ?? 0) + 1e-6);
    s.e = (s.e ?? 0) + dt;
    for (let n = before + 1; n <= Math.floor(s.e + 1e-6); n++) fn(c, side, n, s);
  };

/** The progress of a status that goes off every `every` seconds of its clock `e`. */
const cycle =
  (every: number): NonNullable<StatusDef['progress']> =>
  (_c, _side, s) =>
    ((s.e ?? 0) % every) / every;

/** Slacking statuses last only until the hero plays another card. */
const endOnPlay =
  (id: string): StatusDef['onCardPlayed'] =>
  (c, side) =>
    c.removeStatus(side, id);

const defs: StatusDef[] = [
  { id: 'strength', tone: 'red', kind: 'stacks', good: true, chip: 'icon', icon: 'muscle', strength: true, signed: true },
  // Workaholic: `v` Strength, for a while only.
  { id: 'workaholic', tone: 'red', kind: 'timed', good: true, icon: 'muscle', strength: true },
  { id: 'brownNosing', tone: 'blue', kind: 'timed', good: true, icon: 'crystalUp', regenMul: 2 },
  { id: 'thorns', tone: 'red', kind: 'stacks', good: true, icon: 'thorns' },
  { id: 'dodge', tone: 'teal', kind: 'timed', good: true, icon: 'dodge', immune: true, look: 'ghost' },
  { id: 'juggernaut', tone: 'teal', kind: 'stacks', good: true, icon: 'helm' },
  { id: 'fortified', tone: 'teal', kind: 'timed', good: true, icon: 'fortress', holdsBlock: true },
  { id: 'regen', tone: 'green', kind: 'dot', good: true, chip: 'short', icon: 'redCross', heals: true },
  { id: 'parry', tone: 'red', kind: 'timed', good: true, icon: 'crossed' },
  { id: 'haste', tone: 'amber', kind: 'timed', good: true, icon: 'gauge', timeMul: 1.5, look: 'enraged' },
  { id: 'rush', tone: 'amber', kind: 'timed', good: true, icon: 'speedCards', beltMul: CONFIG.beltRush },
  // Work-Life Balance: every attack gives Block too. Life-Work Balance: every defence card deals damage too.
  crossOver('workLifeBalance', 'attack', 'teal', (c, v) => c.gainBlock('hero', v)),
  crossOver('lifeWorkBalance', 'defense', 'red', (c, v) => void c.hit(v)),
  // Autopilot (Severance): cards slipping off the belt play themselves when they can.
  { id: 'autopilot', tone: 'blue', kind: 'timed', good: true, icon: 'autopilot', autoplay: true },
  // Flow State: Multitasking doesn't run out. Hustle Culture: a Multitasking charge every second.
  { id: 'flowState', tone: 'purple', kind: 'timed', good: true, icon: 'lotus', keeps: 'multitasking' },
  // Jack of All Trades (a power): the amount is the most Multitasking charges the hero can hold.
  { id: 'jackOfAllTrades', tone: 'purple', kind: 'stacks', good: true, passive: true, icon: 'bolt2', multiCap: true },
  { id: 'hustle', tone: 'purple', kind: 'timed', good: true, icon: 'bolt2', tick: everySecond((c) => c.chargeMultitasking()) },
  // Cold Sweat (a power): every Poison the hero applies also chills the enemy for `v` seconds.
  {
    id: 'coldSweat',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'snow',
    onEnemyStatus: (c, id, s) => {
      if (id === 'poison') c.applyStatus('enemy', 'chill', 1, s.v);
    },
  },
  // Cold Open (a power): every attack the hero plays chills the enemy for `v` seconds.
  {
    id: 'coldOpen',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'snow',
    onCardPlayed: (c, side, def) => {
      if (def.type === 'attack') c.applyStatus('enemy', 'chill', 1, c.stacks(side, 'coldOpen'));
    },
  },
  // Performance Plan: for a while, every attack the hero plays adds `v` seconds to the enemy's Vulnerable (up to `PLAN_CAP`).
  {
    id: 'performancePlan',
    tone: 'red',
    kind: 'timed',
    good: true,
    icon: 'crack',
    onCardPlayed: (c, side, def) => {
      const vuln = c.enemy.statuses.vulnerable;
      if (def.type === 'attack' && vuln && c.has('enemy', 'vulnerable'))
        vuln.t = Math.max(vuln.t, Math.min(PLAN_CAP, vuln.t + c.stacks(side, 'performancePlan')));
    },
  },
  // Red Tape (on the enemy): its Poison does not wear off while this lasts.
  { id: 'redTape', tone: 'toxic', kind: 'timed', good: false, icon: 'poisonBottle', keeps: 'poison' },
  // Batch Processing: the sleeve is out of reach for a while (the price of playing it all at once).
  { id: 'batchProcessing', tone: 'amber', kind: 'timed', good: false, icon: 'hand', barsSleeve: true },
  // Paper Trail (a power): every attack the hero plays also makes the enemy Vulnerable for `v` seconds.
  {
    id: 'paperTrail',
    tone: 'red',
    kind: 'stacks',
    good: true,
    icon: 'crack',
    onCardPlayed: (c, side, def) => {
      if (def.type === 'attack') c.applyStatus('enemy', 'vulnerable', 1, c.stacks(side, 'paperTrail'));
    },
  },
  // Blue Collar Blues: for a while, every attack the hero plays rushes the belt for `v` seconds.
  {
    id: 'blueCollarBlues',
    tone: 'amber',
    kind: 'timed',
    good: true,
    icon: 'speedCards',
    onCardPlayed: (c, side, def) => {
      if (def.type === 'attack') c.rushBelt(c.stacks(side, 'blueCollarBlues'));
    },
  },
  // Color Coding (a power): a card of the same type as the one played just before it gives `v` Block. `e` is that last type (its place in `CARD_TYPES`, from 1); curses don't count.
  {
    id: 'colorCoding',
    tone: 'teal',
    kind: 'stacks',
    good: true,
    icon: 'copy',
    onCardPlayed: (c, side, def) => {
      const s = c.fighter(side).statuses.colorCoding;
      if (def.type === 'curse' || !s) return;
      const type = CARD_TYPES.indexOf(def.type) + 1;
      if (s.e === type) c.gainBlock(side, s.v);
      s.e = type;
    },
  },
  // Grief Counseling (a Necromancer power): every card the hero uses up poisons the enemy for `v`.
  {
    id: 'griefCounseling',
    tone: 'toxic',
    kind: 'stacks',
    good: true,
    icon: 'poisonBottle',
    onExhaust: (c, _side, s) => c.applyStatus('enemy', 'poison', s.v),
  },
  // Shredder (a power): every card the hero uses up gives `v` Block.
  { id: 'shredder', tone: 'teal', kind: 'stacks', good: true, icon: 'burntPaper', onExhaust: (c, side, s) => c.gainBlock(side, s.v) },
  // Buy Now, Pay Later (on the enemy): it counts the HP the enemy loses meanwhile (`e`), and when time is up bills it `v`% of that again (raw, Block can't stop it).
  {
    id: 'buyNowPayLater',
    tone: 'red',
    kind: 'timed',
    good: false,
    icon: 'debt',
    onHurt: (_c, _side, s, lost) => {
      s.e = (s.e ?? 0) + lost;
    },
    onEnd: (c, side, s) => {
      const owed = Math.floor(((s.e ?? 0) * s.v) / 100);
      if (owed > 0) c.damage('hero', side, owed, { raw: true, ignoreBlock: true }, 'hero');
    },
  },
  // Direct Deposit: `v` Block lands on the hero when the time is up.
  { id: 'directDeposit', tone: 'teal', kind: 'timed', good: true, icon: 'coin', onEnd: (c, side, s) => c.gainBlock(side, s.v) },
  // Low-Hanging Fruit: for a while every card costs `v` mana.
  { id: 'lowHangingFruit', tone: 'blue', kind: 'timed', good: true, icon: 'priceTag', flatCost: true },
  // Matador: the next hit the hero dodges stuns the enemy for `v` seconds.
  {
    id: 'matador',
    tone: 'teal',
    kind: 'timed',
    good: true,
    icon: 'crossed',
    onDodge: (c, side, s) => {
      c.applyStatus('enemy', 'stun', 1, s.v);
      c.removeStatus(side, 'matador');
    },
  },
  // Ghost in the Machine: while the hero dodges, every card played makes the Dodge (and this) last `v` seconds longer.
  {
    id: 'ghostInTheMachine',
    tone: 'teal',
    kind: 'timed',
    good: true,
    icon: 'dodge',
    tick: (c, side) => {
      if (!c.has(side, 'dodge')) c.removeStatus(side, 'ghostInTheMachine');
    },
    onCardPlayed: (c, side) => {
      const f = c.fighter(side);
      const more = c.stacks(side, 'ghostInTheMachine');
      if (f.statuses.dodge) f.statuses.dodge.t += more;
      if (f.statuses.ghostInTheMachine) f.statuses.ghostInTheMachine.t += more;
    },
  },
  // Forty Tabs Open (a power): a Multitasking charge every few seconds, whatever you play.
  {
    id: 'fortyTabs',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    icon: 'tabs',
    progress: cycle(TABS_EVERY),
    tick: everySecond((c, _side, n) => {
      if (n % TABS_EVERY === 0) c.chargeMultitasking();
    }),
  },
  // Free Coffee (a power): `v` mana every few seconds.
  {
    id: 'freeCoffee',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'coffee',
    progress: cycle(COFFEE_EVERY),
    tick: everySecond((c, _side, n, s) => {
      if (n % COFFEE_EVERY === 0) c.gainMana(s.v);
    }),
  },
  // Workers' Comp (a power): every time the hero loses HP it gains `v` Block.
  {
    id: 'workersComp',
    tone: 'teal',
    kind: 'stacks',
    good: true,
    icon: 'redCross',
    onHurt: (c, side, s) => c.gainBlock(side, s.v),
  },
  // Signing Bonus (a power): every card added to the deck during the fight (never a curse) costs `v` less until it is played.
  { id: 'signingBonus', tone: 'blue', kind: 'stacks', good: true, icon: 'addCard', hireCut: true },
  // Introductory Offer (a power): every card costs `v` less the first time it is played in a fight (by id).
  { id: 'introductoryOffer', tone: 'blue', kind: 'stacks', good: true, icon: 'crystal', firstPlayCut: true },
  // Pre-Existing Condition (a power): the enemy's Poison never loses a stack under `v`.
  { id: 'preExistingCondition', tone: 'toxic', kind: 'stacks', good: true, icon: 'poisonBottle', dotFloor: 'poison' },
  // Good Vibes Only (a power): every time the hero is hit it gains `v` Thorns.
  { id: 'goodVibesOnly', tone: 'red', kind: 'stacks', good: true, icon: 'thorns', onStruck: (c, side, s) => c.applyStatus(side, 'thorns', s.v) },
  // Grudge Ledger (a power): every time the hero is hit the enemy is chilled for `v` seconds.
  { id: 'grudgeLedger', tone: 'blue', kind: 'stacks', good: true, icon: 'snow', onStruck: (c, _side, s) => c.applyStatus('enemy', 'chill', 1, s.v) },
  // Forklift Certified (a power, one use): the first time the hero's HP falls below half it gains Block, `v` Strength and all its mana.
  {
    id: 'forkliftCertified',
    tone: 'teal',
    kind: 'stacks',
    good: true,
    icon: 'helm',
    onHurt: (c, side, s) => {
      const f = c.fighter(side);
      if (f.hp * 2 >= f.maxHp) return;
      c.gainBlock(side, FORKLIFT_BLOCK);
      c.applyStatus(side, 'strength', s.v);
      c.gainMana(c.hero.maxMana);
      c.removeStatus(side, 'forkliftCertified');
    },
  },
  // Life Insurance (a power, one use): the first time the hero would fall it pays out `v` HP; the card that held the policy leaves the deck and the sleeve shrinks for good (the card put both in `Combat.mem`).
  {
    id: 'lifeInsurance',
    tone: 'green',
    kind: 'stacks',
    good: true,
    icon: 'angel',
    onDeath: (c, side, s) => {
      c.removeStatus(side, 'lifeInsurance');
      c.heal(side, s.v);
      if (c.mem.policyUid !== undefined) c.consumed.push(c.mem.policyUid);
      c.loseSleeveSlots(c.mem.policySlots ?? 0);
      return true;
    },
  },
  // Forgotten Lunch (a power): `v` Poison on the enemy every few seconds.
  {
    id: 'forgottenLunch',
    tone: 'toxic',
    kind: 'stacks',
    good: true,
    icon: 'biohazard',
    progress: cycle(LUNCH_EVERY),
    tick: everySecond((c, _side, n, s) => {
      if (n % LUNCH_EVERY === 0) c.applyStatus('enemy', 'poison', s.v);
    }),
  },
  // Hiring Spree (a power): `v` random temps (Intern, Ghost Writer, Burnout Case) shuffled into the draw pile every few seconds.
  {
    id: 'hiringSpree',
    tone: 'toxic',
    kind: 'stacks',
    good: true,
    icon: 'addCard',
    progress: cycle(HIRING_EVERY),
    tick: everySecond((c, _side, n, s) => {
      if (n % HIRING_EVERY !== 0) return;
      for (let i = 0; i < s.v; i++) c.addTempCard(c.rng.pick([...TEMP_STAFF]), 'draw');
    }),
  },
  // Eight Hours (a power): every `v`-th card the hero plays is played twice. `e` counts the cards since the last echo; curses don't count.
  {
    id: 'eightHours',
    tone: 'amber',
    kind: 'stacks',
    good: true,
    icon: 'shiftClock',
    progress: (_c, _side, s) => (s.e ?? 0) / s.v,
    imminent: (s) => (s.e ?? 0) + 1 >= s.v,
    cue: 'punchClock',
    onCardPlayed: (c, side, def) => {
      const s = c.fighter(side).statuses.eightHours;
      if (def.type === 'curse' || !s) return;
      s.e = (s.e ?? 0) + 1;
      if (s.e < s.v) return;
      s.e = 0;
      c.cue(side, 'eightHours');
      c.replayLast();
    },
  },
  // Krusty Krab: each of the next `v` cards the hero plays leaves a Fleeting copy in the draw pile (curses don't count).
  {
    id: 'krustyKrab',
    tone: 'amber',
    kind: 'stacks',
    good: true,
    icon: 'copy',
    onCardPlayed: (c, side, def, card) => {
      if (def.type === 'curse') return;
      c.addTempCard(card.id, 'draw', card.up, 0, { perks: card.perks, fleeting: true });
      c.applyStatus(side, 'krustyKrab', -1, 0, true);
    },
  },
  // Pocket Lint and Clean Getaway (Rogue powers): every card slipping off the belt (caught in the sleeve or not) deals `v` damage; every second one gives `v` Block.
  {
    id: 'pocketLint',
    tone: 'red',
    kind: 'stacks',
    good: true,
    icon: 'sword',
    onExpire: (c, side, s) => {
      if (side === 'hero') c.damage('hero', 'enemy', s.v, { raw: true, kind: 'slash' }, 'hero');
    },
  },
  {
    id: 'cleanGetaway',
    tone: 'teal',
    kind: 'stacks',
    good: true,
    icon: 'shield',
    // `e` counts the falls here, not seconds.
    progress: (_c, _side, s) => ((s.e ?? 0) % CLEAN_GETAWAY_EVERY) / CLEAN_GETAWAY_EVERY,
    onExpire: (c, side, s) => {
      if (side !== 'hero') return;
      s.e = (s.e ?? 0) + 1;
      if (s.e % CLEAN_GETAWAY_EVERY === 0) c.gainBlock('hero', s.v);
    },
  },
  // Offshore Account (a Rogue power): the hero's attacks deal `v` more damage for every whole mana above the max (Sticky Fingers lets mana pile up there).
  {
    id: 'offshoreAccount',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'coin',
    bonusDamage: (c, s, def) => (def?.type === 'attack' ? s.v * Math.max(0, Math.floor(c.hero.mana - c.hero.maxMana)) : 0),
  },
  // Failing Upwards: a card falling into a full sleeve cuts `v` more mana off every card in it.
  { id: 'failingUpwards', tone: 'amber', kind: 'stacks', good: true, icon: 'priceTag', catchBonus: true },
  // Lost Badge: the next card that costs mana is free (a stack each).
  { id: 'lostBadge', tone: 'blue', kind: 'stacks', good: true, icon: 'priceTag', freeNext: true },
  // Days Without an Accident (a power): `v` Strength every few seconds without losing HP (`e` is the clock, `Combat.mem.daysGained` what it has given); any HP lost takes it all back.
  {
    id: 'daysWithoutAccident',
    tone: 'red',
    kind: 'stacks',
    good: true,
    icon: 'muscle',
    progress: (_c, _side, s) => (s.e ?? 0) / DAYS_EVERY,
    tick: (c, side, s, dt) => {
      s.e = (s.e ?? 0) + dt;
      if (s.e < DAYS_EVERY) return;
      s.e -= DAYS_EVERY;
      c.applyStatus(side, 'strength', s.v);
      c.mem.daysGained = (c.mem.daysGained ?? 0) + s.v;
    },
    onHurt: (c, side, s) => {
      s.e = 0;
      const gained = c.mem.daysGained ?? 0;
      c.mem.daysGained = 0;
      if (gained > 0) c.applyStatus(side, 'strength', -gained, 0, true);
    },
  },
  // Move Fast and Break Things: for a while every card slipping off the hero's belt deals `v` damage.
  {
    id: 'moveFastAndBreakThings',
    tone: 'amber',
    kind: 'timed',
    good: true,
    icon: 'speedCards',
    onExpire: (c, side, s) => {
      if (side === 'hero') c.damage('hero', 'enemy', s.v, { raw: true, kind: 'slash' }, 'hero');
    },
  },
  // Recurring Meeting (a power): `v` Strength every few seconds, and a Quick Sync dealt onto the belt every so often.
  {
    id: 'recurringMeeting',
    tone: 'amber',
    kind: 'stacks',
    good: true,
    icon: 'shiftClock',
    progress: cycle(MEETING_EVERY),
    tick: everySecond((c, side, n, s) => {
      if (n % MEETING_EVERY === 0) c.applyStatus(side, 'strength', s.v);
      if (n % MEETING_SYNC === 0) c.addTempCard('quickSync', 'belt');
    }),
  },
  // Scope Creep (a power): every few seconds `v` random cards of the deck are upgraded for the fight.
  {
    id: 'scopeCreep',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'growth',
    progress: cycle(SCOPE_EVERY),
    tick: everySecond((c, _side, n, s) => {
      if (n % SCOPE_EVERY === 0) c.upgradeRandom(s.v);
    }),
  },
  // Cron Job (a power): `v` random cards of the discard pile are played for free every few seconds.
  {
    id: 'cronJob',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'timer',
    progress: cycle(CRON_EVERY),
    tick: everySecond((c, _side, n, s) => {
      if (n % CRON_EVERY === 0) c.playRandom('discard', s.v);
    }),
  },
  // Two Weeks' Notice: when the time is up the enemy takes `v` damage (raw: Block can't stop a resignation).
  {
    id: 'twoWeeksNotice',
    tone: 'red',
    kind: 'timed',
    good: true,
    icon: 'timer',
    onEnd: (c, side, s) => {
      if (side === 'hero') c.damage('hero', 'enemy', s.v, { raw: true, kind: 'blunt' }, 'hero');
    },
  },
  // Fantozzi (a power): every time the hero is hit it gains `v` Strength.
  { id: 'fantozzi', tone: 'red', kind: 'stacks', good: true, icon: 'muscle', onStruck: (c, side, s) => c.applyStatus(side, 'strength', s.v) },
  // Four-Day Week (a power): after every `v` cards the hero plays (curses don't count) the next one is free. `e` counts the cards since the last free one.
  {
    id: 'fourDayWeek',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'priceTag',
    progress: (_c, _side, s) => (s.e ?? 0) / s.v,
    imminent: (s) => (s.e ?? 0) + 1 >= s.v,
    cue: 'punchClock',
    onCardPlayed: (c, side, def) => {
      const s = c.fighter(side).statuses.fourDayWeek;
      if (def.type === 'curse' || !s) return;
      s.e = (s.e ?? 0) + 1;
      if (s.e < s.v) return;
      s.e = 0;
      c.cue(side, 'fourDayWeek');
      c.applyStatus(side, 'lostBadge', 1);
    },
  },
  // Synergy (a power): a card of another type than the one played before it deals `v` damage. `e` is that last type (its place in `CARD_TYPES`, from 1); curses don't count.
  {
    id: 'synergy',
    tone: 'red',
    kind: 'stacks',
    good: true,
    icon: 'copy',
    onCardPlayed: (c, side, def) => {
      const s = c.fighter(side).statuses.synergy;
      if (def.type === 'curse' || !s) return;
      const type = CARD_TYPES.indexOf(def.type) + 1;
      if (s.e && s.e !== type) c.damage('hero', 'enemy', s.v, { raw: true, kind: 'slash' }, 'hero');
      s.e = type;
    },
  },
  // The Union Remembers (a power): every time the hero loses HP the enemy is poisoned `v` for each `UNION_HP` of it.
  {
    id: 'theUnionRemembers',
    tone: 'toxic',
    kind: 'stacks',
    good: true,
    icon: 'poisonBottle',
    onHurt: (c, side, s, lost) => {
      const n = Math.floor(lost / UNION_HP) * s.v;
      if (side === 'hero' && n > 0) c.applyStatus('enemy', 'poison', n);
    },
  },
  // Skim Off the Top (a power): a card that costs `SKIM_FROM` or more gives the hero `v` mana back.
  {
    id: 'skimOffTheTop',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    icon: 'coin',
    onCardPlayed: (c, side, def, card) => {
      if (def.type !== 'curse' && c.printedCost(card) >= SKIM_FROM) c.gainMana(c.stacks(side, 'skimOffTheTop'));
    },
  },
  // Work-to-Rule: for a while the belt runs at half speed and the hero's attacks deal `v` more.
  { id: 'workToRule', tone: 'amber', kind: 'timed', good: true, icon: 'gaugeSlow', strength: true, beltMul: 0.5 },
  // Demo Day: for a while every card costs 0; then the demo crashes and the belt stops.
  {
    id: 'demoDay',
    tone: 'blue',
    kind: 'timed',
    good: true,
    icon: 'priceTag',
    flatCost: true,
    onEnd: (c, side) => c.applyStatus(side, 'stalled', 1, DEMO_CRASH),
  },
  // Root access (sudo): no rule can stop the hero's cards.
  { id: 'rootAccess', tone: 'blue', kind: 'timed', good: true, icon: 'terminal', ignoresRules: true },
  {
    id: 'multitasking',
    tone: 'blue',
    kind: 'timed',
    good: true,
    icon: 'bolt2',
    showStacks: true,
    beltSparks: true,
    span: CONFIG.multitaskingWindow,
  },
  // Plague (a power): every attack the hero plays also applies `v` Poison.
  {
    id: 'plague',
    tone: 'toxic',
    kind: 'stacks',
    good: true,
    icon: 'wrench',
    onCardPlayed: (c, side, def) => {
      if (def.type === 'attack') c.applyStatus('enemy', 'poison', c.stacks(side, 'plague'), 0, true);
    },
  },
  // Slacking off (v = amount per second), until the hero plays another card.
  {
    id: 'bareMinimum',
    tone: 'amber',
    kind: 'timed',
    good: true,
    icon: 'battery',
    tick: everySecond((c, side, n, s) => c.gainBlock(side, s.v + n - 1)),
    onCardPlayed: endOnPlay('bareMinimum'),
  },
  {
    id: 'outOfOffice',
    tone: 'green',
    kind: 'timed',
    good: true,
    icon: 'sun',
    tick: everySecond((c, side, _n, s) => void c.heal(side, s.v)),
    onCardPlayed: endOnPlay('outOfOffice'),
  },
  {
    id: 'grindset',
    tone: 'red',
    kind: 'timed',
    good: true,
    icon: 'rocket',
    tick: everySecond((c, side, _n, s) => void c.damage(side, side === 'hero' ? 'enemy' : 'hero', s.v, { kind: 'blunt' }, side)),
    onCardPlayed: endOnPlay('grindset'),
  },
  { id: 'virulence', tone: 'toxic', kind: 'stacks', good: true, icon: 'biohazard', dotBonus: 'poison' },
  // Steel Toes: every attack played gives `v` Block.
  {
    id: 'steelToes',
    tone: 'teal',
    kind: 'stacks',
    good: true,
    icon: 'shield',
    onCardPlayed: (c, side, def) => {
      if (def.type === 'attack') c.gainBlock(side, c.stacks(side, 'steelToes'));
    },
  },
  // Burn: no clock and no decay; the enemy takes its stacks every time it attacks (Poison is the slow, fading one).
  {
    id: 'burn',
    tone: 'red',
    kind: 'stacks',
    good: false,
    passable: true,
    icon: 'flame',
    burst: { kind: 'fire', n: 10 },
    look: 'burning',
    onAttack: (c, side, s) => void c.damage(side === 'enemy' ? 'hero' : 'enemy', side, s.v, { raw: true, ignoreBlock: true, kind: 'burn' }, 'dot'),
  },
  { id: 'poison', tone: 'toxic', kind: 'dot', good: false, passable: true, halves: true, icon: 'poisonBottle', look: 'poisoned' },
  { id: 'weak', tone: 'magenta', kind: 'timed', good: false, passable: true, icon: 'broken', dealtMul: 0.75, look: 'weakened' },
  { id: 'vulnerable', tone: 'red', kind: 'timed', good: false, passable: true, icon: 'crack', takenMul: 1.5, look: 'exposed' },
  {
    id: 'chill',
    tone: 'blue',
    kind: 'timed',
    good: false,
    passable: true,
    icon: 'snow',
    regenMul: 0.5,
    timeMul: 0.5,
    burst: { kind: 'ice', n: 14 },
    look: 'chilled',
  },
  // A stunned enemy's timer stops (see enemyTimeRate); a stunned hero can't play cards.
  {
    id: 'stun',
    tone: 'magenta',
    kind: 'timed',
    good: false,
    passable: true,
    icon: 'stars',
    look: 'stunned',
    selfIcon: 'asleep',
    selfTone: 'purple',
    selfName: true,
    timeMul: 0,
    handsTied: true,
    canPlay: (_c, side) => (side === 'hero' ? 'combat.stunned' : null),
  },
  { id: 'hurry', tone: 'purple', kind: 'timed', good: false, icon: 'stopwatch', beltMul: CONFIG.beltHurry, look: 'hurried' },
  // Emergency button: the belt stops dead.
  { id: 'stalled', tone: 'purple', kind: 'timed', good: false, icon: 'pause', beltMul: 0, look: 'stalled' },
  { id: 'crunch', tone: 'purple', kind: 'timed', good: false, icon: 'siren', beltMul: CONFIG.beltCrunch, look: 'crunching' },
  // Every card turns black: only the art and the cost are left to go by.
  { id: 'blackout', tone: 'purple', kind: 'timed', good: false, icon: 'bulbOff', hidesCards: true },
  // Restructured: the belt is cut to one row, and opens again when it runs out.
  { id: 'slowdown', tone: 'purple', kind: 'timed', good: false, icon: 'cone', beltMul: CONFIG.beltSlow, look: 'slowed' },
  // Enemy passives (permanent traits).
  {
    id: 'noRepeatsPolicy',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'rulebook',
    // Same colour as the card before (attack, defense, utility, curse): the card's art tells.
    canPlay: (c, side, def) =>
      side === 'enemy' && c.lastPlayed && c.lastPlayed.type === def.type && c.time - c.lastPlayedAt < POLICY_WINDOW ? 'combat.policy' : null,
  },
  {
    id: 'meticulous',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'ruler',
    // Belt cards only (the sleeve is off the belt), and curses can always be paid off.
    canPlay: (c, side, def, uid) => {
      if (side !== 'enemy' || def.type === 'curse' || c.time - c.lastPlayedAt >= LANE_WINDOW) return null;
      const row = c.rowOf(uid);
      return row >= 0 && row === c.lastRow ? 'combat.meticulous' : null;
    },
  },
  {
    id: 'chillOut',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'lotus',
    canPlay: (c, side) => (side === 'enemy' && c.time - c.lastPlayedAt < CHILL_GAP ? 'combat.chillOut' : null),
  },
  { id: 'spendingFreeze', tone: 'blue', kind: 'stacks', good: true, passive: true, icon: 'calculator', manaCap: SPENDING_FREEZE_CAP },
  // Second thoughts: every hit it takes talks it out of a bit of what it was about to do (`v` less damage on the move it charges).
  {
    id: 'secondThoughts',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'thoughtBubble',
    onHurt: (c, side, s) => {
      if (side === 'enemy') c.cutMove(s.v);
    },
  },
  {
    id: 'micromanagement',
    tone: 'red',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'watchEye',
    // `e` holds when he last cut in, so one quiet spell costs one hit.
    tick: (c, side, s) => {
      if (side !== 'enemy' || idleFor(c, s) < IDLE_LIMIT) return;
      s.e = c.time;
      c.enemyStrike();
    },
    warning: (c, s) => idleFor(c, s) / IDLE_LIMIT,
    alarming: (c, s) => idleFor(c, s) >= IDLE_LIMIT - IDLE_BLINK,
  },
  // Rusty belt: on the hero, one per rust spot on the belt (`Combat.syncRustStatus` keeps the count).
  { id: 'rustedBelt', tone: 'amber', kind: 'stacks', good: false, icon: 'rust' },
  // Deferred maintenance: rust builds up on the belt, slowing it down; the hero scrubs it off with the mop.
  {
    id: 'deferredMaintenance',
    tone: 'amber',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'rust',
    rust: { every: RUST_EVERY, max: RUST_MAX, warn: RUST_WARN },
  },
  // Update needed: a window covers the belt until the hero postpones it (it comes back soon) or sits through the update (see `StatusDef.popup`).
  {
    id: 'updateNeeded',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    passive: true,
    hidden: true,
    icon: 'update',
    popup: {
      first: UPDATE_FIRST,
      every: UPDATE_EVERY,
      postpone: UPDATE_POSTPONE,
      postponeMul: UPDATE_POSTPONE_MUL,
      install: UPDATE_TIME,
      patch: { id: 'strength', v: UPDATE_PATCH },
    },
  },
  // Weak spot: now and then a target shows on his sprite; `e` counts down to the next one.
  {
    id: 'weakSpot',
    tone: 'red',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'target',
    tick: (c, _side, s, dt) => {
      if (c.weakSpot) return;
      s.e ??= WEAK_SPOT_GAP[0] + c.rng.next() * (WEAK_SPOT_GAP[1] - WEAK_SPOT_GAP[0]);
      s.e -= dt;
      if (s.e > 0) return;
      delete s.e;
      c.openWeakSpot(WEAK_SPOT_TIME);
    },
  },
  // Critical: the hero's next attack card deals double damage (consumed in `Combat.resolvePlay`).
  { id: 'crit', tone: 'red', kind: 'stacks', good: true, icon: 'target' },
  // Paper cuts: every card slipping off the belt cuts the hero for `v`.
  {
    id: 'paperCuts',
    tone: 'red',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'paperCut',
    onExpire: (c, side, s) => {
      if (side === 'enemy') c.damage('enemy', 'hero', s.v, { raw: true, kind: 'slash' }, 'dot');
    },
  },
  // Paradigm shift: every quarter of its HP lost turns the belt around (`mem.turns` counts the turns made).
  {
    id: 'paradigmShift',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'uTurn',
    onHurt: (c, side) => {
      const e = c.enemy;
      if (side !== 'enemy' || e.hp <= 0) return;
      const quarters = Math.floor((PARADIGM_TURNS * (e.maxHp - e.hp)) / e.maxHp);
      if (quarters > (e.mem.turns ?? 0)) c.say('status.paradigmShift.speech');
      for (let n = e.mem.turns ?? 0; n < quarters; n++) c.reverseBelt();
      e.mem.turns = Math.max(e.mem.turns ?? 0, quarters);
    },
  },
  // Fine print: every hit of your cards deals `v` less damage (Poison, Burn and thorns don't count as hits).
  { id: 'finePrint', tone: 'teal', kind: 'stacks', good: true, passive: true, icon: 'magnifier', cutsHits: true },
  // Foam Suit (Punchy the Mascot): the same cut as Fine Print, until the head comes off.
  { id: 'foamSuit', tone: 'teal', kind: 'stacks', good: true, passive: true, icon: 'mascotHead', cutsHits: true },
  // Golden parachute: the first time it would die, it takes the severance package instead and gets back up.
  {
    id: 'goldenParachute',
    tone: 'amber',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'parachute',
    onDeath: (c, side) => {
      c.removeStatus(side, 'goldenParachute');
      c.heal(side, Math.round(c.enemy.maxHp * PARACHUTE_HP));
      c.gainBlock(side, PARACHUTE_BLOCK);
      c.applyStatus(side, 'strength', PARACHUTE_STRENGTH);
      c.say('status.goldenParachute.speech');
      return true;
    },
  },
  // Microsleep: `e` is the clock of its day; at the end of the awake spell it dozes off (stunned, so its attack waits, and vulnerable).
  {
    id: 'microsleep',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'sleepMask',
    // Awake it fills up to the nap, asleep it empties again.
    progress: (_c, _side, s) => ((s.e ?? 0) < AWAKE ? (s.e ?? 0) / AWAKE : 1 - ((s.e ?? 0) - AWAKE) / ASLEEP),
    tick: (c, side, s, dt) => {
      const before = s.e ?? 0;
      s.e = before + dt;
      if (before < AWAKE && s.e >= AWAKE) {
        c.applyStatus(side, 'stun', 1, ASLEEP);
        c.applyStatus(side, 'vulnerable', 1, ASLEEP);
        c.say('status.microsleep.speech');
      }
      if (s.e >= AWAKE + ASLEEP) s.e -= AWAKE + ASLEEP;
    },
  },
  // Rate limit: `v` is the most one hit of your cards can deal.
  { id: 'rateLimit', tone: 'teal', kind: 'stacks', good: true, passive: true, icon: 'funnel', capsHits: true },
  // Assembly line: a card can only be played once its front has passed the middle of the belt (curses can always be paid off).
  {
    id: 'assemblyLine',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'conveyorLine',
    lockedZone: () => ASSEMBLY_ZONE,
    canPlay: (c, side, def, uid) => (side === 'enemy' && inLockedZone(c, def, uid, ASSEMBLY_ZONE) ? 'combat.assemblyLine' : null),
  },
  // Searchlight (Patrolbot): a beam sweeps the belt back and forth, and a card caught in it can't be played (curses can always be paid off); every stack sweeps faster.
  {
    id: 'searchlight',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'searchlight',
    look: 'spotlit',
    lockedZone: (_c, s) => searchBeam(s),
    canPlay: (c, side, def, uid) =>
      side === 'enemy' && inLockedZone(c, def, uid, searchBeam(c.enemy.statuses.searchlight)) ? 'combat.searchlight' : null,
    tick: (_c, _side, s, dt) => {
      s.e = ((s.e ?? 0) + (dt * s.v) / SEARCH_SWEEP) % 2;
    },
  },
  // VIP treatment: an attack dragged onto the stage is critical (`Combat.playCard`).
  { id: 'vipTreatment', tone: 'red', kind: 'stacks', good: true, passive: true, icon: 'vipRope', critOnDrag: true },
  // Overtime creep: a little stronger every so often, whatever you do.
  {
    id: 'overtimeCreep',
    tone: 'red',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'creepClock',
    progress: cycle(CREEP_EVERY),
    tick: everySecond((c, side, n) => {
      if (n % CREEP_EVERY === 0) c.applyStatus(side, 'strength', 1);
    }),
  },
  // Low battery: it chirps now and then, and every chirp costs the hero `v` mana.
  {
    id: 'lowBattery',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'lowBattery',
    progress: cycle(CHIRP_EVERY),
    cue: 'smokeDetector',
    tick: everySecond((c, side, n, s) => {
      if (n % CHIRP_EVERY !== 0) return;
      c.cue(side, 'lowBattery');
      if (c.hero.mana > 0) c.drainMana(s.v);
    }),
  },
  // Flickering lights: every so often the hero's cards go dark (a Blackout), with a little warning.
  {
    id: 'flickeringLights',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'bulbOff',
    progress: cycle(FLICKER_EVERY),
    tick: everySecond((c, _side, n) => {
      if (n % FLICKER_EVERY === 0) c.applyStatus('hero', 'blackout', 1, FLICKER_TIME);
    }),
    warning: (_c, s) => {
      const left = FLICKER_EVERY - ((s.e ?? 0) % FLICKER_EVERY);
      return left < FLICKER_WARN ? 1 - left / FLICKER_WARN : 0;
    },
  },
  // Forced smile: a few HP back every couple of seconds, for good.
  {
    id: 'forcedSmile',
    tone: 'green',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'leaf',
    progress: cycle(SMILE_EVERY),
    tick: everySecond((c, side, n) => {
      if (n % SMILE_EVERY === 0) c.heal(side, SMILE_HEAL);
    }),
  },
  // Machine learning: `e` counts the cards you let slip.
  {
    id: 'machineLearning',
    tone: 'blue',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'brainChip',
    progress: (_c, _side, s) => (s.e ?? 0) / LEARN_EVERY,
    onExpire: (c, side, s) => {
      if (side !== 'enemy') return;
      s.e = (s.e ?? 0) + 1;
      if (s.e < LEARN_EVERY) return;
      s.e = 0;
      c.applyStatus(side, 'strength', 1);
    },
  },
  {
    id: 'lightSleeper',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'zzz',
    onCardPlayed: (c, side) => {
      if (side === 'enemy') c.hurryEnemy(WAKE_PER_CARD);
    },
  },
  // Photo op: every so often she strikes a pose, and a pose can't be interrupted.
  {
    id: 'photoOp',
    tone: 'teal',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'selfie',
    progress: cycle(POSE_EVERY),
    cue: 'shutter',
    burst: { kind: 'flash', n: 22 },
    tick: everySecond((c, side, n) => {
      if (n % POSE_EVERY !== 0) return;
      c.cue(side, 'photoOp');
      c.applyStatus(side, 'dodge', 1, POSE_TIME);
    }),
  },
  // Leaf blower: the belt is blown back the other way now and then, with a little warning.
  {
    id: 'leafBlower',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'leafBlower',
    progress: cycle(BLOW_EVERY),
    cue: 'gust',
    burst: { kind: 'leaves', n: 30 },
    tick: everySecond((c, side, n) => {
      if (n % BLOW_EVERY !== 0) return;
      c.cue(side, 'leafBlower');
      c.reverseBelt();
    }),
    warning: (_c, s) => {
      const left = BLOW_EVERY - ((s.e ?? 0) % BLOW_EVERY);
      return left < BLOW_WARN ? 1 - left / BLOW_WARN : 0;
    },
  },
  // Good cop, bad cop: while the good one talks they are wide open (Vulnerable), while the bad one does, every hit of yours stings back (the status's Thorns).
  {
    id: 'copRoutine',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'copFaces',
    progress: cycle(COP_SHIFT),
    cue: 'stamp',
    tick: (c, side, s, dt) => {
      const first = s.e === undefined;
      const wasBad = copBad(s);
      s.e = (s.e ?? 0) + dt;
      if (!first && copBad(s) === wasBad) return;
      if (!first) c.cue(side, 'copRoutine');
      if (copBad(s)) {
        c.applyStatus(side, 'thorns', s.v);
        c.say('status.copRoutine.bad');
      } else {
        c.removeStatus(side, 'thorns');
        c.applyStatus(side, 'vulnerable', 1, COP_SHIFT - ((s.e ?? 0) % COP_SHIFT));
        if (!first) c.say('status.copRoutine.good');
      }
    },
    warning: (_c, s) => {
      if (copBad(s)) return 0;
      const left = COP_SHIFT - ((s.e ?? 0) % COP_SHIFT);
      return left < COP_WARN ? 1 - left / COP_WARN : 0;
    },
  },
  // House rules: the building votes, and for a while a kind of card is banned (its badge shows on every card of it).
  {
    id: 'houseRules',
    tone: 'purple',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'rulebook',
    progress: (c) => (houseClock(c) % HOUSE_EVERY) / HOUSE_EVERY,
    tick: (_c, _side, s, dt) => {
      s.e = (s.e ?? 0) + dt;
    },
    canPlay: (c, side, def) => {
      const banned = houseBan(c);
      return side === 'enemy' && banned && def.type === banned ? `combat.houseRules.${banned}` : null;
    },
    warning: (c) => {
      const left = HOUSE_EVERY - HOUSE_BAN - (houseClock(c) % HOUSE_EVERY);
      return left > 0 && left < HOUSE_WARN ? 1 - left / HOUSE_WARN : 0;
    },
  },
  // Clean plate: every card that slips off the belt is food wasted, and she is happy to finish it for you.
  {
    id: 'cleanPlate',
    tone: 'green',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'plate',
    onExpire: (c, side, s) => {
      if (side === 'enemy') c.heal(side, PLATE_HEAL * s.v);
    },
  },
  // Flat pack: it is still being put together, another panel of Block clicks in every few seconds.
  {
    id: 'flatPack',
    tone: 'teal',
    kind: 'stacks',
    good: true,
    passive: true,
    icon: 'allenKey',
    progress: cycle(PANEL_EVERY),
    tick: everySecond((c, side, n, s) => {
      if (n % PANEL_EVERY === 0) c.gainBlock(side, s.v);
    }),
  },
  // Swole: thick muscle shrugs off the small stuff, `v` off every hit of your cards.
  { id: 'swole', tone: 'teal', kind: 'stacks', good: true, passive: true, icon: 'muscle', cutsHits: true },
];

export const STATUSES: Record<string, StatusDef> = Object.fromEntries(defs.map((d) => [d.id, d]));
export const STATUS_ORDER = defs.map((d) => d.id);

/** A status's tone on a side (its own, or the hero's when it has one). */
export const statusTone = (id: string, side: Side): Tone => (side === 'hero' ? (STATUSES[id].selfTone ?? STATUSES[id].tone) : STATUSES[id].tone);

/** A status's icon on a side: some read differently on the hero (you stunned vs the enemy stunned). */
export const statusIcon = (id: string, side: Side): string => (side === 'hero' ? (STATUSES[id].selfIcon ?? STATUSES[id].icon) : STATUSES[id].icon);
