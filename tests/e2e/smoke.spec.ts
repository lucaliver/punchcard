import { expect, type Page, test } from '@playwright/test';
import { CONFIG } from '../../src/data/config';
import { ENEMY_LIST } from '../../src/data/enemies';
import { TRACK_IDS } from '../../src/audio/music';
import { combat, freshGame, signAndStart, startFight } from './helpers';

test('title, hero select and journey render without errors', async ({ page }) => {
  const problems = await freshGame(page);
  await expect(page.locator('.title-screen .logo')).toHaveText(/punchcard/i);
  await page.getByRole('button', { name: /new run/i }).click();
  await expect(page.locator('.hero-slide')).toHaveCount(4);
  // Keywords in a hero's ability read as words, never as their `[mark]`.
  await expect(page.locator('.hero-features').first()).not.toContainText('[');
  // Tap the hero in view: they pull a face.
  await page.locator('.hero-slide.current .hero-sprite').click();
  await expect(page.locator('.hero-slide.current .hero-sprite')).toHaveAttribute('data-mood', 'cast');
  // Carousel: the hero in view is the one that starts.
  await page.locator('.hero-arrow.next').click();
  await expect(page.locator('.hero-dot').nth(1)).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('.hero-select')).toHaveAttribute('data-hero', 'mage');
  await page.getByRole('button', { name: /start shift/i }).click();
  await expect(page.locator('.node.current')).toBeVisible();
  expect(problems).toEqual([]);
});

test('the soundtrack page lists every track and its buttons play them', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/music.html');
  await expect(page.locator('#list button')).toHaveCount(TRACK_IDS.length);
  await page.locator('#toggle').click();
  await expect(page.locator('#toggle')).toHaveText('Stop');
  expect(errors).toEqual([]);
});

test('a Floor Plan lifts the fog from more rooms of the map', async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await expect(page.locator('.node.current')).toBeVisible();
  const fog = (): Promise<number> => page.locator('.node.fog').count();
  const before = await fog();
  expect(before).toBeGreaterThan(0);
  await page.evaluate("(() => { const g = window.__game; g.run.relics.push('floorPlan'); g.goJourney(); })()");
  await expect.poll(fog).toBeLessThan(before);
  expect(problems).toEqual([]);
});

test('the poster boss and the icons are there when the home opens straight after a reload', async ({ page }) => {
  const problems = await freshGame(page);
  await page.reload();
  await expect(page.locator('.title-screen')).toBeVisible();
  await expect(page.locator('.poster-boss img.ink-W')).toBeVisible();
  await expect(page.locator('[data-art-sprite], [data-art-icon]')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('a tab left open for a day asks for a reload on the home', async ({ page }) => {
  const problems = await freshGame(page);
  const banner = page.locator('.stale-banner');
  await expect(banner).toBeHidden();
  await page.evaluate(() => {
    const now = Date.now();
    Date.now = () => now + 25 * 3600_000;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(banner).toBeVisible();
  await expect(banner).toContainText(/no run in progress/i);
  expect(problems).toEqual([]);
});

test('the warrior wears a rank plaque that opens the ladder, and the next run is played at the rank picked', async ({ page }) => {
  const problems = await freshGame(page, { ranks: { warrior: { top: 3, seen: 3, pick: 3 } } });
  await page.getByRole('button', { name: /new run/i }).click();
  const plaque = page.locator('.hero-slide.current .rank-plaque');
  await expect(plaque).toHaveCount(1);
  await expect(plaque).toContainText('Senior Specialist');
  await plaque.click();
  const rows = page.locator('.rank-row');
  await expect(rows).toHaveCount(11);
  await expect(page.locator('.rank-row.picked')).toContainText('Senior Specialist');
  await expect(page.locator('.rank-row.locked')).toHaveCount(7);
  // A rank not reached yet can't be picked; one below the top can.
  await rows.nth(6).click({ force: true });
  await expect(page.locator('.rank-row.picked')).toContainText('Senior Specialist');
  await rows.nth(2).click();
  await expect(page.locator('.rank-row.picked')).toContainText('Specialist');
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(plaque).toContainText('Specialist');
  // What the hero starts with follows the rank picked: rank 2 adds 10 max HP and fixes the ability's price.
  const slide = page.locator('.hero-slide.current');
  await expect(slide.locator('.stat.hp')).toHaveText('80');
  await expect(slide.locator('.fcost')).toHaveText('3');
  // Every hero has a ladder of its own.
  await page.locator('.hero-arrow.next').click();
  await expect(page.locator('.hero-slide.current .rank-plaque')).toHaveCount(1);
  await page.locator('.hero-arrow.prev').click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await expect.poll(() => page.evaluate('window.__game.run.level')).toBe(2);
  expect(await page.evaluate('window.__game.run.deck.length')).toBe(20);
  expect(problems).toEqual([]);
});

test('the debug menu on the hire screen unlocks the titles and can play a promotion', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await expect(page.locator('.hero-slide.current .rank-plaque').last()).toContainText('Intern');
  await page.getByRole('button', { name: 'Debug: ranks' }).click();
  const rows = page.locator('.rank-debug');
  await expect(rows).toHaveCount(4);
  await rows.first().getByRole('button', { name: 'Promote' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  // The screen is built again and plays the promotion it was asked for.
  await expect(page.locator('.hero-slide.current .rank-plaque .rk-stamp').last()).toBeVisible();
  await expect(page.locator('.hero-slide.current .rank-plaque .rk-n').last()).toHaveText('1');
  await page.getByRole('button', { name: 'Debug: ranks' }).click();
  await page.getByRole('button', { name: 'Unlock all titles' }).click();
  await expect(page.locator('.hero-slide.current .rank-plaque').last()).toContainText('CEO');
  await page.locator('.hero-slide.current .rank-plaque').last().click();
  await expect(page.locator('.rank-row.locked')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('no rank plaque on the very first run', async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await expect(page.locator('.rank-plaque')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('a promotion is played on the plaque once, when the hire screen opens', async ({ page }) => {
  const problems = await freshGame(page, { ranks: { warrior: { top: 2, seen: 1, pick: 2 } } });
  await page.getByRole('button', { name: /new run/i }).click();
  const plaque = page.locator('.hero-slide.current .rank-plaque');
  await expect(plaque.locator('.rk-stamp')).toBeVisible();
  await expect(plaque.locator('.rk-n')).toHaveText('2');
  await expect(plaque.locator('.rk-stamp')).toBeHidden({ timeout: 5000 });
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('cardstone+:meta') ?? '{}').ranks.warrior.seen)).toBe(2);
  // Seen once: coming back plays nothing.
  await page.getByRole('button', { name: 'Main menu' }).click();
  await page.getByRole('button', { name: /new run/i }).click();
  await page.waitForTimeout(1200);
  await expect(plaque.locator('.rk-stamp')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('clocking out of a full day at the top rank promotes the warrior, and the end screen says so', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true, stamps: ['warrior:3'] });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.evaluate(
    "(() => { const g = window.__game; const n = g.run.nodes.find((x) => x.type === 'boss' && x.act === 3); g.run.current = n.id; g.run.cleared = true; g.run.path = [0, n.id]; g.goJourney(); })()",
  );
  await page
    .locator('.modal.weekend-fork')
    .getByRole('button', { name: /clock out for good/i })
    .click();
  const note = page.locator('.rank-note');
  await expect(note).toContainText('Promotion', { timeout: 8000 });
  await expect(note).toContainText('Associate');
  await note.click();
  await expect(page.locator('.hero-slide.current .rank-plaque .rk-stamp')).toBeVisible();
  await expect(page.locator('.hero-slide.current .rank-plaque .rk-n')).toHaveText('1');
  expect(problems).toEqual([]);
});

test('a phone held sideways is asked to turn upright, and the desktop gets its side boards', async ({ page, browser, baseURL }) => {
  const problems = await freshGame(page);
  const banner = page.locator('.rotate-banner');
  await expect(banner).toBeHidden();
  await expect(page.locator('.wing-l')).toBeHidden();
  await page.setViewportSize({ width: 740, height: 360 });
  await expect(banner).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(banner).toBeHidden();
  // A wide window with a mouse (not a touch screen) pins the boards either side of the column.
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, baseURL });
  const wide = await desk.newPage();
  await freshGame(wide);
  await expect(wide.locator('.wing-l .keylist li')).toHaveCount(6);
  await expect(wide.locator('.wing-r .badge')).not.toHaveCount(0);
  await expect(wide.locator('.wing-r .shift .shift-head')).toHaveCount(0);
  await expect(wide.locator('.rotate-banner')).toBeHidden();
  // In a run the right board shows the hero's shift instead of the staff.
  await wide.getByRole('button', { name: /new run/i }).click();
  await wide.getByRole('button', { name: /start shift/i }).click();
  // (The boards only show with a mouse; the test browser may not report one, so what is checked is what they hold.)
  await expect(wide.locator('.wing-r .shift .shift-head')).toHaveCount(1);
  await expect(wide.locator('.wing-r section').first()).toHaveJSProperty('hidden', true);
  await desk.close();
  expect(problems).toEqual([]);
});

test('every button gives a small knock', async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __vib: number }).__vib = 0;
    navigator.vibrate = () => {
      (window as unknown as { __vib: number }).__vib++;
      return true;
    };
  });
  const problems = await freshGame(page);
  const knocks = (): Promise<number> => page.evaluate(() => (window as unknown as { __vib: number }).__vib);
  const before = await knocks();
  await page.getByRole('button', { name: /settings/i }).click();
  await expect.poll(knocks).toBeGreaterThan(before);
  expect(problems).toEqual([]);
});

test('an uncaught error shows the machine jam window, and Restart reloads the game', async ({ page }) => {
  await freshGame(page);
  await page.evaluate(() => {
    setTimeout(() => {
      throw new Error('boom');
    });
  });
  const jam = page.locator('.modal', { hasText: /machine jam/i });
  await expect(jam).toBeVisible();
  await expect(jam.locator('.crash-detail')).toHaveText('Error: boom');
  // Not dismissable: a tap on the backdrop leaves it open.
  await page.mouse.click(5, 5);
  await expect(jam).toBeVisible();
  await jam.getByRole('button', { name: 'Restart' }).click();
  await expect(page.locator('.title-screen .logo')).toBeVisible();
  await expect(jam).toBeHidden();
});

test('a fight can be played and won, then a reward is offered', async ({ page }) => {
  const problems = await freshGame(page);
  await startFight(page);
  await expect(page.locator('.belt-cards .card').first()).toBeVisible();
  await combat(page, 'c.gainMana(3);');
  const before = (await combat(page, 'return c.enemy.hp;')) as number;
  const uid = (await combat(page, "return c.belt.find((b) => b.card.id === 'punch')?.card.uid ?? null;")) as number | null;
  if (uid !== null) {
    await page.locator(`.belt-cards .card[data-uid="${uid}"]`).dispatchEvent('pointerdown', { pointerId: 1, clientX: 0, clientY: 0 });
    await page.locator('.combat').dispatchEvent('pointerup', { pointerId: 1, clientX: 0, clientY: 0 });
    await expect.poll(() => combat(page, 'return c.enemy.hp;')).toBeLessThan(before);
  }
  await combat(page, "c.damage('hero', 'enemy', 999, { raw: true }, 'hero');");
  await expect(page.locator('.reward')).toBeVisible({ timeout: 5000 });
  // Reward = swap: the whole deck on top, 4 offers below; Swap needs one of each.
  await expect(page.locator('.swap-deck .card')).toHaveCount(20);
  await expect(page.locator('.swap-offer .card')).toHaveCount(3);
  const swap = page.getByRole('button', { name: 'Swap' });
  await expect(swap).toBeDisabled();
  await page.locator('.swap-deck .card').first().click();
  await page.locator('.swap-offer .card').first().click();
  await expect(swap).toBeEnabled();
  await swap.click();
  // Back on the map: act 1 starts on a single road, so the one floor ahead is open; the fight won shows who was beaten there.
  await expect(page.locator('.node.open')).toHaveCount(1);
  await expect(page.locator('.node.beaten .ico .riso')).toHaveCount(1);
  const deck = (await page.evaluate('window.__game.run.deck.length')) as number;
  expect(deck).toBe(20);
  expect(problems).toEqual([]);
});

test('the hero speaks in a bubble that keeps off the enemy bars, and its face follows the fight', async ({ page }) => {
  const problems = await freshGame(page);
  await startFight(page);
  await combat(page, 'c.hero.mana = 20; c.useAbility();');
  await expect(page.locator('.shout')).toBeVisible();
  // The ability works once per act: it is dimmed, and a tap with the mana to spare only says so.
  await expect(page.locator('.js-ability')).toHaveClass(/spent/);
  await combat(page, 'c.hero.mana = 20;');
  await page.locator('.js-ability').click();
  await expect(page.locator('.hint-toast')).toContainText(/ready again next shift/i);
  const portrait = page.locator('.hero-portrait');
  await expect(portrait).toHaveAttribute('data-mood', 'cast');
  const box = (sel: string): Promise<{ top: number; bottom: number }> =>
    page.evaluate((q) => {
      const r = document.querySelector(q)!.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom };
    }, sel);
  const bubble = await box('.shout');
  for (const bar of ['.threat', '.js-ehp']) expect(bubble.bottom, bar).toBeLessThanOrEqual((await box(bar)).top + 1);
  // The ability gave Block that would swallow the blow: a wince needs HP lost.
  await combat(page, "c.hero.block = 0; c.damage('enemy', 'hero', 5, { raw: true }, 'enemy');");
  await expect(portrait).toHaveAttribute('data-mood', 'hurt');
  await combat(page, "c.damage('hero', 'enemy', 999, { raw: true }, 'hero');");
  await expect(portrait).toHaveAttribute('data-mood', 'cheer');
  expect(problems).toEqual([]);
});

