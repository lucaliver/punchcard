import { decimal, localNumber, t } from '../../core/i18n';
import { sfx } from '../../audio/sfx';
import { burst, haptic } from '../fx/fx';
import { CONFIG, halfPct } from '../../data/config';
import { RELICS } from '../../data/relics';
import { STATUS_ORDER, STATUSES, statusIcon, statusTone } from '../../data/statuses';
import type { Fighter } from '../../game/combat';
import { fightPay } from '../../game/run';
import type { MoveDef, Side } from '../../game/types';
import { icon } from '../art/icons';
import { relicArt } from '../art/relics';
import { keywordHtml, statusDesc, statusName } from '../components/cardView';
import { fitStep } from '../components/fitFace';
import { openInfo } from '../components/modals';
import { HALF_ICON, moveIcon, moveTone } from '../components/moveText';
import { h, onPress, setHtml, setText, toggle } from '../dom';
import { type CombatView, PASSIVE_ICON } from './view';

/** A draining status bar moves in this many steps, and blinks once this share is left. */
const BAR_STEPS = 10;
const BAR_LOW = 0.3;
/** The statuses that change how a fighter's sprite looks, and the looks themselves (the half-HP rage is one of them). */
const LOOKS = Object.values(STATUSES).filter((s): s is typeof s & { look: string } => !!s.look);
const SPARKY = Object.values(STATUSES).filter((s) => s.beltSparks);
const ALL_LOOKS = [...new Set([...LOOKS.map((s) => s.look), 'enraged'])];
/** Steps of the stun veil's fading. */
const STUN_STEPS = 20;
/** Steps of the belt's red wash (motion is stepped). */
const BELT_ALARM_STEPS = 8;
/** A shut stretch of the belt moves in this many steps across it (a sweeping light jumps, like everything else). */
const ZONE_STEPS = 48;
/** A belt position as a stepped share of the belt, kept on it. */
const zoneStep = (x: number): string => String(Math.round(Math.min(1, Math.max(0, x)) * ZONE_STEPS) / ZONE_STEPS);

/** The filling mana pip shows its progress in this many steps. */
const PIP_STEPS = 8;

