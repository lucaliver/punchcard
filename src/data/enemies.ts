import type { EnemyDef, MoveDef } from '../game/types';

/** What every attack gets on top of the numbers written in its record (the first fight's attack is spelled out and skips it). */
const ATTACK_DMG = 5;
const ATTACK_WINDUP = 5;
const atk = (id: string, dmg: number, windup: number, extra: Partial<MoveDef> = {}): MoveDef => ({
  id,
  intent: 'attack',
  dmg: dmg + ATTACK_DMG,
  windup: windup + ATTACK_WINDUP,
  ...extra,
});
/** +1 Strength for the enemy: elites and some bosses get it with every attack (`ramp`), so a long fight costs more. */
const gainStrength = { id: 'strength', v: 1, target: 'enemy' } as const;
const ramp: Partial<MoveDef> = { status: [gainStrength] };

/** Seconds the Factory Siren's song holds you (stunned, on autopilot). */
const SIREN_SONG = 8;

/** Seconds the Boss's coffee move takes to land: the chore (key in the code, pay, cup and spoon, sugar, pour) fits in it with a little to spare. */
const GET_COFFEE = 26;

/** Seconds the Punch Clock's badge swipe takes to land: a refusal or two (it never reads the first) and a few tries at the right speed fit in it. */
const BADGE_SWIPE = 16;

/** Seconds the Barbecue Dad's burgers take to land: a few of them (two sides each, staggered) and a mistake or two fit in it. */
const FLIP_BURGERS = 26;

/** Seconds the Wedding DJ's slide takes to land: eight calls (the DJ speeds up) and a mistake or two fit in it. */
const CHA_CHA = 22;

/** Seconds the Self-Checkout's unexpected item takes to land: a basket of groceries, a couple of lifts and the assistance's wait fit in it with a little to spare. */
const CHECKOUT = 26;

/** The Board's belt multipliers: phase 1 crawls (with a third row), phase 2 runs. */
const BOARD_SLOW = 0.7;
const BOARD_FAST = 1.5;
/** Block the Board gains each time a head is lost (the phase it enters). */
export const BOARD_BLOCK = 50;
/** The belt's multipliers in Monday's three phases (the sleepless night crawls, the alarm races, the morning rushes), and the Block he gains each time he changes phase. */
const MONDAY_SLOW = 0.8;
const MONDAY_FAST = 1.35;
const MONDAY_RUSH = 1.6;
export const MONDAY_BLOCK = 40;

/** Seconds the Algorithm's CAPTCHA takes to land: three grids to check (a wrong answer or two included) fit in it. */
const CAPTCHA_TIME = 20;

/** Seconds the Board's audit takes to land: a couple of rounds of the shell game fit in it. */
const AUDIT = 18;

/** Punchy the Mascot: what its foam suit takes off every hit of your cards, and how long its group hug stops your belt (s). */
const MASCOT_SUIT = 2;
const MASCOT_HUG = 3;
/** Good Cop, Bad Cop: the Thorns the bad one bristles with. */
const COP_THORNS = 3;

/** Seconds the Sushi Chef's Omakase takes to land: the order (a few pieces, in turn) fits in it with a little to spare. */
const OMAKASE = 32;

/** What the half-HP moves bring (their texts quote these, see `data/values.ts`). */
export const HALF = {
  securityBlock: 30,
  slavesStall: 8,
  complianceSlow: 20,
  squirrelStun: 5,
  motherBlock: 40,
  motherStrength: 2,
  mayorBlock: 50,
  djHurry: 10,
  algorithmBlock: 40,
} as const;

/**
 * Every enemy has one steady main attack and, every `every` main attacks, a special move
 * (slow heavy hits, curses, theft…). Specials rotate when there are several.
 * Moves are slow and heavy on purpose: each hit is an event to prepare for, with room to breathe in between.
 * Ids follow the English names (`enemy.<id>.name`); sprites come from `art`.
 */