test('a boss walks in with the lights out, and the curtain lifts by itself', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.evaluate(
    "(() => { const g = window.__game; const n = g.run.nodes.find((x) => x.type === 'boss' && x.act === 1); g.run.current = n.id; g.run.cleared = false; g.run.path = [0]; g.goJourney(); })()",
  );
  await page.locator('.journey:not(.leaving) .btn.cta').click();
  // The boss is not on stage while the door opens: it shows up only inside the blackout.
  await expect(page.locator('.stage.unseen')).toHaveCount(1);
  const dark = page.locator('.boss-intro');
  await expect(dark).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.stage.unseen')).toHaveCount(0);
  await expect(dark).toBeHidden({ timeout: 5000 });
  expect(problems).toEqual([]);
});

test('after the last main boss a hero with the memos open chooses between the weekend and clocking out; both texts name the boss beaten', async ({
  page,
}) => {
  const problems = await freshGame(page, { veteran: true, stamps: ['warrior:3'] });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  // The night shift's second boss, so no line can take The Board for granted.
  const fork =
    "(() => { const g = window.__game; const n = g.run.nodes.find((x) => x.type === 'boss' && x.act === 3); n.enemy = 'algorithm'; g.run.current = n.id; g.run.cleared = true; g.run.path = [0, n.id]; g.goJourney(); })()";
  await page.evaluate(fork);
  const modal = page.locator('.modal.weekend-fork');
  await expect(modal).toBeVisible();
  await expect(modal).toContainText('The Algorithm is unplugged.');
  await modal.getByRole('button', { name: /take the weekend/i }).click();
  await expect(page.locator('.journey[data-act="4"]')).toBeVisible();
  // The same choice, the other way: clocking out ends the run as a win.
  await page.evaluate(fork);
  await modal.getByRole('button', { name: /clock out for good/i }).click();
  await expect(page.locator('.end.win')).toBeVisible({ timeout: 8000 });
  await expect(page.locator('.end.win .sub').first()).toContainText('The Algorithm is unplugged.');
  expect(problems).toEqual([]);
});

test('the combat layout never moves when statuses appear', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  const snap = () =>
    page.evaluate(() =>
      ['.belt', '.hero-row', '.threat', '.enemy-art .riso']
        .map((s) => {
          const r = document.querySelector(s)!.getBoundingClientRect();
          return `${Math.round(r.top)}/${Math.round(r.height)}`;
        })
        .join(' '),
    );
  const a = await snap();
  await combat(
    page,
    "for (const id of ['poison', 'burn', 'strength']) c.applyStatus('enemy', id, 3); c.applyStatus('enemy', 'weak', 1, 5); c.applyStatus('hero', 'strength', 2); c.applyStatus('hero', 'dodge', 1); c.gainBlock('hero', 9);",
  );
  // Let the one-shot reactions (the buff pop scales the sprite for a moment) settle.
  await page.waitForTimeout(700);
  // The sprite bobs a few pixels while idle: compare size only for it.
  const norm = (s: string) =>
    s
      .split(' ')
      .map((x, i) => (i === 3 ? x.split('/')[1] : x))
      .join(' ');
  expect(norm(await snap())).toBe(norm(a));
});

test('the handbook shows a dot on what is new since it was last opened, and an empty history has a desk', async ({ page }) => {
  const problems = await freshGame(page);
  await page.evaluate(() => {
    const key = 'cardstone+:meta';
    const meta = JSON.parse(localStorage.getItem(key) ?? '{}');
    meta.met = ['snitch'];
    meta.pagesSeen = { cards: 999, foes: 0, relics: 999 };
    localStorage.setItem(key, JSON.stringify(meta));
  });
  await page.reload();
  await expect(page.locator('.title-screen')).toBeVisible();
  await expect(page.locator('.menu .new-dot')).toHaveCount(1);
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  const enemies = page.getByRole('tab', { name: /enemies/i });
  await expect(enemies.locator('.new-dot')).toHaveCount(1);
  await expect(page.getByRole('tab', { name: /stationery/i }).locator('.new-dot')).toHaveCount(0);
  await enemies.click();
  await expect(enemies.locator('.new-dot')).toHaveCount(0);
  await page.getByRole('tab', { name: /history/i }).click();
  await expect(page.locator('.empty-desk')).toBeVisible();
  expect(problems).toEqual([]);
});

