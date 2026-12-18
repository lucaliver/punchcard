import { icon } from './art/icons';
import { refreshWings } from './components/wings';
import { SLACK_MS, cssMs, h } from './dom';

export interface Screen {
  el: HTMLElement;
  enter?(): void;
  leave?(): void;
  /** Called every animation frame while the screen is active. */
  frame?(dt: number): void;
}

let root: HTMLElement;
let current: Screen | null = null;
/** The open modals (the function that removes each), the top one last: only the top one answers the keyboard. */
const modals: (() => void)[] = [];

export function initApp(el: HTMLElement): void {
  root = el;
  // The loader index.html drew while the code downloaded.
  root.replaceChildren();
  let last = performance.now();
  const loop = (now: number): void => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    current?.frame?.(dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

export function show(screen: Screen): void {
  const prev = current;
  if (prev) {
    prev.leave?.();
    prev.el.classList.add('leaving');
    setTimeout(() => prev.el.remove(), cssMs('--dur-leave') + SLACK_MS);
  }
  // Drop any modal left open by the previous screen (its onClose belongs to that screen).
  for (const drop of modals.splice(0)) drop();
  current = screen;
  refreshWings();
  root.append(screen.el);
  screen.enter?.();
}

export interface ModalAction {
  label: string;
  /** Pixel icon before the label. */
  icon?: string;
  cls?: string;
  /** Must be held down for `--dur-hold` before it fires (a tap does nothing): for actions that lose progress. */
  hold?: boolean;
  /** Return false to keep the modal open. */
  onClick?: () => unknown;
}

export interface ModalOpts {
  title?: string;
  body?: Node | string;
  actions?: ModalAction[];
  /** Tapping the backdrop closes the modal (defaults to true). */
  dismissable?: boolean;
  onClose?: () => void;
  cls?: string;
}

export interface ModalHandle {
  el: HTMLElement;
  close(): void;
}

export function openModal(opts: ModalOpts): ModalHandle {
  let closed = false;
  // A keyboard's focus goes back where it was when the modal closes (the button that opened it).
  const opener = document.activeElement;
  const drop = (): void => {
    closed = true;
    back.remove();
    document.removeEventListener('keydown', onKey);
    const i = modals.indexOf(drop);
    if (i >= 0) modals.splice(i, 1);
  };
  const close = (): void => {
    if (closed) return;
    // Not when the focus has moved on meanwhile, e.g. into the modal this one's action opened.
    const focusHere = back.contains(document.activeElement) || document.activeElement === document.body;
    drop();
    if (focusHere && opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    opts.onClose?.();
  };
  const onKey = (e: KeyboardEvent): void => {
    if (e.defaultPrevented || modals.at(-1) !== drop) return;
    if (e.key === 'Escape' && opts.dismissable !== false) {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      // Tab cycles through the modal's own controls instead of reaching the page behind it.
      const stops = [...modal.querySelectorAll<HTMLElement>('button, [href], input, select, [tabindex]:not([tabindex="-1"])')].filter(
        (x) => x.getClientRects().length && !x.closest('[hidden]'),
      );
      const active = document.activeElement;
      const at = active instanceof HTMLElement ? stops.indexOf(active) : -1;
      const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : at === stops.length - 1 ? 0 : at + 1;
      e.preventDefault();
      stops[next]?.focus();
    }
  };
  const body = typeof opts.body === 'string' ? h('p', null, opts.body) : opts.body;
  const modal = h(
    'div',
    { class: `modal ${opts.cls ?? ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.title },
    opts.title ? h('h2', null, opts.title) : null,
    body ? h('div', { class: 'body scroll' }, body) : null,
    opts.actions?.length
      ? h(
          'div',
          { class: 'actions' },
          ...opts.actions.map((a) => {
            const fire = (): void => {
              if (a.onClick?.() !== false) close();
            };
            const btn = h(
              'button',
              { class: `btn ${a.cls ?? ''} ${a.hold ? 'hold' : ''}`, html: a.icon ? icon(a.icon) : undefined },
              a.hold ? h('i', { class: 'hold-fill' }) : null,
              a.icon || a.hold ? h('span', null, a.label) : a.label,
            );
            if (!a.hold) btn.onclick = fire;
            else {
              let timer = 0;
              const stop = (): void => {
                clearTimeout(timer);
                btn.classList.remove('holding');
              };
              btn.addEventListener('pointerdown', () => {
                stop();
                btn.classList.add('holding');
                timer = window.setTimeout(fire, cssMs('--dur-hold'));
              });
              for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) btn.addEventListener(ev, stop);
              // A keyboard press has no hold to measure: Enter/Space on the focused button confirms at once.
              btn.addEventListener('click', (e) => {
                if (e.detail === 0) fire();
              });
              btn.addEventListener('contextmenu', (e) => e.preventDefault());
            }
            return btn;
          }),
        )
      : null,
  );
  const back = h('div', { class: 'modal-back' }, modal);
  // Close on a full tap on the backdrop (press and release there). Closing on pointerdown let the release land
  // on whatever was underneath, e.g. the pause button, which reopened the modal straight away.
  let downOnBack = false;
  // A click only counts if its press started inside the modal: releasing the long press that opened it (phones
  // send the click where the finger lifts) would otherwise hit the button underneath, e.g. Close.
  let pressed = false;
  back.addEventListener('pointerdown', (e) => {
    pressed = true;
    downOnBack = e.target === back;
  });
  back.addEventListener(
    'click',
    (e) => {
      if (pressed || e.detail === 0) return;
      e.stopPropagation();
      e.preventDefault();
    },
    true,
  );
  back.addEventListener('click', (e) => {
    if (downOnBack && e.target === back && opts.dismissable !== false) {
      e.stopPropagation();
      close();
    }
    downOnBack = false;
  });
  document.addEventListener('keydown', onKey);
  modals.push(drop);
  root.append(back);
  (modal.querySelector('button') as HTMLElement | null)?.focus({ preventScroll: true });
  return { el: modal, close };
}

export function confirmModal(text: string, confirmLabel: string, onConfirm: () => void, cancelLabel: string): void {
  openModal({
    body: text,
    actions: [
      { label: confirmLabel, cls: 'danger', onClick: onConfirm },
      { label: cancelLabel, cls: 'secondary' },
    ],
  });
}
