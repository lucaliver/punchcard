import { type TKey, t } from '../../core/i18n';
import { MAIN_ACTS } from '../../data/acts';
import { BEG_FLAG } from '../../data/config';
import { sfx } from '../../audio/sfx';
import type { HeroId } from '../../game/types';
import { collection, type RunRecord } from '../../game/meta';
import { currentNode, type RunEnd, type RunState } from '../../game/run';
import type { Screen } from '../app';
import type { Section } from './compendium';
import { collectionBars } from '../components/collectionBars';
import { h } from '../dom';
import { creature } from '../art/creatures';
import { icon } from '../art/icons';
import { groupCopies, sortCards } from '../components/modals';
import { rankTitle } from '../components/rank';
import { payslipImage, type ShareSlip, shareImage, slipRows } from '../components/shareSlip';
import { dropLetters, motes } from '../components/decor';
import { createHeroMood, heroFaces } from '../components/heroMood';
import { burst, haptic } from '../fx/fx';
import { playMusic } from '../../audio/music';

/** The victory dance: the faces the hero pulls, one per beat (seconds, the length of the hop in `screens.css`). */
const DANCE = ['cheer', 'cast', 'cheer', 'blink'] as const;
const DANCE_BEAT = 0.8;

/** Payslip rows that can carry a one-run record. */
const ROW_RECORD: Partial<Record<TKey, RunRecord>> = {
  'end.slip.floors': 'bestFloor',
  'end.slip.kills': 'bestKills',
  'end.slip.cards': 'bestCards',
  'end.slip.gross': 'bestPay',
};

/** The line a boss that ends the workday (the last main act's) leaves behind it, for the victory and the weekend's offer (none elsewhere: a debug win). */
export function bossBeaten(run: RunState): string {
  const node = currentNode(run);
  return node.type === 'boss' && node.act === MAIN_ACTS ? t(`enemy.${node.enemy}.beaten`) : '';
}

