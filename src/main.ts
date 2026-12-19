// The Latin subset only: English, Italian and Spanish need nothing more (Chinese takes the system's font), and the offline worker would otherwise download the Thai,
// Vietnamese and Latin Extended files too. A language with letters beyond Latin-1 needs its subset here (`latin-ext-500.css`…).
import '@fontsource/silkscreen/latin-400.css';
import '@fontsource/silkscreen/latin-700.css';
import '@fontsource/chakra-petch/latin-500.css';
import '@fontsource/chakra-petch/latin-700.css';
import './styles/index.css';

import { detectLocale, setLocale, setStringValues, t } from './core/i18n';
import { randomSeed } from './core/rng';
import { setSfxVolume, unlockAudio } from './audio/sfx';
import { musicTrack, playMusic, setMusicVolume, suspendMusic } from './audio/music';
import { trackFight, trackRun } from './analytics';
import { sendCrash } from './feedback/firebase';
import { ACT_DEFS, actDef, MAIN_ACTS } from './data/acts';
import { CONFIG, type RewardKind } from './data/config';
import { ENEMIES } from './data/enemies';
import { VALUES } from './data/values';
import { logFight, resetFightLog, saveFightLog } from './ui/components/debugLog';
import { Combat } from './game/combat';
import {
  abandonRun,
  addCard,
  advance,
  applyCombat,
  clearRun,
  combatSetup,
  currentNode,
  FIRST_RUN_SEED,
  SCRIPTED_ACTS,
  finishRun,
  loadRun,
  mapAct,
  newRun,
  type NodeType,
  offerReward,
  pendingReward,
  rewardAdds,
  rewardKindOf,
  rollRewards,
  saveRun,
  type RewardOffer,
  type RunState,
} from './game/run';
import { contractSigned, lastEnemies, rankPick, reachAct, setLastEnemies, startingFirstRun, unmetActs, weekendOpen } from './game/meta';
import { settings } from './game/settings';
import type { HeroId } from './game/types';
import { confirmModal, initApp, openModal, type Screen, show } from './ui/app';
import { fitFaces } from './ui/components/fitFace';
import { h, keepPressedClicks } from './ui/dom';
import { applyCardArt, openDebugFight, openDebugMenu, pressureInfo } from './ui/components/debugMenu';
import { initFx } from './ui/fx/fx';
import { initRotateBanner } from './ui/components/rotateBanner';
import { initWings } from './ui/components/wings';
import { CARD_ART } from './ui/art/cardArt';
import { preloadArt } from './ui/art/riso';
import { CREATURES } from './ui/art/creatures';
import { RELIC_SPRITES } from './ui/art/relics';
import { PROP_SPRITES, ROOM_SPRITES } from './ui/art/rooms';
import { ICONS } from './ui/art/icons';
import { combatScreen } from './ui/combat/combatScreen';
import { bossBeaten, endScreen } from './ui/screens/end';
import { heroSelectScreen } from './ui/screens/heroSelect';
import { journeyScreen, NODE_ICON } from './ui/screens/journey';
import { restScreen } from './ui/screens/rest';
import { promotionScreen } from './ui/screens/promotion';
import { copyRoomScreen } from './ui/screens/copyRoom';
import { tailorScreen } from './ui/screens/tailor';
import { lostFoundScreen } from './ui/screens/lostFound';
import { vendingScreen } from './ui/screens/vending';
import { crossTrainingScreen } from './ui/screens/crossTraining';
import { restructuringScreen } from './ui/screens/restructuring';
import { wheelScreen } from './ui/screens/wheel';
import { lunchScreen } from './ui/screens/lunch';
import { lotteryScreen } from './ui/screens/lottery';
import { rewardScreen } from './ui/screens/reward';
import { studioScreen } from './ui/screens/studio';
import { languageScreen } from './ui/screens/language';
import { splashScreen, titleScreen } from './ui/screens/title';
import { compendiumScreen } from './ui/screens/compendium';

let run: RunState | null = null;
/** Debug: the map shows every room, fog or not. */
let revealMap = false;

