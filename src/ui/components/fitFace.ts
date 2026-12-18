/**
 * A card face's glyph row that is wider than the face (a long rule such as `{dmg:0}×{cards}`) shrinks until it fits inside the face's padding,
 * so no glyph touches the sides. The CSS reads `--fit` (1 = as written); rows are measured as cards are added to the page and whenever a
 * fight rewrites a face's numbers. A card's name that spills out of its band steps down a size the same way.
 */

/** A card name's sizes, largest first (classes in cards.css): its length picks one when the card is drawn, the page steps it down while it still spills out. */
export const NAME_SIZES = ['', 'long', 'xlong', 'xxlong', 'xxxlong'] as const;

/** Steps of the shrink: a row only ever takes one of these sizes, so a changing number does not make it flicker. */
const FIT_STEPS = 20;

/** The `--fit` that brings `width` into `room`, a step of `FIT_STEPS` (null when it fits as written). */
export const fitStep = (room: number, width: number): string | null =>
  width > room && room > 0 ? (Math.floor((room / width) * FIT_STEPS) / FIT_STEPS).toFixed(2) : null;

function shrinkToFit(row: HTMLElement): void {
  row.style.removeProperty('--fit');
  const face = row.closest<HTMLElement>('.c-face');
  if (!face?.offsetWidth) return;
  // The row can't shrink under its content (`nowrap`), so its own box is the width of what it holds.
  const box = row.getBoundingClientRect();
  const style = getComputedStyle(face);
  // Rects carry any transform the card is under (a card being dealt is scaled), the layout sizes do not: the scale puts them in one unit.
  const scale = face.getBoundingClientRect().width / face.offsetWidth;
  const room = (face.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight)) * scale;
  const fit = fitStep(room, box.width);
  if (fit) row.style.setProperty('--fit', fit);
}

/**
 * More lines than its band holds: a word too long for the line (an Italian compound), glyphs wider than a letter (Chinese). Lines are
 * counted, not the text's height: a pixel font's line box is shorter than its glyphs' box, and two lines that look fine would read as spilling.
 */
function spills(name: HTMLElement): boolean {
  if (!name.offsetHeight) return false;
  const text = document.createRange();
  text.selectNodeContents(name);
  const lines = new Set([...text.getClientRects()].map((r) => Math.round(r.top))).size;
  return lines * Number.parseFloat(getComputedStyle(name).lineHeight) > name.clientHeight + 1;
}

/** One size down; false when the name is already at the smallest. */
function sizeDown(name: HTMLElement): boolean {
  const at = NAME_SIZES.reduce((k, size, i) => (size && name.classList.contains(size) ? i : k), 0);
  if (at === NAME_SIZES.length - 1) return false;
  if (NAME_SIZES[at]) name.classList.remove(NAME_SIZES[at]);
  name.classList.add(NAME_SIZES[at + 1]);
  return true;
}

/** The names that spill out step down together: one layout per step, however many cards came in at once (a handbook page). */
function fitNames(names: HTMLElement[]): void {
  let left = names.filter(spills);
  while (left.length) left = left.filter(sizeDown).filter(spills);
}

/** Starts watching the page: call once. */
export function fitFaces(): void {
  // Measured in the observer itself (a microtask, before the next paint): a face the fight rewrites every few frames would otherwise
  // show one frame at full size before it shrinks, which flickers.
  new MutationObserver((mutations) => {
    const names: HTMLElement[] = [];
    for (const m of mutations)
      for (const node of m.addedNodes) {
        if (!(node instanceof HTMLElement) || !node.isConnected) continue;
        if (node.matches('.gl')) shrinkToFit(node);
        for (const row of node.querySelectorAll<HTMLElement>('.gl')) shrinkToFit(row);
        if (node.matches('.c-name')) names.push(node);
        names.push(...node.querySelectorAll<HTMLElement>('.c-name'));
      }
    fitNames(names);
  }).observe(document.documentElement, { childList: true, subtree: true });
}
