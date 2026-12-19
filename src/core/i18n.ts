import en, { type EnKey } from '../i18n/en';

export type Dict = Record<string, string>;

/**
 * Prefixes of ids built at runtime (e.g. `card.${id}.name`); they are checked by tests/content.test.ts.
 * Any other key must be a literal id from en.ts, so a typo fails the typecheck.
 */
type DynamicPrefix =
  | 'card'
  | 'enemy'
  | 'move'
  | 'status'
  | 'kw'
  | 'hero'
  | 'type'
  | 'rarity'
  | 'journey.node'
  | 'journey.actName'
  | 'howto'
  | 'compendium'
  | 'intent'
  | 'perk'
  | 'wheel'
  | 'relic'
  | 'rank'
  | 'hex'
  | 'drink'
  | 'task';
export type TKey = EnKey | `${DynamicPrefix}.${string}`;
export type Params = Record<string, string | number>;

/** English: the source of every key, and what a string missing from another language falls back on. */
const base: Dict = en;

/**
 * Registered locales. Add a new language by creating `src/i18n/<code>.ts` and registering it here.
 * Only English is in the main bundle (it is the fallback): the others are downloaded when picked, a third of the code less to wait for.
 */
const locales: Record<string, { name: string; load: () => Promise<Dict> }> = {
  en: { name: 'English', load: async () => base },
  it: { name: 'Italiano', load: async () => (await import('../i18n/it')).default },
  es: { name: 'Español', load: async () => (await import('../i18n/es')).default },
  zh: { name: '中文', load: async () => (await import('../i18n/zh')).default },
};

let current = 'en';
let dict = base;

export const availableLocales = (): { code: string; name: string }[] => Object.entries(locales).map(([code, l]) => ({ code, name: l.name }));

/** The registered language the browser prefers (its first language that is one of ours), or the default one. */
export function detectLocale(): string {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const code = tag.toLowerCase().split('-')[0];
    if (locales[code]) return code;
  }
  return 'en';
}

/** Switches the strings to a registered language, once its file is loaded (an unknown code, or a file that can't be fetched, keeps the current one). */
export async function setLocale(code: string): Promise<void> {
  if (!locales[code]) return;
  try {
    dict = await locales[code].load();
  } catch {
    return;
  }
  current = code;
  decimals.clear();
  document.documentElement.lang = code;
}

export const getLocale = (): string => current;

/** A number as the language writes it (0,5 in Italian): the rules' numbers and the cards' values. */
export const localNumber = (n: number): string => n.toLocaleString(current);

/** Decimal formatters in the language's own style, one per number of digits (the HUD writes a timer every frame). */
const decimals = new Map<number, Intl.NumberFormat>();

/** `n` with exactly `digits` decimals, as the language writes it (6,9 in Italian, 6.9 in English), like the rule numbers `t` fills in. */
export function decimal(n: number, digits: number): string {
  let format = decimals.get(digits);
  if (!format) {
    format = new Intl.NumberFormat(current, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    decimals.set(digits, format);
  }
  return format.format(n);
}

/** Numbers that rules text quotes as `{$name}` (see `data/values.ts`): the game registers them once at boot. */
let values: Params = {};
export const setStringValues = (v: Params): void => {
  values = v;
};

/**
 * Translates `key`, interpolating `{name}` params and the game's named `{$value}`s.
 * Plurals: `{n|card|cards}` picks a form through Intl.PluralRules for the param `n`.
 */
export function t(key: TKey, params?: Params): string {
  let s = dict[key] ?? base[key];
  if (s === undefined) {
    if (import.meta.env?.DEV) console.warn(`[i18n] missing key: ${key}`);
    return key;
  }
  s = s.replace(/\{\$(\w+)\}/g, (m, name: string) => {
    // A rule's number in the language's own style (1,5 s in Italian and Spanish).
    if (name in values) return typeof values[name] === 'number' ? localNumber(values[name]) : values[name];
    if (import.meta.env?.DEV) console.warn(`[i18n] unknown value ${m} in ${key}`);
    return m;
  });
  if (!params) return s;
  const rules = new Intl.PluralRules(current);
  s = s.replace(/\{(\w+)\|([^|}]*)\|([^}]*)\}/g, (_, p: string, one: string, other: string) =>
    rules.select(Number(params[p])) === 'one' ? one : other,
  );
  return s.replace(/\{(\w+)\}/g, (m, p: string) => {
    if (!(p in params)) return m;
    const v = params[p];
    return typeof v === 'number' ? localNumber(v) : v;
  });
}