/** A room or reward screen wears the colours of the act it is in (the map and the fights do it themselves). */
function inAct(screen: Screen, r: RunState): Screen {
  screen.el.dataset.act = String(currentNode(r).act);
  return screen;
}

/** The rooms that aren't fights: each one is a screen that calls back when the player is done. */
const ROOMS: Partial<Record<NodeType, (run: RunState, onDone: () => void) => Screen>> = {
  rest: restScreen,
  promotion: promotionScreen,
  copy: copyRoomScreen,
  tailor: tailorScreen,
  lostFound: lostFoundScreen,
  vending: vendingScreen,
  crossTraining: crossTrainingScreen,
  restructuring: restructuringScreen,
  wheel: wheelScreen,
  lunch: lunchScreen,
  lottery: lotteryScreen,
};

function goTitle(): void {
  playMusic('menu');
  const saved = loadRun();
  show(
    titleScreen({
      save: saved,
      onContinue: () => {
        run = loadRun();
        if (!run) {
          goTitle();
          return;
        }
        // A saved run whose node was already completed resumes on the map, choosing the next one (or on its reward, if it was left open).
        const pending = pendingReward(run);
        if (pending) showReward(run, pending);
        else goJourney();
      },
      onNewRun: () => {
        if (loadRun()) confirmModal(t('menu.abandonConfirm'), t('common.confirm'), goHeroSelect, t('common.cancel'));
        else goHeroSelect();
      },
      onCompendium: () => show(compendiumScreen(goTitle)),
      onDebugFight: () => void openDebugFight(debugFight),
    }),
  );
}

function goHeroSelect(first?: HeroId): void {
  show(heroSelectScreen(startRun, goTitle, first, goHeroSelect));
}

function startRun(hero: HeroId): void {
  // The first time an act is met its rooms and enemies are always the same (and the very first run too: seed, no rank).
  const first = startingFirstRun();
  const scripted = unmetActs(SCRIPTED_ACTS);
  // A hero who has won a full day also has the bonus acts (the weekend) after the main ones.
  const open = !first && weekendOpen(hero);
  run = newRun(hero, first ? FIRST_RUN_SEED : randomSeed(), scripted, lastEnemies(), open ? ACT_DEFS.length : MAIN_ACTS, first ? 0 : rankPick(hero));
  setLastEnemies(run.nodes.flatMap((n) => (n.enemy ? [n.enemy] : [])));
  resetFightLog();
  goJourney();
}

/** Debug: a fresh run whose first fight is against the chosen enemy. */
function debugFight(hero: HeroId, enemy: string, cards: string[], bigHp: boolean): void {
  run = newRun(hero, randomSeed());
  resetFightLog();
  if (bigHp) run.hp = run.maxHp = CONFIG.debugHp;
  for (const id of cards) addCard(run, id);
  run.nodes[run.current].enemy = enemy;
  enterNode();
}

/** At the foot of the last main act's boss, in a run that has the weekend: the choice between going on and clocking out with the win. */
function atWeekendFork(r: RunState): boolean {
  const node = currentNode(r);
  return r.cleared && node.type === 'boss' && node.act === MAIN_ACTS && node.next.length > 0;
}

function goJourney(weekend = false): void {
  if (!run) {
    goTitle();
    return;
  }
  if (!weekend && atWeekendFork(run)) {
    const r = run;
    openModal({
      title: t('weekend.title'),
      cls: 'weekend-fork',
      body: t('weekend.body', { beaten: bossBeaten(r) }),
      dismissable: false,
      actions: [
        { label: t('weekend.go'), onClick: () => goJourney(true) },
        { label: t('weekend.stop'), cls: 'secondary', onClick: () => endRun(r, true) },
      ],
    });
    return;
  }
  playMusic(actDef(mapAct(run)).mapMusic);
  reachAct(mapAct(run));
  saveRun(run);
  show(journeyScreen(run, enterNode, goTitle, debugMap, revealMap));
}

