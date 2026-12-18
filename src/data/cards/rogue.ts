import type { CardDef } from '../../game/types';
import { DEMO_CRASH, SKIM_FROM } from '../statuses';
import { WHEN } from './conditions';

/** The Rogue turns the cards that fall off the belt into a hoard: the sleeve is the stash, its cost the loot. */
export const rogueCards: CardDef[] = [
  // Starters
  {
    id: 'borrowedStapler',
    face: '{dmg:0}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'common',
    starterOnly: true,
    cost: 3,
    vals: [10],
    upVals: [14],
    art: 'borrowedStapler',
    play: (c, v) => void c.hit(v[0]),
  },
  {
    id: 'hideTheEvidence',
    face: '{block:0}',
    cls: 'rogue',
    type: 'defense',
    rarity: 'common',
    starterOnly: true,
    cost: 3,
    vals: [10],
    upVals: [14],
    art: 'hideTheEvidence',
    play: (c, v) => c.gainBlock('hero', v[0]),
  },

  // Commons
  {
    id: 'shoplifting',
    face: '{dmg:0}×{sleeve}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'common',
    cost: 3,
    vals: [5],
    upVals: [7],
    art: 'shoplifting',
    play: (c, v, card) => void c.hit(v[0] * c.sleeveCards(card.uid).length),
  },
  {
    id: 'plausibleDeniability',
    face: '{block:0}×{sleeve}',
    cls: 'rogue',
    type: 'defense',
    rarity: 'common',
    cost: 3,
    vals: [5],
    upVals: [7],
    art: 'plausibleDeniability',
    play: (c, v, card) => c.gainBlock('hero', v[0] * c.sleeveCards(card.uid).length),
  },
  {
    id: 'lostProperty',
    face: '{dmg:0}|{exit}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'common',
    cost: 2,
    vals: [5],
    upVals: [7],
    art: 'lostProperty',
    // The oldest belt card slips off: Sticky Fingers, Pocket Lint and Clean Getaway answer it.
    play: (c, v) => {
      c.hit(v[0]);
      if (!c.result) c.dropOldest();
    },
  },
  {
    id: 'declareBankruptcy',
    face: '{dmg:0}×X',
    cls: 'rogue',
    type: 'attack',
    rarity: 'rare',
    cost: -1,
    vals: [4],
    upVals: [6],
    span: 2,
    keywords: ['large'],
    art: 'bankrupt',
    // X cost: the engine appends the mana spent as the last value.
    play: (c, v) => void c.hit(v[0], { hits: v[v.length - 1] }),
  },
  {
    id: 'overstock',
    face: '{block:0}×X',
    cls: 'rogue',
    type: 'defense',
    rarity: 'rare',
    cost: -1,
    vals: [4],
    upVals: [6],
    art: 'overstock',
    // X cost: the engine appends the mana spent as the last value.
    play: (c, v) => c.gainBlock('hero', v[0] * v[v.length - 1]),
  },
  {
    id: 'sleepingOnTheJob',
    face: '{rush:0}{stun:1}|{selfStun:2}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 2,
    upCost: 1,
    vals: [5, 5, 5],
    keywords: ['exhaust'],
    art: 'sleepingOnTheJob',
    // Everyone is out for a while, but the belt is not: it races on and your cards slip off it (Sticky Fingers, Pocket Lint and Clean Getaway answer every one).
    play: (c, v) => {
      c.rushBelt(v[0]);
      c.applyStatus('enemy', 'stun', 1, v[1]);
      c.applyStatus('hero', 'stun', 1, v[2]);
    },
  },
  {
    id: 'emergencyExit',
    face: '{block:0}|{exit}',
    cls: 'rogue',
    type: 'defense',
    rarity: 'common',
    cost: 2,
    vals: [7],
    upVals: [10],
    art: 'emergencyExit',
    // The oldest belt card slips off: Sticky Fingers, Pocket Lint and Clean Getaway answer it.
    play: (c, v) => {
      c.gainBlock('hero', v[0]);
      c.dropOldest();
    },
  },
  {
    id: 'dumpsterDive',
    face: '{cheaper:0}{sleeve}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 2,
    vals: [1],
    upVals: [2],
    art: 'dumpsterDive',
    play: (c, v) => c.cheapenSleeve(v[0]),
  },
  {
    id: 'salaryAdvance',
    face: '{mana:0}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'common',
    cost: 2,
    upCost: 1,
    vals: [4],
    art: 'salaryAdvance',
    play: (c, v) => c.gainMana(v[0]),
  },

  // Rares
  {
    id: 'pocketLint',
    face: '{*exit}{dmg:0}',
    cls: 'rogue',
    type: 'power',
    rarity: 'epic',
    cost: 3,
    vals: [2],
    upVals: [4],
    art: 'pocketLint',
    play: (c, v) => c.applyStatus('hero', 'pocketLint', v[0]),
  },
  {
    id: 'cleanGetaway',
    face: '{*exit}{block:0}',
    cls: 'rogue',
    type: 'power',
    rarity: 'epic',
    cost: 4,
    vals: [2],
    upVals: [3],
    art: 'cleanGetaway',
    play: (c, v) => c.applyStatus('hero', 'cleanGetaway', v[0]),
  },
  {
    id: 'cutTheWire',
    face: '{dmg:0}|{exit}×{1}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'rare',
    cost: 1,
    vals: [1, 2],
    upVals: [1, 3],
    art: 'cutTheWire',
    // The face shows the damage the cards at the front are worth right now (their cost without the sleeve's discount, times `v[0]`).
    shown: (c, v) => [v[0] * c.frontWorth(v[1]), v[1]],
    play: (c, v) => {
      const worth = c.dropFront(v[1]);
      if (!c.result && worth > 0) c.hit(v[0] * worth);
    },
  },
  {
    id: 'offshoreAccount',
    face: '{*mana}{dmg:0}',
    cls: 'rogue',
    type: 'power',
    rarity: 'epic',
    cost: 3,
    vals: [1],
    upVals: [2],
    art: 'offshoreAccount',
    play: (c, v) => c.applyStatus('hero', 'offshoreAccount', v[0]),
  },
  {
    id: 'expenseIt',
    face: '{sleeve}{mana}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 2,
    upCost: 1,
    vals: [],
    keywords: ['exhaust'],
    art: 'expenseIt',
    // A random card of the sleeve is sold for what it is worth: its cost, not the discount it has now.
    play: (c, _v, card) => c.gainMana(Math.max(0, c.scrapOne(card.uid))),
  },
  {
    id: 'hushMoney',
    face: '{block:0}',
    cls: 'rogue',
    type: 'defense',
    rarity: 'rare',
    cost: 3,
    vals: [14],
    upVals: [18],
    art: 'hushMoney',
    play: (c, v) => c.gainBlock('hero', v[0]),
  },
  {
    id: 'fallGuy',
    face: '{block:0}×{cards}|{exit}',
    cls: 'rogue',
    type: 'defense',
    rarity: 'rare',
    cost: 2,
    vals: [4],
    upVals: [6],
    art: 'fallGuy',
    // The card itself is on the belt when it is played from there: it counts for nothing. The fall comes after the count.
    play: (c, v, card) => {
      c.gainBlock('hero', v[0] * c.belt.filter((b) => b.card.uid !== card.uid).length);
      c.dropOldest();
    },
  },
  {
    id: 'bathroomBreak',
    face: '{dodge:0}|{vuln:1}',
    cls: 'rogue',
    type: 'defense',
    rarity: 'epic',
    cost: 3,
    vals: [2, 6],
    upVals: [4, 10],
    art: 'bathroomBreak',
    play: (c, v) => {
      c.applyStatus('hero', 'dodge', 1, v[0]);
      c.applyStatus('enemy', 'vulnerable', 1, v[1]);
    },
  },
  {
    id: 'shredder',
    face: '{*exhaust}{block:0}',
    cls: 'rogue',
    type: 'power',
    rarity: 'rare',
    cost: 1,
    vals: [4],
    upVals: [8],
    art: 'officeShredder',
    play: (c, v) => c.applyStatus('hero', 'shredder', v[0]),
  },
  {
    id: 'loophole',
    face: '{sleeve}{drain}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'legendary',
    cost: 1,
    upCost: 0,
    vals: [],
    art: 'loophole',
    // A random card of the sleeve costs nothing until it is played (the discount is capped at its cost).
    play: (c) => c.cheapenRandom(Infinity),
  },
  {
    id: 'creativeAccounting',
    face: '{mana}×2',
    cls: 'rogue',
    type: 'skill',
    rarity: 'epic',
    cost: 1,
    upCost: 0,
    vals: [],
    keywords: ['exhaust'],
    art: 'creativeAccounting',
    play: (c) => c.gainMana(c.hero.mana),
  },
  {
    id: 'introductoryOffer',
    face: '{*cards}{cheaper:0}',
    cls: 'rogue',
    type: 'power',
    rarity: 'epic',
    cost: 2,
    upCost: 1,
    vals: [1],
    art: 'introductoryOffer',
    play: (c, v) => c.applyStatus('hero', 'introductoryOffer', v[0]),
  },
  {
    id: 'companyProperty',
    face: '{dmg:0}|{?sleeve}{mana:1}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'common',
    cost: 2,
    vals: [5, 1],
    upVals: [7, 1],
    art: 'companyProperty',
    when: WHEN.sleeveFull,
    play: (c, v) => {
      const full = WHEN.sleeveFull(c);
      c.hit(v[0]);
      if (full) c.gainMana(v[1]);
    },
  },
  // The heist movies: raids on the other classes' desks. The loot arrives crumpled (it has to be smoothed out before it can be played), better the rarer it is.
  {
    id: 'lupin',
    face: '{addCard:0}{crumple}|{cheaper:1}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'common',
    cost: 1,
    vals: [2, 1],
    upVals: [4, 1],
    keywords: ['exhaust'],
    art: 'lupin',
    play: (c, v) => void c.loot('common', v[0], { up: true, cheaper: v[1], hex: 'crumple' }),
  },
  {
    id: 'catchMeIfYouCan',
    face: '{addCard:0}{crumple}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 2,
    upCost: 1,
    vals: [2],
    keywords: ['exhaust'],
    art: 'catchMeIfYouCan',
    play: (c, v) => void c.loot('rare', v[0], { up: true, hex: 'crumple' }),
  },
  {
    id: 'theItalianJob',
    face: '{addCard:0}{crumple}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'epic',
    cost: 3,
    vals: [2],
    upVals: [3],
    keywords: ['exhaust'],
    art: 'theItalianJob',
    play: (c, v) => void c.loot('epic', v[0], { up: true, hex: 'crumple' }),
  },
  {
    id: 'oceansEleven',
    face: '{addCard:0}{crumple}|{cheaper:1}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'legendary',
    cost: 4,
    vals: [2, 1],
    upVals: [2, 2],
    keywords: ['exhaust'],
    art: 'oceansEleven',
    play: (c, v) => void c.loot('legendary', v[0], { cheaper: v[1], hex: 'crumple' }),
  },
  {
    id: 'employeeDiscount',
    face: '{dmg:0}|{!hp:1}{cheaper:2}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'rare',
    cost: 4,
    vals: [16, 4, 2],
    upVals: [22, 4, 2],
    art: 'employeeDiscount',
    play: (c, v, card) => {
      c.hit(v[0]);
      if (c.result) return;
      c.loseHp(v[1]);
      c.cheapenSleeve(v[2], card.uid);
    },
  },
  {
    id: 'takingCredit',
    face: '{snatch}{buff}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 3,
    upCost: 2,
    vals: [],
    art: 'takingCredit',
    play: (c) => void c.stealBuffs(),
  },

  // Epics
  {
    id: 'failingUpwards',
    face: '{*exit}{cheaper:0}',
    cls: 'rogue',
    type: 'power',
    rarity: 'epic',
    cost: 4,
    upCost: 3,
    vals: [1],
    art: 'failingUpwards',
    play: (c, v) => c.applyStatus('hero', 'failingUpwards', v[0]),
  },
  {
    id: 'lostAndFound',
    face: '{grow:0}{sleeve}',
    cls: 'rogue',
    type: 'power',
    rarity: 'epic',
    cost: 3,
    upCost: 2,
    vals: [1],
    art: 'lostAndFound',
    play: (c, v) => {
      for (let i = 0; i < v[0]; i++) c.addSleeveSlot();
    },
  },
  {
    id: 'insideJob',
    face: '{cheaper}|{copy}{pile}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'legendary',
    cost: 4,
    upCost: 3,
    vals: [],
    keywords: ['exhaust'],
    art: 'insideJob',
    // The next card to come off the belt is played for free; a copy of it is shuffled into the draw pile.
    play: (c) => {
      const next = c.playNextBelt();
      if (next) c.addTempCard(next.id, 'draw', next.up, 0, { perks: next.perks, fleeting: next.fleeting });
    },
  },
  {
    id: 'identityTheft',
    face: '{snatch}{pass}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'legendary',
    cost: 4,
    upCost: 3,
    vals: [],
    art: 'identityTheft',
    play: (c) => {
      if (!c.stealMove()) c.events.emit({ type: 'text', target: 'hero', key: 'combat.nothingToSteal', tone: 'neutral' });
    },
  },
  {
    id: 'fireSale',
    face: '{dmg:0}×{mana}|{sleeve}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'legendary',
    cost: 5,
    vals: [2],
    upVals: [3],
    keywords: ['exhaust', 'pending'],
    art: 'fireSale',
    // Damage per mana the cards in the sleeve are worth (their cost without the discount): the face shows the sum as it is now.
    play: (c, v, card) => {
      const worth = c.scrapSleeve(card.uid);
      if (worth > 0) c.hit(v[0] * worth);
    },
  },
  {
    id: 'restructuring',
    face: '{pile}{sort}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'epic',
    cost: 3,
    upCost: 2,
    vals: [],
    keywords: ['exhaust'],
    art: 'restructuring',
    play: (c) => c.sortDrawByCost(),
  },
  {
    id: 'caseFile',
    face: '{dmg:0}×{cards}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'epic',
    cost: 4,
    vals: [1],
    upVals: [2],
    art: 'caseFile',
    // Damage per different card (by id) played this fight, this one included: the face shows the total as it stands.
    play: (c, v) => void c.hit(v[0] * c.uniquePlayed('fight')),
  },

  // Legendary
  {
    id: 'writtenOff',
    face: '{dmg:0}×{exit}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'legendary',
    cost: 5,
    vals: [3],
    upVals: [5],
    keywords: ['exhaust'],
    art: 'writtenOff',
    // Damage for every card lost this fight (fallen off the belt or swept off it): the face shows the total as it stands.
    play: (c, v) => void c.hit(v[0] * c.stats.cardsLost),
  },
  {
    id: 'inventoryShrinkage',
    face: '{dmg:0}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'legendary',
    cost: 5,
    vals: [30],
    upVals: [40],
    art: 'inventoryShrinkage',
    play: (c, v) => void c.hit(v[0]),
  },
  {
    id: 'rapSheet',
    face: '{dmg:0}|×{cards}/{1}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'legendary',
    cost: 5,
    vals: [1, 2],
    upVals: [2, 2],
    keywords: ['pending'],
    art: 'rapSheet',
    // Damage for every `v[1]` different cards (by id) played in the whole run so far, this fight included.
    play: (c, v) => void c.hit(v[0] * Math.floor(c.uniquePlayed('run') / v[1])),
  },

  // Office tricks: pulling the alarm, a gift swap, a demo that crashes, a trial you forget to cancel, laundered Block and a cut off the top
  {
    id: 'pullTheFireAlarm',
    face: '{cards}{exit}|{stun:0}×{cards}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 2,
    vals: [1],
    upVals: [2],
    art: 'pullTheFireAlarm',
    play: (c, v) => {
      const n = c.dropBelt();
      if (!c.result && n > 0) c.applyStatus('enemy', 'stun', 1, n * v[0]);
    },
  },
  {
    id: 'whiteElephant',
    face: '{copy}{sleeve}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'epic',
    cost: 2,
    upCost: 1,
    vals: [],
    art: 'whiteElephant',
    play: (c) => void c.swapSleeve(),
  },
  {
    id: 'demoDay',
    face: '{timer:0}|{price:1}|{stop:2}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'epic',
    cost: 2,
    vals: [6, 0, DEMO_CRASH],
    upVals: [8, 0, DEMO_CRASH],
    art: 'demoDay',
    play: (c, v) => c.applyStatus('hero', 'demoDay', v[1], v[0]),
  },
  {
    id: 'freeTrial',
    face: '{cards:0}={cheaper}|{addCard}{curse}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 1,
    vals: [3],
    upVals: [4],
    art: 'freeTrial',
    // You forgot to cancel: a Debt joins the draw pile.
    play: (c, v) => {
      c.applyStatus('hero', 'lostBadge', v[0]);
      c.addTempCard('debt', 'draw');
    },
  },
  {
    id: 'moneyLaundering',
    face: '{breakBlock}{mana:0}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 1,
    vals: [5],
    upVals: [4],
    art: 'moneyLaundering',
    shown: (c, v) => [Math.floor(c.hero.block / v[0])],
    play: (c, v) => c.gainMana(Math.floor(c.spendBlock() / v[0])),
  },
  {
    id: 'skimOffTheTop',
    face: '{cards}{pricey:1}|{mana:0}',
    cls: 'rogue',
    type: 'power',
    rarity: 'rare',
    cost: 2,
    upCost: 1,
    vals: [1, SKIM_FROM],
    art: 'skimOffTheTop',
    play: (c, v) => c.applyStatus('hero', 'skimOffTheTop', v[0]),
  },
  // Small-time office crime: the lunch in the fridge, a coworker's time card, an envelope under the table, a repo man and the accounts.
  {
    id: 'fridgeRaid',
    face: '{dmg:0}|{heal:1}',
    cls: 'rogue',
    type: 'attack',
    rarity: 'common',
    cost: 2,
    vals: [5, 3],
    upVals: [7, 4],
    art: 'fridgeRaid',
    play: (c, v) => {
      c.hit(v[0]);
      if (!c.result) c.heal('hero', v[1]);
    },
  },
  {
    id: 'buddyPunching',
    face: '{exit}|{mana:0}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'common',
    cost: 1,
    vals: [2],
    upVals: [3],
    art: 'buddyPunching',
    // The oldest belt card slips off (Sticky Fingers, Pocket Lint and Clean Getaway answer it), and the time it saved is paid out.
    play: (c, v) => {
      c.dropOldest();
      c.gainMana(v[0]);
    },
  },
  {
    id: 'underTheTable',
    face: '{block:0}|{?sleeve}{mana:1}',
    cls: 'rogue',
    type: 'defense',
    rarity: 'common',
    cost: 2,
    vals: [8, 1],
    upVals: [11, 1],
    art: 'underTheTable',
    when: WHEN.sleeveFull,
    play: (c, v) => {
      const full = WHEN.sleeveFull(c);
      c.gainBlock('hero', v[0]);
      if (full) c.gainMana(v[1]);
    },
  },
  {
    id: 'repossession',
    face: '{retrieve:0}{sleeve}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'rare',
    cost: 2,
    upCost: 1,
    vals: [2],
    art: 'repossession',
    // Random cards of the discard pile (never curses) come back into the sleeve's free slots.
    play: (c, v) => {
      if (!c.retrieve(v[0], 'sleeve')) c.events.emit({ type: 'text', target: 'hero', key: 'combat.nothingBack', tone: 'neutral' });
    },
  },
  {
    id: 'embezzlement',
    face: '{!hp:0}|{mana:1}',
    cls: 'rogue',
    type: 'skill',
    rarity: 'epic',
    cost: 0,
    vals: [5, 4],
    upVals: [5, 6],
    keywords: ['exhaust'],
    art: 'embezzlement',
    play: (c, v) => {
      c.loseHp(v[0]);
      c.gainMana(v[1]);
    },
  },
];