/** Everything around the cards: HP bars, statuses, the threat bar, mana and hero extras. `onPassive` explains the hero passive. */
export function createHud(v: CombatView, onPassive: () => void): { render(): void } {
  const { combat, r } = v;
  /** Last rendered status set per side (null = never rendered, so the hero passive shows from the first frame). */
  const statusSig: Record<Side, string | null> = { hero: null, enemy: null };
  let lastMove: MoveDef | null = null;
  /** The move and number the move's name was last fitted to (`--fit` on `.t-lbl`). */
  let labelFitFor = '';
  /** `moveCount` of the last hit we warned about (one sound cue per hit). */
  let warned = -1;
  /** The charge step shown on the enemy, and `moveCount * 100 + seconds` of the last tick of the big count. */
  let lastCharge = 0;
  let counted = -1;
  /** `moveCount` of the lethal hit the alarm sounded for (-1 while not in danger). */
  let alarmed = -1;
  /** The belt's red wash, in steps (written only when the step changes). */
  let beltAlarm = 0;
  /** The status tying the hero's hands now, and the most seconds it has shown (the bar's full length). */
  let tiedId = '';
  let tiedSpan = 0;
  /** Rust spot elements by id. */
  const rustEls = new Map<number, HTMLElement>();
  let lastMaxMana = -1;
  let lastMana = combat.hero.mana;

  const renderBar = (bar: HTMLElement, chip: HTMLElement, f: Fighter): void => {
    const k = Math.max(0, f.hp / f.maxHp);
    const fill = bar.querySelector<HTMLElement>('.fill')!;
    const ghost = bar.querySelector<HTMLElement>('.ghost')!;
    const tr = `scaleX(${k})`;
    if (fill.style.transform !== tr) {
      fill.style.transform = tr;
      ghost.style.transform = tr;
    }
    setText(bar.querySelector('.txt')!, `${f.hp} / ${f.maxHp}`);
    toggle(chip, 'off', f.block <= 0);
    toggle(bar, 'has-block', f.block > 0);
    setText(chip.querySelector('b')!, f.block);
  };

  const showStatus = (side: Side, id: string): void => {
    const def = STATUSES[id];
    const s = combat.fighter(side).statuses[id] ?? { v: 0, t: 0 };
    sfx('tap');
    v.inspect(true);
    const timed = def.kind === 'timed' && s.t < 999;
    // Colour by who benefits: a debuff on the enemy is good news for the player.
    const goodForPlayer = def.good === (side === 'hero');
    openInfo(
      {
        icon: statusIcon(id, side),
        title: statusName(id, side),
        tag: t(side === 'hero' ? 'status.onYou' : 'status.onEnemy'),
        tagCls: goodForPlayer ? 'good' : 'bad',
        desc: statusDesc(id, side, s.v),
        extra: [
          def.passive ? '' : timed ? t('status.timeLeft', { s: Math.ceil(s.t) }) : def.kind !== 'timed' ? t('status.stacks', { v: s.v }) : '',
        ].filter(Boolean),
        ink: goodForPlayer ? 'good' : 'bad',
      },
      () => v.inspect(false),
    );
  };

  /** The skull at the end of the hero's row: how many curses are in the draw pile, the discard pile, on the belt and in the sleeve. */
  const cursesChip = (): HTMLElement => {
    const b = h('button', {
      class: 'status bad',
      'data-curses': '1',
      'data-tone': 'purple',
      html: `${icon('skull')}<span></span>`,
      'aria-label': t('status.curses'),
    });
    onPress(b, () => {
      sfx('tap');
      v.inspect(true);
      openInfo(
        {
          icon: 'skull',
          title: t('status.curses'),
          tag: t('status.onYou'),
          tagCls: 'bad',
          desc: t('status.curses.d', { n: combat.curseCount() }),
          ink: 'bad',
        },
        () => v.inspect(false),
      );
    });
    return b;
  };

  /** Status chips: rebuilt only when the set of statuses changes; values update in place (so presses aren't lost). */
  const renderStatuses = (side: Side, box: HTMLElement): void => {
    const f = combat.fighter(side);
    // A hero whose passive is a status always shows it first, empty or not.
    const lead = side === 'hero' ? combat.heroDef.passiveStatus : undefined;
    const list = [...(lead ? [lead] : []), ...STATUS_ORDER.filter((id) => id !== lead && !STATUSES[id].hidden && combat.has(side, id))];
    const e = combat.enemy.def;
    // A secret half-HP trait only shows once it has kicked in.
    const secret = side === 'enemy' && !!e.halfSecret && !combat.enemy.halfTriggered;
    const cursed = side === 'hero' && combat.curseCount() > 0;
    const ids = `${list.join('|')}${secret ? '|secret' : ''}${cursed ? '|curses' : ''}`;
    if (ids !== statusSig[side]) {
      statusSig[side] = ids;
      // The hero's passive always leads the hero's row, like a permanent status; an enemy's half-HP trait leads its
      // row (waiting, then lit once it has kicked in).
      const passive =
        side === 'hero'
          ? lead
            ? null
            : h('button', { class: 'status passive', html: icon(PASSIVE_ICON[v.heroId]), 'aria-label': t(`hero.${v.heroId}.passiveName`) })
          : e.onHalf && !secret
            ? h('button', { class: 'status passive half', html: icon(HALF_ICON), 'aria-label': t('status.half', { n: halfPct(e) }) })
            : null;
      if (passive && side === 'hero') onPress(passive, onPassive);
      else if (passive) {
        onPress(passive, () => {
          sfx('tap');
          v.inspect(true);
          openInfo(
            {
              icon: HALF_ICON,
              title: t('status.half', { n: halfPct(e) }),
              tag: t('status.onEnemy'),
              tagCls: 'bad',
              desc: keywordHtml(t(`enemy.${e.id}.half`)),
              ink: 'bad',
            },
            () => v.inspect(false),
          );
        });
      }
      // The hero's relics that trigger every so often (a chip whose bar fills up to the next trigger) or once (a chip lit while it waits).
      const relics =
        side === 'hero'
          ? combat.relics
              .filter((id) => RELICS[id]?.progress || RELICS[id]?.armed)
              .map((id) => {
                const b = h('button', {
                  class: `status relic${RELICS[id].progress ? ' draining' : ''}`,
                  'data-relic': id,
                  html: `${RELICS[id].progress ? '<i class="drain"></i>' : ''}${icon(`relic.${id}`)}`,
                  'aria-label': t(`relic.${id}.name`),
                });
                onPress(b, () => {
                  sfx('tap');
                  v.inspect(true);
                  openInfo(
                    {
                      art: relicArt(id),
                      title: t(`relic.${id}.name`),
                      tag: t('status.onYou'),
                      tagCls: 'good',
                      desc: t(`relic.${id}.d`, { n: RELICS[id].n }),
                      ink: 'good',
                    },
                    () => v.inspect(false),
                  );
                });
                return b;
              })
          : [];
      box.replaceChildren(
        ...(passive ? [passive] : []),
        ...relics,
        ...list.map((id) => {
          const def = STATUSES[id];
          const b = h('button', {
            class: `status ${def.good ? 'good' : 'bad'}${def.span || def.progress ? ' draining' : ''}`,
            'data-status': id,
            'data-tone': statusTone(id, side),
            html: `${def.span || def.progress ? '<i class="drain"></i>' : ''}${icon(statusIcon(id, side))}<span></span>`,
            'aria-label': statusName(id, side),
          });
          onPress(b, () => showStatus(side, id));
          return b;
        }),
        ...(cursed ? [cursesChip()] : []),
      );
    }
    if (side === 'enemy') {
      const half = box.querySelector('.half');
      if (half) toggle(half, 'fired', combat.enemy.halfTriggered);
    }
    for (const b of box.children) {
      const relic = (b as HTMLElement).dataset.relic;
      if (relic) {
        const { progress, armed } = RELICS[relic];
        if (progress) {
          const fill = Math.floor(Math.min(1, Math.max(0, progress(combat))) * BAR_STEPS) / BAR_STEPS;
          b.querySelector<HTMLElement>('.drain')!.style.setProperty('--fill', String(fill));
        }
        if (armed) toggle(b, 'spent', !armed(combat));
        continue;
      }
      if ((b as HTMLElement).dataset.curses) {
        setText(b.querySelector('span')!, combat.curseCount());
        continue;
      }
      const id = (b as HTMLElement).dataset.status;
      if (!id) continue;
      // A status that is always shown (a hero's passive) reads as empty while it isn't up.
      const s = f.statuses[id] ?? { v: 0, t: 0 };
      const sd = STATUSES[id];
      const val = sd.passive ? '' : sd.kind !== 'timed' || sd.showStacks ? localNumber(s.v) : s.t > 999 ? '' : `${Math.ceil(s.t)}s`;
      setText(b.querySelector('span')!, val);
      // A draining bar: what's left of the timer, in steps; it blinks when it is about to run out.
      if (sd.span) {
        const left = s.v > 0 ? Math.min(1, Math.max(0, s.t / sd.span)) : 0;
        const fill = Math.ceil(left * BAR_STEPS) / BAR_STEPS;
        b.querySelector<HTMLElement>('.drain')!.style.setProperty('--fill', String(fill));
        toggle(b, 'low', fill > 0 && fill <= BAR_LOW);
      }
      // A status with a trigger: its bar fills up to the moment it goes off.
      if (sd.progress) {
        const fill = Math.floor(Math.min(1, Math.max(0, sd.progress(combat, side, s))) * BAR_STEPS) / BAR_STEPS;
        b.querySelector<HTMLElement>('.drain')!.style.setProperty('--fill', String(fill));
        if (sd.imminent) toggle(b, 'low', sd.imminent(s));
      }
    }
  };

  const intentValue = (m: MoveDef): string => {
    // Copying: how much it has stored so far.
    if (m.absorb) return combat.enemy.stored ? `+${combat.enemy.stored}` : '';
    if (m.dmg || m.release) {
      const d = combat.intentDamage(m);
      return m.hits && m.hits > 1 ? `${d}×${m.hits}` : String(d);
    }
    if (m.block) return String(Math.round(m.block * combat.enemy.dmgScale));
    return '';
  };

  /** How much the hit being charged will hurt, for the CSS (0 harmless, 1 a hit, 2 a heavy hit, 3 a lethal one). */
  const setThreat = (el: HTMLElement, level: number): void => {
    if (level) el.dataset.threat = String(level);
    else delete el.dataset.threat;
  };

  const setTone = (el: HTMLElement, tone: string | null): void => {
    if (tone) el.dataset.tone = tone;
    else delete el.dataset.tone;
  };

  const renderIntent = (): void => {
    const e = combat.enemy;
    const m = e.move;
    if (m !== lastMove) {
      lastMove = m;
      r.intent.dataset.intent = m.intent;
      setTone(r.intent, moveTone(m));
      setHtml(r.intentIco, icon(moveIcon(m)));
      setText(r.intentLbl, t(`move.${m.id}`));
      v.retrigger(r.intent, 'pop');
      if (m.intent === 'charge') {
        sfx('windup');
        v.toast(`${t(`enemy.${e.def.id}.name`)}: ${t('intent.charge')}`);
      }
    }
    // Countdown to the special move (left of the enemy's HP): its icon and in how many attacks it comes.
    const special = combat.nextSpecial();
    const isMain = m === combat.foe.main && !!special;
    const nextSig = isMain && special ? `${special.id}|${e.mainsLeft + 1}` : '';
    if (r.intentNext.dataset.sig !== nextSig) {
      r.intentNext.dataset.sig = nextSig;
      r.intentNext.hidden = !isMain;
      if (isMain && special) {
        r.intentNext.dataset.intent = special.intent;
        setTone(r.intentNext, moveTone(special));
        r.intentNext.innerHTML = `${icon(moveIcon(special))}<span>${t('combat.specialIn', { n: e.mainsLeft + 1 })}</span>`;
        r.intentNext.title = `${t('combat.afterAttacks', { n: e.mainsLeft + 1 })} ${t(`move.${special.id}`)}`;
      }
    }
    const p = Math.max(0, Math.min(1, e.timer / m.windup));
    r.timer.style.transform = `scaleX(${p.toFixed(3)})`;
    const rate = combat.enemyTimeRate();
    const left = rate > 0 ? Math.max(0, (m.windup - e.timer) / rate) : Infinity;
    // Stunned: the timer is on hold.
    // Tenths only when they matter (long fuses such as Guy Asleep's would not fit the box).
    setHtml(r.intentTime, rate > 0 ? `${left >= 10 ? Math.ceil(left) : decimal(left, 1)}s` : icon('pause'));
    const hostile = !v.state.ended && (m.intent === 'attack' || m.intent === 'charge' || !!m.release);
    toggle(r.intent, 'urgent', hostile && left < Math.min(CONFIG.urgentAt, m.windup * 0.5));
    toggle(r.intent, 'down', combat.result === 'win');
    // The enemy tenses up before the move lands: it crouches for a blow, swells for anything else, and shakes harder at the end.
    const winding = !v.state.ended && rate > 0 && m.intent !== 'idle' && left < Math.min(CONFIG.anticipate.soft, m.windup * 0.5);
    toggle(r.enemyArt, 'winding', winding);
    toggle(r.enemyArt, 'wind-hit', winding && hostile);
    toggle(r.enemyArt, 'wind-hard', winding && left < CONFIG.anticipate.hard);

    // Preview how much HP the hit will take (after Block), and flash the screen edges just before it lands.
    const hs = combat.hero;
    const incoming = hostile ? Math.max(0, combat.intentDamage(m) * (m.hits ?? 1) - hs.block) : 0;
    const value = intentValue(m);
    setText(r.intentVal, value);
    // The move's name shrinks into the room the number leaves it (a long name in Italian or Spanish on a small phone).
    const fitFor = `${m.id}|${value}`;
    const lbl = r.intentLbl;
    if (fitFor !== labelFitFor && lbl.clientWidth) {
      labelFitFor = fitFor;
      lbl.style.removeProperty('--fit');
      const pad = Number.parseFloat(getComputedStyle(lbl).paddingLeft) * 2;
      const fit = fitStep(lbl.clientWidth - pad, lbl.scrollWidth - pad);
      if (fit) lbl.style.setProperty('--fit', fit);
    }
    // Long before that the hostile enemy charges (an aura that grows in steps), a big count shows for the last seconds, and a heavy or lethal hit looks worse.
    const an = CONFIG.anticipate;
    const chargeAt = 1 - an.charge;
    const charge = hostile && rate > 0 ? Math.ceil(Math.max(0, Math.min(1, (p - chargeAt) / an.charge)) * an.chargeSteps) : 0;
    toggle(r.enemyArt, 'charging', charge > 0);
    if (charge !== lastCharge) {
      lastCharge = charge;
      r.enemyArt.style.setProperty('--charge', String(charge));
    }
    const lethalHit = hostile && combat.intentDamage(m) > 0 && incoming >= hs.hp && !combat.isImmune('hero');
    const threat = !incoming ? 0 : lethalHit ? 3 : incoming >= hs.maxHp * an.heavy ? 2 : 1;
    setThreat(r.enemyArt, threat);
    setThreat(r.count, threat);
    const secs = hostile && rate > 0 && left < an.count ? Math.ceil(left) : 0;
    toggle(r.count, 'on', secs > 0);
    if (secs > 0 && counted !== e.moveCount * 100 + secs) {
      counted = e.moveCount * 100 + secs;
      setText(r.count, String(secs));
      v.retrigger(r.count, 'pop');
      sfx('countTick');
      haptic('count');
    }
    // A sound cue just before each hit: knocks if it will hurt, a soft tick if Block covers it.
    if (hostile && combat.intentDamage(m) > 0 && left < 1 && warned !== e.moveCount) {
      warned = e.moveCount;
      sfx(incoming > 0 ? 'incoming' : 'incomingSafe');
    }
    // Block against the hit: the bar stands for the whole hit, the teal for the share of it Block takes.
    const hit = hostile ? combat.intentDamage(m) * (m.hits ?? 1) : 0;
    toggle(r.guard, 'off', hit <= 0);
    if (hit > 0) {
      const covered = `scaleX(${Math.min(1, hs.block / hit).toFixed(3)})`;
      if (r.guardFill.style.transform !== covered) r.guardFill.style.transform = covered;
      setText(r.guardTxt, `${hs.block} / ${hit}`);
    }
    const shown = incoming > 0 && left < 2.2;
    const lost = Math.min(hs.hp, incoming);
    r.incoming.style.left = `${((hs.hp - lost) / hs.maxHp) * 100}%`;
    r.incoming.style.width = shown ? `${(lost / hs.maxHp) * 100}%` : '0';
    toggle(v.el, 'danger', shown && left < 0.8);
    // The hit being charged would knock the hero out (Dodge would save them): alarm on the edges, and a siren once.
    const lethal = lethalHit;
    toggle(v.el, 'lethal', lethal);
    if (lethal && alarmed !== e.moveCount) {
      sfx('lethal');
      haptic('alarm');
    }
    alarmed = lethal ? e.moveCount : -1;
  };

  /** The update window: its question, then the fake progress bar (whole percents up to 90, then the decimals show). */
  const renderPopup = (): void => {
    const p = combat.isOver ? null : combat.popup;
    toggle(r.popup, 'on', !!p);
    if (!p) return;
    const installing = p.phase === 'install';
    toggle(r.popup, 'installing', installing);
    setText(r.popupText, t(installing ? 'combat.update.installing' : 'combat.update.body'));
    const ready = combat.canAnswerUpdate();
    r.popupUpdate.disabled = !ready;
    r.popupPostpone.disabled = !ready;
    if (!installing) return;
    const pct = combat.updateProgress();
    r.popupFill.style.transform = `scaleX(${(pct / 100).toFixed(3)})`;
    setText(r.popupPct, pct < 90 ? `${Math.floor(pct)}%` : `${decimal(Math.floor(pct * 100) / 100, 2)}%`);
  };

  /** The veil over the belt while the hero can't act: it fades out in steps as the stun runs out (`--left`, 1 to 0), the cards stay readable under it. */
  const renderTied = (): void => {
    const id = combat.isOver ? undefined : Object.keys(combat.hero.statuses).find((s) => combat.has('hero', s) && STATUSES[s].handsTied);
    toggle(r.stun, 'on', !!id);
    if (!id) {
      tiedId = '';
      tiedSpan = 0;
      return;
    }
    tiedSpan = Math.max(tiedSpan, combat.hero.statuses[id].t);
    if (id !== tiedId) {
      tiedId = id;
      r.stun.dataset.tone = statusTone(id, 'hero');
    }
    r.stun.style.setProperty('--left', (Math.ceil((combat.hero.statuses[id].t / tiedSpan) * STUN_STEPS) / STUN_STEPS).toFixed(2));
  };

  /** The stretch of the belt an enemy's status keeps shut (`lockedZone`), in the status's look (a hatched veil by default); it is measured from the side the cards come in from. */
  let zoneAt = '';
  const renderZone = (): void => {
    const id = combat.isOver ? undefined : Object.keys(combat.enemy.statuses).find((s) => combat.has('enemy', s) && STATUSES[s].lockedZone);
    const def = id ? STATUSES[id] : undefined;
    toggle(r.zone, 'on', !!def?.lockedZone);
    if (!id || !def?.lockedZone) return;
    r.zone.dataset.tone = def.tone;
    r.zone.dataset.look = def.look ?? '';
    const [from, to] = def.lockedZone(combat, combat.enemy.statuses[id]);
    const at = `${zoneStep(from)} ${zoneStep(to)}`;
    if (at !== zoneAt) {
      zoneAt = at;
      r.zone.style.setProperty('--from', zoneStep(from));
      r.zone.style.setProperty('--to', zoneStep(to));
    }
    toggle(r.zone, 'ltr', v.state.ltr);
  };

  const renderEnemyState = (): void => {
    const alarm = combat.isOver ? 0 : Math.floor(combat.enemyWarning() * BELT_ALARM_STEPS) / BELT_ALARM_STEPS;
    if (alarm !== beltAlarm) {
      beltAlarm = alarm;
      r.beltAlarm.style.setProperty('--alarm', String(alarm));
    }
    toggle(r.beltAlarm, 'blink', !combat.isOver && combat.enemyAlarming());
    toggle(r.weakSpot, 'on', !!combat.weakSpot && !combat.isOver);
    renderPopup();
    renderTied();
    renderZone();
    toggle(r.mop, 'on', combat.rustsBelt && !combat.isOver);
    toggle(r.mop, 'alarm', combat.rustAlarm && !combat.isOver);
    for (const spot of combat.rustSpots) {
      let el = rustEls.get(spot.id);
      if (!el) {
        el = h('i', { 'data-id': spot.id });
        el.style.left = `${spot.x * 100}%`;
        el.style.top = `${spot.y * 100}%`;
        rustEls.set(spot.id, el);
        r.rust.append(el);
      }
      // Scrubbing thins the patch out (stepped, like the rest of the motion).
      const grime = String(Math.ceil(spot.grime * 4) / 4);
      if (el.dataset.grime !== grime) {
        el.dataset.grime = grime;
        el.style.setProperty('--grime', grime);
      }
    }
    for (const [id, el] of rustEls) {
      if (combat.rustSpots.some((x) => x.id === id)) continue;
      el.remove();
      rustEls.delete(id);
    }
    // The sprite wears the look of the statuses it carries (and is enraged once its half-HP move has fired).
    const looks = new Set(LOOKS.filter((s) => combat.has('enemy', s.id)).map((s) => s.look));
    if (combat.enemy.halfTriggered && combat.enemy.def.onHalf) looks.add('enraged');
    for (const look of ALL_LOOKS) toggle(r.enemyArt, look, looks.has(look));
    // The hero's portrait does too (Dodge: it turns into a ghost).
    const heroLooks = new Set(LOOKS.filter((s) => combat.has('hero', s.id)).map((s) => s.look));
    for (const look of ALL_LOOKS) toggle(r.portrait, look, heroLooks.has(look));
    // The belt too, for the statuses that change its speed (Slowdown, Stalled, Hurry, Crunch).
    for (const look of ALL_LOOKS) toggle(r.belt, look, heroLooks.has(look));
    toggle(r.enemyArt, 'absorbing', !!combat.enemy.move.absorb && combat.enemyTimeRate() > 0);
    // Blackout: the cards hide what they do (their art, name and cost stay).
    toggle(v.el, 'blackout', combat.cardsHidden);
    // Before Clock in the belt and its cards are dimmed (they can still be held and read); they light up as the fight starts.
    toggle(v.el, 'waiting', v.state.waiting);
    // Autopilot: a blue fade at the belt's exit, where the cards play themselves.
    toggle(r.belt, 'autoplay', combat.isAutoplay());
    renderSparks();
    // Belt rows an enemy keeps shut are barred (the `rowsOpen` / `rowsClose` events slide the bars away or in).
    toggle(r.belt, 'row-shut', combat.rowsOpen < combat.beltRows);
  };

  // A boss with phases shows where each one starts on its HP bar: a tick at that share, dimmed once passed.
  const phaseTicks = (combat.enemy.def.phases ?? []).map((p) => {
    const el = h('i', { class: 'phase-tick', style: { left: `${p.at * 100}%` } });
    // Under the number, so it stays readable.
    r.eHp.querySelector('.txt')?.before(el);
    return { el, at: p.at };
  });
  const renderPhases = (): void => {
    for (const { el, at } of phaseTicks) toggle(el, 'passed', combat.enemy.hp <= combat.enemy.maxHp * at);
  };

  // The pay on offer, ticking down while the fight goes on: a second under par is a coin more (see `fightPay`).
  const renderPay = (): void => {
    const now = fightPay(combat.enemy.def.tier, v.state.waiting ? 0 : combat.time);
    setText(r.pay, now);
    toggle(r.payChip, 'spent', now <= fightPay(combat.enemy.def.tier, CONFIG.pay.par));
  };

  const renderMana = (): void => {
    const hs = combat.hero;
    const shown = Math.max(hs.maxMana, hs.mana);
    if (shown !== lastMaxMana) {
      lastMaxMana = shown;
      const had = r.pips.children.length;
      r.pips.replaceChildren(...Array.from({ length: shown }, (_, i) => h('div', { class: `pip ${had && i >= had ? 'gain' : ''}` })));
    }
    const pips = r.pips.children;
    const wanted = new Set(combat.belt.map((b) => combat.costOf(b.card)));
    for (let i = 0; i < pips.length; i++) {
      const p = pips[i] as HTMLElement;
      const full = i < hs.mana;
      toggle(p, 'full', full);
      const partial = i === hs.mana;
      toggle(p, 'partial', partial);
      // The filling pip grows in eighths, not smoothly: the bar ticks like everything else on screen.
      p.style.setProperty('--f', partial ? String(Math.floor((hs.manaTimer / hs.regen) * PIP_STEPS) / PIP_STEPS) : '0');
      if (full && i >= lastMana) {
        // The pip that has just filled pops (and throws sparks only when it is the last one: full mana); if a card on the belt was waiting for exactly this much, it lights up for it.
        const unlocks = !v.state.waiting && i + 1 === hs.mana && wanted.has(hs.mana);
        v.retrigger(p, unlocks ? 'unlock' : 'gain');
        if (!v.state.waiting && lastMana > 0 && hs.mana >= hs.maxMana) {
          const rc = p.getBoundingClientRect();
          burst('mana', rc.left + rc.width / 2, rc.top + rc.height / 2, 10, 0.5, 30);
        }
      }
    }
    lastMana = hs.mana;
    // Full: nothing more to gain by waiting, so the bar blinks to invite a play (once the fight has started).
    toggle(r.manaRow, 'full', !v.state.waiting && hs.mana >= hs.maxMana);
    setHtml(r.manaNum, `${hs.mana}<small>/${hs.maxMana}</small>`);
  };

  /** Sparks above and below the belt: two for every stack of a status with `beltSparks` (made as they are needed, each in its own spot). */
  const renderSparks = (): void => {
    const n = SPARKY.reduce((sum, s) => sum + combat.stacks('hero', s.id), 0);
    while (r.sparks.children.length < n * 2) {
      const k = r.sparks.children.length;
      r.sparks.append(
        h('i', { class: k % 2 ? 'bot' : 'top', style: { '--x': `${(((k >> 1) * 37 + 11) % 88) + 6}%`, '--d': `${-((k * 0.23) % 0.6)}s` } }),
      );
    }
    const lit = Math.min(n * 2, r.sparks.children.length);
    for (let i = 0; i < r.sparks.children.length; i++) toggle(r.sparks.children[i], 'on', i < lit);
    if (SPARKY[0]) r.sparks.dataset.tone = SPARKY[0].tone;
  };

  const renderHeroExtras = (): void => {
    const hs = combat.hero;
    // Low on HP: the portrait sweats and shivers.
    const low = hs.hp > 0 && hs.hp <= hs.maxHp * CONFIG.heroLowHp;
    toggle(r.portrait, 'low', low);
    v.mood.setLow(low);
    // The ability charges with mana: it lights up once the hero can afford it.
    r.ability.style.setProperty('--p', String(Math.min(1, hs.mana / combat.abilityCost())));
    toggle(r.ability, 'ready', combat.abilityReady());
    toggle(r.ability, 'spent', combat.abilitySpent);
  };

  return {
    render() {
      renderBar(r.eHp, r.eBlock, combat.enemy);
      renderPhases();
      renderPay();
      renderBar(r.hHp, r.hBlock, combat.hero);
      renderStatuses('enemy', r.eStatus);
      renderStatuses('hero', r.hStatus);
      renderIntent();
      renderEnemyState();
      renderMana();
      renderHeroExtras();
    },
  };
}