/** Debug: the map's cheat menu. Rewards and rooms on demand, then back to the map with the current room as it was. */
function debugMap(): void {
  if (!run) return;
  const r = run;
  const cleared = r.cleared;
  const back = (): void => {
    r.cleared = cleared;
    goJourney();
  };
  const reward = (kind: RewardKind) => (): void => show(inAct(rewardScreen(r, rollRewards(r, kind), rewardAdds(kind), back), r));
  const rooms = Object.entries(ROOMS).map(([type, screen]) => ({
    label: t(`journey.node.${type as NodeType}`),
    icon: NODE_ICON[type as NodeType],
    run: () => {
      playMusic('rest');
      show(inAct(screen(r, back), r));
    },
  }));
  // As if the boss of the act on the map had just fallen: a new shift starts rested (the last act has nothing after it).
  const boss = r.nodes.find((n) => n.act === mapAct(r) && n.type === 'boss');
  const nextAct = boss?.next.length
    ? {
        label: t('debug.nextAct'),
        icon: NODE_ICON.boss,
        run: () => {
          r.current = boss.id;
          r.path.push(boss.id);
          r.cleared = true;
          r.hp = r.maxHp;
          goJourney();
        },
      }
    : null;
  // In the last act: end the run as a win right away.
  const victory =
    mapAct(r) === Math.max(...r.nodes.map((n) => n.act)) ? { label: t('debug.victory'), icon: 'medal', run: () => endRun(r, true) } : null;
  openDebugMenu(
    t('debug.mapMenu'),
    [
      { label: t('debug.rewardFight'), icon: 'cards', run: reward('fight') },
      { label: t('debug.rewardElite'), icon: 'medal', run: reward('elite') },
      { label: t('debug.rewardBoss'), icon: 'tophat', run: reward('boss') },
      ...rooms,
      {
        label: t('debug.heal'),
        icon: 'heart',
        run: () => {
          r.hp = r.maxHp;
          goJourney();
        },
      },
      { label: t('debug.skipRoom'), icon: 'check', run: nextNode },
      {
        label: t(revealMap ? 'debug.hideRooms' : 'debug.revealRooms'),
        icon: 'watchEye',
        run: () => {
          revealMap = !revealMap;
          goJourney();
        },
      },
      ...(nextAct ? [nextAct] : []),
      ...(victory ? [victory] : []),
    ],
    { info: pressureInfo(r) },
  );
}

/** Enters the current node, or first moves to `to` when the current one is already cleared. */
function enterNode(to?: number): void {
  if (!run) return;
  if (run.cleared && !advance(run, to)) return;
  const node = currentNode(run);
  const room = ROOMS[node.type];
  if (room) {
    playMusic('rest');
    show(inAct(room(run, nextNode), run));
    return;
  }
  // Each shift has its own fight music (by the enemy's act, so debug fights match too).
  const def = actDef(ENEMIES[node.enemy!].act);
  playMusic(node.type === 'boss' ? (def.bossMusic ?? 'boss') : node.type === 'elite' ? (def.eliteMusic ?? 'elite') : def.music);
  const combat = new Combat(combatSetup(run));
  combat.setDebugPace(settings.debugRegen, settings.debugBelt);
  if (import.meta.env.DEV) Object.assign(window, { __combat: combat });
  saveRun(run);
  show(combatScreen(run, combat, { onEnd: afterCombat, onQuit: abandon, onMenu: goTitle }));
}

function afterCombat(combat: Combat): void {
  if (!run) return;
  const r = run;
  logFight(r, combat);
  applyCombat(r, combat);
  playMusic('menu');
  const node = currentNode(r);
  trackFight(r, combat.enemy.def.id, combat.result === 'win');
  if (combat.result === 'lose' || (combat.result === 'win' && node.next.length === 0)) {
    endRun(r, combat.result === 'win');
    return;
  }
  // Elites and act bosses pay better (bosses in legendary cards only).
  const picks = rollRewards(r, rewardKindOf(r));
  offerReward(r, picks);
  saveRun(r);
  showReward(r, picks);
}

function showReward(r: RunState, picks: RewardOffer[]): void {
  show(inAct(rewardScreen(r, picks, rewardAdds(rewardKindOf(r)), nextNode), r));
}

