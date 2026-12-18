import type { Combat } from '../../game/combat';
import type { CardDef } from '../../game/types';
import { PLAN_CAP } from '../statuses';
import { WHEN } from './conditions';

/** Dress Code's Block: it shrinks by `v[1]` for every other card on the belt. */
const dressBlock = (c: Combat, v: number[], self: number): number => Math.max(0, v[0] - v[1] * c.belt.filter((b) => b.card.uid !== self).length);

export const warriorCards: CardDef[] = [
  // Starters
  {
    id: 'punch',
    face: '{dmg:0}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'common',
    starterOnly: true,
    cost: 2,
    vals: [6],
    upVals: [9],
    art: 'punchCard',
    play: (c, v) => void c.hit(v[0]),
  },
  {
    id: 'bobTheBuilder',
    face: '{block:0}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'common',
    starterOnly: true,
    cost: 2,
    vals: [6],
    upVals: [9],
    art: 'bobTheBuilder',
    play: (c, v) => c.gainBlock('hero', v[0]),
  },
  {
    id: 'wealthRedistribution',
    face: '{breakBlock}|{dmg:0}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'epic',
    cost: 4,
    vals: [14],
    upVals: [20],
    art: 'wealthRedistribution',
    // The wrench goes through the armour first: the whole hit lands.
    play: (c, v) => {
      c.breakBlock('enemy');
      c.hit(v[0], { kind: 'blunt' });
    },
  },

  // Commons
  {
    id: 'hostileTakeover',
    face: '{dmg:0}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'common',
    cost: 2,
    vals: [9],
    upVals: [12],
    art: 'hostileTakeover',
    play: (c, v) => void c.hit(v[0]),
  },
  {
    id: 'shoulderCheck',
    face: '{dmg}={block}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'rare',
    cost: 2,
    upCost: 1,
    vals: [],
    art: 'shoulderCheck',
    play: (c) => void c.hit(c.hero.block, { kind: 'blunt' }),
  },
  {
    id: 'bellaCiao',
    face: '{mana:0}|{block:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'common',
    cost: 0,
    vals: [1, 2],
    upVals: [3, 4],
    art: 'megaphone',
    play: (c, v) => {
      c.gainMana(v[0]);
      c.gainBlock('hero', v[1]);
    },
  },
  {
    id: 'printerSmash',
    face: '{dmg:0}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'rare',
    cost: 3,
    vals: [22],
    upVals: [32],
    keywords: ['large'],
    art: 'printerSmash',
    play: (c, v) => void c.hit(v[0], { kind: 'blunt' }),
  },

  // Rares
  {
    id: 'picketDrums',
    face: '{str:0}',
    cls: 'warrior',
    type: 'power',
    rarity: 'epic',
    cost: 4,
    vals: [3],
    upVals: [5],
    art: 'drum',
    play: (c, v) => c.applyStatus('hero', 'strength', v[0]),
  },
  {
    id: 'stonks',
    face: '{dmg:0}|{grow:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'epic',
    cost: 3,
    vals: [4, 1],
    upVals: [6, 2],
    art: 'stonks',
    play: (c, v, card) => {
      c.hit(v[0]);
      card.bonus += v[1];
    },
  },

  // Epics
  {
    id: 'justCause',
    face: '{dmg:0}|{?skull}{dmg:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'epic',
    cost: 4,
    vals: [15, 30],
    upVals: [20, 40],
    art: 'picketSign',
    when: WHEN.enemyLow,
    play: (c, v) => void c.hit(WHEN.enemyLow(c) ? v[1] : v[0]),
  },
  {
    id: 'backPay',
    face: '{dmg:0}|{heal}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'legendary',
    cost: 4,
    vals: [10],
    upVals: [16],
    span: 2,
    keywords: ['pending', 'large'],
    art: 'fang',
    play: (c, v) => {
      const dealt = c.hit(v[0]);
      c.heal('hero', dealt);
    },
  },

  // Archetype synergy: Block
  {
    id: 'grievance',
    face: '{dmg:0}|{?block}{dmg:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'common',
    cost: 2,
    vals: [5, 14],
    upVals: [8, 28],
    art: 'grievance',
    when: WHEN.block,
    play: (c, v) => void c.hit(WHEN.block(c) ? v[1] : v[0]),
  },
  {
    id: 'safetyRegs',
    face: '{block:0}|{fort:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'rare',
    cost: 3,
    vals: [8, 5],
    upVals: [12, 10],
    art: 'safetySign',
    play: (c, v) => {
      c.gainBlock('hero', v[0]);
      c.applyStatus('hero', 'fortified', 1, v[1]);
    },
  },
  {
    id: 'forklift',
    face: '{*block}{dmg:0}',
    // Raw damage from the power, not modified by Strength/Weak: no live preview.
    dmg: [],
    cls: 'warrior',
    type: 'power',
    rarity: 'legendary',
    cost: 4,
    vals: [2],
    upVals: [5],
    art: 'forklift',
    play: (c, v) => c.applyStatus('hero', 'juggernaut', v[0]),
  },

  // Legendary
  {
    id: 'hydraulicPress',
    face: '{dmg:0}|{stun:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'legendary',
    cost: 5,
    upCost: 5,
    vals: [20, 5],
    upVals: [25, 7],
    span: 2,
    keywords: ['pending', 'large'],
    art: 'quake',
    play: (c, v) => {
      c.hit(v[0], { kind: 'blunt' });
      c.applyStatus('enemy', 'stun', 1, v[1]);
    },
  },

  // Workplace additions
  {
    id: 'heavyLifting',
    face: '{dmg:0}|{block:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'common',
    cost: 4,
    vals: [8, 8],
    upVals: [12, 12],
    art: 'liftingWorker',
    play: (c, v) => {
      c.hit(v[0], { kind: 'blunt' });
      c.gainBlock('hero', v[1]);
    },
  },
  {
    id: 'hazardPay',
    face: '{!hp:0}|{str:1}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'epic',
    cost: 1,
    vals: [5, 2],
    upVals: [4, 3],
    art: 'hazardCoin',
    play: (c, v) => {
      c.loseHp(v[0]);
      c.applyStatus('hero', 'strength', v[1]);
    },
  },

  // Sleeve card: a bonus while it waits there (one slot: a real choice)
  {
    id: 'toolBelt',
    face: '{block:0}|{?sleeve}{str:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'legendary',
    cost: 1,
    vals: [4, 1],
    upVals: [8, 2],
    art: 'toolBelt',
    inSleeve: { bonusDamage: (_c, v, def) => (def?.type === 'attack' ? v[1] : 0) },
    play: (c, v) => c.gainBlock('hero', v[0]),
  },
  // Filling the class out: cheap Strength payoff, thorns, Block turned into damage, a Block engine and an X defence
  {
    id: 'releaseTheHounds',
    face: '{dmg:0}×{1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'common',
    cost: 1,
    vals: [1, 4],
    upVals: [2, 4],
    art: 'releaseTheHounds',
    // Strength counts on every rivet.
    play: (c, v) => void c.hit(v[0], { hits: v[1] }),
  },
  {
    id: 'barbedWire',
    face: '{block:0}|{thorns:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'epic',
    cost: 3,
    vals: [8, 2],
    upVals: [12, 3],
    art: 'barbedWire',
    play: (c, v) => {
      c.gainBlock('hero', v[0]);
      c.applyStatus('hero', 'thorns', v[1]);
    },
  },
  {
    id: 'blowOffSteam',
    face: '{dmg}={block}×{0}|{noBlock}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'epic',
    cost: 3,
    vals: [2],
    upVals: [3],
    art: 'blowOffSteam',
    play: (c, v) => void c.hit(c.spendBlock() * v[0], { kind: 'blunt' }),
  },
  {
    id: 'steelToes',
    face: '{*dmg}{block:0}',
    cls: 'warrior',
    type: 'power',
    rarity: 'legendary',
    cost: 3,
    vals: [2],
    upVals: [3],
    art: 'steelToes',
    play: (c, v) => c.applyStatus('hero', 'steelToes', v[0]),
  },
  // Pop culture
  {
    id: 'masochist',
    face: '{thorns:0}|{foe}{hurry:1}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'epic',
    cost: 2,
    vals: [4, 3],
    upVals: [6, 3],
    art: 'masochist',
    // Pain makes you hard to hit: it also brings the enemy's next attack closer.
    play: (c, v) => {
      c.applyStatus('hero', 'thorns', v[0]);
      c.hurryEnemy(v[1]);
    },
  },
  {
    id: 'stopTheLine',
    face: '{block:0}|{stop:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'epic',
    cost: 3,
    vals: [24, 3],
    upVals: [30, 4],
    art: 'stopTheLine',
    play: (c, v) => {
      c.gainBlock('hero', v[0]);
      c.applyStatus('hero', 'stalled', 1, v[1]);
    },
  },
  {
    id: 'hardshipCase',
    face: '{block:0}|{?hp}{block:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'epic',
    cost: 2,
    vals: [8, 24],
    upVals: [10, 32],
    art: 'hardshipCase',
    when: WHEN.heroLow,
    play: (c, v) => c.gainBlock('hero', WHEN.heroLow(c) ? v[1] : v[0]),
  },
  {
    id: 'indexFund',
    face: '{block:0}|{grow:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'epic',
    cost: 3,
    vals: [5, 2],
    upVals: [6, 3],
    bonusIdx: 0,
    art: 'indexFund',
    play: (c, v, card) => {
      c.gainBlock('hero', v[0]);
      card.bonus += v[1];
    },
  },
  {
    id: 'trustFall',
    face: '{dmg:0}|{?bare}{dmg:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'common',
    cost: 2,
    vals: [5, 18],
    upVals: [8, 24],
    art: 'trustFall',
    when: WHEN.bare,
    play: (c, v) => void c.hit(WHEN.bare(c) ? v[1] : v[0]),
  },
  {
    id: 'hiVisVest',
    face: '{block:0}|{?block}{block:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'rare',
    cost: 2,
    vals: [5, 12],
    upVals: [9, 18],
    art: 'hiVisVest',
    when: WHEN.block,
    play: (c, v) => c.gainBlock('hero', WHEN.block(c) ? v[1] : v[0]),
  },
  {
    id: 'performancePlan',
    face: '{vuln:0}|{*dmg}{tickUp:1}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'rare',
    cost: 2,
    vals: [6, 1],
    upVals: [8, 2],
    art: 'performancePlan',
    play: (c, v) => {
      c.applyStatus('enemy', 'vulnerable', 1, v[0]);
      c.applyStatus('hero', 'performancePlan', v[1], PLAN_CAP);
    },
  },
  {
    id: 'voluntaryRedundancy',
    face: '{loseCrystal:0}|{str:1}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'epic',
    cost: 1,
    upCost: 0,
    vals: [1, 7],
    upVals: [1, 9],
    keywords: ['exhaust'],
    art: 'voluntaryRedundancy',
    play: (c, v) => {
      c.loseCrystals(v[0]);
      c.applyStatus('hero', 'strength', v[1]);
    },
  },
  {
    id: 'step1',
    face: '{addCard}{@step2}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'legendary',
    cost: 1,
    upCost: 0,
    vals: [],
    keywords: ['exhaust'],
    art: 'step1',
    play: (c, _v, card) => c.addTempCard('step2', 'draw', card.up),
  },
  // A pair: each one is used up and brings the other back into the draw pile.
  {
    id: 'hotPotato',
    face: '{dmg:0}|{addCard}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'rare',
    cost: 2,
    vals: [12],
    upVals: [16],
    keywords: ['exhaust'],
    art: 'hotPotato',
    play: (c, v, card) => {
      c.hit(v[0]);
      c.addTempCard('passTheBuck', 'draw', card.up);
    },
  },
  // Filling the rares: a Block multiplier, thorns that grow, and a once-a-fight comeback
  {
    id: 'pyramidScheme',
    face: '{block}×{0}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'legendary',
    cost: 3,
    upCost: 1,
    vals: [2, 30],
    span: 2,
    keywords: ['large'],
    art: 'pyramidScheme',
    play: (c, v) => c.gainBlock('hero', Math.min(v[1], c.hero.block * (v[0] - 1))),
  },
  {
    id: 'goodVibesOnly',
    face: '{*parry}|{thorns:0}',
    cls: 'warrior',
    type: 'power',
    rarity: 'rare',
    cost: 2,
    vals: [1],
    upVals: [2],
    art: 'goodVibesOnly',
    play: (c, v) => c.applyStatus('hero', 'goodVibesOnly', v[0]),
  },
  {
    id: 'forkliftCertified',
    face: '{angel}',
    cls: 'warrior',
    type: 'power',
    rarity: 'epic',
    cost: 3,
    vals: [4],
    upVals: [6],
    art: 'forkliftCertified',
    play: (c, v) => c.applyStatus('hero', 'forkliftCertified', v[0]),
  },

  // More commons and skills: a Block that shrinks as the belt fills, and a Vulnerable skill
  {
    id: 'dressCode',
    face: '{block:0}|{shrink:1}×{cards}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'rare',
    cost: 1,
    vals: [18, 2],
    upVals: [24, 2],
    art: 'dressCode',
    // The card itself counts for nothing: on the belt or just played, only the others do.
    shown: (c, v, card) => [dressBlock(c, v, card.uid), v[1]],
    play: (c, v, card) => c.gainBlock('hero', dressBlock(c, v, card.uid)),
  },
  {
    id: 'skillIssue',
    face: '{vuln:0}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'rare',
    cost: 1,
    vals: [8],
    upVals: [12],
    art: 'skillIssue',
    play: (c, v) => c.applyStatus('enemy', 'vulnerable', 1, v[0]),
  },
  // Vulnerable gets a Block card, a payoff and a power
  {
    id: 'inspectorGadget',
    face: '{block:0}|{vuln:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'rare',
    cost: 3,
    vals: [10, 6],
    upVals: [14, 8],
    art: 'inspectorGadget',
    play: (c, v) => {
      c.gainBlock('hero', v[0]);
      c.applyStatus('enemy', 'vulnerable', 1, v[1]);
    },
  },
  {
    id: 'spanishInquisition',
    face: '{dmg:0}|{?vuln}{dmg:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'rare',
    cost: 3,
    vals: [8, 12],
    upVals: [11, 16],
    art: 'spanishInquisition',
    when: WHEN.vulnerable,
    play: (c, v) => void c.hit(WHEN.vulnerable(c) ? v[1] : v[0]),
  },
  {
    id: 'paperTrail',
    face: '{*dmg}{vuln:0}',
    cls: 'warrior',
    type: 'power',
    rarity: 'epic',
    cost: 2,
    vals: [2],
    upVals: [3],
    art: 'paperTrail',
    play: (c, v) => c.applyStatus('hero', 'paperTrail', v[0]),
  },
  // Strength and Thorns get a payoff and cheap entries, Vulnerable a timing trick, missing HP a hitter
  {
    id: 'legDay',
    face: '{block:0}|+{1}/{str}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'rare',
    cost: 2,
    vals: [5, 3],
    upVals: [7, 4],
    art: 'legDay',
    shown: (c, v) => [v[0] + v[1] * c.strengthOf('hero'), v[1]],
    play: (c, v) => c.gainBlock('hero', v[0] + v[1] * c.strengthOf('hero')),
  },
  {
    id: 'whistleblower',
    face: '{vuln:0}|{?vuln}×2',
    cls: 'warrior',
    type: 'skill',
    rarity: 'rare',
    cost: 1,
    vals: [5],
    upVals: [7],
    art: 'whistleblower',
    when: WHEN.vulnerable,
    play: (c, v) => {
      const left = WHEN.vulnerable(c) ? c.fighter('enemy').statuses.vulnerable.t : 0;
      c.applyStatus('enemy', 'vulnerable', 1, left > 0 ? left : v[0]);
    },
  },
  {
    id: 'zombieCompany',
    face: '{dmg:0}|+{1}/{hp}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'rare',
    cost: 2,
    vals: [4, 4],
    upVals: [6, 3],
    dmg: [0],
    art: 'zombieCompany',
    // The more it hurts, the harder it hits: +1 damage per v[1] HP missing.
    shown: (c, v) => [v[0] + Math.floor((c.hero.maxHp - c.hero.hp) / v[1]), v[1]],
    play: (c, v) => void c.hit(v[0] + Math.floor((c.hero.maxHp - c.hero.hp) / v[1])),
  },
  {
    id: 'cactusOnTheDesk',
    face: '{block:0}|{thorns:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'common',
    cost: 2,
    vals: [4, 1],
    upVals: [9, 2],
    art: 'cactusOnTheDesk',
    play: (c, v) => {
      c.gainBlock('hero', v[0]);
      c.applyStatus('hero', 'thorns', v[1]);
    },
  },
  {
    id: 'pumpIron',
    face: '{dmg:0}|{str:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'epic',
    cost: 2,
    vals: [4, 1],
    upVals: [8, 2],
    art: 'pumpIron',
    play: (c, v) => {
      c.hit(v[0]);
      c.applyStatus('hero', 'strength', v[1]);
    },
  },
  {
    id: 'buyNowPayLater',
    face: '{timer:0}|{dmg:1}%',
    cls: 'warrior',
    type: 'skill',
    rarity: 'epic',
    cost: 3,
    vals: [6, 50],
    upVals: [8, 60],
    dmg: [],
    art: 'buyNowPayLater',
    play: (c, v) => c.applyStatus('enemy', 'buyNowPayLater', v[1], v[0]),
  },
  {
    id: 'eightHours',
    face: '{cards:0}={copy}',
    cls: 'warrior',
    type: 'power',
    rarity: 'epic',
    cost: 3,
    vals: [8],
    upVals: [6],
    art: 'eightHours',
    // A new one replaces the old count, so the upgrade can shorten the shift.
    play: (c, v) => {
      c.removeStatus('hero', 'eightHours');
      c.applyStatus('hero', 'eightHours', v[0]);
    },
  },
  {
    id: 'raiseDenied',
    face: '{dmg:0}|{buff}×{dmg:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'epic',
    cost: 2,
    vals: [5, 8],
    upVals: [7, 11],
    art: 'raiseDenied',
    shown: (c, v) => [v[0] + v[1] * c.strippable().length, v[1]],
    // Stripped first, so the Block it takes away doesn't soak the hit.
    play: (c, v) => void c.hit(v[0] + v[1] * c.stripBuffs()),
  },
  {
    id: 'itsAMe',
    face: '{maxHp:0}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'legendary',
    cost: 4,
    vals: [5],
    upVals: [8],
    keywords: ['fleeting'],
    art: 'mushroom',
    play: (c, v) => c.gainMaxHp(v[0]),
  },

  {
    id: 'passTheBuck',
    face: '{block:0}|{addCard}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'special',
    cost: 1,
    vals: [5],
    upVals: [12],
    keywords: ['exhaust'],
    art: 'passTheBuck',
    play: (c, v, card) => {
      c.gainBlock('hero', v[0]);
      c.addTempCard('hotPotato', 'draw', card.up);
    },
  },

  // The workday as a streak, a lead and a clock: Strength for going unhurt, a hit for the healthier one, Block that grows with the wait, a slow belt that hits harder, a card taped down
  {
    id: 'daysWithoutAccident',
    face: '{*timer}{str:0}',
    cls: 'warrior',
    type: 'power',
    rarity: 'legendary',
    cost: 3,
    upCost: 2,
    vals: [1],
    art: 'daysWithoutAccident',
    play: (c, v) => c.applyStatus('hero', 'daysWithoutAccident', v[0]),
  },
  {
    id: 'punchUp',
    face: '{dmg:0}|{?lead}{dmg:1}',
    cls: 'warrior',
    type: 'attack',
    rarity: 'rare',
    cost: 2,
    vals: [8, 24],
    upVals: [12, 32],
    art: 'punchUp',
    when: WHEN.healthier,
    play: (c, v) => void c.hit(WHEN.healthier(c) ? v[1] : v[0]),
  },
  {
    id: 'underPressure',
    face: '{block:0}|{timer}×{block:1}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'rare',
    cost: 2,
    upCost: 1,
    vals: [4, 2],
    art: 'underPressure',
    shown: (c, v) => [v[0] + v[1] * c.moveSecondsLeft(), v[1]],
    play: (c, v) => c.gainBlock('hero', v[0] + v[1] * c.moveSecondsLeft()),
  },
  {
    id: 'workToRule',
    face: '{slow:0}|{str:1}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'rare',
    cost: 1,
    vals: [12, 6],
    upVals: [16, 8],
    art: 'workToRule',
    play: (c, v) => c.applyStatus('hero', 'workToRule', v[1], v[0]),
  },
  {
    id: 'ductTape',
    face: '{block:0}|{pin}',
    cls: 'warrior',
    type: 'defense',
    rarity: 'common',
    cost: 1,
    vals: [5],
    upVals: [11],
    art: 'ductTape',
    play: (c, v) => {
      c.gainBlock('hero', v[0]);
      c.pinOldest();
    },
  },

  // Generated during a fight (never offered as rewards).
  {
    id: 'step2',
    face: '{addCard}{@step3}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'special',
    cost: 2,
    upCost: 1,
    vals: [],
    keywords: ['exhaust'],
    art: 'step2',
    play: (c, _v, card) => c.addTempCard('step3', 'draw', card.up),
  },
  {
    id: 'step3',
    face: '{addCard}{@step4}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'special',
    cost: 3,
    upCost: 2,
    vals: [],
    keywords: ['exhaust'],
    art: 'step3',
    play: (c, _v, card) => c.addTempCard('step4', 'draw', card.up),
  },
  {
    id: 'step4',
    face: '{regen:0}|{thorns:1}|{block:2}',
    cls: 'warrior',
    type: 'skill',
    rarity: 'special',
    cost: 4,
    upCost: 3,
    vals: [8, 10, 20],
    upVals: [12, 20, 30],
    keywords: ['exhaust'],
    art: 'step4',
    play: (c, v) => {
      c.applyStatus('hero', 'regen', v[0]);
      c.applyStatus('hero', 'thorns', v[1]);
      c.gainBlock('hero', v[2]);
    },
  },
];