const defs: EnemyDef[] = [
  {
    // The very first fight of the very first run. One belt row to start with; at half HP it opens the second one.
    id: 'hrOrientationVideo',
    act: 1,
    tier: 'normal',
    hp: 50,
    art: 'hrOrientationVideo',
    main: { id: 'safetyThird', intent: 'attack', dmg: 6, windup: 6 },
    every: 2,
    specials: [{ id: 'coreValues', intent: 'defend', windup: 5, block: 3 }],
    startRows: 1,
    firstRunOnly: true,
    halfSpeech: true,
    halfArt: 'hrOrientationVideoAngry',
    halfSecret: true,
    halfAt: 0.6,
    onHalf: (c) => c.openBeltRows(),
  },
  // ------------------------------------------------------------- Act 1
  {
    id: 'snitch',
    act: 1,
    tier: 'normal',
    hp: 50,
    art: 'snitch',
    main: atk('snitchesGetStitches', 6, 5),
    every: 2,
    specials: [
      atk('ratOut', 14, 10, { intent: 'charge' }),
      { id: 'overheard', intent: 'curse', windup: 6, curse: [{ id: 'hotMic', n: 2, to: 'draw' }] },
    ],
    // From half HP on, your belt is rushed for the rest of the fight.
    halfSpeech: true,
    halfArt: 'snitchAngry',
    onHalf: (c) => c.applyStatus('hero', 'hurry', 1, 9999),
  },
  {
    id: 'seniorBoomer',
    act: 1,
    tier: 'normal',
    hp: 80,
    art: 'seniorBoomer',
    main: atk('boxCutter', 11, 11),
    every: 2,
    specials: [
      atk('seniority', 17, 13, { intent: 'charge' }),
      { id: 'gatekeep', intent: 'curse', windup: 4, curse: [{ id: 'gatekeeping', n: 2, to: 'belt' }], status: [gainStrength] },
    ],
    // Paper cuts: every card you let slip off the belt hurts.
    start: [{ id: 'paperCuts', v: 1 }],
  },
  {
    id: 'toxicCoworker',
    act: 1,
    tier: 'normal',
    hp: 70,
    art: 'toxicCoworker',
    note: 'lips',
    // Toxic: gossip is the usual move; the snark doesn't hit, it poisons (and Block can't stop it).
    main: { id: 'spreadGossip', intent: 'curse', windup: 5, curse: [{ id: 'gossip', n: 2, to: 'draw' }] },
    every: 2,
    specials: [
      { id: 'stirDrama', intent: 'curse', windup: 5, curse: [{ id: 'drama', n: 2, to: 'belt' }] },
      { id: 'snark', intent: 'debuff', windup: 6, status: [{ id: 'poison', v: 2, target: 'hero' }] },
    ],
  },
  {
    id: 'teamLeader',
    act: 1,
    tier: 'normal',
    hp: 70,
    art: 'teamLeader',
    note: 'meeting',
    main: atk('buzzword', 4, 4),
    every: 2,
    specials: [
      {
        id: 'teamBuilding',
        intent: 'buff',
        windup: 6,
        status: [{ id: 'strength', v: 2, target: 'enemy' }],
        curse: [{ id: 'mandatoryFun', n: 4, to: 'draw' }],
      },
      { id: 'letsSync', intent: 'curse', windup: 6, curse: [{ id: 'quickSync', n: 4, to: 'belt' }] },
    ],
  },
  {
    id: 'goblinConsultant',
    act: 1,
    tier: 'normal',
    hp: 90,
    art: 'goblinConsultant',
    main: atk('invoice', 6, 6),
    every: 2,
    specials: [
      { id: 'outsource', intent: 'steal', windup: 4, steal: 1, status: [gainStrength] },
      { id: 'setDeadline', intent: 'curse', windup: 4, curse: [{ id: 'deadline', n: 1, to: 'belt' }] },
    ],
    start: [{ id: 'paradigmShift' }],
  },
  {
    id: 'hrBitch',
    act: 1,
    tier: 'normal',
    hp: 70,
    art: 'hrBitch',
    main: { id: 'performanceReview', intent: 'curse', windup: 6, curse: [{ id: 'tpsReport', n: 2, to: 'draw' }] },
    every: 2,
    specials: [
      atk('memo', 10, 6),
      { id: 'writeYouUp', intent: 'curse', windup: 4, curse: [{ id: 'writeUp', n: 2, to: 'draw' }], status: [gainStrength] },
    ],
    start: [{ id: 'noRepeatsPolicy' }],
  },
  {
    // One huge hit on a long fuse; every card played wakes him sooner.
    id: 'guyAsleep',
    act: 1,
    tier: 'normal',
    hp: 70,
    art: 'guyAsleep',
    main: atk('theMatrix', 25, 30, { intent: 'charge' }),
    every: 0,
    specials: [],
    start: [{ id: 'lightSleeper' }],
  },
  {
    id: 'newHire',
    act: 1,
    tier: 'normal',
    hp: 50,
    art: 'newHire',
    main: atk('coffeeSpill', 6, 6),
    every: 0,
    specials: [],
    startHex: { id: 'crumple', share: 0.5 },
  },
  {
    // A target shows on him now and then; tap it in time and your next attack is critical.
    id: 'bossSon',
    act: 1,
    tier: 'normal',
    hp: 70,
    art: 'bossSon',
    main: atk('tantrum', 6, 6),
    every: 2,
    specials: [{ id: 'nepoBaby', intent: 'buff', windup: 8, block: 12, status: [gainStrength] }],
    start: [{ id: 'weakSpot' }],
  },
  {
    // His sneezes put a virus on your cards, which then spreads along the belt on its own.
    id: 'sickCoworker',
    act: 1,
    tier: 'normal',
    hp: 70,
    art: 'sickCoworker',
    note: 'virus',
    main: atk('cough', 3, 3),
    every: 4,
    specials: [
      { id: 'sneezeOnYou', intent: 'curse', windup: 5, infect: 2, status: [gainStrength] },
      atk('stillHereWithFever', 12, 9, { intent: 'charge' }),
    ],
  },
  {
    // Her boxes fill your sleeve from the start, and only get cheaper to unpack with time.
    id: 'workWife',
    act: 1,
    tier: 'normal',
    hp: 70,
    art: 'workWife',
    main: atk('lunchTogether', 5, 6),
    every: 2,
    specials: [
      { id: 'didYouHear', intent: 'curse', windup: 6, curse: [{ id: 'gossip', n: 2, to: 'draw' }], status: [gainStrength] },
      atk('passiveAggressiveNote', 12, 9, { intent: 'charge' }),
    ],
    fillSleeve: 'dunderMifflinBox',
  },
  {
    id: 'securityMonitor',
    act: 1,
    tier: 'elite',
    hp: 90,
    block: 25,
    art: 'securityMonitor',
    main: atk('baton', 8, 8, ramp),
    every: 2,
    specials: [
      atk('patDown', 11, 7, { intent: 'defend', block: 14, windup: 6 }),
      { id: 'needToKnow', intent: 'curse', windup: 2, curse: [{ id: 'papersPlease', n: 2, to: 'draw' }] },
    ],
    halfArt: 'securityMonitorAngry',
    onHalf: (c) => c.gainBlock('enemy', HALF.securityBlock),
  },
  {
    // The first time he would fall, he retires instead and comes back for more.
    id: 'outgoingVp',
    act: 1,
    tier: 'elite',
    hp: 90,
    block: 25,
    art: 'outgoingVp',
    main: atk('reorg', 6, 8),
    every: 2,
    specials: [
      atk('goldenHandshake', 10, 8, { intent: 'steal', steal: 2 }),
      { id: 'stockBuyback', intent: 'buff', windup: 5, block: 10, status: [{ id: 'strength', v: 2, target: 'enemy' }] },
    ],
    start: [{ id: 'goldenParachute' }],
  },
  {
    id: 'slavesCeo',
    act: 1,
    tier: 'boss',
    hp: 180,
    block: 40,
    art: 'slavesCeo',
    main: atk('taylorsStopwatch', 10, 8, ramp),
    every: 2,
    specials: [
      // A window covers your belt and sleeve with the machine's coin slot, keypad and cup bay. Do the chore before the move lands, and the move is off.
      { id: 'getBossCoffee', intent: 'charge', windup: GET_COFFEE, dmg: 16, task: 'coffee' },
      { id: 'crunchTime', intent: 'debuff', windup: 5, status: [{ id: 'crunch', t: 10, target: 'hero' }] },
    ],
    halfSpeech: true,
    // At half HP everything stops for a moment.
    halfArt: 'slavesCeoAngry',
    onHalf: (c) => c.applyStatus('hero', 'stalled', 1, HALF.slavesStall),
  },

  {
    // The company mascot, at every team day. The foam suit soaks up part of every hit (one big hit gets more through than many small ones; Poison and Burn
    // aren't hits); at half HP the head comes off, and the skeleton inside panics: its clock runs faster for good.
    id: 'mascot',
    act: 1,
    tier: 'boss',
    hp: 150,
    block: 30,
    art: 'mascot',
    main: atk('highFive', 9, 8, ramp),
    every: 2,
    specials: [
      { id: 'tShirtCannon', intent: 'curse', windup: 6, curse: [{ id: 'mandatoryFun', n: 2, to: 'belt' }], status: [gainStrength] },
      { id: 'groupHug', intent: 'debuff', windup: 5, status: [{ id: 'stalled', t: MASCOT_HUG, target: 'hero' }] },
    ],
    start: [{ id: 'foamSuit', v: MASCOT_SUIT }],
    halfSpeech: true,
    halfArt: 'mascotAngry',
    onHalf: (c) => {
      c.removeStatus('enemy', 'foamSuit');
      c.applyStatus('enemy', 'haste', 1, 9999);
    },
  },

  // ------------------------------------------------------------- Act 2
  {
    id: 'facilitiesManager',
    act: 2,
    tier: 'normal',
    hp: 90,
    block: 15,
    art: 'facilitiesManager',
    main: atk('wetMop', 3, 3),
    every: 6,
    specials: [{ id: 'fuseBox', intent: 'curse', windup: 6, curse: [{ id: 'pcLoadLetter', n: 1, to: 'belt' }], status: [gainStrength] }],
    // The lights go out on their own now and then: no move to read for it.
    start: [{ id: 'flickeringLights' }],
  },
  {
    // Everything in its lane: you have to alternate the rows of the belt.
    id: 'meticulousColleague',
    act: 2,
    tier: 'normal',
    hp: 90,
    art: 'meticulousColleague',
    main: atk('nitpick', 6, 6),
    every: 2,
    specials: [
      { id: 'reprioritize', intent: 'curse', windup: 7, curse: [{ id: 'priorityTask', n: 1, to: 'belt' }], status: [gainStrength] },
      atk('redPen', 19, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'meticulous' }],
    ruleBreaker: true,
  },
  {
    // Does nothing for a long while, then everything at once.
    id: 'dave',
    act: 2,
    tier: 'normal',
    hp: 90,
    block: 20,
    art: 'dave',
    note: 'hammock',
    main: { id: 'scrolling', intent: 'idle', windup: 4 },
    every: 3,
    specials: [
      atk('lastMinute', 14, 3, {
        intent: 'charge',
        status: [gainStrength],
        curse: [
          { id: 'pcLoadLetter', n: 1, to: 'draw' },
          { id: 'writeUp', n: 1, to: 'draw' },
        ],
      }),
    ],
  },
  {
    id: 'happinessOfficer',
    act: 2,
    tier: 'normal',
    hp: 90,
    block: 10,
    art: 'happinessOfficer',
    main: atk('leftHanging', 12, 8),
    every: 2,
    specials: [
      { id: 'pizzaParty', intent: 'curse', windup: 5, curse: [{ id: 'freePizza', n: 4, to: 'draw' }] },
      { id: 'positiveVibes', intent: 'buff', windup: 5, status: [gainStrength, { id: 'regen', v: 5, target: 'enemy' }] },
    ],
    start: [{ id: 'forcedSmile' }],
  },
  {
    id: 'wellnessCoach',
    act: 2,
    tier: 'normal',
    hp: 80,
    art: 'wellnessCoach',
    main: atk('stretch', 6, 6),
    every: 2,
    specials: [
      { id: 'mindfulness', intent: 'heal', windup: 6, heal: 8, status: [gainStrength] },
      atk('burpees', 8, 8, { hits: 3, intent: 'charge' }),
    ],
    start: [{ id: 'chillOut' }],
  },
  {
    id: 'beanCounter',
    act: 2,
    tier: 'normal',
    hp: 90,
    art: 'beanCounter',
    main: atk('audit', 8, 8),
    every: 2,
    specials: [
      { id: 'expenseReport', intent: 'curse', windup: 6, curse: [{ id: 'officePlant', n: 2, to: 'draw' }] },
      { id: 'costCutting', intent: 'drain', windup: 6, drainMana: 3, status: [gainStrength] },
    ],
    start: [{ id: 'spendingFreeze' }],
  },
  {
    // From half HP on, everything slows to a crawl.
    id: 'complianceOfficer',
    act: 2,
    tier: 'normal',
    hp: 90,
    art: 'complianceOfficer',
    main: atk('citation', 7, 7),
    every: 2,
    specials: [
      { id: 'paperwork', intent: 'curse', windup: 7, curse: [{ id: 'papersPlease', n: 2, to: 'draw' }], status: [gainStrength] },
      atk('violation', 15, 10, { intent: 'charge' }),
    ],
    halfArt: 'complianceOfficerAngry',
    onHalf: (c) => c.applyStatus('hero', 'slowdown', 1, HALF.complianceSlow),
  },
  {
    // Every hit of your cards is docked, so only Poison and Burn go through whole. Shuts you up with a gag order.
    id: 'contractLawyer',
    act: 2,
    tier: 'normal',
    hp: 90,
    art: 'contractLawyer',
    main: atk('objection', 7, 6),
    every: 2,
    specials: [
      { id: 'ceaseAndDesist', intent: 'debuff', windup: 6, status: [gainStrength, { id: 'stun', t: 3, target: 'hero' }] },
      // Everything on the belt and in the sleeve is thrown out for pages of fine print.
      { id: 'termsAndConditions', intent: 'curse', windup: 8, swap: 'boilerplate' },
    ],
    start: [{ id: 'finePrint', v: 2 }],
  },
  {
    // Rust builds up on the belt until it crawls, and then stops. The mop beside him scrubs it off.
    id: 'nightJanitor',
    act: 2,
    tier: 'elite',
    hp: 110,
    block: 20,
    art: 'nightJanitor',
    main: atk('clipboardSmack', 7, 6),
    every: 2,
    specials: [atk('wetFloor', 14, 9, { intent: 'charge' }), { id: 'submitATicket', intent: 'buff', windup: 5, status: [gainStrength] }],
    start: [{ id: 'deferredMaintenance' }],
    ruleBreaker: true,
  },
  {
    id: 'officeChair',
    act: 2,
    tier: 'normal',
    hp: 90,
    art: 'officeChair',
    note: 'gears',
    main: atk('swivel', 6, 6),
    every: 2,
    specials: [
      atk('beybladeChair', 3, 7, { hits: 5, intent: 'charge' }),
      // Slows your belt and strengthens him.
      {
        id: 'adjustSeat',
        intent: 'debuff',
        windup: 5,
        status: [
          { id: 'slowdown', t: 8, target: 'hero' },
          { id: 'strength', v: 2, target: 'enemy' },
        ],
      },
      { id: 'stayLate', intent: 'curse', windup: 7, curse: [{ id: 'deathMarch', n: 1, to: 'draw' }] },
    ],
  },
  {
    // After a few seconds your sleeves and ability slip out of sight and a third belt row opens: more cards, nowhere to stash them.
    id: 'exaggeratedGirl',
    act: 2,
    tier: 'normal',
    hp: 90,
    block: 25,
    art: 'exaggeratedGirl',
    main: atk('hairFlip', 6, 6),
    every: 2,
    specials: [
      { id: 'catwalk', intent: 'debuff', windup: 5, status: [{ id: 'slowdown', t: 14, target: 'hero' }] },
      atk('highHeels', 15, 10, { intent: 'charge', ...ramp }),
    ],
    deepBelt: 5,
    ruleBreaker: true,
  },
  {
    // Ten seconds in, the belt goes dead. Any card that gets moving does it by your hand.
    id: 'powerSocket',
    act: 1,
    tier: 'elite',
    hp: 110,
    block: 25,
    art: 'powerSocket',
    main: atk('shortCircuit', 6, 6),
    every: 2,
    specials: [
      { id: 'surge', intent: 'buff', windup: 5, block: 12, status: [gainStrength] },
      { id: 'brownout', intent: 'drain', windup: 5, drainMana: 2 },
    ],
    beltOff: 10,
    ruleBreaker: true,
  },
  {
    // At half HP one belt row is let go, with the cards on it.
    id: 'changeManager',
    act: 2,
    tier: 'normal',
    hp: 90,
    art: 'changeManager',
    main: atk('sprintBolt', 7, 7),
    every: 2,
    specials: [
      { id: 'pivotWard', intent: 'defend', windup: 6, block: 10, status: [gainStrength] },
      {
        id: 'improvementPlan',
        intent: 'curse',
        windup: 7,
        curse: [
          { id: 'finalWarning', n: 1, to: 'draw' },
          { id: 'pinkSlip', n: 1, to: 'draw' },
        ],
      },
    ],
    halfSpeech: true,
    halfArt: 'changeManagerAngry',
    onHalf: (c) => c.closeBeltRows(1),
  },
  {
    // One big idea, slowly charged; every hit it takes meanwhile talks it out of some of the damage.
    id: 'overthinker',
    act: 2,
    tier: 'normal',
    hp: 100,
    art: 'overthinker',
    main: atk('bigIdea', 25, 14, { intent: 'charge' }),
    every: 0,
    specials: [],
    start: [{ id: 'secondThoughts', v: 1 }],
  },
  {
    // Hands you a bomb nobody can afford to defuse. Keep it in your sleeve.
    id: 'leaver',
    act: 2,
    tier: 'normal',
    hp: 90,
    art: 'leaver',
    note: 'bomb',
    main: atk('clearTheDesk', 7, 6),
    every: 2,
    specials: [
      { id: 'nothingToLose', intent: 'curse', windup: 7, curse: [{ id: 'kamikaze', n: 1, to: 'belt' }], status: [gainStrength] },
      atk('exitInterview', 16, 10, { intent: 'charge' }),
    ],
  },
  {
    // Copies the damage it takes while scanning, then prints it back at you.
    id: 'printer',
    act: 2,
    tier: 'elite',
    hp: 110,
    block: 15,
    art: 'printer',
    note: 'scanner',
    main: { id: 'scan', intent: 'absorb', windup: 8, absorb: true },
    every: 1,
    specials: [atk('printOut', 5, 8, { intent: 'charge', release: true, ...ramp })],
  },
  {
    // Every so often an UPDATE NEEDED window covers your belt. Postponing it only buys a few seconds; sitting through the update costs a long one.
    id: 'theNerd',
    act: 2,
    tier: 'elite',
    hp: 110,
    block: 25,
    art: 'theNerd',
    main: atk('ctrlAltDel', 7, 7, ramp),
    every: 2,
    specials: [
      { id: 'phishingTest', intent: 'curse', windup: 5, curse: [{ id: 'phishing', n: 2, to: 'belt' }] },
      atk('formatC', 16, 11, { intent: 'charge' }),
    ],
    start: [{ id: 'updateNeeded' }],
  },
  {
    id: 'veteran',
    act: 2,
    tier: 'normal',
    hp: 30,
    block: 90,
    art: 'veteran',
    note: 'fortress',
    main: atk('grumble', 9, 7, ramp),
    every: 2,
    specials: [
      { id: 'backInMyDay', intent: 'debuff', windup: 7, inflate: 4 },
      { id: 'longStory', intent: 'debuff', windup: 6, status: [{ id: 'slowdown', t: 8, target: 'hero' }] },
    ],
  },
  {
    // His HP is a backlog of 1000: the cards barely scratch it, but a button beside him opens the Backlog (a match-3), and every piece cleared there takes HP off him.
    // The fight runs on while the window covers the belt, so the hero keeps going in and out of it.
    id: 'supervisor',
    act: 2,
    tier: 'normal',
    hp: 1000,
    art: 'supervisor',
    main: atk('overTheShoulder', 4, 8),
    every: 2,
    specials: [
      { id: 'urgentRequest', intent: 'curse', windup: 7, curse: [{ id: 'deadline', n: 1, to: 'belt' }] },
      atk('annualAppraisal', 12, 12, { intent: 'charge', status: [gainStrength] }),
    ],
    minigame: 'match3',
  },
  {
    // Cuts in with "any updates?" whenever you stop playing for a moment. Nothing else to learn: one rule, two specials.
    id: 'micromanager',
    act: 2,
    tier: 'boss',
    hp: 200,
    block: 40,
    art: 'micromanager',
    main: atk('anyUpdates', 5, 5),
    every: 2,
    specials: [
      { id: 'quickQuestion', intent: 'curse', windup: 6, curse: [{ id: 'godfathersFavour', n: 1, to: 'draw' }], status: [gainStrength] },
      atk('annualReview', 20, 8, { intent: 'charge' }),
    ],
    start: [{ id: 'micromanagement' }],
  },

  {
    // HR's two heads on one suit, taking turns: while the good one talks they are wide open (Vulnerable), while the bad one does every hit of yours stings
    // back (Thorns). Save the attacks for the good cop.
    id: 'goodCopBadCop',
    act: 2,
    tier: 'boss',
    hp: 200,
    block: 40,
    art: 'goodCopBadCop',
    main: atk('justFollowingUp', 6, 6, ramp),
    every: 2,
    specials: [
      { id: 'offTheRecord', intent: 'curse', windup: 6, curse: [{ id: 'gossip', n: 2, to: 'draw' }], status: [gainStrength] },
      atk('disciplinaryHearing', 18, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'copRoutine', v: COP_THORNS }],
  },

  // ------------------------------------------------------------- Act 3
  {
    // Every so often he nods off on his feet and is stunned and vulnerable for a while.
    id: 'graveyardIntern',
    act: 3,
    tier: 'normal',
    hp: 110,
    art: 'graveyardIntern',
    main: atk('sleepTyping', 8, 6),
    every: 2,
    specials: [
      { id: 'energyDrink', intent: 'buff', windup: 5, status: [{ id: 'strength', v: 2, target: 'enemy' }] },
      // He fades out of the conversation, and your cards go right through him.
      { id: 'ghosting', intent: 'buff', windup: 5, status: [{ id: 'dodge', t: 5, target: 'enemy' }] },
    ],
    start: [{ id: 'microsleep' }],
  },
  {
    // Error 429: no hit of yours counts for more than a few points. Small hits, poison and burn get through.
    id: 'rateLimiter',
    act: 3,
    tier: 'normal',
    hp: 90,
    block: 15,
    art: 'rateLimiter',
    main: atk('timeout', 7, 6),
    every: 2,
    specials: [
      { id: 'http429', intent: 'debuff', windup: 6, status: [gainStrength, { id: 'slowdown', t: 6, target: 'hero' }] },
      atk('banHammer', 16, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'rateLimit', v: 4 }],
  },
  {
    // Keep it moving: only the card at the front of its row can be played.
    id: 'lineLead',
    act: 3,
    tier: 'normal',
    hp: 110,
    block: 25,
    art: 'lineLead',
    main: atk('keepItMoving', 8, 6),
    every: 2,
    specials: [
      { id: 'pickUpThePace', intent: 'debuff', windup: 5, status: [gainStrength, { id: 'hurry', t: 8, target: 'hero' }] },
      atk('quotaCheck', 15, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'assemblyLine' }],
  },
  {
    // Attacks dragged onto the stage are critical, and there is a lot of him to serve.
    id: 'vipClient',
    act: 3,
    tier: 'normal',
    hp: 170,
    art: 'vipClient',
    main: atk('stronglyWorded', 7, 6),
    every: 2,
    specials: [
      { id: 'lifetimeCustomer', intent: 'defend', windup: 5, block: 10, status: [gainStrength] },
      atk('askForTheManager', 15, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'vipTreatment' }],
  },
  {
    // Learns from every card you let slip.
    id: 'helpdeskChatbot',
    act: 3,
    tier: 'normal',
    hp: 110,
    art: 'helpdeskChatbot',
    main: atk('haveYouTriedRestarting', 6, 6),
    every: 2,
    specials: [
      {
        id: 'hallucinate',
        intent: 'curse',
        windup: 6,
        curse: [
          { id: 'pcLoadLetter', n: 1, to: 'draw' },
          { id: 'godfathersFavour', n: 1, to: 'draw' },
        ],
        status: [gainStrength],
      },
      atk('escalateToTierTwo', 14, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'machineLearning' }],
  },
  {
    // Stronger every few seconds whatever you do.
    id: 'punchClock',
    act: 3,
    tier: 'normal',
    hp: 120,
    art: 'punchClock',
    main: atk('kaChunk', 7, 5),
    every: 2,
    specials: [
      { id: 'overtimeDemand', intent: 'debuff', windup: 5, status: [gainStrength, { id: 'crunch', t: 8, target: 'hero' }] },
      atk('lateFee', 14, 9, { intent: 'charge' }),
      { id: 'badgeSwipe', intent: 'charge', windup: BADGE_SWIPE, dmg: 16, task: 'badge' },
    ],
    start: [{ id: 'overtimeCreep' }],
  },
  {
    // Every chirp takes a mana.
    id: 'smokeDetector',
    act: 3,
    tier: 'normal',
    hp: 90,
    block: 15,
    art: 'smokeDetector',
    main: atk('shriek', 6, 5),
    every: 2,
    specials: [
      { id: 'sprinklers', intent: 'debuff', windup: 6, status: [gainStrength, { id: 'chill', t: 8, target: 'hero' }] },
      atk('testButton', 12, 8, { intent: 'charge' }),
    ],
    start: [{ id: 'lowBattery' }],
  },
  {
    id: 'microwave',
    act: 3,
    tier: 'normal',
    hp: 120,
    art: 'microwave',
    note: 'blastFurnace',
    main: atk('beepBeepBeep', 5, 3),
    every: 3,
    specials: [
      { id: 'leftoverFish', intent: 'debuff', windup: 6, status: [gainStrength, { id: 'poison', v: 3, target: 'hero' }] },
      { id: 'stuckAtOneSecond', intent: 'curse', windup: 6, curse: [{ id: 'notResponding', n: 2, to: 'draw' }] },
    ],
  },
  {
    // Every attack you land with a card stings back.
    id: 'witheredFicus',
    act: 3,
    tier: 'normal',
    hp: 120,
    art: 'witheredFicus',
    note: 'thorns',
    main: atk('droppedLeaf', 6, 6),
    every: 2,
    specials: [{ id: 'photosynthesis', intent: 'heal', windup: 6, heal: 10, status: [gainStrength] }, atk('overgrowth', 15, 9, { intent: 'charge' })],
    start: [{ id: 'thorns', v: 1 }],
  },
  {
    // The Chef calls out an order and the belt serves nothing but sushi. Eat the pieces in the order of the slip before it lands, and the move is off.
    id: 'sushiChef',
    act: 1,
    tier: 'elite',
    hp: 100,
    block: 25,
    art: 'sushiChef',
    note: 'sushiPlate',
    main: atk('knifeWork', 7, 6, ramp),
    every: 4,
    specials: [{ id: 'omakase', intent: 'charge', windup: OMAKASE, dmg: 15, task: 'sushi' }],
    ruleBreaker: true,
  },
  {
    // Her song ties your hands and the belt keeps running: for a few seconds your cards play themselves, for free, wanted or not.
    id: 'factorySiren',
    act: 3,
    tier: 'normal',
    hp: 110,
    block: 25,
    art: 'factorySiren',
    note: 'megaphone',
    main: atk('shiftWhistle', 7, 6),
    every: 2,
    specials: [
      {
        id: 'sirenSong',
        intent: 'debuff',
        windup: 7,
        status: [{ id: 'stun', t: SIREN_SONG, target: 'hero' }, { id: 'autopilot', t: SIREN_SONG, target: 'hero' }, gainStrength],
      },
      atk('foghornBlast', 15, 9, { intent: 'charge' }),
      { id: 'graveyardShift', intent: 'curse', windup: 6, curse: [{ id: 'outOfCoffee', n: 2, to: 'draw' }] },
    ],
  },
  {
    // He hands out luggage: helpful cards, but shut in suitcases big enough to clog the belt.
    id: 'tourist',
    act: 3,
    tier: 'elite',
    hp: 130,
    block: 30,
    art: 'tourist',
    main: atk('selfieStick', 8, 7, ramp),
    every: 2,
    specials: [
      {
        id: 'lostLuggage',
        intent: 'curse',
        windup: 5,
        // Straight onto the belt: the luggage is there at once, not somewhere down the deck.
        curse: [
          { id: 'carryOn', n: 1, to: 'belt', hex: 'suitcase' },
          { id: 'dutyFree', n: 1, to: 'belt', hex: 'suitcase' },
          { id: 'snowGlobe', n: 1, to: 'belt', hex: 'suitcase' },
        ],
      },
      atk('overbooked', 18, 11, { intent: 'charge' }),
    ],
    halfSpeech: true,
    halfArt: 'touristAngry',
    onHalf: (c) => c.applyStatus('enemy', 'haste', 1, 9999),
  },
  {
    // Five seconds in, she shuts off your mana and makes you tap it out by hand.
    id: 'conveyorSis',
    act: 3,
    tier: 'elite',
    hp: 140,
    block: 20,
    art: 'conveyorSis',
    main: atk('rollerSlap', 8, 7, ramp),
    every: 2,
    specials: [
      { id: 'fullSpeedAhead', intent: 'debuff', windup: 5, status: [{ id: 'crunch', t: 8, target: 'hero' }] },
      { id: 'safetyInterlock', intent: 'curse', windup: 6, curse: [{ id: 'lockout', n: 1, to: 'belt' }] },
      atk('familyBusiness', 18, 11, { intent: 'charge' }),
    ],
    manaTap: 5,
    ruleBreaker: true,
  },
  {
    // A security robot on its night round: its searchlight sweeps the belt, and what it lights up stays put.
    id: 'patrolbot',
    act: 3,
    tier: 'elite',
    hp: 140,
    block: 25,
    art: 'patrolbot',
    main: atk('dontTaseMeBro', 9, 7, ramp),
    every: 2,
    specials: [
      { id: 'idCheck', intent: 'curse', windup: 5, curse: [{ id: 'papersPlease', n: 2, to: 'belt' }] },
      { id: 'confiscated', intent: 'steal', windup: 5, steal: 1, status: [gainStrength] },
      atk('lockdown', 18, 11, { intent: 'charge' }),
    ],
    start: [{ id: 'searchlight' }],
    halfSpeech: true,
    halfArt: 'patrolbotAngry',
    // It rolls into the fountain: soaked, its searchlight sweeps faster.
    onHalf: (c) => c.applyStatus('enemy', 'searchlight', 1),
    ruleBreaker: true,
  },
  {
    // Three directors in one chassis, and a head lost in each phase (300 HP: 300–200, 200–100, 100–0). Phase 1 pins you down with a slow, crowded belt of
    // paperwork (three rows), phase 2 is a stampede (two fast rows, theft and a big hit), phase 3 is the audit: a shell game with three covered cards.
    id: 'theBoard',
    act: 3,
    tier: 'boss',
    hp: 300,
    block: 70,
    art: 'theBoard',
    note: 'gavel',
    main: atk('gavel', 12, 6, ramp),
    every: 2,
    specials: [
      { id: 'motionToCut', intent: 'curse', windup: 6, curse: [{ id: 'debt', n: 1, to: 'belt' }], status: [gainStrength] },
      { id: 'quarterlyTargets', intent: 'curse', windup: 7, curse: [{ id: 'deadline', n: 2, to: 'belt' }] },
    ],
    belt: { rows: 3, mul: BOARD_SLOW },
    phases: [
      {
        at: 2 / 3,
        art: 'theBoardTwo',
        main: atk('gavel', 13, 5, ramp),
        every: 2,
        specials: [
          { id: 'hostileTakeover', intent: 'steal', windup: 5, steal: 2, status: [gainStrength] },
          atk('liquidation', 30, 12, { intent: 'charge' }),
        ],
        belt: { rows: 2, mul: BOARD_FAST },
        block: BOARD_BLOCK,
      },
      {
        at: 1 / 3,
        art: 'theBoardOne',
        main: atk('gavel', 14, 5, ramp),
        every: 2,
        specials: [
          { id: 'payrollAudit', intent: 'charge', windup: AUDIT, dmg: 24, task: 'shells' },
          atk('liquidation', 30, 12, { intent: 'charge' }),
        ],
        belt: { rows: 2, mul: 1 },
        block: BOARD_BLOCK,
      },
    ],
    start: [{ id: 'strength', v: 2 }],
  },
  {
    // The scheduling software that runs the night shift, grown a body. It learns from every card you let slip (Machine Learning), asks you to prove you are
    // human (a CAPTCHA over the belt), and at half HP ships version 2.0: a wall of Block, and your belt runs faster for good.
    id: 'algorithm',
    act: 3,
    tier: 'boss',
    hp: 300,
    block: 60,
    art: 'algorithm',
    main: atk('optimise', 12, 6, ramp),
    every: 2,
    specials: [
      { id: 'proveYoureHuman', intent: 'charge', windup: CAPTCHA_TIME, dmg: 24, task: 'captcha' },
      { id: 'shadowban', intent: 'debuff', windup: 6, status: [{ id: 'blackout', t: 6, target: 'hero' }, gainStrength] },
      { id: 'engagementBait', intent: 'curse', windup: 6, curse: [{ id: 'phishing', n: 2, to: 'belt' }], status: [gainStrength] },
    ],
    start: [{ id: 'machineLearning' }, { id: 'strength', v: 3 }],
    halfSpeech: true,
    halfArt: 'algorithmAngry',
    onHalf: (c) => {
      c.gainBlock('enemy', HALF.algorithmBlock);
      c.applyStatus('hero', 'hurry', 1, 9999);
    },
  },
  // ------------------------------------------------------------- Act 4: the weekend
  {
    // The weekend's first stop: the groceries. It objects to what you bag, and a till is never a quick thing.
    id: 'selfCheckout',
    act: 4,
    tier: 'normal',
    hp: 150,
    block: 20,
    art: 'selfCheckout',
    note: 'cart',
    main: atk('scanAndBag', 9, 6),
    every: 2,
    specials: [
      { id: 'assistanceNeeded', intent: 'debuff', windup: 5, status: [gainStrength, { id: 'slowdown', t: 6, target: 'hero' }] },
      { id: 'unexpectedItem', intent: 'charge', windup: CHECKOUT, dmg: 20, task: 'checkout' },
    ],
  },
  {
    // Twice as fast as anything else and he steals your cards for sport; at half HP a squirrel goes by.
    id: 'offLeashDog',
    act: 4,
    stage: 'park',
    tier: 'normal',
    hp: 120,
    art: 'offLeashDog',
    note: 'gauge',
    main: atk('zoomies', 3, 3),
    every: 2,
    specials: [{ id: 'fetch', intent: 'steal', windup: 4, steal: 2, status: [gainStrength] }, atk('maulOfLove', 3, 9, { intent: 'charge', hits: 4 })],
    start: [{ id: 'haste', t: 9999 }],
    halfSpeech: true,
    halfArt: 'offLeashDogDistracted',
    onHalf: (c) => c.applyStatus('enemy', 'stun', 1, HALF.squirrelStun),
  },
  {
    // Strikes a pose now and then, and nothing touches a pose.
    id: 'brunchInfluencer',
    act: 4,
    stage: 'terrace',
    tier: 'normal',
    hp: 130,
    art: 'brunchInfluencer',
    main: atk('hashtag', 6, 5),
    every: 2,
    specials: [
      { id: 'sponsoredContent', intent: 'curse', windup: 6, curse: [{ id: 'mandatoryFun', n: 3, to: 'draw' }], status: [gainStrength] },
      { id: 'unfollow', intent: 'debuff', windup: 6, drainMana: 1, status: [{ id: 'weak', t: 10, target: 'hero' }] },
      atk('goingLive', 14, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'photoOp' }],
  },
  {
    // Every so often the belt is blown back the other way.
    id: 'leafBlowerNeighbour',
    act: 4,
    stage: 'garden',
    tier: 'normal',
    hp: 130,
    block: 10,
    art: 'leafBlowerNeighbour',
    main: atk('hedgeTrimmer', 6, 5),
    every: 2,
    specials: [
      { id: 'eightAmSunday', intent: 'debuff', windup: 5, status: [gainStrength, { id: 'crunch', t: 8, target: 'hero' }] },
      { id: 'petrolFumes', intent: 'debuff', windup: 6, status: [gainStrength, { id: 'poison', v: 3, target: 'hero' }] },
      atk('boundaryDispute', 15, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'leafBlower' }],
  },
  {
    // Touch his grill and it bites; before his big move lands you flip his burgers for him.
    id: 'grillDad',
    act: 4,
    stage: 'garden',
    tier: 'normal',
    hp: 150,
    block: 15,
    art: 'grillDad',
    note: 'grill',
    main: atk('tongs', 6, 6),
    every: 2,
    specials: [
      { id: 'lighterFluid', intent: 'debuff', windup: 5, status: [gainStrength, { id: 'burn', v: 2, target: 'hero' }] },
      { id: 'flipTheBurgers', intent: 'charge', windup: FLIP_BURGERS, dmg: 18, task: 'grill' },
      { id: 'coldOne', intent: 'heal', windup: 6, heal: 12, status: [gainStrength] },
    ],
    start: [{ id: 'thorns', v: 1 }],
  },
  {
    // Half-built to begin with, and another panel of Block clicks into place every few seconds: be quick.
    id: 'flatPackWardrobe',
    act: 4,
    tier: 'normal',
    hp: 140,
    art: 'flatPackWardrobe',
    main: atk('slamDoor', 7, 7),
    every: 2,
    specials: [
      { id: 'assemblyRequired', intent: 'curse', windup: 8, swap: 'spareParts' },
      { id: 'missingScrew', intent: 'debuff', windup: 5, status: [gainStrength, { id: 'slowdown', t: 7, target: 'hero' }] },
      atk('allenKeyJab', 14, 9, { intent: 'charge' }),
    ],
    start: [{ id: 'flatPack', v: 10 }],
  },
  {
    // Skin like a block of marble: the small hits do nothing, and his sets come in rapid fire.
    id: 'gymBro',
    act: 4,
    stage: 'park',
    tier: 'normal',
    hp: 135,
    block: 15,
    art: 'gymBro',
    main: atk('rep', 0, 4, { hits: 3 }),
    every: 2,
    specials: [
      { id: 'proteinShake', intent: 'buff', windup: 5, block: 15, status: [{ id: 'strength', v: 2, target: 'enemy' }] },
      atk('oneMoreSet', 2, 10, { intent: 'charge', hits: 4 }),
    ],
    start: [{ id: 'swole', v: 2 }],
  },
  {
    // A wall of cushions: its Block never fades and it settles back in whenever you wear it down.
    id: 'theCouch',
    act: 4,
    stage: 'livingRoom',
    tier: 'normal',
    hp: 80,
    block: 70,
    art: 'theCouch',
    note: 'fortress',
    main: atk('cushionSlam', 7, 8),
    every: 2,
    specials: [
      { id: 'settleIn', intent: 'defend', windup: 6, block: 35, heal: 8, status: [gainStrength] },
      { id: 'justOneMoreEpisode', intent: 'debuff', windup: 5, status: [gainStrength, { id: 'stalled', t: 4, target: 'hero' }] },
    ],
    start: [{ id: 'fortified', t: 9999 }],
  },
  {
    // Every card you let slip is food wasted, and she is happy to finish it for you.
    id: 'motherInLaw',
    act: 4,
    stage: 'diningRoom',
    tier: 'elite',
    hp: 180,
    block: 40,
    art: 'motherInLaw',
    main: atk('woodenSpoon', 8, 7, ramp),
    every: 2,
    specials: [
      { id: 'haveYouEaten', intent: 'heal', windup: 6, heal: 16, block: 10, status: [gainStrength] },
      { id: 'guiltTrip', intent: 'curse', windup: 6, curse: [{ id: 'leftovers', n: 2, to: 'draw' }], status: [{ id: 'weak', t: 8, target: 'hero' }] },
      { id: 'secondHelping', intent: 'debuff', windup: 7, inflate: 4, status: [gainStrength] },
    ],
    start: [{ id: 'cleanPlate' }],
    halfSpeech: true,
    halfArt: 'motherInLawAngry',
    onHalf: (c) => {
      c.gainBlock('enemy', HALF.motherBlock);
      c.applyStatus('enemy', 'strength', HALF.motherStrength);
    },
  },
  {
    // No accountability: now and then nothing sticks to him; and the press conference never ends.
    id: 'ribbonMayor',
    act: 4,
    stage: 'townHall',
    tier: 'elite',
    hp: 175,
    block: 40,
    art: 'ribbonMayor',
    main: atk('ribbonCutting', 8, 7, ramp),
    every: 2,
    specials: [
      { id: 'noAccountability', intent: 'buff', windup: 5, block: 15, status: [{ id: 'dodge', t: 5, target: 'enemy' }] },
      { id: 'pressConferenceCall', intent: 'curse', windup: 6, curse: [{ id: 'pressConference', n: 3, to: 'belt' }], status: [gainStrength] },
      { id: 'filibuster', intent: 'debuff', windup: 6, status: [{ id: 'stalled', t: 4, target: 'hero' }, gainStrength] },
    ],
    halfSpeech: true,
    halfArt: 'ribbonMayorAngry',
    onHalf: (c) => c.gainBlock('enemy', HALF.mayorBlock),
  },
  {
    // The building votes: every few seconds one kind of card is banned for a while (attacks, then skills, then defences).
    id: 'condoPresident',
    act: 4,
    stage: 'stairwell',
    tier: 'elite',
    hp: 170,
    block: 40,
    art: 'condoPresident',
    main: atk('registeredLetter', 8, 7, ramp),
    every: 2,
    specials: [
      { id: 'specialAssessment', intent: 'drain', windup: 6, drainMana: 2, status: [gainStrength] },
      { id: 'proxyVote', intent: 'debuff', windup: 6, status: [{ id: 'slowdown', t: 8, target: 'hero' }, gainStrength] },
      atk('eviction', 18, 11, { intent: 'charge' }),
    ],
    start: [{ id: 'houseRules' }],
  },
  {
    // Before his big move lands you have to follow his calls on the pad: left, right, back, hop, and freeze when he says so.
    id: 'weddingDj',
    act: 4,
    stage: 'ballroom',
    tier: 'elite',
    hp: 170,
    block: 35,
    art: 'weddingDj',
    note: 'discoBall',
    main: atk('bassDrop', 8, 6, ramp),
    every: 2,
    specials: [
      { id: 'chaChaSlide', intent: 'charge', windup: CHA_CHA, dmg: 22, task: 'slide' },
      { id: 'doYouTakeRequests', intent: 'drain', windup: 6, drainMana: 2, status: [gainStrength] },
    ],
    halfSpeech: true,
    halfArt: 'weddingDjAngry',
    onHalf: (c) => c.applyStatus('hero', 'hurry', 1, HALF.djHurry),
  },
  {
    // The weekend's last boss, and the game's: Sunday night (a slow belt, dread), the snooze button (a fast belt, coffee) and nine o'clock on Monday (a rush, the badge reader), in three phases of an alarm clock.
    id: 'monday',
    act: 4,
    stage: 'bedroom',
    tier: 'boss',
    hp: 400,
    block: 80,
    art: 'mondayOne',
    note: 'alarmClock',
    main: atk('doomscrolling', 11, 7, ramp),
    every: 2,
    specials: [
      { id: 'sundayScariesCall', intent: 'curse', windup: 6, curse: [{ id: 'sundayScaries', n: 2, to: 'draw' }], status: [gainStrength] },
      { id: 'insomnia', intent: 'debuff', windup: 6, status: [{ id: 'blackout', t: 8, target: 'hero' }, gainStrength] },
    ],
    belt: { rows: 2, mul: MONDAY_SLOW },
    phases: [
      {
        at: 2 / 3,
        art: 'mondayTwo',
        main: atk('alarmBlast', 12, 5, ramp),
        every: 2,
        specials: [
          { id: 'snoozeButton', intent: 'defend', windup: 6, block: 30, heal: 20 },
          { id: 'mondayCoffee', intent: 'charge', windup: GET_COFFEE, dmg: 22, task: 'coffee' },
          { id: 'riseAndGrind', intent: 'debuff', windup: 6, status: [{ id: 'crunch', t: 8, target: 'hero' }, gainStrength] },
        ],
        belt: { rows: 2, mul: MONDAY_FAST },
        block: MONDAY_BLOCK,
      },
      {
        at: 1 / 3,
        art: 'mondayThree',
        main: atk('replyAll', 15, 5, ramp),
        every: 2,
        specials: [
          { id: 'clockIn', intent: 'charge', windup: BADGE_SWIPE, dmg: 20, task: 'badge' },
          { id: 'standUpMeeting', intent: 'curse', windup: 6, curse: [{ id: 'quickSync', n: 3, to: 'belt' }], status: [gainStrength] },
          atk('allHands', 34, 12, { intent: 'charge' }),
        ],
        belt: { rows: 2, mul: MONDAY_RUSH },
        block: MONDAY_BLOCK,
      },
    ],
    start: [{ id: 'strength', v: 2 }],
  },
];

