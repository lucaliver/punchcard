import { sfx } from '../../audio/sfx';
import { type TKey, t } from '../../core/i18n';
import { Captcha, type CaptchaKind } from '../../game/captcha';
import { icon } from '../art/icons';
import { h, retrigger, setText, toggle } from '../dom';
import { haptic } from '../fx/fx';
import { createTaskFrame } from './taskFrame';
import type { CombatView } from './view';

const KIND_ICON: Record<CaptchaKind, string> = {
  scissors: 'scissors',
  cup: 'paperCup',
  stapler: 'stapler',
  plant: 'plant',
  pizza: 'pizza',
  floppy: 'floppy',
};
const KIND_ASK: Record<CaptchaKind, TKey> = {
  scissors: 'task.captcha.ask.scissors',
  cup: 'task.captcha.ask.cup',
  stapler: 'task.captcha.ask.stapler',
  plant: 'task.captcha.ask.plant',
  pizza: 'task.captcha.ask.pizza',
  floppy: 'task.captcha.ask.floppy',
};

/**
 * The Algorithm's chore (`MoveDef.task` = 'captcha'): a window over the belt and the sleeve with the request, a grid of squares and a Verify button.
 * A tap on a square selects it (or lets it go); Verify sends the answer. It only draws `Combat.chore` and sends the taps to `Combat.captcha`.
 */
export function createCaptchaWindow(v: CombatView): { render(): void } {
  const { combat, state } = v;
  const frame = createTaskFrame(v, {
    cls: 'captcha-window',
    title: t('task.captcha.title'),
    body: `
      <div class="tk-stage cp-stage">
        <div class="cp-ask"><small class="cp-retry">${t('task.captcha.retry')}</small><span class="cp-text"></span><i class="cp-icon"></i></div>
        <div class="cp-grid"></div>
        <div class="cp-foot"><span class="cp-pips"></span><button class="cp-verify">${t('task.captcha.verify')}</button></div>
      </div>`,
  });
  const { el, q } = frame;
  const refs = {
    step: q('.tk-step'),
    ask: q('.cp-ask'),
    text: q('.cp-text'),
    icon: q('.cp-icon'),
    grid: q('.cp-grid'),
    pips: q('.cp-pips'),
    verify: q<HTMLButtonElement>('.cp-verify'),
  };

  /** The test the window was built for, the grid drawn (its deal), the deal a mistake brought (it says "try again"), and whether the pass has been celebrated. */
  let shown: Captcha | null = null;
  let dealt = -1;
  let retryDeal = -1;
  let errors = 0;
  let celebrated = false;

  const blocked = (): boolean => state.paused || state.waiting || state.ended;
  refs.grid.addEventListener('click', (ev) => {
    const tile = (ev.target as HTMLElement).closest<HTMLElement>('.cp-tile');
    if (!tile || blocked()) return;
    if (combat.captcha({ kind: 'tile', i: Number(tile.dataset.i) }) === 'ok') {
      sfx('tap');
      haptic('tap');
    }
  });
  refs.verify.addEventListener('click', () => {
    if (blocked()) return;
    const res = combat.captcha({ kind: 'verify' });
    if (res === 'ok') sfx('ding');
    else if (res === 'wrong') {
      sfx('denied');
      retrigger(el, 'jolt');
    }
  });

  return {
    render() {
      const test = !combat.isOver && combat.chore instanceof Captcha ? combat.chore : null;
      if (!frame.sync(!!test, test?.phase === 'done') || !test) {
        shown = null;
        return;
      }
      if (shown !== test) {
        shown = test;
        dealt = -1;
        retryDeal = -1;
        errors = test.errors;
        celebrated = false;
        frame.place();
      }
      el.dataset.phase = test.phase;
      if (test.phase === 'done' && !celebrated) {
        celebrated = true;
        sfx('served');
        haptic('proc');
      }
      if (test.errors !== errors) {
        errors = test.errors;
        retryDeal = test.deals;
      }
      if (test.deals !== dealt) {
        dealt = test.deals;
        refs.grid.replaceChildren(
          ...test.tiles.map((k, i) =>
            h('button', {
              class: 'cp-tile',
              'data-i': String(i),
              'aria-label': String(i + 1),
              html: `${icon(KIND_ICON[k])}${icon('check', 'cp-tick')}`,
            }),
          ),
        );
        refs.icon.innerHTML = icon(KIND_ICON[test.ask]);
        refs.pips.replaceChildren(...Array.from({ length: test.rounds }, (_, i) => h('i', { class: `cp-pip${i < test.passed ? ' done' : ''}` })));
      }
      refs.grid.querySelectorAll<HTMLElement>('.cp-tile').forEach((tile, i) => {
        toggle(tile, 'sel', test.picked.has(i));
      });
      toggle(refs.ask, 'retry', test.phase !== 'done' && test.deals === retryDeal);
      setText(refs.text, t(test.phase === 'done' ? 'task.captcha.done' : KIND_ASK[test.ask]));
      setText(refs.step, t('task.captcha.step', { n: test.passed, total: test.rounds }));
    },
  };
}
