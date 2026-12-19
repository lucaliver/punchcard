import { expect, test } from '@playwright/test';
import { CARDS } from '../../src/data/cards';
import { availableLocales } from '../../src/core/i18n';
import { combat, freshGame } from './helpers';

test('Settings switch the language to Italian, it survives a reload and a fight shows no missing strings', async ({ page }) => {
  const problems = await freshGame(page);
  await page.getByRole('button', { name: /settings/i }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'IT', exact: true }).click();
  await expect(page.getByRole('button', { name: /nuova partita/i })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await page.reload();
  await expect(page.getByRole('button', { name: /nuova partita/i })).toBeVisible();

  await page.getByRole('button', { name: /nuova partita/i }).click();
  await page.locator('.hero-dot').first().click();
  await page.getByRole('button', { name: /inizia il turno/i }).click();
  await page.getByRole('button', { name: /entra nel piano 1/i }).click();
  await expect(page.locator('.combat')).toBeVisible();
  expect(problems).toEqual([]);
});

test('the first launch asks for the language before the contract, and the choice sticks', async ({ page }) => {
  // A new browser context starts with empty storage: this is a first launch.
  await page.goto('/');
  await expect(page.locator('.language-btn')).toHaveCount(4);
  await page.getByRole('button', { name: 'Español' }).click();
  await expect(page.locator('.contract')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByText('Contrato de trabajo')).toBeVisible();
});

test('every card name fits the band of its card, in every language (a long word or wide glyphs take a smaller size)', async ({ page }) => {
  await freshGame(page);
  const ids = Object.keys(CARDS);
  for (const { code: locale } of availableLocales()) {
    await page.evaluate(
      ([locale, ids]) => {
        const settings = JSON.parse(localStorage.getItem('cardstone+:settings') ?? '{}');
        localStorage.setItem('cardstone+:settings', JSON.stringify({ ...settings, locale }));
        const meta = JSON.parse(localStorage.getItem('cardstone+:meta') ?? '{}');
        localStorage.setItem('cardstone+:meta', JSON.stringify({ ...meta, discovered: ids }));
      },
      [locale, ids] as const,
    );
    await page.reload();
    // With no run saved, the handbook is the menu's first button.
    await page.locator('.menu button').first().click();
    // The class tabs (the enemies' act tabs come after them, hidden on the cards page).
    const tabs = page.locator('.compendium .tabs').first().locator('[role=tab]');
    await expect(tabs.first()).toBeVisible();
    for (let i = 0; i < (await tabs.count()); i++) {
      await tabs.nth(i).click();
      await expect(page.locator('.compendium .card').first()).toBeVisible();
      const spilled = await page.locator('.compendium .c-name').evaluateAll((names) =>
        names
          .filter((name) => {
            const text = document.createRange();
            text.selectNodeContents(name);
            const lines = new Set([...text.getClientRects()].map((r) => Math.round(r.top))).size;
            return lines * Number.parseFloat(getComputedStyle(name).lineHeight) > name.clientHeight + 1;
          })
          .map((name) => name.textContent),
      );
      expect(spilled, `${locale}, tab ${i}`).toEqual([]);
    }
  }
});

test("a long move name shrinks into the threat bar instead of running under the hit's number, and the countdown has a decimal comma (Italian)", async ({
  page,
}) => {
  const problems = await freshGame(page, { debug: true });
  await page.evaluate(() => {
    const settings = JSON.parse(localStorage.getItem('cardstone+:settings') ?? '{}');
    localStorage.setItem('cardstone+:settings', JSON.stringify({ ...settings, locale: 'it' }));
  });
  await page.reload();
  await page.locator('.title-screen .debug-fab').click();
  await page.locator('.debug-tabs button').last().click();
  await page.locator('.debug-foe[data-enemy="vipClient"]').click();
  await expect(page.locator('.combat')).toBeVisible();
  const start = page.locator('.js-start');
  if (await start.count()) await start.click();
  await expect.poll(() => combat(page, 'return c.intro <= 0;')).toBe(true);
  // "Voglio Parlare col Responsabile": wider than the bar leaves it, beside a two-digit hit.
  await combat(page, "for (let i = 0; i < 20 && c.enemy.move.id !== 'askForTheManager'; i++) c.skipEnemyMove();");
  const label = page.locator('.threat .t-lbl');
  await expect(label).toHaveText('Voglio Parlare col Responsabile');
  await expect.poll(() => label.evaluate((l) => l.scrollWidth <= l.clientWidth)).toBe(true);
  // The countdown writes its tenths the Italian way, like the rules' numbers (6,9s).
  await expect(page.locator('.threat .t-time')).toHaveText(/^\d+,\ds$/);
  expect(problems).toEqual([]);
});