/** The handbook lists the enemies in this order: the very first run's enemies first, in the order it meets them. */
export const DIFFICULTY = [
  'hrOrientationVideo',
  'snitch',
  'newHire',
  'bossSon',
  'sickCoworker',
  'workWife',
  'teamLeader',
  'goblinConsultant',
  'seniorBoomer',
  'hrBitch',
  'guyAsleep',
  'toxicCoworker',
  'securityMonitor',
  'sushiChef',
  'outgoingVp',
  'powerSocket',
  'slavesCeo',
  'mascot',
  'happinessOfficer',
  'dave',
  'officeChair',
  'exaggeratedGirl',
  'overthinker',
  'changeManager',
  'leaver',
  'wellnessCoach',
  'contractLawyer',
  'meticulousColleague',
  'facilitiesManager',
  'beanCounter',
  'complianceOfficer',
  'veteran',
  'supervisor',
  'printer',
  'theNerd',
  'nightJanitor',
  'micromanager',
  'goodCopBadCop',
  'graveyardIntern',
  'rateLimiter',
  'lineLead',
  'vipClient',
  'helpdeskChatbot',
  'punchClock',
  'smokeDetector',
  'microwave',
  'witheredFicus',
  'factorySiren',
  'tourist',
  'conveyorSis',
  'patrolbot',
  'theBoard',
  'algorithm',
  'brunchInfluencer',
  'leafBlowerNeighbour',
  'offLeashDog',
  'selfCheckout',
  'gymBro',
  'grillDad',
  'flatPackWardrobe',
  'theCouch',
  'weddingDj',
  'ribbonMayor',
  'condoPresident',
  'motherInLaw',
  'monday',
];