/** The end of a run: the heroes it unlocked (shown as the next hire, so the end is a step forward), the payslip with the records it beat, and a shareable copy. */
export function endScreen(
  run: RunState,
  won: boolean,
  end: RunEnd,
  onAgain: (hero: HeroId) => void,
  onMenu: () => void,
  onHandbook: (section: Section) => void,
): Screen {
  const node = currentNode(run);
  // Beating Monday, the weekend's boss, is a win of its own.
  const weekend = won && node.act > MAIN_ACTS;
  const title = won ? t(weekend ? 'end.victoryWeekend' : 'end.victory') : t('end.defeat');
  let confetti = 0;
  /** The ticks of the bars filling and the stamps landing. */
  const ticks: number[] = [];
  const rows = slipRows(
    {
      floor: node.floor,
      kills: run.stats.kills,
      elites: run.stats.elites,
      cards: run.stats.cardsPlayed,
      rank: run.level ? rankTitle(run.level) : undefined,
      pay: run.money,
      damage: run.stats.damageTaken,
      killer: won ? undefined : node.enemy,
    },
    (k) => {
      const rec = ROW_RECORD[k];
      return !!rec && end.beaten.includes(rec);
    },
  );
  const slip: ShareSlip = {
    hero: run.hero,
    title,
    employee: t('end.slip.employee', { hero: t(`hero.${run.hero}.name`), a: node.act, n: node.floor }),
    rows,
    won,
    stamp: won ? t('end.slip.paid') : t('end.slip.void'),
    deck: groupCopies(sortCards(run.deck)),
    act: node.act,
    floor: node.floor,
    begged: !!run.relicFlags[BEG_FLAG],
    time: run.stats.time,
    relics: run.relics,
  };
  // The image is drawn ahead, so the share sheet opens right on the tap (browsers want it within the gesture).
  let image: Promise<Blob | null> | null = null;
  /** `--i` staggers the payslip's lines (and its stamps) as the slip prints. */
  let line = 0;
  const staggered = (e: HTMLElement): HTMLElement => {
    e.style.setProperty('--i', String(line++));
    return e;
  };
  const filled = collection();
  // The hero: a win is a victory dance (they hop, grin, shout and grin again), a loss leaves them lying there, battered.
  const portrait = h('div', { class: 'portrait-lg faces', html: `${motes(10)}${heroFaces(run.hero)}` });
  const mood = createHeroMood(portrait);
  if (!won) mood.flash('tired', Number.POSITIVE_INFINITY);
  let dance = DANCE_BEAT;
  let danceStep = 0;
  const el = h(
    'div',
    { class: `screen end ${won ? 'win' : 'lose'}` },
    h(
      'div',
      { class: 'end-body' },
      h('h1', { class: 'h1 end-title', 'aria-label': title, html: dropLetters(title) }),
      portrait,
      ...end.hired.map((id) =>
        // Tapping the new hire opens the hero select right on them.
        h('button', {
          class: 'new-hire',
          html: `${creature(id)}<div><b>${t('end.newHire')}</b><span>${t('end.nextHire', { hero: t(`hero.${id}.name`) })}</span></div><i class="go">${icon('left')}</i>`,
          onclick: () => {
            sfx('button');
            haptic('tap');
            onAgain(id);
          },
        }),
      ),
      h(
        'p',
        { class: 'sub' },
        won ? (weekend ? t('end.victoryWeekendDesc') : t('end.victoryDesc', { beaten: bossBeaten(run) })) : t('end.defeatDesc', { n: node.floor }),
      ),
      // A promotion: tapping the note opens the hire screen on this hero, where it is played on the plaque.
      end.promoted
        ? h('button', {
            class: 'new-hire rank-note',
            html: `<i class="lead">${icon('ladder')}</i><div><b>${t('end.promotedTitle')}</b><span>${t('end.promoted', { hero: t(`hero.${run.hero}.name`), title: rankTitle(end.promoted) })}</span></div><i class="go">${icon('left')}</i>`,
            onclick: () => {
              sfx('button');
              haptic('tap');
              onAgain(run.hero);
            },
          })
        : null,
      // What the run added to the handbook: each bar climbs from where it stood when the run started.
      collectionBars(filled, onHandbook, { rows: 0, ticks }),
      // The run's stats as a dot-matrix payslip: all that work, and the net pay is still zero.
      h(
        'div',
        { class: 'payslip' },
        h('div', { class: 'slip-head' }, h('b', null, t('end.slip.title')), h('span', null, t('end.slip.company'))),
        h('div', { class: 'slip-sub' }, slip.employee),
        ...rows.map((r) =>
          staggered(
            h(
              'div',
              { class: `slip-row ${r.kind === 'row' ? '' : `slip-${r.kind}`}` },
              h('span', null, r.label, r.record ? h('i', { class: 'slip-record' }, t('end.newRecord')) : null),
              h('b', null, r.value),
            ),
          ),
        ),
        staggered(h('div', { class: 'slip-stamp' }, slip.stamp)),
      ),
    ),
    h(
      'div',
      { class: 'end-actions' },
      h('button', {
        class: 'btn secondary block act-btn',
        html: `${icon('share')}<span>${t('end.share')}</span>`,
        onclick: async () => {
          sfx('tap');
          image ??= payslipImage(slip);
          const blob = await image;
          if (blob) await shareImage(blob, 'punchcard-payslip.png', t('end.shareText', { url: location.href.split('#')[0] }));
        },
      }),
      h('button', {
        class: 'btn secondary block act-btn',
        html: `${icon('home')}<span>${t('end.title')}</span>`,
        onclick: () => {
          sfx('tap');
          onMenu();
        },
      }),
    ),
  );
  return {
    el,
    enter() {
      image = payslipImage(slip);
      playMusic(won ? 'victory' : 'defeat');
      if (!won) return;
      // A few bursts of ink "confetti" around the title.
      let n = 0;
      const pop = (): void => {
        const r = el.querySelector('.end-title')?.getBoundingClientRect();
        if (r) burst('gold', r.left + Math.random() * r.width, r.top + Math.random() * r.height, 26, 1.3);
        if (++n < 6) confetti = window.setTimeout(pop, 450);
      };
      confetti = window.setTimeout(pop, 500);
    },
    frame(dt) {
      mood.frame(dt);
      if (!won) return;
      // Every beat of the dance (`--dur-dance`) the face changes, and the hero lands in a puff of ink.
      dance += dt;
      if (dance >= DANCE_BEAT) {
        dance -= DANCE_BEAT;
        mood.flash(DANCE[danceStep++ % DANCE.length], DANCE_BEAT);
        const r = portrait.getBoundingClientRect();
        if (danceStep % 2 === 0) burst('gold', r.left + r.width / 2, r.bottom - 10, 10, 0.7, 40);
      }
    },
    leave() {
      clearTimeout(confetti);
      for (const id of ticks) clearTimeout(id);
      ticks.length = 0;
    },
  };
}
