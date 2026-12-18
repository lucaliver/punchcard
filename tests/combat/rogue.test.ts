import { describe, expect, it } from 'vitest';
import type { Combat } from '../../src/game/combat';
import { CONFIG } from '../../src/data/config';
import { HEROES } from '../../src/data/heroes';
import { CARDS, cardCostOf } from '../../src/data/cards';
import { deckOf, setup, run } from './helpers';

describe('the Rogue', () => {
  /** A Rogue fight with an empty belt and a still enemy: cards are put on the belt by hand and made to fall with `dropBelt`. */
  const rogueFight = (deck: string[] = ['borrowedStapler']): Combat => {
    const c = setup({ hero: HEROES.rogue, hp: 50, maxHp: 50, deck: deckOf(deck), beltRows: 1 });
    c.enemy.move = { id: 'wait', intent: 'defend', windup: 999 };
    run(c, CONFIG.introTime + 0.01);
    c.belt.length = 0;
    c.hero.mana = c.hero.maxMana;
    return c;
  };
  const onBelt = (c: Combat, id: string): number => {
    c.addTempCard(id, 'belt');
    return c.belt[c.belt.length - 1].card.uid;
  };
  /** Puts a card straight into a sleeve slot. */
  const inSleeve = (c: Combat, id: string, slot = c.sleeve.indexOf(null)): number => {
    c.sleeve[slot] = { uid: -100 - slot, id, up: false, bonus: 0, temp: true };
    return -100 - slot;
  };

  it('has three sleeve slots; a falling card does not land in it', () => {
    const c = rogueFight();
    expect(c.sleeve).toHaveLength(3);
    onBelt(c, 'borrowedStapler');
    onBelt(c, 'gatekeeping');
    c.dropBelt();
    expect(c.sleeve.every((x) => x === null)).toBe(true);
    expect(c.discard.map((x) => x.id)).toEqual(['borrowedStapler', 'gatekeeping']);
  });

  it('every fall cuts one random card of the sleeve by 1, never below 0, until the card is played', () => {
    const c = rogueFight();
    for (const id of ['borrowedStapler', 'hideTheEvidence', 'shoplifting']) inSleeve(c, id);
    const total = (): number => c.sleeve.reduce((n, x) => n + (x ? c.cardCost(x) : 0), 0);
    expect(total()).toBe(9);
    onBelt(c, 'punch');
    c.dropBelt();
    expect(total()).toBe(8);
    for (let i = 0; i < 12; i++) {
      onBelt(c, 'punch');
      c.dropBelt();
    }
    expect(total()).toBe(0);
    // Played, a card is back at its own cost.
    const first = c.sleeve[0]!;
    expect(c.playCard(first.uid)).toBe(true);
    expect(cardCostOf(first)).toBe(3);
  });

  it('Failing Upwards makes the cut deeper', () => {
    const c = rogueFight();
    inSleeve(c, 'borrowedStapler');
    c.applyStatus('hero', 'failingUpwards', 1);
    onBelt(c, 'punch');
    c.dropBelt();
    expect(c.cardCost(c.sleeve[0]!)).toBe(1);
  });

  it('Stocktake drops the whole belt: each card that falls cheapens a card in the sleeve', () => {
    const c = rogueFight();
    inSleeve(c, 'borrowedStapler');
    for (let i = 0; i < 2; i++) onBelt(c, 'punch');
    c.hero.mana = c.abilityCost();
    c.hero.maxMana = Math.max(c.hero.maxMana, c.abilityCost());
    c.hero.mana = c.abilityCost();
    expect(c.useAbility()).toBe(true);
    expect(c.belt).toHaveLength(0);
    expect(c.cardCost(c.sleeve[0]!)).toBe(1);
    expect(c.discard).toHaveLength(2);
  });

  it('Stocktake pays the original cost of the fallen cards in mana', () => {
    const c = rogueFight();
    onBelt(c, 'punch');
    onBelt(c, 'punch');
    c.hero.maxMana = Math.max(c.hero.maxMana, c.abilityCost());
    c.hero.mana = c.abilityCost();
    const worth = 2 * CARDS.punch.cost;
    expect(c.useAbility()).toBe(true);
    expect(c.hero.mana).toBe(worth);
  });

  it('Fire Sale uses up the sleeve and deals damage by the original costs, discounts ignored', () => {
    const c = rogueFight(['borrowedStapler']);
    inSleeve(c, 'borrowedStapler');
    inSleeve(c, 'hideTheEvidence');
    inSleeve(c, 'expenseIt');
    onBelt(c, 'punch');
    for (const x of c.sleeve) if (x) x.disc = 1;
    c.sleeve[0]!.disc = 3;
    const uid = onBelt(c, 'fireSale');
    // Pending: it has to have ridden the belt once.
    c.belt.find((b) => b.card.uid === uid)!.card.passed = true;
    c.hero.maxMana = c.hero.mana = CARDS.fireSale.cost;
    const worth = 3 + 3 + 2;
    const hp = c.enemy.hp;
    c.enemy.block = 0;
    expect(c.playCard(uid)).toBe(true);
    expect(hp - c.enemy.hp).toBe(CARDS.fireSale.vals[0] * worth);
    expect(c.sleeve.every((x) => x === null)).toBe(true);
    expect(c.exhaust.map((x) => x.id)).toEqual(expect.arrayContaining(['borrowedStapler', 'hideTheEvidence', 'expenseIt', 'fireSale']));
  });

  it('Expense It sells a random card of the sleeve for its original cost', () => {
    const c = rogueFight(['borrowedStapler']);
    inSleeve(c, 'hideTheEvidence');
    c.sleeve[0]!.disc = 2;
    c.hero.maxMana = 6;
    c.hero.mana = 2;
    const uid = onBelt(c, 'expenseIt');
    expect(c.playCard(uid)).toBe(true);
    expect(c.sleeve.every((x) => x === null)).toBe(true);
    // Paid 2 for Expense It, got 3 for the card.
    expect(c.hero.mana).toBe(3);
  });

  it('Lost Property drops the oldest belt card, Company Property pays mana for a full sleeve, Dumpster Dive cheapens the sleeve', () => {
    const c = rogueFight();
    c.enemy.block = 0;
    const old = onBelt(c, 'borrowedStapler');
    c.belt.find((b) => b.card.uid === old)!.pos = 0.8;
    const young = onBelt(c, 'hideTheEvidence');
    c.belt.find((b) => b.card.uid === young)!.pos = 0.2;
    const lost = onBelt(c, 'lostProperty');
    c.belt.find((b) => b.card.uid === lost)!.pos = 0.1;
    c.hero.mana = c.hero.maxMana;
    expect(c.playCard(lost)).toBe(true);
    expect(c.belt.some((b) => b.card.uid === old)).toBe(false);
    expect(c.belt.some((b) => b.card.uid === young)).toBe(true);

    const d = rogueFight();
    d.hero.mana = 0;
    d.hero.maxMana = 6;
    d.hero.mana = 3;
    for (let i = 0; i < d.sleeve.length - 1; i++) inSleeve(d, 'borrowedStapler');
    const card = onBelt(d, 'companyProperty');
    expect(d.playCard(card)).toBe(true);
    expect(d.hero.mana).toBe(1);
    for (let i = 0; i < d.sleeve.length; i++) if (!d.sleeve[i]) inSleeve(d, 'borrowedStapler');
    d.hero.mana = 3;
    expect(d.playCard(onBelt(d, 'companyProperty'))).toBe(true);
    expect(d.hero.mana).toBe(2);

    const e = rogueFight();
    inSleeve(e, 'borrowedStapler');
    e.hero.mana = e.hero.maxMana;
    expect(e.playCard(onBelt(e, 'dumpsterDive'))).toBe(true);
    expect(e.cardCost(e.sleeve[0]!)).toBe(CARDS.borrowedStapler.cost - 1);
  });

  it('Restructuring shuffles the draw pile and sorts it so the dearest cards are drawn first', () => {
    const c = rogueFight();
    c.draw = ['borrowedStapler', 'hideTheEvidence', 'expenseIt', 'coffee', 'inventoryShrinkage', 'shoplifting', 'lostProperty'].map((id, i) => ({
      uid: 900 + i,
      id,
      up: false,
      bonus: 0,
      temp: false,
    }));
    c.sortDrawByCost();
    const order: number[] = [];
    while (c.draw.length) order.push(cardCostOf(c.draw.pop()!));
    expect(order).toEqual([...order].sort((a, b) => b - a));
    expect(order[0]).toBe(5);
    expect(order).toHaveLength(7);
  });

  it('Lost & Found Box adds a sleeve slot', () => {
    const c = rogueFight();
    const seen: string[] = [];
    c.events.on((e) => void (e.type === 'sleeveGrew' ? seen.push(e.type) : null));
    expect(c.playCard(onBelt(c, 'lostAndFound'))).toBe(true);
    expect(c.sleeve).toHaveLength(4);
    expect(seen).toEqual(['sleeveGrew']);
  });

  it('Inside Job plays the next card of the belt for free and shuffles a copy into the draw pile, and is used up', () => {
    const c = rogueFight();
    const stapler = onBelt(c, 'borrowedStapler');
    c.belt[0].pos = 0.5;
    const job = onBelt(c, 'insideJob');
    c.hero.mana = 4;
    c.hero.maxMana = 4;
    const hp = c.enemy.hp;
    expect(c.playCard(job)).toBe(true);
    expect(c.enemy.hp).toBe(hp - CARDS.borrowedStapler.vals[0]);
    expect(c.hero.mana).toBe(0);
    expect(c.belt.some((b) => b.card.uid === stapler)).toBe(false);
    expect(c.draw.filter((x) => x.temp && x.id === 'borrowedStapler')).toHaveLength(1);
    expect(c.exhaust.some((x) => x.id === 'insideJob')).toBe(true);
  });

  it('Repossession brings random cards back from the discard pile into the free slots of the sleeve, never a curse', () => {
    const c = rogueFight();
    for (const id of ['borrowedStapler', 'hideTheEvidence', 'gatekeeping', 'shoplifting'])
      c.discard.push({ uid: c.discard.length + 500, id, up: false, bonus: 0, temp: false });
    inSleeve(c, 'punch');
    expect(c.playCard(onBelt(c, 'repossession'))).toBe(true);
    const back = c.sleeve.filter((x) => x && x.id !== 'punch');
    expect(back).toHaveLength(CARDS.repossession.vals[0]);
    expect(back.every((x) => CARDS[x!.id].type !== 'curse')).toBe(true);
    // The sleeve is full now: nothing more comes back.
    const left = c.discard.length;
    expect(c.retrieve(5, 'sleeve')).toBe(0);
    expect(c.discard).toHaveLength(left);
  });

  it('Fridge Raid hits and heals, Buddy Punching drops the oldest belt card for mana, Under the Table pays mana for a full sleeve, Embezzlement trades HP for mana', () => {
    const c = rogueFight();
    c.enemy.block = 0;
    c.hero.hp = 30;
    const [dmg, heal] = CARDS.fridgeRaid.vals;
    const hp = c.enemy.hp;
    expect(c.playCard(onBelt(c, 'fridgeRaid'))).toBe(true);
    expect(hp - c.enemy.hp).toBe(dmg);
    expect(c.hero.hp).toBe(30 + heal);

    const d = rogueFight();
    const old = onBelt(d, 'borrowedStapler');
    d.belt.find((b) => b.card.uid === old)!.pos = 0.8;
    const punch = onBelt(d, 'buddyPunching');
    d.belt.find((b) => b.card.uid === punch)!.pos = 0.2;
    d.hero.mana = 1;
    expect(d.playCard(punch)).toBe(true);
    expect(d.belt.some((b) => b.card.uid === old)).toBe(false);
    expect(d.hero.mana).toBe(CARDS.buddyPunching.vals[0]);

    const e = rogueFight();
    e.hero.mana = 2;
    expect(e.playCard(onBelt(e, 'underTheTable'))).toBe(true);
    expect(e.hero.block).toBe(CARDS.underTheTable.vals[0]);
    expect(e.hero.mana).toBe(0);
    for (let i = 0; i < e.sleeve.length; i++) if (!e.sleeve[i]) inSleeve(e, 'borrowedStapler', i);
    e.hero.mana = 2;
    expect(e.playCard(onBelt(e, 'underTheTable'))).toBe(true);
    expect(e.hero.mana).toBe(CARDS.underTheTable.vals[1]);

    const f = rogueFight();
    f.hero.mana = 0;
    const [price, gain] = CARDS.embezzlement.vals;
    expect(f.playCard(onBelt(f, 'embezzlement'))).toBe(true);
    expect(f.hero.hp).toBe(50 - price);
    expect(f.hero.mana).toBe(gain);
    expect(f.exhaust.map((x) => x.id)).toContain('embezzlement');
  });

  it('Employee Discount hurts the Rogue and makes the sleeve cheaper', () => {
    const c = rogueFight();
    inSleeve(c, 'hideTheEvidence');
    inSleeve(c, 'shoplifting');
    c.hero.maxMana = 4;
    c.hero.mana = 4;
    const uid = onBelt(c, 'employeeDiscount');
    expect(c.playCard(uid)).toBe(true);
    expect(c.hero.hp).toBe(50 - CARDS.employeeDiscount.vals[1]);
    expect(c.sleeve.slice(0, 2).map((x) => c.cardCost(x!))).toEqual([1, 1]);
  });

  it('Shoplifting and Plausible Deniability count the other cards of the sleeve', () => {
    const c = rogueFight();
    inSleeve(c, 'hideTheEvidence');
    inSleeve(c, 'expenseIt');
    c.enemy.block = 0;
    const hp = c.enemy.hp;
    expect(c.playCard(onBelt(c, 'shoplifting'))).toBe(true);
    expect(hp - c.enemy.hp).toBe(CARDS.shoplifting.vals[0] * 2);
    c.hero.mana = c.hero.maxMana;
    expect(c.playCard(onBelt(c, 'plausibleDeniability'))).toBe(true);
    expect(c.hero.block).toBe(CARDS.plausibleDeniability.vals[0] * 2);
  });

  it('Pocket Lint and Clean Getaway answer every card that falls', () => {
    const c = rogueFight();
    c.applyStatus('hero', 'pocketLint', 3);
    c.applyStatus('hero', 'cleanGetaway', 2);
    c.enemy.block = 0;
    const hp = c.enemy.hp;
    onBelt(c, 'borrowedStapler');
    onBelt(c, 'hideTheEvidence');
    onBelt(c, 'borrowedStapler');
    c.dropBelt();
    expect(hp - c.enemy.hp).toBe(9);
    expect(c.hero.block).toBe(2);
  });

  it('Sticky Fingers lets card effects take mana above the max, but not the regen', () => {
    const c = rogueFight();
    c.hero.mana = c.hero.maxMana;
    c.gainMana(2);
    expect(c.hero.mana).toBe(c.hero.maxMana + 2);
  });

  it("Identity Theft does the enemy's move to it, and the enemy loses it", () => {
    const c = rogueFight();
    c.enemy.move = { id: 'smash', intent: 'attack', windup: 5, dmg: 7, block: 4 };
    c.enemy.dmgScale = 1;
    c.enemy.block = 0;
    const hp = c.enemy.hp;
    c.hero.maxMana = 4;
    c.hero.mana = 4;
    expect(c.playCard(onBelt(c, 'identityTheft'))).toBe(true);
    expect(hp - c.enemy.hp).toBe(7);
    expect(c.hero.block).toBe(4);
    expect(c.enemy.move.id).not.toBe('smash');
  });

  it('Cut the Wire drops the two oldest belt cards and deals their cost, discounts ignored', () => {
    const c = rogueFight();
    c.enemy.block = 0;
    const hp = c.enemy.hp;
    onBelt(c, 'borrowedStapler');
    onBelt(c, 'shoplifting');
    onBelt(c, 'hideTheEvidence');
    inSleeve(c, 'plausibleDeniability');
    // The face shows what the two at the front are worth.
    const wire = onBelt(c, 'cutTheWire');
    const [stapler, shop] = c.belt.map((b) => b.card);
    expect(c.shownVals(c.belt.find((b) => b.card.uid === wire)!.card)[0]).toBe(CARDS.borrowedStapler.cost + CARDS.shoplifting.cost);
    expect(c.playCard(wire)).toBe(true);
    expect(hp - c.enemy.hp).toBe(CARDS.borrowedStapler.cost + CARDS.shoplifting.cost);
    expect(c.discard).toEqual(expect.arrayContaining([stapler, shop]));
    expect(c.belt.map((b) => b.card.id)).toEqual(['hideTheEvidence']);
    // The two falls cut the sleeve's card (Sticky Fingers): the damage ignores that.
    expect(c.cardCost(c.sleeve[0]!)).toBe(CARDS.plausibleDeniability.cost - 2);
  });

  it('Sleeping on the Job rushes the belt, stuns the enemy and puts the Rogue to sleep', () => {
    const c = rogueFight();
    c.hero.maxMana = c.hero.mana = 4;
    expect(c.playCard(onBelt(c, 'sleepingOnTheJob'))).toBe(true);
    expect(c.has('hero', 'rush')).toBe(true);
    expect(c.has('enemy', 'stun')).toBe(true);
    expect(c.has('hero', 'stun')).toBe(true);
    // Asleep: no card by hand.
    expect(c.playCard(onBelt(c, 'borrowedStapler'))).toBe(false);
    expect(c.exhaust.map((x) => x.id)).toContain('sleepingOnTheJob');
  });

  it('Emergency Exit gives Block and drops the oldest belt card', () => {
    const c = rogueFight();
    onBelt(c, 'borrowedStapler');
    onBelt(c, 'hideTheEvidence');
    expect(c.playCard(onBelt(c, 'emergencyExit'))).toBe(true);
    expect(c.hero.block).toBe(CARDS.emergencyExit.vals[0]);
    expect(c.belt.map((b) => b.card.id)).toEqual(['hideTheEvidence']);
    expect(c.discard.map((x) => x.id)).toContain('borrowedStapler');
  });

  it('Offshore Account adds damage to attacks for every whole mana above the max, counted after the card is paid', () => {
    const c = rogueFight();
    c.enemy.block = 0;
    c.applyStatus('hero', 'offshoreAccount', 2);
    const stapler = CARDS.borrowedStapler;
    // 8 mana with a max of 3: after paying for the Stapler 5 are left, 2 of them above the max.
    c.hero.mana = c.hero.maxMana + 5;
    let hp = c.enemy.hp;
    expect(c.playCard(onBelt(c, 'borrowedStapler'))).toBe(true);
    expect(hp - c.enemy.hp).toBe(stapler.vals[0] + 2 * (c.hero.maxMana + 5 - stapler.cost - c.hero.maxMana));
    // No mana above the max, no bonus; and only attacks get it.
    c.hero.mana = c.hero.maxMana;
    hp = c.enemy.hp;
    expect(c.playCard(onBelt(c, 'borrowedStapler'))).toBe(true);
    expect(hp - c.enemy.hp).toBe(stapler.vals[0]);
    c.hero.mana = c.hero.maxMana + 6;
    c.hero.block = 0;
    expect(c.playCard(onBelt(c, 'hideTheEvidence'))).toBe(true);
    expect(c.hero.block).toBe(CARDS.hideTheEvidence.vals[0]);
  });

  it('Written Off deals damage for every card that has fallen this fight', () => {
    const c = rogueFight();
    c.enemy.block = 0;
    for (let i = 0; i < 4; i++) onBelt(c, 'hideTheEvidence');
    c.dropBelt();
    c.hero.maxMana = c.hero.mana = 5;
    const hp = c.enemy.hp;
    expect(c.playCard(onBelt(c, 'writtenOff'))).toBe(true);
    expect(hp - c.enemy.hp).toBe(4 * CARDS.writtenOff.vals[0]);
    expect(c.exhaust.map((x) => x.id)).toContain('writtenOff');
  });

  it('Case File deals damage for each different card played this fight (by id), itself included', () => {
    const c = rogueFight();
    c.hero.maxMana = 10;
    c.hero.mana = 10;
    c.enemy.block = 0;
    for (const id of ['punch', 'punch', 'borrowedStapler']) expect(c.playCard(onBelt(c, id))).toBe(true);
    expect(c.uniquePlayed('fight')).toBe(2);
    c.hero.mana = 10;
    const hp = c.enemy.hp;
    const uid = onBelt(c, 'caseFile');
    expect(c.playCard(uid)).toBe(true);
    expect(hp - c.enemy.hp).toBe(3);
  });

  it('Rap Sheet deals damage for every 2 different cards played in the run, earlier fights included', () => {
    const c = setup({
      hero: HEROES.rogue,
      hp: 50,
      maxHp: 50,
      deck: deckOf(['borrowedStapler']),
      beltRows: 1,
      playedIds: ['punch', 'hideTheEvidence', 'borrowedStapler', 'gatekeeping'],
    });
    c.enemy.move = { id: 'wait', intent: 'defend', windup: 999 };
    run(c, CONFIG.introTime + 0.01);
    c.belt.length = 0;
    c.hero.maxMana = 10;
    c.hero.mana = 10;
    c.enemy.block = 0;
    const hp = c.enemy.hp;
    c.addTempCard('rapSheet', 'belt');
    // Pending: it plays only after riding the belt once.
    expect(c.playCard(c.belt[c.belt.length - 1].card.uid)).toBe(false);
    c.belt[c.belt.length - 1].card.passed = true;
    expect(c.playCard(c.belt[c.belt.length - 1].card.uid)).toBe(true);
    expect(c.uniquePlayed('run')).toBe(5);
    expect(hp - c.enemy.hp).toBe(2);
    expect(c.uniquePlayed('fight')).toBe(1);
  });

  it("Taking Credit takes the enemy's Block and buffs", () => {
    const c = rogueFight();
    c.enemy.block = 12;
    c.applyStatus('enemy', 'strength', 3);
    expect(c.playCard(onBelt(c, 'takingCredit'))).toBe(true);
    expect(c.enemy.block).toBe(0);
    expect(c.hero.block).toBe(12);
    expect(c.stacks('enemy', 'strength')).toBe(0);
    expect(c.stacks('hero', 'strength')).toBe(3);
  });

  it('Fall Guy gives Block for every other card on the belt, then the oldest falls', () => {
    const c = rogueFight();
    const old = onBelt(c, 'borrowedStapler');
    onBelt(c, 'hideTheEvidence');
    const guy = onBelt(c, 'fallGuy');
    expect(c.playCard(guy)).toBe(true);
    expect(c.hero.block).toBe(CARDS.fallGuy.vals[0] * 2);
    expect(c.belt.some((b) => b.card.uid === old)).toBe(false);
    expect(c.belt).toHaveLength(1);
  });

  it('Loophole makes one card of the sleeve free until it is played', () => {
    const c = rogueFight();
    inSleeve(c, 'oceansEleven');
    expect(c.playCard(onBelt(c, 'loophole'))).toBe(true);
    expect(c.cardCost(c.sleeve[0]!)).toBe(0);
    // Nothing to free: no error.
    const d = rogueFight();
    expect(d.playCard(onBelt(d, 'loophole'))).toBe(true);
  });
});