/** A dummy for tests in the debug fight menu (200 HP, 10 damage every 10 s): in `ENEMIES` so a fight can load it, but in no list, map, handbook or reward. */
export const DEBUG_ENEMY: EnemyDef = {
  id: 'debugEnemy',
  act: 1,
  tier: 'normal',
  hp: 200,
  art: 'debugEnemy',
  main: atk('debugHit', 10, 10),
  every: 1,
  specials: [],
};

export const ENEMIES: Record<string, EnemyDef> = Object.fromEntries([...defs, DEBUG_ENEMY].map((e) => [e.id, e]));
export const ENEMY_LIST: readonly EnemyDef[] = [...defs].sort((a, b) => DIFFICULTY.indexOf(a.id) - DIFFICULTY.indexOf(b.id));

/** Main attack followed by the specials (then those of each later phase), for lists such as the compendium. */
export const enemyMoves = (e: EnemyDef): MoveDef[] => [e.main, ...e.specials, ...(e.phases ?? []).flatMap((p) => [p.main, ...p.specials])];

/** Enemies of an act and tier, easiest first. An act that has none of a tier yet (the weekend's elites and boss) deals the one before's. */
export const enemiesFor = (act: number, tier: EnemyDef['tier']): EnemyDef[] => {
  const own = ENEMY_LIST.filter((e) => e.act === act && e.tier === tier && !e.firstRunOnly);
  return own.length || act <= 1 ? own : enemiesFor(act - 1, tier);
};