test('a press that goes on shows the ring of the hold, and the fight shows the pay on offer ticking down', async ({ page }) => {
  const problems = await freshGame(page);
  await startFight(page);
  const pay = page.locator('.js-pay');
  const before = Number(await pay.textContent());
  expect(before).toBeGreaterThan(0);
  await combat(page, 'for (let i = 0; i < 60 * 10; i++) c.tick(1 / 60);');
  await expect.poll(async () => Number(await pay.textContent())).toBeLessThan(before - 5);
  // Holding the pay on offer says what it is.
  const chip = page.locator('.pay-chip');
  await chip.dispatchEvent('pointerdown');
  await page.waitForTimeout(500);
  await chip.dispatchEvent('pointerup');
  await expect(page.locator('.modal .info-desc')).toContainText(/second/i);
  await page.getByRole('button', { name: 'Close' }).click();
  const card = page.locator('.belt-cards .card').first();
  await card.dispatchEvent('pointerdown', { pointerId: 1, clientX: 100, clientY: 400 });
  await expect(page.locator('.hold-ring')).toHaveCount(1);
  await page.locator('.combat').dispatchEvent('pointerup', { pointerId: 1, clientX: 100, clientY: 400 });
  await expect(page.locator('.hold-ring')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('compendium shows cards, enemies and relics in separate sections', async ({ page }) => {
  const problems = await freshGame(page);
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  await expect(page.locator('.comp-grid .card').first()).toBeVisible();
  await expect(page.locator('.foe').first()).toBeHidden();
  await page.getByRole('tab', { name: /enemies/i }).click();
  await expect(page.locator('.foe').first()).toBeVisible();
  await page.getByRole('tab', { name: /act 3/i }).click();
  await expect(page.getByRole('tab', { name: /act 3/i })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('.comp-grid')).toBeHidden();
  await page.getByRole('tab', { name: /stationery/i }).click();
  await expect(page.locator('.relic-line').first()).toBeVisible();
  await expect(page.locator('.foe').first()).toBeHidden();
  expect(problems).toEqual([]);
});

for (const height of [844, 600]) {
  test(`title poster, time card and menu fit (height ${height})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height });
    await freshGame(page);
    for (const sel of ['.poster', '.poster .logo', '.timecard-cta', '.desk-clock', '.menu .btn >> nth=-1']) {
      await expect(page.locator(sel)).toBeInViewport({ ratio: 0.9 });
    }
    // The boss is cut by the poster's edge on purpose.
    await expect(page.locator('.poster-boss')).toBeVisible();
  });
}

test('the fight waits for Start; meanwhile things can be held to read them', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.combat')).toBeVisible();
  const clock = () => page.evaluate('window.__combat.time + window.__combat.intro');
  const before = await clock();
  await page.waitForTimeout(600);
  expect(await clock()).toBe(before);
  // Hold the ability button: an info sheet opens, nothing is played.
  const ability = page.locator('.js-ability');
  await ability.dispatchEvent('pointerdown');
  await page.waitForTimeout(500);
  await ability.dispatchEvent('pointerup');
  await expect(page.locator('.modal .info')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.locator('.js-start').click();
  await expect.poll(clock).not.toBe(before);
});

test('pausing switches to the pause theme and resuming restores the fight music', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  const track = () => page.evaluate('window.__game.musicTrack()');
  expect(await track()).toBe('combat');
  await page.locator('.js-pause').click();
  expect(await track()).toBe('pause');
  await page.getByRole('button', { name: /resume/i }).click();
  expect(await track()).toBe('combat');
});

test('keyboard: Space starts the fight, then pauses and resumes it; D opens the deck, Esc closes the top window only, Tab stays inside', async ({
  page,
}) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.combat')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.locator('.js-start')).toHaveCount(0);
  // The fight runs once the clock-in card is away.
  await expect(page.locator('.timecard')).toHaveCount(0);
  await page.keyboard.press('Space');
  await expect(page.locator('.modal-back')).toBeVisible();
  expect(await page.evaluate('window.__game.musicTrack()')).toBe('pause');
  await page.keyboard.press('Space');
  await expect(page.locator('.modal-back')).toHaveCount(0);
  expect(await page.evaluate('window.__game.musicTrack()')).toBe('combat');
  await page.keyboard.press('d');
  await expect(page.locator('.modal-back')).toBeVisible();
  await page.locator('.modal .card').first().click();
  await expect(page.locator('.modal-back')).toHaveCount(2);
  for (let i = 0; i < 6; i++) await page.keyboard.press('Tab');
  expect(await page.evaluate(() => !!document.activeElement?.closest('.modal-back:last-child'))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.locator('.modal-back')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(page.locator('.modal-back')).toHaveCount(0);
});

test('pause → main menu keeps the run: Continue restarts the same floor', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await combat(page, 'c.hero.hp -= 10;');
  await page.locator('.js-pause').click();
  await page.getByRole('button', { name: 'Main menu' }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.locator('.title-screen')).toBeVisible();
  await page.getByRole('button', { name: /back to work/i }).click();
  await expect(page.locator('.node.current')).toBeVisible();
  const run = (await page.evaluate('({ floor: window.__game.run.current, hp: window.__game.run.hp, max: window.__game.run.maxHp })')) as {
    floor: number;
    hp: number;
    max: number;
  };
  expect(run.floor).toBe(0);
  expect(run.hp).toBe(run.max);
});

test('a saved run an update can no longer read is dropped, and the time card says so until a new run replaces it', async ({ page }) => {
  const problems = await freshGame(page);
  await page.evaluate(() => localStorage.setItem('cardstone+:run', JSON.stringify({ version: 1, hero: 'warrior', hp: 50 })));
  await page.reload();
  const card = page.locator('.timecard-cta');
  await expect(card).toContainText(/workday filed away by an update/i);
  await expect(card).toContainText(/new run/i);
  await card.click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await expect(page.locator('.node.current')).toBeVisible();
  await page.reload();
  await expect(card).toContainText(/back to work/i);
  expect(problems).toEqual([]);
});

test('tapping the backdrop over the pause button closes the pause menu without reopening it', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  const pause = page.locator('.js-pause');
  await pause.click();
  await expect(page.locator('.modal')).toBeVisible();
  const box = (await pause.boundingBox())!;
  // A real tap where the pause button sits (the backdrop covers it).
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(300);
  await expect(page.locator('.modal')).toHaveCount(0);
});

test('campfire upgrade: tapping selects, the Upgrade button confirms', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await page.evaluate(
    '(() => { const g = window.__game; const n = g.run.nodes.find((x) => x.type === "rest"); g.run.current = n.id; g.run.cleared = false; g.goJourney(); return n.floor; })()',
  );
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await page.getByRole('button', { name: /training/i }).click();
  const upgrade = page.getByRole('button', { name: 'Upgrade', exact: true });
  await expect(upgrade).toBeDisabled();
  // The grid lists only upgradable cards: the starter's upgraded attack and defense are not in it.
  await expect(page.locator('.deck-grid .card.is-up')).toHaveCount(0);
  await page.locator('.deck-grid .card').first().click();
  await expect(page.locator('.deck-grid .card.sel')).toHaveCount(1);
  // Only the selected card is shown upgraded, and there is no Cancel button.
  await expect(page.locator('.deck-grid .card.is-up')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Cancel' })).toHaveCount(0);
  await expect(page.locator('.modal')).toBeVisible();
  await upgrade.click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  const upgraded = (await page.evaluate('window.__game.run.deck.filter((c) => c.up).length')) as number;
  expect(upgraded).toBe(3); // the starter's upgraded attack and defense, plus the new one
});

test('break room with a Wellness Voucher: the nap does not close the room, the training follows', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await page.evaluate(
    '(() => { const g = window.__game; g.run.relics.push("wellnessVoucher"); g.run.hp = 10; const n = g.run.nodes.find((x) => x.type === "rest"); g.run.current = n.id; g.run.cleared = false; g.goJourney(); return n.floor; })()',
  );
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await page.getByRole('button', { name: /nap/i }).click();
  await expect(page.getByRole('button', { name: /nap/i })).toBeDisabled();
  await page.getByRole('button', { name: /training/i }).click();
  await page.locator('.deck-grid .card').first().click();
  await page.getByRole('button', { name: 'Upgrade', exact: true }).click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  expect(((await page.evaluate('window.__game.run.hp')) as number) > 10).toBe(true);
  expect((await page.evaluate('window.__game.run.deck.filter((c) => c.up).length')) as number).toBe(3);
});

/** Turns the run's first fight past the opening into a room of this type (rooms are dealt at random) and returns its floor. */
const roomFloor = (page: Page, type: string): Promise<number> =>
  page.evaluate(
    `(() => { const g = window.__game; const n = g.run.nodes.find((x) => x.type === "fight" && x.floor > 3); n.type = "${type}"; n.enemy = undefined; g.run.current = n.id; g.run.cleared = false; g.goJourney(); return n.floor; })()`,
  ) as Promise<number>;

test('copy room: photocopy costs HP and adds the card, shred removes one', async ({ page }) => {
  await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await roomFloor(page, 'copy');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await expect(page.locator('.room-art')).toBeVisible();
  const deck = (): Promise<number> => page.evaluate('window.__game.run.deck.length') as Promise<number>;
  const before = await deck();
  await page.getByRole('button', { name: /photocopy/i }).click();
  await page.locator('.deck-grid .card').first().click();
  await page.getByRole('button', { name: 'Copy', exact: true }).click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  expect(await deck()).toBe(before + 1);
  // Back in the room (as if revisited): shredding takes one away.
  await page.evaluate('(() => { const g = window.__game; g.run.cleared = false; g.goJourney(); })()');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await page.getByRole('button', { name: /shred/i }).first().click();
  await page.locator('.deck-grid .card').first().click();
  await page.getByRole('button', { name: 'Shred', exact: true }).click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  expect(await deck()).toBe(before);
});

test('tailor: cargo pants add a sleeve slot to the hero sheet and the fight', async ({ page }) => {
  await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await roomFloor(page, 'tailor');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await page.getByRole('button', { name: /cargo pants/i }).click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  expect(await page.evaluate('window.__game.run.relics')).toEqual(['cargoPants']);
  await page.locator('.hero-chip').last().click();
  await expect(page.locator('.hero-sheet .stat.sleeve')).toContainText('2');
  await expect(page.locator('.hero-sheet')).toContainText('Cargo Pants');
});

test('the first run points at the sleeve once, when the player has ignored it for two fights', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await combat(page, 'c.damage("hero", "enemy", 9999, { raw: true }, "hero");');
  await expect(page.getByRole('button', { name: /^swap$/i })).toBeVisible({ timeout: 8000 });
  await page.locator('.skip-btn').click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  // The map's own hint about the Handbook comes first.
  if (await page.locator('.coach').count()) await page.locator('.coach .btn').click();
  await page.evaluate('window.__game.run.sleeveIdle = 2');
  await page.locator('.node.open').first().click();
  await expect(page.locator('.coach')).toContainText('sleeve', { timeout: 8000 });
  await page.locator('.coach .btn').click();
  await expect(page.locator('.coach')).toHaveCount(0);
  expect(await page.evaluate('window.__game.run.sleeveIdle')).toBe(2);
});

test('a mouse pressed on the very corner of a button still clicks it, though the button sinks under it', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  const button = page.getByRole('button', { name: /start shift/i });
  // The screen slides in first: the button must stand still.
  await page.waitForTimeout(800);
  const box = (await button.boundingBox())!;
  await page.mouse.move(box.x + 1, box.y + 1);
  await page.mouse.down();
  await page.mouse.up();
  await expect(page.locator('.journey')).toBeVisible();
});

test('no glyph of a card face touches the sides of the card', async ({ page }) => {
  await freshGame(page);
  await page
    .getByRole('button', { name: /handbook/i })
    .first()
    .click();
  const tabs = page.locator('.tabs').first().getByRole('tab');
  for (let i = 0; i < (await tabs.count()); i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(700);
    const touching = await page.evaluate(() => {
      const out: string[] = [];
      document.querySelectorAll('.comp-grid .card').forEach((c, n) => {
        const face = c.querySelector('.c-face');
        if (!face) return;
        const fr = face.getBoundingClientRect();
        face.querySelectorAll('.gl').forEach((g) => {
          const r = g.getBoundingClientRect();
          if (!r.width) return;
          const left = r.left - fr.left;
          const right = fr.right - r.right;
          if (Math.min(left, right) < fr.width * 0.04) out.push(`card ${n}: ${Math.min(left, right).toFixed(1)}px of ${fr.width.toFixed(0)}`);
        });
      });
      return out;
    });
    expect(touching, `tab ${i}`).toEqual([]);
  }
});

test('a card pressed on its left edge in a deck pick is still selected, though it sinks under the mouse', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await page.evaluate(
    '(() => { const g = window.__game; const n = g.run.nodes.find((x) => x.type === "rest"); g.run.current = n.id; g.run.cleared = false; g.goJourney(); return n.floor; })()',
  );
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await page.getByRole('button', { name: /training/i }).click();
  // The deck's cards are dealt in first: they must stand still.
  await page.waitForTimeout(800);
  const box = (await page.locator('.deck-grid .card').first().boundingBox())!;
  await page.mouse.move(box.x + 1, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.up();
  await expect(page.locator('.deck-grid .card.sel')).toHaveCount(1);
});

test('a tap on the way into a fight skips the door', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  const door = page.locator('.office-door');
  await expect(door).toBeVisible();
  await door.click({ position: { x: 100, y: 300 } });
  await expect(door).toHaveCount(0, { timeout: 500 });
  await expect(page.locator('.js-start')).toBeVisible();
});

test('a hostile move shows its charge, then a big count over the enemy for the last seconds', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await combat(page, 'c.enemy.move = c.foe.main; c.hero.block = 0; c.enemy.timer = c.enemy.move.windup * 0.7;');
  await expect(page.locator('.enemy-art.charging')).toBeVisible();
  await expect(page.locator('.enemy-wrap .count')).toBeHidden();
  await combat(page, 'c.enemy.timer = c.enemy.move.windup - 2.5;');
  await expect(page.locator('.enemy-wrap .count')).toHaveText(/^[23]$/);
  await combat(page, 'c.enemy.move = c.foe.main; c.enemy.timer = 0;');
  await expect(page.locator('.enemy-art.charging')).toHaveCount(0);
});

test('debug menus: the fight menu kills the enemy, the map menu opens rooms and rewards and keeps the progress', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await page.locator('.combat .debug-fab').click();
  // The adaptive difficulty is invisible in play, and shown here: the state and the levels it gives the enemies.
  await expect(page.locator('.debug-info')).toContainText('Adaptive difficulty');
  await expect(page.locator('.debug-info')).toContainText('Enemy HP');
  await page.getByRole('button', { name: 'Restore my HP' }).click();
  // Block 50 for the hero, and the enemy drops the move it was charging.
  await page.locator('.combat .debug-fab').click();
  await page.getByRole('button', { name: 'Give me 50 Block' }).click();
  expect(await combat(page, 'return c.hero.block;')).toBeGreaterThanOrEqual(50);
  await combat(page, 'c.enemy.timer = 2;');
  // The pace sliders act on the running fight: a slower mana regen and belt, and back to the hero's own.
  const own = (await combat(page, 'return c.heroDef.regen;')) as number;
  const belt = (await combat(page, 'return c.beltRate();')) as number;
  await page.locator('.combat .debug-fab').click();
  await page.getByLabel('Mana regen (s)').fill('2');
  await page.getByLabel('Belt speed').fill('0.5');
  expect(await combat(page, 'return c.hero.regen;')).toBe(2);
  expect(await combat(page, 'return c.beltRate();')).toBeCloseTo(belt * 0.5, 5);
  await page.getByRole('button', { name: 'Reset pace' }).click();
  expect(await combat(page, 'return c.hero.regen;')).toBe(own);
  expect(await combat(page, 'return c.beltRate();')).toBeCloseTo(belt, 5);
  await page.getByRole('button', { name: 'Close' }).click();
  await page.locator('.combat .debug-fab').click();
  await page.getByRole('button', { name: 'Skip enemy move' }).click();
  expect(await combat(page, 'return c.enemy.timer < 1;')).toBe(true);
  await page.locator('.combat .debug-fab').click();
  await page.getByRole('button', { name: 'Kill enemy' }).click();
  await expect(page.getByRole('button', { name: /^swap$/i })).toBeVisible({ timeout: 8000 });
  await page.locator('.skip-btn').click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  // Rooms from the map menu leave the current room's state alone.
  await page.evaluate('window.__game.run.hp = 30');
  await page.locator('.journey .debug-fab').click();
  await page.getByRole('button', { name: 'Break Room' }).click();
  await expect(page.getByRole('button', { name: /nap/i })).toBeVisible();
  await page.getByRole('button', { name: /nap/i }).click();
  await expect(page.locator('.node.open').first()).toBeVisible({ timeout: 6000 });
  expect(await page.evaluate('window.__game.run.cleared')).toBe(true);
  // Skipping to the next act lands on its map, rested, and can be repeated.
  const map = page.locator('.journey:not(.leaving)');
  for (const act of ['2', '3']) {
    await page.evaluate('window.__game.run.hp = 30');
    await map.locator('.debug-fab').click();
    await page.getByRole('button', { name: 'Skip to next act' }).click();
    await expect(map).toHaveAttribute('data-act', act);
    expect(await page.evaluate('window.__game.run.hp === window.__game.run.maxHp')).toBe(true);
    await page.locator('.act-intro').click();
    await expect(page.locator('.act-intro')).toBeHidden();
    // The boss just fell: no road is lit from it across the new act's map.
    await expect(page.locator('.path .step.lamp')).toHaveCount(0);
  }
  await map.locator('.debug-fab').click();
  await expect(page.locator('.debug-info')).toContainText('Enemy damage');
  await expect(page.getByRole('button', { name: 'Skip to next act' })).toBeHidden();
});

test('coming back from the background while paused keeps the pause → fight music hand-off', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await page.locator('.js-pause').click();
  // The dev server serves source modules: load the music module in the page (a variable keeps tsc out of it).
  await page.evaluate(async (url) => {
    const m = await import(url);
    m.suspendMusic(true);
    m.suspendMusic(false);
  }, '/src/audio/music.ts');
  expect(await page.evaluate('window.__game.musicTrack()')).toBe('pause');
  await page.getByRole('button', { name: /resume/i }).click();
  expect(await page.evaluate('window.__game.musicTrack()')).toBe('combat');
});

test('map: where the road splits, the player picks one of the two lanes and enters it', async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  // The end of the very first run's shared road (floor 3): two lanes ahead.
  await page.evaluate(
    '(() => { const g = window.__game; const n = g.run.nodes.find((x) => x.act === 1 && x.floor === 3); g.run.current = n.id; g.run.path = [0, 1, 2]; g.run.cleared = true; g.goJourney(); })()',
  );
  const enter = page.locator('.journey:not(.leaving)').getByRole('button', { name: /choose your path/i });
  await expect(enter).toBeDisabled();
  await page.locator('.journey:not(.leaving) .node.open .dot').last().click();
  await page
    .locator('.journey:not(.leaving)')
    .getByRole('button', { name: /enter floor 4/i })
    .click();
  // The pawn walks to the room first.
  await expect.poll(() => page.evaluate('window.__game.run.path.length')).toBe(4);
  const at = (await page.evaluate('({ floor: window.__game.run.nodes[window.__game.run.current].floor, path: window.__game.run.path.length })')) as {
    floor: number;
    path: number;
  };
  expect(at).toEqual({ floor: 4, path: 4 });
  expect(problems).toEqual([]);
});

test('map: holding a node explains it, even one out of reach, without picking it', async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  // The new shift's map opens on the boss and glides down to the first room: wait until it has settled.
  await expect(page.locator('.act-intro')).toHaveCount(0, { timeout: 15_000 });
  await expect(page.locator('.scroll.gliding')).toHaveCount(0);
  const boss = page.locator('.node.boss .dot');
  await boss.scrollIntoViewIfNeeded();
  await boss.hover();
  await page.mouse.down();
  await page.waitForTimeout(500);
  await page.mouse.up();
  await expect(page.locator('.modal')).toContainText('Boss');
  await expect(page.locator('.node.boss')).not.toHaveClass(/current/);
  expect(problems).toEqual([]);
});

test('map: rooms far ahead are lost in fog', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await expect(page.locator('.journey:not(.leaving) .node.fog').first()).toBeVisible();
  expect(problems).toEqual([]);
});

test('closing the pause menu keeps the fight paused while another window is still open', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  // Hold the ability: its info sheet pauses the fight.
  const ability = page.locator('.js-ability');
  await ability.dispatchEvent('pointerdown');
  await page.waitForTimeout(500);
  await ability.dispatchEvent('pointerup');
  await expect(page.locator('.modal .info')).toBeVisible();
  // The app goes to the background: the pause menu opens on top.
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.getByRole('button', { name: /resume/i }).click();
  const clock = () => page.evaluate('window.__combat.time');
  const before = await clock();
  await page.waitForTimeout(400);
  expect(await clock()).toBe(before);
});

test('on a computer the fight pauses when another window takes the focus', async ({ page }) => {
  const problems = await freshGame(page);
  await startFight(page);
  await expect(page.locator('.modal-back')).toHaveCount(0);
  await page.evaluate(() => {
    document.hasFocus = () => false;
    window.dispatchEvent(new Event('blur'));
  });
  await expect(page.getByRole('button', { name: /resume/i })).toBeVisible();
  expect(problems).toEqual([]);
});

test('heroes 2 to 4 start locked: padlock, how to unlock, no start', async ({ page }) => {
  const problems = await freshGame(page, { locked: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await expect(page.locator('.hero-slide.locked')).toHaveCount(3);
  await page.locator('.hero-arrow.next').click();
  await expect(page.locator('.hero-select')).toHaveAttribute('data-hero', 'mage');
  await expect(page.locator('.hero-slide.current .hero-unlock')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Locked' })).toBeDisabled();
  // The Locked button and the silhouette do what the padlock does: rattle its chains.
  const lock = page.locator('.hero-slide.current .hero-lock');
  await page.getByRole('button', { name: 'Locked' }).click({ force: true });
  await expect(lock).toHaveClass(/rattle/);
  await expect(lock).not.toHaveClass(/rattle/);
  await page.locator('.hero-slide.current .hero-sprite').click({ position: { x: 10, y: 10 } });
  await expect(lock).toHaveClass(/rattle/);
  expect(problems).toEqual([]);
});

test('skipping a reward adds max HP', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await combat(page, "c.damage('hero', 'enemy', 999, { raw: true }, 'hero');");
  await expect(page.locator('.reward')).toBeVisible({ timeout: 5000 });
  const max = (await page.evaluate('window.__game.run.maxHp')) as number;
  await page.locator('.skip-btn').click();
  await expect(page.locator('.journey')).toBeVisible();
  expect(await page.evaluate('window.__game.run.maxHp')).toBe(max + CONFIG.skipMaxHp);
});

test('closing the game on the reward screen keeps the same offers for Continue, and taking one clears them', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await combat(page, "c.damage('hero', 'enemy', 999, { raw: true }, 'hero');");
  await expect(page.locator('.reward')).toBeVisible({ timeout: 5000 });
  const offers = (): Promise<unknown> => page.evaluate('JSON.stringify(window.__game.run.reward)');
  const before = await offers();
  expect(before).toBeDefined();
  await page.reload();
  await page.getByRole('button', { name: /back to work/i }).click();
  await expect(page.locator('.reward')).toBeVisible();
  expect(await offers()).toBe(before);
  await page.locator('.skip-btn').click();
  await expect(page.locator('.journey')).toBeVisible();
  expect(await offers()).toBeUndefined();
});

test('debug menus are off by default, the switch appears turned on after 4 taps on the version', async ({ page }) => {
  await freshGame(page, { debug: false });
  await expect(page.locator('.debug-fab')).toBeHidden();
  await page.getByRole('button', { name: /settings/i }).click();
  const sw = page.getByRole('switch', { name: 'Debug menus' });
  await expect(sw).toBeHidden();
  for (let i = 0; i < 3; i++) await page.locator('.version').click();
  await expect(sw).toBeHidden();
  await page.locator('.version').click();
  await expect(sw).toBeVisible();
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('.debug-fab')).toBeVisible();
});

test('calling in sick needs a long press on the confirm button', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await page.locator('.js-pause').click();
  await page.getByRole('button', { name: 'Call in sick' }).click();
  const confirm = page.getByRole('button', { name: 'Hold to confirm' });
  await confirm.click();
  await expect(page.locator('.combat')).toBeVisible();
  const box = (await confirm.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(300);
  await page.mouse.up();
  await expect(page.locator('.combat')).toBeVisible();
  await page.mouse.down();
  await expect(page.locator('.combat')).toBeHidden();
});

test('debug button: pick a hero and an enemy, the fight starts against it', async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-fight .seg button').nth(1).click();
  await page.locator('.debug-tabs button').last().click();
  const foe = page.locator('.debug-foe').last();
  const enemy = await foe.getAttribute('data-enemy');
  await foe.click();
  await expect(page.locator('.combat')).toBeVisible();
  const picked = await page.evaluate('({ hero: window.__game.run.hero, enemy: window.__combat.enemy.def.id })');
  expect(picked).toEqual({ hero: 'mage', enemy });
  expect(problems).toEqual([]);
});

test("the Boss's Son's weak spot: a touch on the target makes your next attack critical", async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="bossSon"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  const spot = page.locator('.weak-spot.on');
  await expect(spot).toBeVisible({ timeout: 15000 });
  const box = (await spot.boundingBox())!;
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await expect(spot).toBeHidden();
  expect(await combat(page, "return c.has('hero', 'crit');")).toBe(true);
  expect(problems).toEqual([]);
});

test('Mr. Roboto: dragging it over the belt knocks the other cards off and grows it, letting go plays it on the spot', async ({ page }) => {
  const problems = await freshGame(page);
  await startFight(page);
  const uid = (await combat(
    page,
    "c.hero.mana = c.hero.maxMana = 10; c.addTempCard('mrRoboto', 'belt'); return c.belt[c.belt.length - 1].card.uid;",
  )) as number;
  // The first time it rides in, a coach mark explains it.
  await page.getByRole('button', { name: 'Got it!' }).click();
  const card = page.locator(`.belt-cards .card[data-uid="${uid}"]`);
  await expect(card).toBeVisible();
  const box = (await card.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  // Press this very card (another one may ride over it), then drag it over the other cards with the mouse.
  await card.dispatchEvent('pointerdown', { pointerId: 1, clientX: x, clientY: y });
  await page.mouse.move(x, y);
  const others = page.locator(`.belt-cards .card:not(.fall-out):not([data-uid="${uid}"])`);
  const before = await others.count();
  expect(before).toBeGreaterThan(0);
  for (let i = 0; i < 3; i++) {
    const b = await others.first().boundingBox();
    if (!b) break;
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 });
  }
  expect(((await combat(page, `return c.belt.find((b) => b.card.uid === ${uid})?.card.bonus ?? 0;`)) as number) > 0).toBe(true);
  expect(await others.count()).toBeLessThan(before);
  const hp = (await combat(page, 'return c.enemy.hp;')) as number;
  await page.mouse.move(x, y, { steps: 6 });
  await page.locator('.combat').dispatchEvent('pointerup', { pointerId: 1, clientX: x, clientY: y });
  await expect.poll(() => combat(page, 'return c.enemy.hp;')).toBeLessThan(hp - 3);
  expect(problems).toEqual([]);
});

test("the Sick Coworker's virus shows on the cards it infects and goes away when they are played", async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="sickCoworker"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await combat(page, 'c.infectCards(1);');
  await expect(page.locator('.belt-cards .card.sick')).toHaveCount(1);
  // It spreads along the belt by itself.
  await expect(async () => expect(await page.locator('.belt-cards .card.sick').count()).toBeGreaterThan(1)).toPass({ timeout: 12000 });
  await page.waitForTimeout(800);
  const uid = (await combat(
    page,
    'c.hero.mana = c.hero.maxMana = 10; const b = c.belt.find((x) => x.card.virus); c.playCard(b.card.uid); return b.card.uid;',
  )) as number;
  expect(await combat(page, `return c.discard.concat(c.exhaust).find((x) => x.uid === ${uid})?.virus ?? null;`)).toBeNull();
  expect(problems).toEqual([]);
});

test("the Night Janitor's rust spots slow the belt, and only dragging the mop over a spot scrubs it off", async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="nightJanitor"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await combat(page, 'c.rustSpots.push({ id: 100, x: 0.5, y: 0.5, grime: 1 }, { id: 101, x: 0.15, y: 0.5, grime: 1 });');
  await expect(page.locator('.belt-rust i')).toHaveCount(2);
  const mop = page.locator('.mop.on');
  await expect(mop).toBeVisible();
  await expect(mop).not.toHaveClass(/alarm/);
  // Three quarters of the rust it takes to stop the belt: the mop shakes and blinks.
  await combat(page, 'for (let i = 0; i < 15; i++) c.rustSpots.push({ id: 200 + i, x: 0.5, y: 0.5, grime: 1 });');
  await expect(mop).toHaveClass(/alarm/);
  await combat(page, 'c.rustSpots.splice(2);');
  await expect(mop).not.toHaveClass(/alarm/);
  // The stage settles after the fight's intro: measure once it has.
  await page.waitForTimeout(1500);
  const m = (await mop.boundingBox())!;
  const spot = (await page.locator('.belt-rust i[data-id="100"]').boundingBox())!;
  const x = spot.x + spot.width / 2;
  const y = spot.y + spot.height / 2;
  await mop.dispatchEvent('pointerdown', { pointerId: 1, clientX: m.x + m.width * 0.3, clientY: m.y + m.height * 0.85 });
  // The mop's head follows the finger.
  await page.mouse.move(x, y, { steps: 10 });
  const head = (await mop.boundingBox())!;
  expect(Math.abs(head.x + head.width * 0.3 - x)).toBeLessThan(2);
  expect(Math.abs(head.y + head.height * 0.85 - y)).toBeLessThan(2);
  // Another finger can play a card meanwhile without dropping the mop.
  const cardUid = (await combat(page, 'c.hero.mana = c.hero.maxMana = 10; return c.belt[0].card.uid;')) as number;
  await page.locator(`.belt-cards .card[data-uid="${cardUid}"]`).dispatchEvent('pointerdown', { pointerId: 2, clientX: 5, clientY: 5 });
  await page.locator('.combat').dispatchEvent('pointerup', { pointerId: 2, clientX: 5, clientY: 5 });
  await expect(page.locator('.mop.dragging')).toHaveCount(1);
  // Scrubbing back and forth over the spot takes it off; the other one, never touched, stays.
  for (let i = 0; i < 6; i++) {
    await page.mouse.move(x - 12, y, { steps: 4 });
    await page.mouse.move(x + 12, y, { steps: 4 });
  }
  await page.locator('.combat').dispatchEvent('pointerup', { pointerId: 1 });
  expect(await combat(page, 'return c.rustSpots.map((s) => s.id).filter((id) => id >= 100);')).toEqual([101]);
  expect(problems).toEqual([]);
});

test("the Nerd's update window covers the belt: Postpone sends it away for a few seconds, Update runs a progress bar and then patches him", async ({
  page,
}) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="theNerd"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  // Nobody tells you about it: no status chip, and no trait line before the fight.
  await expect(page.locator('.foe-traits')).toHaveCount(0);
  const popup = page.locator('.update-popup.on');
  await expect(popup).toBeVisible({ timeout: 15000 });
  await expect(page.locator('.js-estatus .status', { hasText: /update/i })).toHaveCount(0);
  expect(await page.locator('.js-estatus .status').count()).toBe(
    await combat(page, "return Object.keys(c.enemy.statuses).filter((id) => id !== 'updateNeeded').length;"),
  );
  // It covers the belt, but for a margin that leaves its edges (and the running stream) in view.
  const belt = (await page.locator('.belt').boundingBox())!;
  const win = (await popup.boundingBox())!;
  expect(win.width).toBeGreaterThanOrEqual(belt.width - 17);
  expect(win.height).toBeGreaterThanOrEqual(belt.height - 11);
  // The buttons wake up a moment after the window shows.
  await expect(page.locator('.js-postpone')).toBeEnabled();
  await page.locator('.js-postpone').tap();
  await expect(popup).toBeHidden();
  // It's back within a few seconds; this time, update.
  await expect(popup).toBeVisible({ timeout: 6000 });
  await expect(page.locator('.js-update')).toBeEnabled();
  await page.locator('.js-update').tap();
  await expect(page.locator('.update-popup.installing')).toBeVisible();
  await expect(page.locator('.up-pct')).toHaveText(/^\d+%$/);
  // Past 90% the decimals show.
  await combat(page, 'c.popup.t = 6.5;');
  await expect(page.locator('.up-pct')).toHaveText(/^\d+\.\d{2}%$/);
  await combat(page, 'c.popup.t = 11.95;');
  await expect(popup).toBeHidden();
  expect(await combat(page, 'return c.enemy.statuses.strength?.v ?? 0;')).toBeGreaterThanOrEqual(1);
  expect(problems).toEqual([]);
});

test("the Boss's coffee: a chore window covers the belt and the sleeve; key in the code, pay, prepare, and the move is off", async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="slavesCeo"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0;')).toBe(true);
  // Hurry the boss to its coffee move.
  await combat(page, 'while (!c.enemy.move.task) c.skipEnemyMove();');
  const win = page.locator('.task-window.on');
  await expect(win).toBeVisible();
  // (it stamps in: measure once it has settled)
  await page.waitForTimeout(400);
  // It covers the belt and the sleeve; the enemy's move bar and the ability stay in view (the ability above the window).
  const box = (await win.boundingBox())!;
  for (const sel of ['.belt', '.js-sleeve']) {
    const b = (await page.locator(sel).boundingBox())!;
    expect(b.y).toBeGreaterThanOrEqual(box.y - 1);
    expect(b.y + b.height).toBeLessThanOrEqual(box.y + box.height + 1);
  }
  const threat = (await page.locator('.threat').boundingBox())!;
  expect(threat.y + threat.height).toBeLessThanOrEqual(box.y + 1);
  const ability = (await page.locator('.js-ability').boundingBox())!;
  expect(
    await page.evaluate(
      ([x, y]) => document.elementFromPoint(x, y)?.closest('.js-ability') !== null,
      [ability.x + ability.width / 2, ability.y + ability.height / 2],
    ),
  ).toBe(true);
  // The Boss's note says what he wants.
  await expect(page.locator('.tk-drink')).not.toBeEmpty();
  // Step 1: the code. A wrong key costs seconds off the countdown.
  await expect(page.locator('.tk-pad')).toBeVisible();
  const code = (await combat(page, 'return c.chore.code;')) as number[];
  const wrong = (code[0] % 9) + 1;
  const timer = (await combat(page, 'return c.enemy.timer;')) as number;
  await page
    .locator('.tk-key')
    .nth(wrong - 1)
    .tap();
  expect(await combat(page, 'return c.chore.errors;')).toBe(1);
  // The window shakes and flashes but never goes away (no opacity dip).
  await page.waitForTimeout(80);
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.task-window')!).opacity)).toBe('1');
  expect(((await combat(page, 'return c.enemy.timer;')) as number) - timer).toBeGreaterThan(1.5);
  for (const n of code)
    await page
      .locator('.tk-key')
      .nth(n - 1)
      .tap();
  // Step 2: coins. One goes in by a drag, the rest by taps.
  await expect(page.locator('.tk-purse')).toBeVisible();
  const nextCoin = (): Promise<number | null> =>
    combat(page, "const t = c.chore; return t.phase === 'coins' ? (t.coins.find((x) => !x.used && t.fits(x))?.id ?? null) : null;") as Promise<
      number | null
    >;
  const first = (await nextCoin())!;
  const coin = (await page.locator('.tk-coin').nth(first).boundingBox())!;
  const slot = (await page.locator('.tk-slot').boundingBox())!;
  await page.mouse.move(coin.x + coin.width / 2, coin.y + coin.height / 2);
  await page.mouse.down();
  await page.mouse.move(slot.x + slot.width / 2, slot.y + slot.height / 2, { steps: 6 });
  await page.mouse.up();
  expect(await combat(page, 'return c.chore.paid > 0;')).toBe(true);
  for (let id = await nextCoin(); id !== null; id = await nextCoin()) await page.locator('.tk-coin').nth(id).tap();
  // Step 3: the cup goes under the spout by a drag, the fork and the spoon before the cup bounce, then the spoon by a tap.
  await expect(page.locator('.tk-item[data-item="cup"]')).toBeVisible();
  const errors = (await combat(page, 'return c.chore.errors;')) as number;
  await page.locator('.tk-item[data-item="fork"]').tap();
  await page.locator('.tk-item[data-item="spoon"]').tap();
  expect(await combat(page, 'return c.chore.errors;')).toBe(errors + 2);
  const cupBox = (await page.locator('.tk-item[data-item="cup"]').boundingBox())!;
  const spotBox = (await page.locator('.tk-spot').boundingBox())!;
  await page.mouse.move(cupBox.x + cupBox.width / 2, cupBox.y + cupBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(spotBox.x + spotBox.width / 2, spotBox.y + spotBox.height / 2, { steps: 6 });
  await page.mouse.up();
  await page.locator('.tk-item[data-item="spoon"]').tap();
  // Step 4: the sugar, start.
  await expect(page.locator('.tk-dial')).toBeVisible();
  const sugar = (await combat(page, 'return c.chore.sugar;')) as number;
  for (let i = 0; i < sugar; i++) await page.locator('.tk-step-btn').last().tap();
  await page.locator('.tk-start').tap();
  await expect(page.locator('.tk-brew')).toBeVisible();
  // The pour takes a while; the served cup is celebrated, then the window leaves and the move with it.
  await expect(page.locator('.task-window.served')).toBeVisible({ timeout: 10000 });
  await expect(win).toBeHidden({ timeout: 12000 });
  expect(await combat(page, "return c.has('enemy', 'stun');")).toBe(true);
  expect(await combat(page, 'return c.hero.hp === c.hero.maxHp;')).toBe(true);
  expect(problems).toEqual([]);
});

test('the Board: a head lost at each third of its HP changes the belt, and the audit is a shell game with covered cards', async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="theBoard"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0;')).toBe(true);
  const rows = (): Promise<string> => page.locator('.belt').evaluate((el) => (el as HTMLElement).style.getPropertyValue('--rows'));
  // Phase 1: three rows. A third of its HP later it loses a head, and the belt is back to two rows.
  expect(await rows()).toBe('3');
  const face = (): Promise<string> => page.locator('.enemy-art .riso').evaluate((el) => el.outerHTML);
  const first = await face();
  await combat(page, "c.enemy.block = 0; c.damage('hero', 'enemy', c.enemy.hp - 200, { raw: true }, 'hero');");
  await expect.poll(rows).toBe('2');
  expect(await face()).not.toBe(first);
  // Phase 3: the audit covers the belt with three covered cards; the right one ends it.
  await combat(page, "c.enemy.block = 0; c.damage('hero', 'enemy', c.enemy.hp - 100, { raw: true }, 'hero');");
  await combat(page, 'while (!c.enemy.move.task) c.skipEnemyMove();');
  const win = page.locator('.shell-window.on');
  await expect(win).toBeVisible();
  await expect(page.locator('.sh-card')).toHaveCount(3);
  await expect.poll(() => combat(page, "return c.chore.phase === 'pick';"), { timeout: 15000 }).toBe(true);
  const prize = (await combat(page, 'return c.chore.prize;')) as number;
  await page
    .locator('.sh-card')
    .nth((prize + 1) % 3)
    .tap();
  await expect(page.locator('.shell-window.jolt, .shell-window.on')).toBeVisible();
  expect(await combat(page, 'return c.chore.errors;')).toBe(1);
  await expect.poll(() => combat(page, "return c.chore.phase === 'pick';"), { timeout: 15000 }).toBe(true);
  const right = (await combat(page, 'return c.chore.prize;')) as number;
  await page.locator('.sh-card').nth(right).tap();
  await expect(page.locator('.shell-window.served')).toBeVisible();
  await expect(win).toBeHidden({ timeout: 12000 });
  expect(await combat(page, "return c.has('enemy', 'stun');")).toBe(true);
  expect(problems).toEqual([]);
});

test('after the first run the home points at the handbook, once', async ({ page }) => {
  const problems = await freshGame(page);
  const hint = page.locator('.handbook-hint');
  await expect(hint).toBeHidden();
  await page.evaluate(() => {
    const meta = JSON.parse(localStorage.getItem('cardstone+:meta') ?? '{}');
    meta.history = [
      {
        hero: 'warrior',
        result: 'lose',
        act: 1,
        floor: 2,
        kills: 1,
        cards: 5,
        pay: 10,
        elites: 0,
        damageTaken: 9,
        memos: 0,
        deck: [{ id: 'punch', up: false }],
        relics: [],
        time: 30,
        begged: false,
        at: Date.now(),
      },
    ];
    localStorage.setItem('cardstone+:meta', JSON.stringify(meta));
  });
  await page.reload();
  await expect(hint).toBeVisible();
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  await page.reload();
  await expect(hint).toBeHidden();
  expect(problems).toEqual([]);
});

test('handbook history: tapping a run opens its payslip, stationery and deck', async ({ page }) => {
  const problems = await freshGame(page);
  await page.evaluate(() => {
    const meta = JSON.parse(localStorage.getItem('cardstone+:meta') ?? '{}');
    const deck = [...Array(3).fill({ id: 'punch', up: false }), { id: 'bobTheBuilder', up: true }];
    meta.history = [
      {
        hero: 'warrior',
        result: 'win',
        act: 2,
        floor: 9,
        kills: 7,
        cards: 80,
        pay: 300,
        elites: 1,
        damageTaken: 40,
        memos: 0,
        deck,
        relics: ['stressBall'],
        time: 300,
        begged: false,
        at: Date.now(),
      },
    ];
    localStorage.setItem('cardstone+:meta', JSON.stringify(meta));
  });
  await page.reload();
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  await page.getByRole('tab', { name: /history/i }).click();
  await page.locator('.run-log').first().click();
  await expect(page.locator('.run-detail .payslip')).toBeVisible();
  await expect(page.locator('.run-detail .act-btn')).toBeVisible();
  await expect(page.locator('.run-detail .hero-feature')).toHaveCount(1);
  await expect(page.locator('.run-detail .deck-grid .card')).toHaveCount(2);
  expect(problems).toEqual([]);
});

test('debug: Unlock all hires every hero and reveals every card and enemy in the handbook', async ({ page }) => {
  await freshGame(page, { locked: true });
  await page.getByRole('button', { name: /debug/i }).click();
  await page.getByRole('button', { name: /unlock all/i }).click();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  await expect(page.locator('.card.undiscovered')).toHaveCount(0);
  await page.getByRole('tab', { name: /enemies/i }).click();
  await expect(page.locator('.foe h3', { hasText: '????' })).toHaveCount(0);
  await page.getByRole('button', { name: /back/i }).click();
  await expect(page.locator('.timecard-cta')).toHaveCount(1);
  await page.getByRole('button', { name: /new run/i }).click();
  await expect(page.locator('.hero-dot.locked')).toHaveCount(0);
});

test('handbook: the ? button explains how to read a card', async ({ page }) => {
  await freshGame(page);
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  await page.getByRole('button', { name: /how to read a card/i }).click();
  await expect(page.locator('.anatomy .spot')).toHaveCount(6);
});

test('after the Act 1 boss the map turns to Act 2', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.evaluate(
    '(() => { const g = window.__game; const boss = g.run.nodes.find((n) => n.type === "boss" && n.act === 1); g.run.current = boss.id; g.run.path.push(boss.id); g.run.cleared = true; g.goJourney(); })()',
  );
  await expect(page.locator('.journey:not(.leaving) .act-banner .h1')).toHaveText(/act 2/i);
  await expect(page.locator('.journey:not(.leaving) .node.open')).toHaveCount(1);
  await page
    .locator('.journey:not(.leaving)')
    .getByRole('button', { name: /enter floor 1/i })
    .click();
  await expect(page.locator('.combat')).toBeVisible();
  expect(await page.evaluate('window.__combat.enemy.def.act')).toBe(2);
  expect(problems).toEqual([]);
});

test('after the Act 2 boss the map turns to Act 3, the night shift, and its clock runs past midnight', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.evaluate(
    '(() => { const g = window.__game; const boss = g.run.nodes.find((n) => n.type === "boss" && n.act === 2); g.run.current = boss.id; g.run.path.push(boss.id); g.run.cleared = true; g.goJourney(); })()',
  );
  await expect(page.locator('.journey:not(.leaving) .act-banner .h1')).toHaveText(/act 3/i);
  await expect(page.locator('.journey:not(.leaving) .act-banner .sub')).toHaveText(/night shift/i);
  await page
    .locator('.journey:not(.leaving)')
    .getByRole('button', { name: /enter floor 1/i })
    .click();
  await expect(page.locator('.combat')).toBeVisible();
  expect(await page.evaluate('window.__combat.enemy.def.act')).toBe(3);
  expect(problems).toEqual([]);
});

test('tapping the hero portrait in a fight shows the deck in play and pauses', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await page.locator('.hero-portrait').click();
  // The warrior's 20-card deck, identical copies grouped (the upgraded Punch and Hard Hat and the Innate Coffee stand apart).
  await expect(page.locator('.modal h2')).toContainText('20');
  await expect(page.locator('.modal .deck-grid .card')).toHaveCount(9);
  const clock = () => page.evaluate('window.__combat.time');
  const before = await clock();
  await page.waitForTimeout(300);
  expect(await clock()).toBe(before);
});

test('once signed, the contract is never shown again: the game opens on the title', async ({ page }) => {
  await freshGame(page);
  await page.reload();
  await expect(page.locator('.title-screen')).toBeVisible();
  await expect(page.locator('.splash')).toHaveCount(0);
});

test('signing the contract leads to the studio card, then to the title', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('cardstone+:settings', JSON.stringify({ localeChosen: true }));
  });
  await page.reload();
  await signAndStart(page);
  await expect(page.locator('.studio')).toBeVisible();
  await expect(page.locator('.title-screen')).toBeVisible({ timeout: 5000 });
});

test('reset progress wipes saves after a confirmation', async ({ page }) => {
  await freshGame(page);
  page.on('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /debug/i }).click();
  await page.getByRole('button', { name: /reset progress/i }).click();
  await page.getByRole('button', { name: 'Confirm' }).click();
  // Everything is gone, the language too: the first launch starts over.
  await expect(page.locator('.language')).toBeVisible();
  expect(await page.evaluate("Object.keys(localStorage).filter((k) => k.startsWith('cardstone+:')).length")).toBe(0);
});

test('tapping the version in Settings, or pressing it shorter than the hold, does nothing', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /settings/i }).click();
  const version = page.locator('.modal .version');
  await version.tap();
  await version.hover();
  await page.mouse.down();
  await page.waitForTimeout(600);
  await page.mouse.up();
  await page.waitForTimeout(600);
  await expect(page.locator('.modal')).toHaveCount(1);
  await expect(page.getByText(/erase everything/i)).toBeHidden();
});

test('the version and the credits show in Settings from the home screen only', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /settings/i }).click();
  await expect(page.locator('.modal .version')).toBeVisible();
  // So do the credits: they open in a window of their own.
  await page.getByRole('button', { name: 'Credits' }).click();
  await expect(
    page
      .locator('.modal h2, .modal .modal-title')
      .filter({ hasText: /credits/i })
      .first(),
  ).toBeVisible();
  await expect(page.locator('.modal .howto-item')).toHaveCount(4);
  // The soundtrack player opens in a tab of its own, and the credits stay.
  const [tab] = await Promise.all([page.waitForEvent('popup'), page.getByRole('button', { name: /soundtrack/i }).click()]);
  await expect(tab).toHaveURL(/music\.html/);
  await tab.close();
  await expect(page.locator('.modal .howto-item')).toHaveCount(4);
  await page.getByRole('button', { name: 'Close' }).click();
  // The map's settings (the run is on the journey once the hero is picked) and the pause menu's have none.
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.getByRole('button', { name: /settings/i }).click();
  await expect(page.locator('.modal .setting').first()).toBeVisible();
  await expect(page.locator('.modal .version')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Credits' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await page.locator('.js-pause').click();
  await page.getByRole('dialog').getByRole('button', { name: 'Settings' }).click();
  await expect(page.locator('.modal .setting').first()).toBeVisible();
  await expect(page.locator('.modal .version')).toHaveCount(0);
});

test('holding the version in Settings opens the reset confirmation', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /settings/i }).click();
  await page.locator('.modal .version').hover();
  await page.mouse.down();
  await page.waitForTimeout(1200);
  await page.mouse.up();
  await expect(page.getByText(/erase everything/i)).toBeVisible();
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.locator('.language')).toBeVisible();
});

test('handbook: enemies not met yet are silhouettes with no move pattern', async ({ page }) => {
  await freshGame(page);
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  await page.getByRole('tab', { name: /enemies/i }).click();
  await expect(page.locator('.foe.undiscovered').first()).toBeVisible();
  await expect(page.locator('.foe.undiscovered .move, .foe.undiscovered [data-status]')).toHaveCount(0);
});

test('handbook: pressing a status in a move pattern explains it', async ({ page }) => {
  await freshGame(page, { met: ENEMY_LIST.map((e) => e.id) });
  await page
    .locator('.menu')
    .getByRole('button', { name: /handbook/i })
    .click();
  await page.getByRole('tab', { name: /enemies/i }).click();
  await page.locator('.foe [data-status]').first().click();
  await expect(page.locator('.modal .info')).toBeVisible();
});

test('the very first fight opens on a tour of the board, one step at a time, before Clock in', async ({ page }) => {
  const problems = await freshGame(page, { tutorial: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.coach-count')).toHaveText('1/5');
  // Clock in is out of reach until the tour's last step (pressed earlier it would break the tour).
  await expect(page.locator('.js-start')).toBeHidden();
  await page.keyboard.press('Space');
  await expect(page.locator('.coach-count')).toHaveText('1/5');
  // The hint about holding things is written under Clock in only on this first fight.
  await expect(page.locator('.start-btn small')).toHaveCount(1);
  for (let i = 0; i < 4; i++) await page.locator('.coach .btn').click();
  await page.getByRole('button', { name: 'Got it!' }).click();
  await expect(page.locator('.coach')).toHaveCount(0);
  await expect(page.locator('.js-start')).toBeVisible();
  expect(await page.evaluate("JSON.parse(localStorage.getItem('cardstone+:settings')).seenTutorial")).toBe(true);
  expect(problems).toEqual([]);
});

test('the first Kamikaze on the belt stops the fight to say where it is safe', async ({ page }) => {
  const problems = await freshGame(page);
  await startFight(page);
  await combat(page, "c.addTempCard('kamikaze', 'belt');");
  await expect(page.locator('.coach')).toBeVisible();
  const clock = () => page.evaluate('window.__combat.time');
  const before = await clock();
  await page.waitForTimeout(300);
  expect(await clock()).toBe(before);
  await page.getByRole('button', { name: 'Got it!' }).click();
  await expect(page.locator('.coach')).toHaveCount(0);
  expect(await page.evaluate("JSON.parse(localStorage.getItem('cardstone+:settings')).seenTips")).toEqual(['kamikaze']);
  expect(problems).toEqual([]);
});

test('a Fleeting card trembles and blinks in its last stretch of the belt, but only while it can still be played', async ({ page }) => {
  const problems = await freshGame(page);
  await startFight(page);
  await combat(page, "c.applyStatus('hero', 'stalled', 1, 600);");
  for (const [id, shakes] of [
    ['itsAMe', true],
    ['intern', false],
  ] as const) {
    await combat(page, `c.belt.length = 0; c.addTempCard('${id}', 'belt'); c.belt[0].pos = 0.5;`);
    await expect(page.locator('.belt-cards .card')).toHaveCount(1);
    await expect(page.locator('.belt-cards .card.last-chance')).toHaveCount(0);
    await combat(page, 'c.belt[0].pos = 0.9;');
    await expect(page.locator('.belt-cards .card.last-chance')).toHaveCount(shakes ? 1 : 0);
  }
  expect(problems).toEqual([]);
});

test('releasing the hold that opened a card does not press Close underneath', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: 'Handbook' }).click();
  const card = page.locator('.comp-grid .card').first();
  await card.hover();
  await page.mouse.down();
  await expect(page.locator('.modal')).toBeVisible();
  // Phones send the release's click where the finger lifts: on the modal's button, without a press of its own there.
  await page.getByRole('button', { name: 'Close' }).dispatchEvent('click', { detail: 1 });
  await expect(page.locator('.modal')).toBeVisible();
  await page.mouse.up();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('.modal')).toHaveCount(0);
});

test('a full mana bar blinks only once the fight has started', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.combat')).toBeVisible();
  await combat(page, 'c.hero.mana = c.hero.maxMana;');
  await page.waitForTimeout(200);
  await expect(page.locator('.mana-row')).not.toHaveClass(/full/);
  await page.locator('.js-start').click();
  await combat(page, 'c.hero.mana = c.hero.maxMana;');
  await expect(page.locator('.mana-row')).toHaveClass(/full/);
});

test('lost and found: three relics, keeping one', async ({ page }) => {
  await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await roomFloor(page, 'lostFound');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await expect(page.locator('.relic-row .relic-card')).toHaveCount(3);
  await page.locator('.relic-row .relic-card').nth(1).click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  expect(await page.evaluate('window.__game.run.relics.length')).toBe(1);
});

test('cross-training: four cards of the hired classes (not the Rogue yet), taking one', async ({ page }) => {
  await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await roomFloor(page, 'crossTraining');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await expect(page.locator('.cross-offer .card')).toHaveCount(4);
  const take = page.getByRole('button', { name: /take it/i });
  await expect(take).toBeDisabled();
  const deck = (await page.evaluate('window.__game.run.deck.length')) as number;
  await page.locator('.cross-offer .card').nth(2).click();
  await take.click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  expect(await page.evaluate('window.__game.run.deck.length')).toBe(deck + 1);
});

test('vending machine: two rare cards drop into the deck and cost HP', async ({ page }) => {
  await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await roomFloor(page, 'vending');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  const deck = (await page.evaluate('window.__game.run.deck.length')) as number;
  await page.getByRole('button', { name: /snack/i }).click();
  await expect(page.locator('.node.open').first()).toBeVisible();
  expect(await page.evaluate('window.__game.run.deck.length')).toBe(deck + 2);
  expect(await page.evaluate('window.__game.run.hp < window.__game.run.maxHp')).toBe(true);
});

/** Opens the Restructuring room on the first floor past the opening and returns the uids of the deck. */
async function enterRestructuring(page: Page): Promise<number[]> {
  await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await roomFloor(page, 'restructuring');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await expect(page.locator('.room-art')).toBeVisible();
  return page.evaluate('window.__game.run.deck.map((c) => c.uid)') as Promise<number[]>;
}

const deckUids = (page: Page): Promise<number[]> => page.evaluate('window.__game.run.deck.map((c) => c.uid)') as Promise<number[]>;

test('restructuring: two picked cards turn into other cards, any rarity', async ({ page }) => {
  const before = await enterRestructuring(page);
  await page.getByRole('button', { name: /lateral move/i }).click();
  const confirm = page.getByRole('button', { name: 'Reposition', exact: true });
  await expect(confirm).toBeDisabled();
  await page.locator('.modal .deck-grid .card').nth(0).click();
  await expect(confirm).toBeDisabled();
  await page.locator('.modal .deck-grid .card').nth(1).click();
  await confirm.click();
  await expect(page.locator('.node.open').first()).toBeVisible({ timeout: 10000 });
  const after = await deckUids(page);
  expect(after).toHaveLength(before.length);
  expect(before.filter((u) => !after.includes(u))).toHaveLength(2);
});

test('restructuring: the other way gives a random stationery and leaves the deck alone', async ({ page }) => {
  const before = await enterRestructuring(page);
  await page.getByRole('button', { name: /exit package/i }).click();
  await expect(page.locator('.node.open').first()).toBeVisible({ timeout: 10000 });
  expect(await deckUids(page)).toEqual(before);
  expect(await page.evaluate('window.__game.run.relics.length')).toBe(1);
});

test('raffle: the wheel stops on a slice that lands on three picked cards', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  const floor = await roomFloor(page, 'wheel');
  await page.getByRole('button', { name: new RegExp(`enter floor ${floor}`, 'i') }).click();
  await expect(page.locator('.wheel-disc')).toBeVisible();
  const state = (): Promise<string> => page.evaluate('JSON.stringify(window.__game.run.deck.map((c) => [c.up, c.perks ?? []]))');
  const before = await state();
  await page.getByRole('button', { name: /spin the wheel/i }).click();
  await expect(page.locator('.wheel-result[data-luck]')).toBeVisible({ timeout: 10_000 });
  // The deck opens only when asked; Apply waits for all three cards.
  await expect(page.locator('.modal')).toHaveCount(0);
  await page.getByRole('button', { name: /choose 3 cards/i }).click();
  const apply = page.getByRole('button', { name: 'Apply', exact: true });
  await expect(apply).toBeDisabled({ timeout: 5000 });
  for (const i of [0, 1, 2]) await page.locator('.modal .deck-grid .card').nth(i).click();
  await apply.click();
  await expect(page.locator('.node.open').first()).toBeVisible({ timeout: 10_000 });
  const [was, now] = [JSON.parse(before), JSON.parse(await state())] as [unknown[], unknown[]][];
  expect(now.filter((c, i) => JSON.stringify(c) !== JSON.stringify(was[i]))).toHaveLength(3);
  expect(problems).toEqual([]);
});

test('the enemy walks in as the door opens, and its passive is on a slip above Clock in', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.evaluate('(() => { const g = window.__game; g.run.nodes[g.run.current].enemy = "snitch"; })()');
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.office-door')).toBeHidden({ timeout: 15_000 });
  // Nobody waits for the clock-in to appear: it is on stage already.
  await expect(page.locator('.stage.unseen')).toHaveCount(0);
  const slip = page.locator('.start-wrap .foe-traits');
  await expect(slip).toBeVisible();
  await expect(slip.locator('.trait-head')).toContainText(/enemy passive/i);
  // Past the very first fight, nothing is written under the button but its name.
  await expect(page.locator('.start-btn small')).toHaveCount(0);
  const [button, above] = await Promise.all([page.locator('.js-start').boundingBox(), slip.boundingBox()]);
  expect(above!.y + above!.height).toBeLessThanOrEqual(button!.y + 1);
  // The belt and its cards are dark until the clock-in.
  await expect(page.locator('.combat.waiting')).toHaveCount(1);
  await page.locator('.js-start').click();
  // The time card is stamped with the player's own clock, not the workday's.
  const hour = await page.evaluate(() => String(new Date().getHours()).padStart(2, '0'));
  await expect(page.locator('.tc-stamp')).toContainText(`${hour}:`);
  await expect(page.locator('.combat.waiting')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('Power Socket: the belt goes dead and a crank knob turns it, both rows', async ({ page }) => {
  await freshGame(page, { veteran: true });
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.evaluate('(() => { const g = window.__game; g.run.nodes[g.run.current].enemy = "powerSocket"; })()');
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0')).toBe(true);
  await expect(page.locator('.crank')).toBeHidden();
  // Fast-forward past the blackout, long enough for both rows to carry cards.
  await combat(page, 'for (let i = 0; i < 60 * 14; i++) c.tick(1 / 60);');
  await expect(page.locator('.crank')).toBeVisible();
  await expect(page.locator('.speech')).toBeVisible();
  expect(await combat(page, 'return new Set(c.belt.map((b) => b.row)).size')).toBe(2);
  // The newest card of each row (free to move), followed by uid.
  const uids = (await combat(
    page,
    'return [0, 1].map((r) => c.belt.filter((b) => b.row === r).sort((a, b) => a.pos - b.pos)[0].card.uid)',
  )) as number[];
  const left = (i: number): Promise<number> =>
    page.evaluate((u) => document.querySelector(`.belt-cards .card[data-uid="${u}"]`)?.getBoundingClientRect().left ?? NaN, uids[i]);
  await page.waitForTimeout(500);
  const before = [await left(0), await left(1)];
  const beltW = (await page.locator('.belt-cards').boundingBox())!.width;
  const knob = (await page.locator('.crank').boundingBox())!;
  const cx = knob.x + knob.width / 2;
  const cy = knob.y + knob.height / 2;
  const radius = knob.width * 0.4;
  // One full clockwise turn (screen y points down, so a growing angle is clockwise).
  const at = (deg: number): [number, number] => [cx + radius * Math.cos((deg * Math.PI) / 180), cy + radius * Math.sin((deg * Math.PI) / 180)];
  await page.mouse.move(...at(-90));
  await page.mouse.down();
  for (let d = -90; d <= 270; d += 15) await page.mouse.move(...at(d));
  await page.waitForTimeout(150);
  const cranked = (await combat(page, 'return c.beltCranked')) as number;
  expect(cranked).toBeCloseTo(0.1, 2);
  const way = (await page.locator('.belt.ltr').count()) ? 1 : -1;
  const during = [await left(0), await left(1)];
  for (const i of [0, 1]) expect(Math.abs(during[i] - before[i] - way * cranked * beltW)).toBeLessThan(1.5);
  // Turning back does nothing: the crank only goes one way.
  for (let d = 270; d >= 90; d -= 15) await page.mouse.move(...at(d));
  await page.mouse.up();
  expect((await combat(page, 'return c.beltCranked')) as number).toBeCloseTo(cranked, 5);
});

test('an elite reward adds a card to the deck instead of swapping one', async ({ page }) => {
  await freshGame(page);
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await expect(page.locator('.node.current')).toBeVisible();
  const size = (await page.evaluate('window.__game.run.deck.length')) as number;
  await page.locator('.journey .debug-fab').click();
  await page.getByRole('button', { name: 'Elite card reward' }).click();
  const add = page.getByRole('button', { name: 'Add', exact: true });
  await expect(add).toBeDisabled();
  await page.locator('.swap-offer .card').first().click();
  await expect(add).toBeEnabled();
  await add.click();
  await expect(page.locator('.journey')).toBeVisible({ timeout: 6000 });
  expect(await page.evaluate('window.__game.run.deck.length')).toBe(size + 1);
});

test('losing the first fight offers to beg to stay, once, and the fight goes on', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await combat(page, "c.damage('enemy', 'hero', 999, { raw: true }, 'enemy');");
  const offer = page.locator('.modal', { hasText: /beg to stay/i });
  await expect(offer).toBeVisible();
  await offer.getByRole('button', { name: 'Beg', exact: true }).click();
  await expect(offer).toBeHidden();
  expect(await page.evaluate('window.__combat.hero.hp === window.__combat.hero.maxHp')).toBe(true);
  expect(await page.evaluate('window.__combat.result')).toBeNull();
  // The second time is final.
  await combat(page, "delete c.hero.statuses.dodge; c.damage('enemy', 'hero', 9999, { raw: true, ignoreBlock: true }, 'enemy');");
  await expect(page.locator('.end')).toBeVisible({ timeout: 8000 });
  // The handbook's three bars (cards, enemies, stationery) show under the payslip.
  await expect(page.locator('.end .coll-row')).toHaveCount(3);
  // Tapping a bar opens the handbook on its page.
  await page.locator('.end .coll-relics').click();
  await expect(page.getByRole('tab', { name: /stationery/i, selected: true })).toBeVisible();
});

test('a stun covers the belt with one veil, not a badge on every card', async ({ page }) => {
  await freshGame(page);
  await startFight(page);
  await combat(page, "c.applyStatus('hero', 'stun', 1, 6);");
  await expect(page.locator('.belt-stun.on')).toBeVisible();
  await expect(page.locator('.belt-cards .rule-badge')).toHaveCount(0);
  await combat(page, 'delete c.hero.statuses.stun;');
  await expect(page.locator('.belt-stun.on')).toHaveCount(0);
});

test('the Rogue, once hired, has a sleeve of three that fits on the screen, and a fall makes a card in it cheaper', async ({ page }) => {
  const problems = await freshGame(page, { heroes: ['rogue'] });
  await page.getByRole('button', { name: /new run/i }).click();
  await expect(page.locator('.hero-slide')).toHaveCount(4);
  await page.locator('.hero-dot').nth(3).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.getByRole('button', { name: /enter floor 1/i }).click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __combat: { intro: number } }).__combat.intro <= 0)).toBe(true);
  await expect(page.locator('.sleeve-slot')).toHaveCount(3);
  const cost = (await combat(
    page,
    "c.discard.push({ uid: 900, id: 'borrowedStapler', up: false, bonus: 0, temp: false }); c.retrieve(1, 'sleeve'); const card = c.sleeve.find((x) => x); c.dropBelt(); return card.disc ?? 0;",
  )) as number;
  expect(cost).toBeGreaterThan(0);
  // The three slots fit in the room left of the ability button.
  const fits = await page.evaluate(() => {
    const room = document.querySelector('.sleeve')!.getBoundingClientRect();
    return [...document.querySelectorAll('.sleeve-slot')].every((s) => {
      const r = s.getBoundingClientRect();
      return r.left >= room.left - 0.5 && r.right <= room.right + 0.5;
    });
  });
  expect(fits).toBe(true);
  // A fourth slot (Lost & Found Box) joins them.
  await combat(page, 'c.addSleeveSlot();');
  await expect(page.locator('.sleeve-slot')).toHaveCount(4);
  expect(problems).toEqual([]);
});

test('after two runs the home asks for stars, then a review window sends it', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await expect(page.locator('.rate-banner')).toBeHidden();
  await page.evaluate(() => {
    const log = { hero: 'warrior', result: 'lose', begged: false, deck: [], relics: [] } as Record<string, unknown>;
    for (const k of ['act', 'floor', 'kills', 'cards', 'pay', 'elites', 'damageTaken', 'memos', 'time', 'at']) log[k] = 1;
    const meta = JSON.parse(localStorage.getItem('cardstone+:meta') ?? '{}');
    localStorage.setItem('cardstone+:meta', JSON.stringify({ ...meta, history: [log, log] }));
  });
  await page.reload();
  await page.locator('.splash, .title-screen').first().waitFor();
  await expect(page.locator('.rate-banner')).toBeVisible();
  await page.locator('.rate-banner .rate-star').nth(3).click();
  await expect(page.locator('.rate-form .rate-star.on')).toHaveCount(4);
  await page.locator('.rate-text').fill('Great shift');
  await page.getByRole('button', { name: /send review/i }).click();
  await expect(page.locator('.rate-banner')).toBeHidden();
  expect(problems).toEqual([]);
});

test("the Sushi Chef's omakase: two slips of dishes on coloured plates, the belt serves sushi and covers nothing; eating them ends the move", async ({
  page,
}) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="sushiChef"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0;')).toBe(true);
  await combat(page, 'while (!c.enemy.move.task) c.skipEnemyMove();');
  // The test is about taps, not the clock: the move waits.
  await combat(page, 'c.enemy.move = { ...c.enemy.move, windup: 999 };');
  const slips = page.locator('.sushi-slip.on');
  await expect(slips).toHaveCount(2);
  const total = (await combat(page, 'return c.chore.total;')) as number;
  await expect(page.locator('.ss-piece')).toHaveCount(total);
  // Each slip asks for its next piece; the plates have colours.
  await expect(page.locator('.ss-piece.next')).toHaveCount(2);
  await expect(page.locator('.ss-piece[data-plate]')).toHaveCount(total);
  // No window: the belt and the sleeve stay in reach, and the pieces ride the belt on their coloured plates.
  await expect(page.locator('.task-window.on')).toHaveCount(0);
  await expect(page.locator('.belt-cards .card.sushi[data-plate]').first()).toBeVisible({ timeout: 10000 });
  /** The uid of a plate in the middle of the belt (so it is on screen) that satisfies a condition on the card `x`, as a piece of code. */
  const find = (cond: string): Promise<number | null> =>
    combat(
      page,
      `const b = c.belt.find((x) => x.card.id.startsWith('sushi') && x.pos > 0.2 && x.pos < 0.8 && ${cond}); return b ? b.card.uid : null;`,
    ) as Promise<number | null>;
  /** Taps a plate where it is now (it moves: the tap lands where it is). */
  const tapPlate = async (uid: number): Promise<void> => {
    const box = (await page.locator(`.belt-cards .card[data-uid="${uid}"]`).boundingBox())!;
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  };
  // A wrong plate costs seconds and flashes the slips.
  const timer = (await combat(page, 'return c.enemy.timer;')) as number;
  let wrong: number | null = null;
  await expect.poll(async () => (wrong = await find('!c.chore.wants(x.card)')), { timeout: 15000 }).not.toBeNull();
  await tapPlate(wrong!);
  expect(await combat(page, 'return c.chore.errors;')).toBe(1);
  expect(((await combat(page, 'return c.enemy.timer;')) as number) - timer).toBeGreaterThan(1.5);
  const speed = (await combat(page, 'return c.beltRate();')) as number;
  for (let i = 0; i < total; i++) {
    let uid: number | null = null;
    await expect.poll(async () => (uid = await find('c.chore.wants(x.card)')), { timeout: 20000 }).not.toBeNull();
    await tapPlate(uid!);
    await expect(page.locator('.ss-piece.eaten')).toHaveCount(i + 1);
  }
  await expect(page.locator('.sushi-slip.served').first()).toBeVisible();
  await expect(slips).toHaveCount(0, { timeout: 6000 });
  expect(await combat(page, "return c.has('enemy', 'stun');")).toBe(true);
  expect(await combat(page, 'return c.belt.some((b) => b.card.id.startsWith("sushi"));')).toBe(false);
  expect(((await combat(page, 'return c.beltRate();')) as number) < speed * 1.5).toBe(true);
  expect(problems).toEqual([]);
});

test("the Punch Clock's badge swipe: the badge is dragged through the reader, which refuses the first good swipe; the next one ends the move", async ({
  page,
}) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="punchClock"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0;')).toBe(true);
  await combat(page, 'while (!c.enemy.move.task) c.skipEnemyMove();');
  // The test is about the drag, not its speed or the clock: any speed is in the zone, and the move waits.
  await combat(page, 'c.enemy.move = { ...c.enemy.move, windup: 999 };');
  const win = page.locator('.badge-window.on');
  await expect(win).toBeVisible();
  await combat(page, 'c.chore.min = 0.01; c.chore.max = 1e9;');
  const swipe = async (): Promise<void> => {
    // Hovering waits for the window to stop moving (it stamps itself in); a refused badge slides back in steps, which look still between two of them.
    await page.waitForTimeout(400);
    await page.locator('.bd-badge').hover();
    const track = (await page.locator('.bd-track').boundingBox())!;
    const badge = (await page.locator('.bd-badge').boundingBox())!;
    await page.mouse.down();
    await page.mouse.move(track.x + track.width + 20, badge.y + badge.height / 3, { steps: 10 });
    await page.mouse.up();
  };
  // The first one is right and is refused anyway: it shakes the window, stamps the screen and costs seconds.
  await swipe();
  expect(await combat(page, 'return c.chore.last.kind;')).toBe('glitch');
  expect(await combat(page, 'return c.chore.errors;')).toBe(1);
  await expect(page.locator('.bd-stamp')).not.toBeEmpty();
  // Once the reader has no refusals left, the next swipe reads.
  // (The zone drifted after the refusal.)
  await combat(page, 'c.chore.glitches = 0; c.chore.min = 0.01; c.chore.max = 1e9;');
  await swipe();
  await expect(page.locator('.badge-window.served')).toBeVisible();
  await expect(win).toBeHidden({ timeout: 12000 });
  expect(await combat(page, "return c.has('enemy', 'stun');")).toBe(true);
  expect(problems).toEqual([]);
});

test("the Supervisor's backlog: a button beside him opens a match-3 over the belt, a drag swaps two pieces and takes HP off him, and the button closes it again", async ({
  page,
}) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="supervisor"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0;')).toBe(true);
  // His moves never land, and the cards stay out of the way.
  await combat(page, 'c.enemy.move = { ...c.enemy.move, windup: 99999 };');
  const button = page.locator('.minigame-btn');
  const win = page.locator('.m3-window.on');
  await expect(button).toBeVisible();
  await expect(win).toBeHidden();
  await button.click();
  await expect(win).toBeVisible();
  await expect(page.locator('.m3-piece')).toHaveCount(36);
  expect(await combat(page, 'return c.minigameOpen;')).toBe(true);
  // The belt and the sleeve are under the window.
  await combat(page, "c.addTempCard('punch', 'belt');");
  expect(await combat(page, 'return c.isCovered(c.belt[c.belt.length - 1].card.uid);')).toBe(true);
  // Drag one piece onto its neighbour: a swap the board allows.
  const [a, b] = (await combat(page, 'const [a, b] = c.minigame.swaps()[0]; return [c.minigame.cells[a].id, c.minigame.cells[b].id];')) as [
    number,
    number,
  ];
  // Hovering waits for the window to stop moving (it stamps itself in). A drag made while the board is still busy is ignored
  // (a loaded machine can get there first): the board is then unchanged, so the same drag is tried again.
  await expect(async () => {
    await page.locator(`.m3-piece[data-id="${a}"]`).hover();
    const to = (await page.locator(`.m3-piece[data-id="${b}"]`).boundingBox())!;
    await page.mouse.down();
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 6 });
    await page.mouse.up();
    expect(await combat(page, 'return c.minigame.moves;')).toBe(1);
  }).toPass({ timeout: 10_000 });
  expect(await combat(page, 'return c.enemy.maxHp - c.enemy.hp;')).toBeGreaterThan(0);
  await expect(page.locator('.m3-window .tk-step')).toContainText(/\d+/);
  // The pieces settle back into a full board.
  await expect.poll(() => page.locator('.m3-piece:not(.pop)').count()).toBe(36);
  await button.click();
  await expect(win).toBeHidden();
  expect(await combat(page, 'return c.minigameOpen;')).toBe(false);
  expect(problems).toEqual([]);
});

/** A fight against this enemy from the debug menu, started, with its first task move up and waiting (the windup is made long). */
async function chorePending(page: Page, enemy: string): Promise<void> {
  await page.getByRole('button', { name: /debug/i }).click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator(`.debug-foe[data-enemy="${enemy}"]`).click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0;')).toBe(true);
  await combat(page, 'while (!c.enemy.move.task) c.skipEnemyMove();');
  await combat(page, 'c.enemy.move = { ...c.enemy.move, windup: 999 };');
}

test("the Barbecue Dad's grill: a window covers the belt, a ready patty is flipped and then served, a raw one costs blood", async ({ page }) => {
  const problems = await freshGame(page);
  await chorePending(page, 'grillDad');
  const win = page.locator('.grill-window.on');
  await expect(win).toBeVisible();
  await expect(page.locator('.gr-slot')).toHaveCount(3);
  // Nothing is ready yet: a tap on a raw patty is a mistake.
  await combat(page, 'c.chore.slots[0].t = 0;');
  const hp = (await combat(page, 'return c.hero.hp;')) as number;
  await page.locator('.gr-slot').first().click();
  expect(await combat(page, 'return c.chore.errors;')).toBe(1);
  expect((await combat(page, 'return c.hero.hp;')) as number).toBeLessThan(hp);
  // A ready side is flipped, and its other side served once it is ready too.
  await combat(page, 'const p = c.chore.slots[0]; p.t = p.cook + 0.2;');
  await expect(page.locator('.gr-slot').first()).toHaveAttribute('data-state', 'ready');
  await page.locator('.gr-slot').first().click();
  expect(await combat(page, 'return c.chore.slots[0].side;')).toBe(1);
  await combat(page, 'const p = c.chore.slots[0]; p.t = p.cook + 0.2;');
  await page.locator('.gr-slot').first().click();
  expect(await combat(page, 'return c.chore.served;')).toBe(1);
  await expect(page.locator('.gr-done')).toHaveCount(1);
  expect(problems).toEqual([]);
});

test("the Wedding DJ's dance floor: the call is answered on the pad, a wrong button costs blood, and the dance goes on", async ({ page }) => {
  const problems = await freshGame(page);
  await chorePending(page, 'weddingDj');
  const win = page.locator('.slide-window.on');
  await expect(win).toBeVisible();
  await expect(page.locator('.sl-btn')).toHaveCount(4);
  await combat(page, 'c.chore.gap = 0; c.chore.t = 0;');
  const call = (await combat(page, 'return c.chore.call;')) as string;
  expect(['left', 'right', 'back', 'hop']).toContain(call);
  await expect(page.locator('.sl-call b')).not.toBeEmpty();
  const other = ['left', 'right', 'back', 'hop'].find((s) => s !== call)!;
  const hp = (await combat(page, 'return c.hero.hp;')) as number;
  await page.locator(`.sl-btn[data-step="${other}"]`).click();
  expect((await combat(page, 'return c.hero.hp;')) as number).toBeLessThan(hp);
  await page.locator(`.sl-btn[data-step="${call}"]`).click();
  expect(await combat(page, 'return c.chore.answered;')).toBe(1);
  expect(problems).toEqual([]);
});

test("the Algorithm's CAPTCHA: a window covers the belt, a wrong Verify costs blood and deals a new grid, the right squares pass a round", async ({
  page,
}) => {
  const problems = await freshGame(page);
  await chorePending(page, 'algorithm');
  await expect(page.locator('.captcha-window.on')).toBeVisible();
  const tiles = page.locator('.cp-tile');
  await expect(tiles).toHaveCount((await combat(page, 'return c.chore.tiles.length;')) as number);
  await expect(page.locator('.cp-text')).not.toBeEmpty();
  // Nothing selected is never the answer: a mistake, and the request says to try again.
  const hp = (await combat(page, 'return c.hero.hp;')) as number;
  await page.locator('.cp-verify').click();
  expect(await combat(page, 'return c.chore.errors;')).toBe(1);
  expect((await combat(page, 'return c.hero.hp;')) as number).toBeLessThan(hp);
  await expect(page.locator('.cp-ask.retry')).toBeVisible();
  // Every square that shows what it asks for, and only those.
  const right = (await combat(page, 'return c.chore.tiles.flatMap((k, i) => (k === c.chore.ask ? [i] : []));')) as number[];
  for (const i of right) await tiles.nth(i).click();
  await expect(page.locator('.cp-tile.sel')).toHaveCount(right.length);
  await page.locator('.cp-verify').click();
  expect(await combat(page, 'return c.chore.passed;')).toBe(1);
  await expect(page.locator('.cp-pip.done')).toHaveCount(1);
  await expect(page.locator('.cp-tile.sel')).toHaveCount(0);
  expect(problems).toEqual([]);
});

test('the Self-Checkout: a tap scans an item into the bag, an unexpected item has to be lifted out, and touching the basket meanwhile costs blood', async ({
  page,
}) => {
  const problems = await freshGame(page);
  await chorePending(page, 'selfCheckout');
  await expect(page.locator('.checkout-window.on')).toBeVisible();
  const items = page.locator('.ck-item');
  const total = (await combat(page, 'return c.chore.total;')) as number;
  await expect(items).toHaveCount(total);
  // The machine objects to the first scan.
  await combat(page, 'c.chore.trips = new Set([1]);');
  await items.first().click();
  await expect(page.locator('.ck-in')).toHaveCount(1);
  await expect(page.locator('.ck-in.flag')).toBeVisible();
  await expect(page.locator('.ck-bag.lift')).toBeVisible();
  const hp = (await combat(page, 'return c.hero.hp;')) as number;
  await items.first().click();
  expect(await combat(page, 'return c.chore.errors;')).toBe(1);
  expect((await combat(page, 'return c.hero.hp;')) as number).toBeLessThan(hp);
  // Lifted out, back to the basket; once the assistant has been, the scanning goes on.
  await page.locator('.ck-bag').click();
  expect(await combat(page, 'return c.chore.phase;')).toBe('assist');
  await expect(items).toHaveCount(total);
  await combat(page, 'c.chore.wait = 0.01;');
  await expect.poll(() => combat(page, 'return c.chore.phase;')).toBe('scan');
  await items.first().click();
  await expect(page.locator('.ck-in')).toHaveCount(1);
  await expect(items).toHaveCount(total - 1);
  expect(problems).toEqual([]);
});

/** The first room of a fresh run turned into a weekend room, and entered. */
async function enterWeekendRoom(page: Page, type: string): Promise<void> {
  await page.getByRole('button', { name: /new run/i }).click();
  await page.getByRole('button', { name: /start shift/i }).click();
  await page.evaluate((ty) => {
    const g = (
      window as unknown as {
        __game: { run: { nodes: { type: string; act: number }[]; current: number; hp: number; maxHp: number }; goJourney(): void };
      }
    ).__game;
    g.run.nodes[g.run.current].type = ty;
    g.run.nodes[g.run.current].act = 4;
    g.run.hp = Math.floor(g.run.maxHp / 2);
    g.goJourney();
  }, type);
  await page
    .getByRole('button', { name: /enter floor 1$/i })
    .last()
    .click();
}

test('Sunday Lunch: two of the three dishes, and the room closes after the second', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await enterWeekendRoom(page, 'lunch');
  await expect(page.locator('.rest-options .option')).toHaveCount(3);
  const stats = (): Promise<[number, number]> =>
    page.evaluate('(() => { const r = window.__game.run; return [r.hp, r.maxHp]; })()') as Promise<[number, number]>;
  const [hp, max] = await stats();
  await page.locator('.rest-options .option').nth(0).click();
  expect((await stats())[0]).toBeGreaterThan(hp);
  // One dish eaten: it is disabled, the room is still open.
  await expect(page.locator('.rest-options .option').nth(0)).toBeDisabled();
  await expect(page.locator('.lunch-left')).toContainText('1');
  await page.locator('.rest-options .option').nth(1).click();
  expect((await stats())[1]).toBe(max + 8);
  await expect(page.locator('.node.open, .node.current').first()).toBeVisible({ timeout: 10_000 });
  expect(problems).toEqual([]);
});

test('Corner Shop: the first scratch card is free, and the shop can be left', async ({ page }) => {
  const problems = await freshGame(page, { veteran: true });
  await enterWeekendRoom(page, 'lottery');
  const hp = (await page.evaluate('window.__game.run.hp')) as number;
  await expect(page.locator('.sc-cell')).toHaveCount(3);
  await page.locator('.rest-options .option').click();
  // The three cells are scratched off one after the other, then the card says what it was.
  await expect(page.locator('.sc-cell.covered')).toHaveCount(0, { timeout: 5000 });
  await expect(page.locator('.sc-verdict')).not.toContainText('Scratching');
  expect((await page.evaluate('window.__game.run.hp')) as number).toBeGreaterThanOrEqual(hp);
  await expect(page.locator('.rest-options .option')).toBeEnabled({ timeout: 10_000 });
  await page.getByRole('button', { name: /leave the shop/i }).click();
  await expect(page.locator('.node.open, .node.current').first()).toBeVisible({ timeout: 10_000 });
  expect(problems).toEqual([]);
});