/** After a node: back to the map to choose the next one, or the victory screen at the end of the run. */
function nextNode(): void {
  if (!run) return;
  run.cleared = true;
  delete run.reward;
  if (!currentNode(run).next.length) {
    endRun(run, true);
    return;
  }
  goJourney();
}

function endRun(r: RunState, won: boolean): void {
  trackRun(r, won ? 'win' : 'lose');
  saveFightLog(won ? 'won' : 'lost');
  show(endScreen(r, won, finishRun(r, won), goHeroSelect, goTitle, (section) => show(compendiumScreen(goTitle, section))));
}

function abandon(): void {
  if (run) {
    trackRun(run, 'abandon');
    saveFightLog('abandoned');
    abandonRun(run);
  } else clearRun();
  run = null;
  goTitle();
}

/**
 * Last resort for a bug: after an uncaught error the game's state can't be trusted (a throw in a frame even stops the
 * loop), so the only way on is a reload; the run resumes from its save at the start of the floor.
 */
function catchCrashes(): void {
  let crashed = false;
  const crash = (err: unknown): void => {
    if (crashed) return;
    crashed = true;
    suspendMusic(true);
    const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    const report = [`Punchcard ${__APP_VERSION__}`, navigator.userAgent, (err instanceof Error && err.stack) || msg].join('\n');
    sendCrash(report);
    const modal = openModal({
      title: t('crash.title'),
      body: h('div', null, h('p', null, t('crash.body')), h('code', { class: 'crash-detail' }, msg)),
      dismissable: false,
      actions: [
        { label: t('crash.restart'), cls: 'cta', onClick: () => location.reload() },
        {
          label: t('crash.copy'),
          cls: 'secondary crash-copy',
          onClick: () => {
            // No clipboard outside secure contexts (e.g. the dev server on the LAN): the error stays readable on screen.
            void navigator.clipboard?.writeText(report).then(
              () => {
                modal.el.querySelector('.crash-copy')!.textContent = t('crash.copied');
              },
              () => {},
            );
            return false;
          },
        },
      ],
    });
  };
  // Errors without an Error object ("Script error." from other origins, ResizeObserver notices) aren't ours.
  addEventListener('error', (e) => {
    if (e.error) crash(e.error);
  });
  addEventListener('unhandledrejection', (e) => crash(e.reason));
}

async function boot(): Promise<void> {
  // A first launch opens on the language screen, already in the language the browser prefers.
  const choosing = !contractSigned() && !settings.localeChosen;
  await setLocale(choosing ? detectLocale() : settings.locale);
  setStringValues(VALUES);
  setSfxVolume(settings.sfxVolume);
  setMusicVolume(settings.musicVolume);
  document.addEventListener('visibilitychange', () => suspendMusic(document.hidden));
  document.documentElement.classList.toggle('reduce-motion', settings.reduceMotion);
  applyCardArt();
  const root = document.getElementById('app')!;
  initApp(root);
  catchCrashes();
  initFx(root);
  initWings(() => run);
  initRotateBanner();
  // Browsers only allow audio after a user gesture.
  addEventListener('pointerdown', unlockAudio, { passive: true });
  addEventListener('keydown', unlockAudio);
  keepPressedClicks();
  fitFaces();
  // Offline play: the built game keeps itself in a cache (`src/sw.js`); never in dev, where the files change all the time.
  if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
  // Pixel art is generated from the vector sources once, in the background: the first screen opens at once and gets its art as it is built.
  void preloadArt({ creatures: { ...CREATURES, ...RELIC_SPRITES, ...ROOM_SPRITES, ...PROP_SPRITES }, icons: ICONS, scenes: CARD_ART });
  // The employment contract only until it's signed (then the studio's card); afterwards the game opens on the title.
  if (contractSigned()) goTitle();
  else if (choosing) show(languageScreen());
  else show(splashScreen(() => show(studioScreen(goTitle))));
  if (import.meta.env.DEV)
    Object.assign(window, {
      __game: {
        get run() {
          return run;
        },
        nextNode,
        goJourney,
        musicTrack,
      },
    });
}

void boot();
