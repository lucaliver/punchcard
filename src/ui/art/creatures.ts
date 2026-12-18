import { heroMoods } from './heroMoods';
import { sprite } from './riso';

/**
 * Hand-built vector creatures on a 200×200 grid. Parts carry classes (`.eye`, `.limb`)
 * that CSS animates. Gradient ids are prefixed per creature to avoid collisions.
 */
export const OUT = 'stroke="#120e18" stroke-width="3" stroke-linejoin="round"';

export const lg = (id: string, a: string, b: string, x2 = 0, y2 = 1): string =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg = (id: string, a: string, b: string): string =>
  `<radialGradient id="${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const glow = (id: string, color: string): string =>
  `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity=".9"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
const eyes = (x1: number, x2: number, y: number, r: number, color: string, id: string): string =>
  `<g class="eye"><circle cx="${x1}" cy="${y}" r="${r * 2.6}" fill="url(#${id})"/><circle cx="${x2}" cy="${y}" r="${r * 2.6}" fill="url(#${id})"/><circle cx="${x1}" cy="${y}" r="${r}" fill="${color}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${color}"/><circle cx="${x1 - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/><circle cx="${x2 - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/></g>`;
export const shadow = `<ellipse cx="100" cy="188" rx="62" ry="9" fill="#000" opacity=".35"/>`;

/** The Snitch: a round purple rat in a hi-vis vest, buck teeth, beady red eyes, a notepad of names in one paw and a pencil in the other, a sweat drop for his guilty conscience. */
const snitch = `
<defs>${rg('sn-b', '#c8a8f8', '#4a2a9a')}${rg('sn-e', '#ffb8dc', '#e0408a')}${glow('sn-g', '#ff3b3b')}</defs>
${shadow}
<path class="limb" d="M150 168c34 4 48-16 40-36-3-8-12-8-11 0 4 12-6 22-28 20" fill="none" stroke="#120e18" stroke-width="10" stroke-linecap="round"/><path class="limb" d="M150 168c34 4 48-16 40-36-3-8-12-8-11 0 4 12-6 22-28 20" fill="none" stroke="#ff8ac8" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="72" cy="182" rx="18" ry="8" fill="#ff8ac8" ${OUT}/><ellipse cx="128" cy="182" rx="18" ry="8" fill="#ff8ac8" ${OUT}/>
<ellipse cx="100" cy="136" rx="54" ry="48" fill="url(#sn-b)" ${OUT}/>
<path d="M62 112c10-8 20-10 30-8l4 70c-14 2-26 0-36-6-6-16-6-38 2-56zM138 112c-10-8-20-10-30-8l-4 70c14 2 26 0 36-6 6-16 6-38-2-56z" fill="#ffd900" ${OUT}/>
<path d="M58 140h38M104 140h38" stroke="#ff3d9a" stroke-width="8"/>
<g transform="rotate(-10 40 140)"><rect x="18" y="114" width="40" height="48" rx="3" fill="#f6f0e4" ${OUT}/><path d="M24 130h28M24 140h28M24 150h18" stroke="#1c5fd0" stroke-width="4"/><path d="M18 116h40" stroke="#120e18" stroke-width="6"/></g>
<circle cx="58" cy="148" r="9" fill="url(#sn-e)" ${OUT}/>
<g class="limb"><path d="M144 164l24-46 9 5-24 46z" fill="#ffd900" ${OUT}/><path d="M144 164l9 5-10 7z" fill="#120e18"/><path d="M168 118l9 5 3-6-8-5z" fill="#ff8ac8" ${OUT}/></g>
<circle cx="150" cy="156" r="9" fill="url(#sn-e)" ${OUT}/>
<circle cx="52" cy="48" r="26" fill="url(#sn-b)" ${OUT}/><circle cx="52" cy="48" r="15" fill="url(#sn-e)"/>
<circle cx="148" cy="48" r="26" fill="url(#sn-b)" ${OUT}/><circle cx="148" cy="48" r="15" fill="url(#sn-e)"/>
<circle cx="100" cy="76" r="42" fill="url(#sn-b)" ${OUT}/>
<ellipse cx="100" cy="98" rx="20" ry="15" fill="#e8d8ff" ${OUT}/>
<ellipse cx="100" cy="90" rx="9" ry="7" fill="#ff3d9a" ${OUT}/>
<path d="M92 104h7v10h-7zM101 104h7v10h-7z" fill="#f6f0e4" ${OUT}/>
<path d="M82 94l-28-6M82 100l-26 6M118 94l28-6M118 100l26 6" stroke="#f6f0e4" stroke-width="2.5" opacity=".8"/>
${eyes(84, 116, 68, 7, '#ff4a3a', 'sn-g')}
<path d="M66 54l26 10M134 54l-26 10" stroke="#120e18" stroke-width="7" stroke-linecap="round"/>
<path d="M142 40c4 6 5 10 0 12-5-2-4-6 0-12z" fill="#9ab8f0" ${OUT}/>`;

/** Senior Boomer: forty years on the line and still clocking in. A round skeleton with a comb-over, huge glasses, a walrus mustache, a mug and a box cutter, trousers up to the armpits. */
const seniorBoomer = `
<defs>${rg('bo-b', '#fbf6e6', '#c8bc96')}${rg('bo-s', '#b8d0f8', '#2a5ab8')}${rg('bo-t', '#c8946a', '#5a3a1a')}</defs>
${shadow}
<path d="M62 190l4-12h28l2 12zM106 190l2-12h28l4 12z" fill="#120e18" ${OUT}/>
<path d="M66 150h68l-2 32h-24l-8-12-8 12H68z" fill="url(#bo-t)" ${OUT}/>
<ellipse cx="100" cy="124" rx="56" ry="46" fill="url(#bo-s)" ${OUT}/>
<path d="M60 150c26 10 54 10 80 0v10c-26 10-54 10-80 0z" fill="url(#bo-t)" ${OUT}/><rect x="92" y="148" width="16" height="12" fill="#ffd900" ${OUT}/>
<path d="M82 90l18 14 18-14 6 10-24 12-24-12z" fill="#f6f0e4" ${OUT}/>
<path d="M95 104h10l5 10-6 44-4 6-4-6-6-44z" fill="#ff3d9a" ${OUT}/>
<rect x="116" y="118" width="22" height="18" fill="#9ab8f0" ${OUT}/><path d="M121 108v14M127 108v14M133 108v14" stroke="#ff3d9a" stroke-width="4"/>
<!-- bony arms: mug (left) and box cutter (right) -->
<path d="M52 108L38 136 54 148" stroke="#120e18" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 108L38 136 54 148" stroke="#f6f0e4" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g class="limb"><rect x="22" y="140" width="26" height="28" fill="#f6f0e4" ${OUT}/><path d="M48 146h8c6 0 6 14 0 14h-8" fill="none" stroke="#120e18" stroke-width="3"/><rect x="22" y="148" width="26" height="8" fill="#1c5fd0"/><path d="M30 134c-3-4 3-6 0-10M40 134c-3-4 3-6 0-10" stroke="#f6f0e4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<path d="M148 108L166 132 156 150" stroke="#120e18" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M148 108L166 132 156 150" stroke="#f6f0e4" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g class="limb"><rect x="150" y="150" width="12" height="26" rx="3" fill="#ff9a1e" ${OUT}/><path d="M152 150l-2-20 12 6-2 14z" fill="#c8c0d8" ${OUT}/></g>
<!-- skull head -->
<ellipse cx="100" cy="58" rx="40" ry="42" fill="url(#bo-b)" ${OUT}/>
<path d="M76 90h48v10c0 6-6 10-12 10H88c-6 0-12-4-12-10z" fill="url(#bo-b)" ${OUT}/><path d="M86 96v12M94 96v13M106 96v13M114 96v12" stroke="#120e18" stroke-width="2"/>
<path d="M66 40c4-8 12-12 22-12M70 34c14-10 40-10 60 4M72 42c20-10 36-10 56 0" stroke="#120e18" stroke-width="3" fill="none" stroke-linecap="round" opacity=".0"/>
<path d="M62 36c8-14 22-18 38-18s30 6 38 20c-14-6-24-8-34-6-12 0-24 2-42 4z" fill="#d8d0c0" ${OUT}/><path d="M70 30c20-10 40-10 58 2M76 38c18-6 34-6 50 0" stroke="#120e18" stroke-width="2" fill="none"/>
<g ${OUT}><circle cx="84" cy="62" r="17" fill="#f6f0e4"/><circle cx="116" cy="62" r="17" fill="#f6f0e4"/></g><path d="M101 62h-2" stroke="#120e18" stroke-width="4"/>
<g class="eye" fill="#120e18"><circle cx="86" cy="64" r="5"/><circle cx="114" cy="64" r="5"/></g>
<path d="M68 46l16 4M132 46l-16 4" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<path d="M96 76l-4 8h16l-4-8z" fill="#120e18"/>
<path d="M70 92c8-8 20-8 30-2 10-6 22-6 30 2-6 8-20 8-30 2-10 6-24 6-30-2z" fill="#d8d0c0" ${OUT}/>`;

/** Toxic Coworker: a smug green toad on the phone, an iced coffee in the other hand, bubbles of gossip floating about and poison dripping from the smirk. */
const toxicCoworker = `
<defs>${rg('tc-b', '#8ad060', '#16402a')}${rg('tc-bl', '#fbf4c0', '#c8d880')}${rg('tc-w', '#ff9ad0', '#c02a80')}</defs>
${shadow}
<!-- gossip bubbles -->
<g class="limb"><ellipse cx="150" cy="30" rx="26" ry="16" fill="#f6f0e4" ${OUT}/><path d="M132 42l-6 12 16-8z" fill="#f6f0e4" ${OUT}/><circle cx="138" cy="30" r="4" fill="#120e18"/><circle cx="150" cy="30" r="4" fill="#120e18"/><circle cx="162" cy="30" r="4" fill="#120e18"/>
<ellipse cx="50" cy="26" rx="22" ry="14" fill="#ffd900" ${OUT}/><path d="M64 36l8 10-14-4z" fill="#ffd900" ${OUT}/><path d="M38 26h24M42 32h16" stroke="#120e18" stroke-width="3"/></g>
<!-- legs -->
<path d="M44 176c-8 4-8 12 2 14l20-2 2-12zM156 176c8 4 8 12-2 14l-20-2-2-12z" fill="url(#tc-b)" ${OUT}/>
<!-- fat body -->
<ellipse cx="100" cy="136" rx="70" ry="50" fill="url(#tc-b)" ${OUT}/>
<ellipse cx="100" cy="150" rx="42" ry="32" fill="url(#tc-bl)" ${OUT}/>
<g fill="url(#tc-w)" ${OUT}><circle cx="46" cy="118" r="5"/><circle cx="154" cy="112" r="6"/><circle cx="62" cy="104" r="4"/><circle cx="142" cy="98" r="4"/><circle cx="168" cy="136" r="4"/></g>
<!-- lanyard and badge -->
<path d="M82 100l18 30 18-30" stroke="#ff3d9a" stroke-width="4" fill="none"/><rect x="88" y="128" width="24" height="18" rx="2" fill="#f6f0e4" ${OUT}/><rect x="92" y="132" width="8" height="8" fill="#ff3d9a"/><path d="M103 133h6M103 139h6" stroke="#120e18" stroke-width="2"/>
<!-- left hand: iced coffee with a straw -->
<path d="M46 148c-6 6-6 14 0 18l12-6z" fill="url(#tc-b)" ${OUT}/>
<g class="limb"><path d="M18 120h26l-3 38H21z" fill="#f6f0e4" ${OUT}/><path d="M18 120h26l-1 8H19z" fill="#ff3d9a" ${OUT}/><path d="M32 120l4-20 8-2" stroke="#120e18" stroke-width="4" fill="none"/><path d="M24 138h14M24 146h14" stroke="#9a6a3a" stroke-width="4"/></g>
<circle cx="46" cy="150" r="8" fill="url(#tc-b)" ${OUT}/>
<!-- right hand: the phone -->
<g class="limb"><rect x="150" y="104" width="24" height="42" rx="4" fill="#120e18" ${OUT}/><rect x="154" y="110" width="16" height="28" fill="#1c5fd0"/><path d="M158 118h8M158 124h6" stroke="#f6f0e4" stroke-width="2.5"/></g>
<circle cx="156" cy="148" r="8" fill="url(#tc-b)" ${OUT}/>
<!-- head: bulging half-lidded eyes, a wide smirk, poison drip -->
<circle cx="64" cy="76" r="24" fill="url(#tc-b)" ${OUT}/><circle cx="136" cy="76" r="24" fill="url(#tc-b)" ${OUT}/>
<ellipse cx="100" cy="98" rx="62" ry="36" fill="url(#tc-b)" ${OUT}/>
<g ${OUT}><circle cx="64" cy="76" r="16" fill="#f6f0e4"/><circle cx="136" cy="76" r="16" fill="#f6f0e4"/></g>
<g class="eye"><rect x="62" y="68" width="5" height="16" rx="2" fill="#ff3d9a" ${OUT}/><rect x="133" y="68" width="5" height="16" rx="2" fill="#ff3d9a" ${OUT}/></g>
<path d="M46 76a18 18 0 0 1 36 0c-10-6-26-6-36 0zM118 76a18 18 0 0 1 36 0c-10-6-26-6-36 0z" fill="#2a6a2a" ${OUT}/>
<path d="M40 112c20 16 100 16 120 0-4 22-30 30-60 30s-56-8-60-30z" fill="#120e18" ${OUT}/>
<path d="M60 124c20 8 60 8 80 0" stroke="#f6f0e4" stroke-width="4" fill="none"/>
<path d="M150 118c4 8 6 14 3 18-4-2-6-8-3-18z" fill="url(#tc-w)" ${OUT}/><path d="M156 138c2 4 2 8 0 10-3-2-3-6 0-10z" fill="url(#tc-w)" ${OUT}/>
<circle cx="86" cy="104" r="3" fill="#120e18"/><circle cx="114" cy="104" r="3" fill="#120e18"/>`;

/** Team Leader: a team-building mascot in a stretched polo, headset on, megaphone in one hand and a giant foam thumbs-up in the other, grinning far too much. */
const teamLeader = `
<defs>${rg('sc-p', '#ffc860', '#c05a10')}${rg('sc-f', '#ffe0c8', '#d89068')}${rg('sc-h', '#ffec6a', '#e0a000')}</defs>
${shadow}
<!-- cheering sparkles -->
<g fill="#ffd900" ${OUT}><path d="M30 44l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M170 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>
<!-- stubby legs and sneakers -->
<path d="M72 168h20v14H72zM108 168h20v14h-20z" fill="#3a3450" ${OUT}/>
<path d="M62 180h34v10H62zM104 180h34v10h-34z" fill="#f6f0e4" ${OUT}/><path d="M62 186h34M104 186h34" stroke="#ff3d9a" stroke-width="3"/>
<!-- stretched polo -->
<ellipse cx="100" cy="136" rx="54" ry="46" fill="url(#sc-p)" ${OUT}/>
<path d="M60 128c28 6 52 6 80 0M58 146c28 6 56 6 84 0" stroke="#fff4d0" stroke-width="5" fill="none"/>
<path d="M82 98l18 16 18-16-6-6-12 10-12-10z" fill="#f6f0e4" ${OUT}/>
<!-- lanyard with whistle and badge -->
<path d="M84 104l16 34 16-34" stroke="#1c5fd0" stroke-width="4" fill="none"/><rect x="88" y="136" width="24" height="18" rx="2" fill="#f6f0e4" ${OUT}/><path d="M100 140l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ff3d9a"/>
<!-- left arm: megaphone with sound waves -->
<path d="M56 124c-10 4-14 14-10 24l12-4c-2-6 0-10 6-12z" fill="url(#sc-p)" ${OUT}/>
<g class="limb"><path d="M22 118l-12-8v36l12-8z" fill="#f6f0e4" ${OUT}/><path d="M22 118l30 8v14l-30 6z" fill="#ff3d9a" ${OUT}/><rect x="50" y="126" width="12" height="14" fill="#120e18" ${OUT}/></g>
<circle cx="56" cy="148" r="9" fill="url(#sc-f)" ${OUT}/>
<!-- right arm: giant foam thumbs-up -->
<path d="M140 124c12-4 20-14 22-26l-12-2c-2 10-6 16-14 20z" fill="url(#sc-p)" ${OUT}/>
<g class="limb" transform="rotate(10 168 100)"><rect x="146" y="84" width="48" height="44" rx="14" fill="url(#sc-h)" ${OUT}/><path d="M150 68c0-10 18-10 18 0v20h-18z" fill="url(#sc-h)" ${OUT}/><path d="M176 92h14M176 102h14M176 112h14" stroke="#b07800" stroke-width="3" stroke-linecap="round"/><path d="M146 104c-8 0-10 12 0 14" fill="none" stroke="#120e18" stroke-width="3"/></g>
<!-- head: slicked hair, headset, manic eyes, a grin full of teeth -->
<circle cx="100" cy="70" r="40" fill="url(#sc-f)" ${OUT}/>
<path d="M62 62c0-24 16-38 38-38s38 14 38 38c-8-12-20-18-38-18s-30 6-38 18z" fill="#6a3a1a" ${OUT}/><path d="M80 34c8-4 16-4 24-2" stroke="#fff4a0" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M58 70c0-40 16-48 42-48s42 8 42 48" stroke="#120e18" stroke-width="5" fill="none"/>
<rect x="52" y="60" width="12" height="22" rx="4" fill="#1c5fd0" ${OUT}/><rect x="136" y="60" width="12" height="22" rx="4" fill="#1c5fd0" ${OUT}/>
<path d="M58 80c2 18 10 26 24 28" stroke="#120e18" stroke-width="3" fill="none"/><circle cx="84" cy="108" r="5" fill="#ff3d9a" ${OUT}/>
<g ${OUT}><circle cx="86" cy="66" r="11" fill="#f6f0e4"/><circle cx="114" cy="66" r="11" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="86" cy="66" r="3"/><circle cx="114" cy="66" r="3"/></g>
<path d="M72 50l26 4M128 50l-26 4" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<path d="M72 80c10 24 46 24 56 0z" fill="#120e18" ${OUT}/><path d="M76 82h48v7H80zM82 90c8 6 28 6 36 0z" fill="#f6f0e4"/><path d="M88 82v7M96 82v8M104 82v8M112 82v7" stroke="#120e18" stroke-width="2"/>
<path d="M142 40c4 6 5 10 0 12-5-2-4-6 0-12z" fill="#9ab8f0" ${OUT}/>`;

/** Goblin Consultant: a round pale goblin with a mop of black curls, an enormous hooked nose and an evil grin, in a shiny teal suit and a dollar-green tie, a briefcase spilling invoices and a knife behind his back. */
const goblinConsultant = `
<defs>${rg('gc-b', '#4ac0b0', '#0e5a58')}${rg('gc-f', '#e8f4c0', '#9ab860')}${rg('gc-c', '#c8864a', '#6a3a1a')}${glow('gc-g', '#ffd900')}</defs>
${shadow}
<!-- the knife behind his back -->
<path d="M150 100l30-34 6 6-26 40z" fill="#c8c0d8" ${OUT}/><path d="M148 104l8 8-10 6z" fill="#6a3a1a" ${OUT}/>
<path d="M76 182l-6 8h24l-2-12zM108 178l-2 12h24l-6-8z" fill="#120e18" ${OUT}/>
<ellipse cx="100" cy="138" rx="50" ry="44" fill="url(#gc-b)" ${OUT}/>
<path d="M100 96v84" stroke="#120e18" stroke-width="3"/>
<path d="M84 96l16 22 16-22z" fill="#f6f0e4" ${OUT}/><path d="M96 108h8l5 36-9 6-9-6z" fill="#2ac84a" ${OUT}/><path d="M100 118v18M96 122h8M96 132h8" stroke="#0e5a30" stroke-width="2.5"/>
<path d="M64 120l16 4-4 18-14-6zM136 120l-16 4 4 18 14-6z" fill="#0e5a58"/>
<!-- left claw: briefcase of invoices -->
<g class="limb"><path d="M26 136l6-14 12 0 4 14z" fill="#f6f0e4" ${OUT}/><path d="M22 146l6-16 10 2-2 14zM34 146l4-14 12 2-2 12z" fill="#f6f0e4" ${OUT}/><rect x="14" y="140" width="46" height="34" rx="4" fill="url(#gc-c)" ${OUT}/><rect x="32" y="136" width="10" height="8" fill="none" stroke="#120e18" stroke-width="3"/><rect x="34" y="150" width="8" height="8" fill="#ffd900" ${OUT}/></g>
<path d="M62 118c-10 8-14 20-10 30l12-4c-2-8 0-14 6-18z" fill="url(#gc-b)" ${OUT}/><circle cx="52" cy="148" r="8" fill="url(#gc-f)" ${OUT}/>
<path d="M138 118c10 6 14 14 12 22l-10 0c0-6-2-10-8-14z" fill="url(#gc-b)" ${OUT}/><circle cx="148" cy="142" r="8" fill="url(#gc-f)" ${OUT}/>
<!-- head: big ears, curls, nose, grin -->
<path d="M62 66L28 52l22 24zM138 66l34-14-22 24z" fill="url(#gc-f)" ${OUT}/>
<circle cx="100" cy="68" r="38" fill="url(#gc-f)" ${OUT}/>
<g fill="#1b1830" ${OUT}><circle cx="68" cy="38" r="12"/><circle cx="86" cy="28" r="12"/><circle cx="106" cy="26" r="12"/><circle cx="126" cy="32" r="12"/><circle cx="136" cy="48" r="10"/><circle cx="62" cy="54" r="10"/></g>
<path d="M92 66c-4 12 2 26 14 26 6 0 10-4 8-8-6 2-10-2-8-8z" fill="#c8e080" ${OUT}/>
${eyes(84, 116, 62, 6, '#ffd900', 'gc-g')}<circle cx="85" cy="63" r="2.5" fill="#120e18"/><circle cx="117" cy="63" r="2.5" fill="#120e18"/>
<path d="M70 48l22 10M130 48l-22 10" stroke="#120e18" stroke-width="6" stroke-linecap="round"/>
<path d="M76 88c10 14 38 14 48 0z" fill="#120e18" ${OUT}/><path d="M82 90l4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8" stroke="#f6f0e4" stroke-width="2.5" fill="none"/>`;

/** Security Automaton: a round brass guard robot on piston legs, one red eye in a visor, a navy cap and a star badge, a riot shield in one fist and a baton in the other. */
const securityMonitor = `
<defs>${rg('sm-b', '#ffe8a0', '#8a5a10')}${rg('sm-s', '#c8d8f8', '#3a5aa0')}${rg('sm-c', '#5a70d8', '#141c60')}${glow('sm-g', '#ff3b3b')}</defs>
${shadow}
<path d="M70 150h20v24H70zM110 150h20v24h-20z" fill="#8a94a8" ${OUT}/><path d="M72 156h16M72 164h16M112 156h16M112 164h16" stroke="#120e18" stroke-width="2"/>
<path d="M58 190l4-16h32l4 16zM102 190l4-16h32l4 16z" fill="#3a3450" ${OUT}/>
<ellipse cx="100" cy="122" rx="54" ry="44" fill="url(#sm-b)" ${OUT}/>
<g fill="#8a5a10" ${OUT}><circle cx="62" cy="108" r="3"/><circle cx="138" cy="108" r="3"/><circle cx="62" cy="136" r="3"/><circle cx="138" cy="136" r="3"/></g>
<path d="M100 96l6 14 15 1-12 10 4 15-13-8-13 8 4-15-12-10 15-1z" fill="#ffd900" ${OUT}/>
<rect x="76" y="140" width="48" height="10" fill="#120e18"/><path d="M82 140v10M92 140v10M102 140v10M112 140v10" stroke="#f6f0e4" stroke-width="2"/>
<!-- riot shield (left) and baton (right) -->
<g class="limb"><path d="M10 96h40l-4 60-16 14-16-14z" fill="url(#sm-s)" ${OUT}/><path d="M16 110h28M16 124h28" stroke="#120e18" stroke-width="3"/><rect x="22" y="132" width="16" height="8" fill="#ffd900" ${OUT}/></g>
<path d="M50 110c-6 4-8 12-4 18l10-4z" fill="#c8c0d8" ${OUT}/>
<g class="limb"><rect x="158" y="82" width="12" height="62" rx="5" fill="#2a2640" ${OUT}/><path d="M158 96h12M158 130h12" stroke="#ff3d9a" stroke-width="5"/></g>
<path d="M148 106c10 4 14 12 14 22l-10 0c0-6-2-10-8-12z" fill="#c8c0d8" ${OUT}/><circle cx="162" cy="138" r="8" fill="#8a94a8" ${OUT}/>
<!-- head: visor with one red eye, cap -->
<rect x="64" y="38" width="72" height="62" rx="16" fill="url(#sm-b)" ${OUT}/>
<rect x="70" y="56" width="60" height="26" rx="8" fill="#120e18" ${OUT}/>
<g class="eye"><circle cx="100" cy="69" r="16" fill="url(#sm-g)"/><circle cx="100" cy="69" r="8" fill="#ff3b3b"/><circle cx="100" cy="69" r="3.5" fill="#120e18"/><circle cx="97" cy="66" r="2" fill="#fff"/></g>
<path d="M82 88h36M86 94h28" stroke="#8a5a10" stroke-width="3"/>
<path d="M60 44c0-18 16-30 40-30s40 12 40 30z" fill="url(#sm-c)" ${OUT}/><path d="M56 44h88c0 6-4 8-10 8H66c-6 0-10-2-10-8z" fill="#141c60" ${OUT}/>
<path d="M100 22l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd900" ${OUT}/>
<path d="M100 14V4" stroke="#120e18" stroke-width="3"/><circle cx="100" cy="4" r="4" fill="#ff3b3b" ${OUT}/>`;

/** Slaves CEO: the boss. A huge skull on a riveted steel jaw, top hat, monocle and cigar, pinstripe suit, a gold chain and a giant stopwatch he is always checking. */
const slavesCeo = `
<defs>${rg('ce-s', '#fbf6e6', '#b8ac84')}${rg('ce-m', '#d8e0f0', '#4a5878')}${rg('ce-p', '#5a4aa0', '#14103a')}${rg('ce-g', '#fff08a', '#c88a00')}${glow('ce-e', '#ff3b3b')}</defs>
${shadow}
<path d="M70 190l-4-18h32l2 18zM104 190l2-18h32l-4 18z" fill="#120e18" ${OUT}/>
<path d="M72 150h22v24H72zM106 150h22v24h-22z" fill="#14103a" ${OUT}/>
<ellipse cx="100" cy="132" rx="62" ry="46" fill="url(#ce-p)" ${OUT}/>
<path d="M66 100v64M80 96v72M120 96v72M134 100v64" stroke="#8a7ae0" stroke-width="2" opacity=".6"/>
<path d="M82 100l18 28 18-28z" fill="#f6f0e4" ${OUT}/><path d="M96 114h8l4 40-8 8-8-8z" fill="#ff3d9a" ${OUT}/>
<path d="M60 112c6 30 24 44 40 44s34-14 40-44" fill="none" stroke="#120e18" stroke-width="10" stroke-linecap="round"/><path d="M60 112c6 30 24 44 40 44s34-14 40-44" fill="none" stroke="url(#ce-g)" stroke-width="5" stroke-dasharray="7 3" stroke-linecap="round"/>
<!-- giant stopwatch -->
<g class="limb"><circle cx="36" cy="140" r="26" fill="url(#ce-g)" ${OUT}/><circle cx="36" cy="140" r="19" fill="#f6f0e4" ${OUT}/><rect x="31" y="108" width="10" height="8" fill="#8a5a00" ${OUT}/><path d="M36 140V126M36 140l10 6" stroke="#120e18" stroke-width="3" stroke-linecap="round"/><path d="M36 124v-3M36 156v3M20 140h-3M52 140h3" stroke="#120e18" stroke-width="2"/></g>
<path d="M60 116c-10 6-14 16-12 26l12 0z" fill="url(#ce-p)" ${OUT}/><circle cx="58" cy="146" r="9" fill="url(#ce-s)" ${OUT}/>
<path d="M142 116c10 6 14 16 12 26l-12 0z" fill="url(#ce-p)" ${OUT}/><circle cx="148" cy="146" r="9" fill="url(#ce-s)" ${OUT}/>
<!-- skull, steel jaw, monocle, cigar, top hat -->
<ellipse cx="100" cy="64" rx="40" ry="38" fill="url(#ce-s)" ${OUT}/>
<path d="M72 88h56v12c0 8-6 14-14 14H86c-8 0-14-6-14-14z" fill="url(#ce-m)" ${OUT}/>
<path d="M82 96v14M92 96v16M108 96v16M118 96v14" stroke="#120e18" stroke-width="3"/><g fill="#8a94a8" ${OUT}><circle cx="76" cy="94" r="2.5"/><circle cx="124" cy="94" r="2.5"/></g>
<ellipse cx="84" cy="66" rx="12" ry="14" fill="#120e18" ${OUT}/><ellipse cx="116" cy="66" rx="12" ry="14" fill="#120e18" ${OUT}/>
<g class="eye"><circle cx="84" cy="68" r="9" fill="url(#ce-e)"/><circle cx="84" cy="68" r="3.5" fill="#ff3b3b"/><circle cx="116" cy="68" r="9" fill="url(#ce-e)"/><circle cx="116" cy="68" r="3.5" fill="#ff3b3b"/></g>
<circle cx="116" cy="68" r="18" fill="none" stroke="#ffd900" stroke-width="4"/><path d="M130 82c4 12 6 22 8 30" stroke="#ffd900" stroke-width="2" fill="none"/>
<path d="M96 76l4 8 4-8z" fill="#120e18"/>
<path d="M104 100l34 4" stroke="#120e18" stroke-width="9" stroke-linecap="round"/><path d="M104 100l34 4" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="105" r="5" fill="#ff8a1e" ${OUT}/>
<path d="M64 38h72l-4-34H68z" fill="url(#ce-p)" ${OUT}/><rect x="66" y="22" width="68" height="10" fill="#ff3d9a"/>
<path d="M50 40h100c0 6-6 10-12 10H62c-6 0-12-4-12-10z" fill="url(#ce-p)" ${OUT}/>`;

/** Punchy, the company mascot: a foam costume in the company tee, a thumbs-up mitten and a T-shirt cannon (the body, shared by both faces). */
const mascotBody = `
<defs>${rg('ma-h', '#fffbe8', '#d8c890')}${rg('ma-f', '#fff08a', '#e0a000')}${rg('ma-t', '#ff8ac8', '#c0206a')}${rg('ma-c', '#9ab8f8', '#1c3f9a')}${rg('ma-s', '#fbf6e6', '#b8ac84')}</defs>
${shadow}
<ellipse cx="72" cy="181" rx="23" ry="9" fill="#1c5fd0" ${OUT}/><ellipse cx="128" cy="181" rx="23" ry="9" fill="#1c5fd0" ${OUT}/>
<path d="M60 146h30l-2 32H62zM110 146h30l-2 32h-26z" fill="url(#ma-f)" ${OUT}/><path d="M66 158l4 4M78 166l4 4M118 160l4 4M130 168l4 4" stroke="#c88a00" stroke-width="3" stroke-linecap="round"/>
<path d="M54 116c12-10 80-10 92 0l6 42c-32 10-72 10-104 0z" fill="url(#ma-t)" ${OUT}/>
<path d="M100 122l5 10 11 1-8 7 3 11-11-6-11 6 3-11-8-7 11-1z" fill="#ffd900" ${OUT}/>
<g class="limb"><path d="M60 122L34 102" stroke="#120e18" stroke-width="20" stroke-linecap="round"/><path d="M60 122L34 102" stroke="#ffd900" stroke-width="13" stroke-linecap="round"/>
<rect x="21" y="66" width="12" height="24" rx="6" fill="#f6f0e4" ${OUT}/><circle cx="31" cy="96" r="14" fill="#f6f0e4" ${OUT}/><path d="M24 92h12M24 99h12" stroke="#120e18" stroke-width="2.5" stroke-linecap="round"/></g>
<g class="limb"><path d="M140 122l14 16" stroke="#120e18" stroke-width="20" stroke-linecap="round"/><path d="M140 122l14 16" stroke="#ffd900" stroke-width="13" stroke-linecap="round"/>
<g transform="rotate(-20 160 126)"><rect x="126" y="114" width="62" height="24" rx="6" fill="url(#ma-c)" ${OUT}/><rect x="184" y="110" width="12" height="32" rx="4" fill="#ff3d9a" ${OUT}/><rect x="144" y="136" width="10" height="20" rx="2" fill="#120e18"/><path d="M134 120v12M142 120v12" stroke="#f6f0e4" stroke-width="3" opacity=".6"/></g>
<circle cx="152" cy="142" r="12" fill="#f6f0e4" ${OUT}/></g>`;

/** The foam head: a giant smiling time card with punched holes, eyes that look two ways at once and a mesh grin (you see out through the mouth). */
const mascotHead = `
<rect x="38" y="12" width="124" height="100" rx="30" fill="url(#ma-h)" ${OUT}/>
<path d="M43 36h114" stroke="#ff3d9a" stroke-width="10"/><path d="M43 36h114" stroke="#120e18" stroke-width="1.5" opacity=".0"/>
<g fill="#120e18"><rect x="62" y="18" width="5" height="8" rx="1"/><rect x="74" y="18" width="5" height="8" rx="1"/><rect x="98" y="18" width="5" height="8" rx="1"/><rect x="110" y="18" width="5" height="8" rx="1"/><rect x="134" y="18" width="5" height="8" rx="1"/>
<rect x="56" y="102" width="5" height="7" rx="1"/><rect x="140" y="102" width="5" height="7" rx="1"/></g>
<g class="eye"><circle cx="76" cy="62" r="18" fill="#fff" ${OUT}/><circle cx="124" cy="62" r="18" fill="#fff" ${OUT}/><circle cx="70" cy="55" r="9" fill="#120e18"/><circle cx="130" cy="69" r="9" fill="#120e18"/><circle cx="67" cy="52" r="3" fill="#fff"/><circle cx="127" cy="66" r="3" fill="#fff"/></g>
<ellipse cx="52" cy="84" rx="9" ry="5" fill="#ff8ac8" opacity=".9"/><ellipse cx="148" cy="84" rx="9" ry="5" fill="#ff8ac8" opacity=".9"/>
<path d="M60 80c14 30 66 30 80 0z" fill="#120e18" ${OUT}/>
<path d="M70 90l14 12M84 86l22 18M100 84l24 18M118 84l14 10M74 100l18-14M90 104l24-20M112 104l20-18" stroke="#4a4058" stroke-width="2"/>
<path d="M62 81h76l-2 6H64z" fill="#f6f0e4" ${OUT}/>
<path d="M124 20l18-20 16 24z" fill="#1c5fd0" ${OUT}/><circle cx="142" cy="4" r="5" fill="#ffd900" ${OUT}/><circle cx="138" cy="16" r="2.5" fill="#ffd900"/><circle cx="148" cy="18" r="2.5" fill="#ffd900"/>`;

/** Punchy, the company mascot (an act 1 boss): the whole costume, all smiles. */
const mascot = `${mascotBody}
<path d="M72 106h56v10H72z" fill="#120e18"/>
${mascotHead}
<path d="M24 40c4 6 5 10 0 12-5-2-4-6 0-12zM176 50c4 6 5 10 0 12-5-2-4-6 0-12z" fill="#9ab8f0" ${OUT}/>`;

/** HR Bitch: a round pink harpy in a blazer, pearls, a pencil-stuck bun and cat-eye glasses, a giant WRITE-UP rubber stamp in one talon and a stack of forms in the other wing. */
const hrBitch = `
<defs>${rg('hr-w', '#d8a0f0', '#4a2090')}${rg('hr-j', '#ffa8d4', '#a01a60')}${rg('hr-f', '#fbf4df', '#c8b090')}</defs>
${shadow}
<!-- big feathered wings -->
<path d="M62 120C38 96 14 100 6 120c8-2 12 0 14 4-8 2-12 8-12 16 8-4 14-4 18 0-4 4-4 10-2 16 8-6 18-8 26-6z" fill="url(#hr-w)" ${OUT}/>
<path d="M138 120c24-24 48-20 56 0-8-2-12 0-14 4 8 2 12 8 12 16-8-4-14-4-18 0 4 4 4 10 2 16-8-6-18-8-26-6z" fill="url(#hr-w)" ${OUT}/>
<!-- talons -->
<path d="M80 172l-10 16M80 172v16M80 172l10 16M120 172l-10 16M120 172v16M120 172l10 16" stroke="#120e18" stroke-width="8" stroke-linecap="round"/>
<path d="M80 172l-10 16M80 172v16M80 172l10 16M120 172l-10 16M120 172v16M120 172l10 16" stroke="#ffd900" stroke-width="4" stroke-linecap="round"/>
<!-- blazer body -->
<ellipse cx="100" cy="136" rx="52" ry="44" fill="url(#hr-j)" ${OUT}/>
<path d="M84 96l16 34 16-34-6-4-10 14-10-14z" fill="#f6f0e4" ${OUT}/><path d="M84 96l-12 28 22 8zM116 96l12 28-22 8z" fill="#c02a80" ${OUT}/>
<circle cx="100" cy="150" r="4" fill="#ffd900" ${OUT}/><circle cx="100" cy="166" r="4" fill="#ffd900" ${OUT}/>
<rect x="116" y="138" width="22" height="12" fill="#f6f0e4" ${OUT}/><path d="M120 144h14" stroke="#120e18" stroke-width="2.5"/>
<!-- forms in the left wing -->
<g transform="rotate(-10 34 140)"><rect x="12" y="118" width="40" height="48" fill="#f6f0e4" ${OUT}/><rect x="16" y="122" width="40" height="48" fill="#f6f0e4" ${OUT}/><path d="M22 134h28M22 142h28M22 150h18" stroke="#1c5fd0" stroke-width="3"/><path d="M42 154l10 10M52 154l-10 10" stroke="#ff3d9a" stroke-width="4"/></g>
<circle cx="52" cy="156" r="8" fill="url(#hr-w)" ${OUT}/>
<!-- stamp in the right talon -->
<g class="limb"><path d="M162 100h22v14h-22z" fill="#6a4a2a" ${OUT}/><path d="M168 114h10v16h-10z" fill="#6a4a2a" ${OUT}/><rect x="154" y="130" width="42" height="14" rx="2" fill="#ff3d9a" ${OUT}/><path d="M158 144h34v6h-34z" fill="#c02a80" ${OUT}/></g>
<path d="M136 128c14 0 22 6 24 14l-10 4c-2-6-6-8-12-8z" fill="url(#hr-w)" ${OUT}/><circle cx="162" cy="116" r="7" fill="url(#hr-w)" ${OUT}/>
<!-- head: pearls, bun with pencils, cat-eye glasses, a pursed beak -->
<path d="M72 94c8 10 48 10 56 0" stroke="#f6f0e4" stroke-width="6" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/>
<circle cx="100" cy="68" r="36" fill="url(#hr-f)" ${OUT}/>
<circle cx="100" cy="22" r="17" fill="#4a2090" ${OUT}/><path d="M92 14l22-12M108 14L86 2" stroke="#120e18" stroke-width="7"/><path d="M92 14l22-12M108 14L86 2" stroke="#ffd900" stroke-width="3"/>
<path d="M64 62c-2-24 14-40 36-40s38 16 36 40c-8-14-20-22-36-22s-28 8-36 22z" fill="#4a2090" ${OUT}/>
<path d="M66 60l26 4v12L72 72zM134 60l-26 4v12l20-4z" fill="#f6f0e4" ${OUT}/><path d="M66 60l26 4M134 60l-26 4" stroke="#120e18" stroke-width="5"/>
<path d="M92 66h16" stroke="#120e18" stroke-width="4"/><path d="M62 56l-4-6M138 56l4-6" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<g class="eye" fill="#ff3d9a"><circle cx="82" cy="68" r="3.5"/><circle cx="118" cy="68" r="3.5"/></g>
<path d="M92 80l8 12 8-12z" fill="#ffd900" ${OUT}/><path d="M92 80h16" stroke="#120e18" stroke-width="2"/>`;

/** Guy Asleep: a huge green ogre in overalls asleep on his desk, pink nightcap on, snot bubble swelling, drooling on the keyboard, mug gone cold, Zs rising. */
const guyAsleep = `
<defs>${rg('gs-b', '#b8e070', '#3a7a28')}${lg('gs-d', '#c8864a', '#6a3a1a')}${rg('gs-o', '#6a9af8', '#1c4fb0')}</defs>
${shadow}
<g class="eye" fill="#f6f0e4" ${OUT}><path d="M128 40h16v5l-10 11h10v5h-16v-5l10-11h-10z"/><path d="M152 12h22v6l-14 15h14v6h-22v-6l14-15h-14z"/></g>
<!-- desk, keyboard, cold mug -->
<rect x="8" y="148" width="184" height="16" rx="3" fill="url(#gs-d)" ${OUT}/><rect x="16" y="164" width="14" height="24" fill="#6a3a1a" ${OUT}/><rect x="170" y="164" width="14" height="24" fill="#6a3a1a" ${OUT}/>
<rect x="30" y="138" width="52" height="12" rx="2" fill="#c8c0d8" ${OUT}/><path d="M36 144h40" stroke="#6d6680" stroke-width="3" stroke-dasharray="4 3"/>
<rect x="150" y="124" width="22" height="24" fill="#f6f0e4" ${OUT}/><path d="M172 130h6c4 0 4 10 0 10h-6" fill="none" stroke="#120e18" stroke-width="3"/>
<!-- overalls and arms folded as a pillow -->
<ellipse cx="100" cy="132" rx="64" ry="28" fill="url(#gs-o)" ${OUT}/>
<path d="M62 114l-6-18M138 114l6-18" stroke="#1c4fb0" stroke-width="10"/><circle cx="62" cy="126" r="5" fill="#ffd900" ${OUT}/><circle cx="138" cy="126" r="5" fill="#ffd900" ${OUT}/>
<ellipse cx="62" cy="134" rx="22" ry="12" fill="url(#gs-b)" ${OUT}/><ellipse cx="138" cy="134" rx="22" ry="12" fill="url(#gs-b)" ${OUT}/>
<!-- head, nightcap, snot bubble -->
<circle cx="100" cy="86" r="46" fill="url(#gs-b)" ${OUT}/>
<path d="M62 70c4-28 22-42 40-42 20 0 36 14 38 38l30 14-30 4c-14-12-50-12-78-14z" fill="#ff3d9a" ${OUT}/><circle cx="170" cy="86" r="10" fill="#f6f0e4" ${OUT}/>
<path d="M60 70c28-8 56-8 82 0v10c-26-6-54-6-82 0z" fill="#f6f0e4" ${OUT}/>
<path d="M72 92c6 6 14 6 20 0M108 92c6 6 14 6 20 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="100" cy="106" rx="10" ry="7" fill="#7ab838" ${OUT}/><circle cx="96" cy="106" r="2" fill="#120e18"/><circle cx="104" cy="106" r="2" fill="#120e18"/>
<path d="M104 112l16 6" stroke="none"/><circle cx="124" cy="104" r="12" fill="#bfeaff" ${OUT}/><circle cx="120" cy="100" r="3" fill="#fff"/>
<path d="M82 118c10 6 26 6 36 0v8c-10 4-26 4-36 0z" fill="#120e18" ${OUT}/><path d="M88 126c0 10 0 16 3 18 3-2 3-8 2-18z" fill="#bfeaff" ${OUT}/>
<path d="M66 82l18 4M134 82l-18 4" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>`;

/** New Hire: a fresh graduate in a gown and a crooked mortarboard, grinning like it is the best day of his life, one CV hugged to his chest and another one screwed into a ball he is about to throw at your cards. */
const newHire = `
${shadow}
<!-- paper balls at his feet: rejected drafts -->
<g fill="#f6f0e4" ${OUT}><path d="M38 182l6-8 10 0 6 8-4 8H42z"/><path d="M142 184l5-9 11 1 5 8-5 8h-13z"/></g>
<path d="M44 176l4 6M54 176l-4 8M148 177l4 6M158 177l-5 8" stroke="#8a8478" stroke-width="2"/>
<!-- diploma tube behind the arm -->
<g transform="rotate(14 46 148)"><rect x="38" y="112" width="16" height="64" rx="3" fill="#f6f0e4" ${OUT}/><rect x="38" y="138" width="16" height="9" fill="#ff3d9a" ${OUT}/></g>
<!-- gown -->
<path d="M52 188c0-44 12-80 48-80s48 36 48 80z" fill="#1b2a70" ${OUT}/>
<path d="M100 108v80" stroke="#120e18" stroke-width="3"/>
<path d="M84 108l16 24 16-24" fill="#f6f0e4" ${OUT}/>
<path d="M100 120l-6 10 6 40 6-40z" fill="#ffd900" ${OUT}/>
<path d="M60 150h18M122 150h18" stroke="#3a4ab0" stroke-width="3"/>
<!-- left arm: the CV hugged to the chest -->
<g transform="rotate(-6 78 146)"><rect x="60" y="124" width="36" height="44" fill="#f6f0e4" ${OUT}/><rect x="65" y="129" width="11" height="11" fill="#ff3d9a" ${OUT}/><path d="M80 131h12M80 137h10M65 147h26M65 153h26M65 159h16" stroke="#1c5fd0" stroke-width="3"/></g>
<path d="M62 118c-8 8-8 22-2 34l12-2c-4-8-4-16 2-22z" fill="#1b2a70" ${OUT}/><circle cx="76" cy="160" r="8" fill="#ffd8b8" ${OUT}/>
<!-- right arm up, the crumpled CV ready to fly -->
<g class="limb"><path d="M136 116c14 0 24-10 28-26l-12-4c-2 10-8 16-18 16z" fill="#1b2a70" ${OUT}/>
<circle cx="160" cy="80" r="8" fill="#ffd8b8" ${OUT}/>
<path d="M148 62l8-12 12-2 12 8 4 12-6 12-14 4-12-6z" fill="#f6f0e4" ${OUT}/><path d="M156 52l8 14-6 12M168 48l-4 18 14 4M150 68l14-2" stroke="#8a8478" stroke-width="2.5" fill="none"/>
<path d="M174 46l8-6M180 58l10-2M146 50l-6-6" stroke="#ffd900" stroke-width="3" stroke-linecap="round"/></g>
<!-- head -->
<path d="M70 62c0-22 12-34 30-34s30 12 30 34c0 20-12 34-30 34S70 82 70 62z" fill="#ffd8b8" ${OUT}/>
<ellipse cx="70" cy="66" rx="5" ry="8" fill="#ffd8b8" ${OUT}/><ellipse cx="130" cy="66" rx="5" ry="8" fill="#ffd8b8" ${OUT}/>
<!-- messy hair and the mortarboard, crooked -->
<path d="M72 44c0-12 12-20 28-20s28 8 28 20c-10-8-18-8-28-8s-18 0-28 8z" fill="#6a3a1a" ${OUT}/>
<path d="M46 30l58-18 58 14-58 20z" fill="#1b1830" ${OUT}/><path d="M104 12l58 14" stroke="#3a3560" stroke-width="3"/>
<circle cx="104" cy="28" r="4" fill="#ffd900" ${OUT}/><path d="M104 28L56 32l-2 26" stroke="#ffd900" stroke-width="3" fill="none"/><rect x="50" y="56" width="8" height="12" fill="#ffd900" ${OUT}/>
<!-- round glasses, shining eager eyes -->
<g ${OUT}><circle cx="86" cy="66" r="11" fill="#f6f0e4"/><circle cx="114" cy="66" r="11" fill="#f6f0e4"/></g><path d="M97 66h6" stroke="#120e18" stroke-width="3"/>
<g class="eye"><circle cx="88" cy="66" r="6" fill="#120e18"/><circle cx="112" cy="66" r="6" fill="#120e18"/><circle cx="90" cy="63" r="2.5" fill="#fff"/><circle cx="114" cy="63" r="2.5" fill="#fff"/></g>
<!-- huge hopeful grin and a drop of sweat -->
<path d="M82 80c6 14 30 14 36 0z" fill="#120e18" ${OUT}/><path d="M86 81h28v4H86z" fill="#f6f0e4"/>
<g fill="#ff3d9a" opacity=".5"><circle cx="76" cy="80" r="5"/><circle cx="124" cy="80" r="5"/></g>
<path d="M134 44c4 6 5 10 0 12-5-2-4-6 0-12z" fill="#9ab8f0" ${OUT}/>`;

/** The Boss's Son: a pampered prep-school boy, round and shiny, in a navy blazer and a pink bow tie, cashmere sweater knotted over his shoulders, a gold watch and a phone to CC Dad on, nose in the air. */
const bossSon = `
<defs>${rg('bs-b', '#4a64d8', '#141c60')}${rg('bs-f', '#fff0e0', '#e0a880')}${rg('bs-h', '#fff08a', '#e0a800')}${rg('bs-w', '#ffb8dc', '#e0408a')}</defs>
${shadow}
<path d="M70 182l-6 8h30l-2-14zM106 176l-2 14h30l-6-8z" fill="#8a4a1a" ${OUT}/><path d="M72 180h12M114 180h12" stroke="#ffd900" stroke-width="3"/>
<path d="M76 152h20v26H76zM104 152h20v26h-20z" fill="#f6f0e4" ${OUT}/>
<path d="M68 138h64l4 18H64z" fill="#e0c88a" ${OUT}/>
<ellipse cx="100" cy="124" rx="52" ry="40" fill="url(#bs-b)" ${OUT}/>
<path d="M82 90l18 28 18-28z" fill="#f6f0e4" ${OUT}/><path d="M100 118v26" stroke="#120e18" stroke-width="3"/><circle cx="100" cy="130" r="3" fill="#ffd900"/>
<rect x="118" y="124" width="12" height="8" fill="#ff8ac8" ${OUT}/>
<path d="M60 108c16 12 28 16 40 16s24-4 40-16" fill="none" stroke="#120e18" stroke-width="16" stroke-linecap="round"/><path d="M60 108c16 12 28 16 40 16s24-4 40-16" fill="none" stroke="url(#bs-w)" stroke-width="10" stroke-linecap="round"/>
<circle cx="100" cy="124" r="9" fill="url(#bs-w)" ${OUT}/><path d="M96 130l-6 16M104 130l6 16" stroke="#120e18" stroke-width="3" stroke-linecap="round"/>
<path d="M100 94l-14-8v16zM100 94l14-8v16z" fill="#ff3d9a" ${OUT}/><circle cx="100" cy="94" r="4" fill="#c81a70" ${OUT}/>
<path d="M58 112c-10 8-12 20-8 30l12-4c-2-8 0-14 6-18z" fill="url(#bs-b)" ${OUT}/><circle cx="52" cy="144" r="8" fill="url(#bs-f)" ${OUT}/><rect x="46" y="136" width="13" height="6" fill="#ffd900" ${OUT}/>
<g class="limb"><path d="M142 112c12 2 20 12 20 24l-10 2c0-8-4-12-12-14z" fill="url(#bs-b)" ${OUT}/><circle cx="158" cy="136" r="8" fill="url(#bs-f)" ${OUT}/><rect x="152" y="104" width="22" height="34" rx="4" fill="#120e18" ${OUT}/><rect x="156" y="109" width="14" height="24" fill="#ffd900"/><path d="M159 116h8M159 122h6" stroke="#120e18" stroke-width="2.5"/></g>
<circle cx="100" cy="64" r="38" fill="url(#bs-f)" ${OUT}/>
<path d="M62 56c-2-24 16-38 38-38 24 0 40 14 38 38-6-8-12-12-22-14 4 6 0 10-8 10-12-6-30-4-46 4z" fill="url(#bs-h)" ${OUT}/><path d="M84 28c8-4 18-4 26 0" stroke="#fffbd0" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M74 62h20M106 62h20" stroke="#120e18" stroke-width="5" stroke-linecap="round"/><g ${OUT}><ellipse cx="84" cy="68" rx="9" ry="5" fill="#f6f0e4"/><ellipse cx="116" cy="68" rx="9" ry="5" fill="#f6f0e4"/></g>
<g class="eye" fill="#1c5fd0"><circle cx="86" cy="68" r="3.5"/><circle cx="118" cy="68" r="3.5"/></g>
<path d="M70 52l20 4M130 52l-20 4" stroke="#b07800" stroke-width="4" stroke-linecap="round"/>
<path d="M96 70l-4 12h16z" fill="#ffc8a0"/><path d="M88 90c8 4 16 2 20-4" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>
<g fill="#ff8ac8" opacity=".6"><circle cx="76" cy="80" r="6"/><circle cx="124" cy="80" r="6"/></g>`;

/** The Sick Coworker: a feverish man in a bathrobe and bunny slippers, a bag of frozen peas on his head, a thermometer in his mouth, a nose like a stop light and his germs hovering about, cheering him on. */
const germ = (x: number, y: number, r: number): string =>
  `<g transform="translate(${x} ${y})"><circle r="${r + 5}" fill="none" stroke="#120e18" stroke-width="5" stroke-dasharray="3 5"/><circle r="${r}" fill="#7ad03a" ${OUT}/><path d="M-${r * 0.6} -${r * 0.35}l${r * 0.4} ${r * 0.2}M${r * 0.6} -${r * 0.35}l-${r * 0.4} ${r * 0.2}" stroke="#120e18" stroke-width="2.5"/><circle cx="-${r * 0.35}" cy="0" r="${r * 0.16}" fill="#120e18"/><circle cx="${r * 0.35}" cy="0" r="${r * 0.16}" fill="#120e18"/></g>`;
const sickCoworker = `
<defs>${rg('cw-r', '#ffd4c4', '#d8604a')}${rg('cw-o', '#b8d0fa', '#2a4fa0')}${rg('cw-g', '#d8ffb0', '#4a9a2a')}</defs>
${shadow}
<g class="limb">${germ(28, 52, 10)}${germ(172, 40, 8)}${germ(176, 150, 9)}</g>
<!-- bunny slippers -->
<ellipse cx="72" cy="182" rx="24" ry="9" fill="#ff9ad0" ${OUT}/><ellipse cx="128" cy="182" rx="24" ry="9" fill="#ff9ad0" ${OUT}/>
<path d="M56 176c-6-14-2-22 2-22s4 10 4 22zM70 176c-2-14 2-22 6-22s2 10 0 22zM130 176c-2-14 2-22 6-22s2 10 0 22zM144 176c-6-14-2-22 2-22s4 10 4 22z" fill="#ff9ad0" ${OUT}/>
<!-- bathrobe -->
<ellipse cx="100" cy="134" rx="58" ry="50" fill="url(#cw-o)" ${OUT}/>
<path d="M76 92l24 50 24-50-8-6-16 22-16-22z" fill="#f6f0e4" ${OUT}/>
<path d="M44 148c36 12 76 12 112 0v10c-36 12-76 12-112 0z" fill="#ffd900" ${OUT}/>
<path d="M64 124h18v16H64z" fill="#9ab8f0" ${OUT}/><path d="M68 124c2-10 6-12 8-12s4 4 6 12z" fill="#f6f0e4" ${OUT}/>
<!-- left arm: tissue box -->
<g class="limb"><rect x="14" y="124" width="34" height="26" fill="#8db3f2" ${OUT}/><ellipse cx="31" cy="124" rx="10" ry="4" fill="#120e18"/><path d="M26 124c0-12 4-16 6-16s4 6 4 16z" fill="#f6f0e4" ${OUT}/></g>
<path d="M54 118c-10 6-12 18-8 28l12-4c-2-8 0-14 6-18z" fill="url(#cw-o)" ${OUT}/><circle cx="46" cy="146" r="9" fill="url(#cw-r)" ${OUT}/>
<!-- right arm: a crumpled tissue -->
<path d="M146 118c10 6 14 16 12 28l-12 0c2-8 0-14-6-18z" fill="url(#cw-o)" ${OUT}/><circle cx="152" cy="148" r="9" fill="url(#cw-r)" ${OUT}/><path d="M146 138l6-10 10 2 4 10-6 8z" fill="#f6f0e4" ${OUT}/>
<!-- head: feverish flush, peas on the head, bloodshot half-lidded eyes, red nose, thermometer -->
<circle cx="100" cy="76" r="42" fill="url(#cw-r)" ${OUT}/>
<path d="M62 62c-4-20 10-34 24-36l2 10c-8 2-14 12-12 26zM138 62c4-20-10-34-24-36l-2 10c8 2 14 12 12 26z" fill="#6a4a2a" ${OUT}/><path d="M92 36c0-8 4-12 8-12s6 6 4 14z" fill="#6a4a2a" ${OUT}/>
<g transform="rotate(14 118 34)"><rect x="100" y="20" width="44" height="26" rx="4" fill="#d8ffb0" ${OUT}/><path d="M104 24h36" stroke="#4a9a2a" stroke-width="4"/><circle cx="112" cy="36" r="4" fill="#4a9a2a"/><circle cx="124" cy="38" r="4" fill="#4a9a2a"/><circle cx="134" cy="35" r="4" fill="#4a9a2a"/></g>
<g ${OUT}><ellipse cx="84" cy="76" rx="11" ry="9" fill="#f6f0e4"/><ellipse cx="116" cy="76" rx="11" ry="9" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="85" cy="80" r="3.5"/><circle cx="115" cy="80" r="3.5"/></g>
<path d="M72 76a11 9 0 0 1 22 0zM104 76a11 9 0 0 1 22 0z" fill="#e8806a" ${OUT}/>
<path d="M74 90c6 4 14 4 20 0M106 90c6 4 14 4 20 0" stroke="#8a4ad0" stroke-width="3" fill="none"/>
<path d="M72 56l22 6M128 56l-22 6" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<circle cx="100" cy="94" r="12" fill="#f63a1e" ${OUT}/><circle cx="96" cy="90" r="3.5" fill="#fff" opacity=".7"/>
<circle cx="112" cy="106" r="6" fill="#bfeaff" ${OUT}/><path d="M112 100v-4" stroke="#bfeaff" stroke-width="3"/>
<path d="M88 112c6-4 12-2 16 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M100 112l44-10" stroke="#120e18" stroke-width="9" stroke-linecap="round"/><path d="M100 112l44-10" stroke="#f6f0e4" stroke-width="5" stroke-linecap="round"/><circle cx="148" cy="101" r="6" fill="#f63a1e" ${OUT}/>
<path d="M142 50c2 6 0 10-4 12" stroke="#9ad8f0" stroke-width="4" fill="none" stroke-linecap="round"/>`;

/** The Facilities Manager: a stout man in a patched, rusty brown jacket and a flat cap, a clipboard of tickets nobody reads, a huge jangling key ring and a wrench in his belt. */
const facilitiesManager = `
<defs>${rg('fm-j', '#f8a050', '#8a3a10')}${rg('fm-f', '#ffd8b0', '#c88a60')}${rg('fm-k', '#c8c0d8', '#5a5a78')}</defs>
${shadow}
<path d="M64 182l-6 10h38l-2-16zM104 176l-2 16h38l-6-10z" fill="#120e18" ${OUT}/>
<path d="M70 150h24v28H70zM106 150h24v28h-24z" fill="#3a3450" ${OUT}/>
<ellipse cx="100" cy="128" rx="58" ry="46" fill="url(#fm-j)" ${OUT}/>
<path d="M100 88v82" stroke="#120e18" stroke-width="3"/><g fill="#ffd900" ${OUT}><circle cx="92" cy="110" r="3"/><circle cx="92" cy="130" r="3"/></g>
<rect x="60" y="148" width="80" height="10" fill="#120e18"/><rect x="94" y="146" width="12" height="14" fill="#ffd900" ${OUT}/>
<path d="M72 108h20v16H72z" fill="#b8a070" ${OUT}/><path d="M74 116h16" stroke="#6a4a2a" stroke-width="2" stroke-dasharray="3 2"/>
<g fill="#c8501a" opacity=".85"><circle cx="124" cy="118" r="6"/><circle cx="132" cy="132" r="4"/><circle cx="68" cy="140" r="5"/></g>
<!-- wrench in the belt -->
<g transform="rotate(30 124 160)"><rect x="120" y="144" width="8" height="34" rx="3" fill="url(#fm-k)" ${OUT}/><circle cx="124" cy="144" r="8" fill="url(#fm-k)" ${OUT}/><rect x="121" y="134" width="6" height="12" fill="#f6f0e4"/></g>
<!-- left arm: clipboard of tickets -->
<path d="M58 112c-10 6-14 16-10 28l12-4c-2-6 0-12 6-16z" fill="url(#fm-j)" ${OUT}/>
<rect x="20" y="106" width="38" height="50" fill="#c9a060" ${OUT}/><rect x="25" y="116" width="28" height="36" fill="#f6f0e4"/><path d="M29 124h20M29 132h20M29 140h12" stroke="#120e18" stroke-width="3"/><rect x="29" y="102" width="14" height="8" fill="#120e18"/><path d="M44 142l8 8M52 142l-8 8" stroke="#ff3d9a" stroke-width="3"/>
<circle cx="56" cy="144" r="9" fill="url(#fm-f)" ${OUT}/>
<!-- right arm: huge key ring -->
<path d="M142 112c12 6 16 16 14 28l-12 0c2-8 0-14-8-18z" fill="url(#fm-j)" ${OUT}/><circle cx="152" cy="144" r="9" fill="url(#fm-f)" ${OUT}/>
<g class="limb"><circle cx="164" cy="160" r="14" fill="none" stroke="#120e18" stroke-width="8"/><circle cx="164" cy="160" r="14" fill="none" stroke="#c8c0d8" stroke-width="4"/><path d="M152 168l-10 14h8l4 4 6-8M176 168l10 14h-8l-4 4-6-8" fill="#ffd900" ${OUT}/></g>
<!-- head: flat cap, droopy mustache, tired eyes -->
<circle cx="100" cy="66" r="38" fill="url(#fm-f)" ${OUT}/>
<path d="M60 56c0-20 16-34 40-34s40 14 40 34z" fill="#8a4a1a" ${OUT}/><path d="M56 56h88c10 0 18 4 22 10-16-2-26-2-40 0H60c-4-4-4-8-4-10z" fill="#6a3a10" ${OUT}/><circle cx="100" cy="20" r="4" fill="#6a3a10" ${OUT}/>
<g ${OUT}><ellipse cx="84" cy="70" rx="9" ry="7" fill="#f6f0e4"/><ellipse cx="116" cy="70" rx="9" ry="7" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="86" cy="72" r="3.5"/><circle cx="114" cy="72" r="3.5"/></g>
<path d="M74 66h20M106 66h20" stroke="#120e18" stroke-width="5" stroke-linecap="round"/><path d="M76 86c-4 6-4 12 0 16" stroke="#8a5a30" stroke-width="3" fill="none" opacity=".6"/>
<ellipse cx="100" cy="82" rx="9" ry="7" fill="#e0904a" ${OUT}/>
<path d="M70 92c8-4 18-4 30 2 12-6 22-6 30-2-2 12-12 14-20 8-4 4-14 4-20 0-8 6-18 4-20-8z" fill="#6a4a2a" ${OUT}/>`;

// Title screen props (office and factory): the time clock, a filing cabinet, a sack of money, a toxic barrel.
const timeClock = `
${shadow}
<!-- body: a blue clock-in box with a yellow header and a hard pink shadow -->
<rect x="52" y="28" width="112" height="156" fill="#ff3d9a" ${OUT}/>
<rect x="44" y="20" width="112" height="156" fill="#1c5fd0" ${OUT}/>
<rect x="44" y="20" width="112" height="22" fill="#ffd900" ${OUT}/>
<g fill="#120e18"><rect x="54" y="28" width="34" height="6"/><rect x="132" y="28" width="12" height="6"/></g>
<!-- dial -->
<circle cx="100" cy="82" r="32" fill="#f6f0e4" ${OUT}/>
<g fill="#120e18"><rect x="97" y="54" width="6" height="8"/><rect x="97" y="102" width="6" height="8"/><rect x="72" y="79" width="8" height="6"/><rect x="120" y="79" width="8" height="6"/></g>
<path d="M100 82V64M100 82l14 8" stroke="#120e18" stroke-width="6" stroke-linecap="square"/><rect x="96" y="78" width="8" height="8" fill="#ff3d9a" ${OUT}/>
<!-- card slot with a time card sticking out -->
<rect x="68" y="124" width="64" height="12" fill="#120e18" ${OUT}/>
<rect x="76" y="130" width="48" height="38" fill="#f6f0e4" ${OUT}/><rect x="76" y="130" width="48" height="8" fill="#ffd900"/><path d="M84 148h32M84 156h20" stroke="#1c5fd0" stroke-width="4"/>
<!-- lamps -->
<rect x="52" y="150" width="14" height="14" fill="#ff3d9a" ${OUT}/><rect x="134" y="150" width="14" height="14" fill="#ffd900" ${OUT}/>
<!-- feet -->
<rect x="56" y="176" width="20" height="10" fill="#120e18"/><rect x="124" y="176" width="20" height="10" fill="#120e18"/>`;

/** Office Chair: a gaming office chair come alive, an angry face on the backrest, RGB stripes, armrests like fists and five yellow casters. */
const officeChair = `
<defs>${rg('oc-b', '#6a6a8a', '#14143a')}${rg('oc-s', '#ff6a8a', '#8a0a30')}${glow('oc-g', '#ffd900')}</defs>
${shadow}
<!-- star base and casters -->
<path d="M94 130h12v28H94z" fill="#8a94a8" ${OUT}/>
<path d="M100 158l-52 20M100 158l52 20M100 158l-26 28M100 158l26 28M100 158v28" stroke="#120e18" stroke-width="12" stroke-linecap="round"/><path d="M100 158l-52 20M100 158l52 20M100 158l-26 28M100 158l26 28M100 158v28" stroke="#8a94a8" stroke-width="6" stroke-linecap="round"/>
<g fill="#ffd900" ${OUT}><circle cx="46" cy="178" r="9"/><circle cx="154" cy="178" r="9"/><circle cx="72" cy="188" r="9"/><circle cx="128" cy="188" r="9"/><circle cx="100" cy="190" r="9"/></g>
<!-- seat -->
<path d="M40 120c0-10 10-16 60-16s60 6 60 16v16c0 8-10 12-60 12s-60-4-60-12z" fill="url(#oc-b)" ${OUT}/>
<path d="M46 126c20 6 88 6 108 0" stroke="#ff3d9a" stroke-width="5" fill="none"/>
<!-- armrests as fists -->
<g class="limb"><path d="M34 128c-12-10-12-40 0-52l14 4c-8 12-6 30 2 40z" fill="url(#oc-b)" ${OUT}/><circle cx="36" cy="72" r="12" fill="url(#oc-s)" ${OUT}/></g>
<g class="limb"><path d="M166 128c12-10 12-40 0-52l-14 4c8 12 6 30-2 40z" fill="url(#oc-b)" ${OUT}/><circle cx="164" cy="72" r="12" fill="url(#oc-s)" ${OUT}/></g>
<!-- tall backrest with racing stripes and a face -->
<path d="M52 108V46c0-22 22-34 48-34s48 12 48 34v62c-14 8-82 8-96 0z" fill="url(#oc-b)" ${OUT}/>
<path d="M66 100V50c0-14 14-22 34-22s34 8 34 22v50c-12 6-56 6-68 0z" fill="url(#oc-s)" ${OUT}/>
<path d="M56 100V46M144 100V46" stroke="#ffd900" stroke-width="5"/><path d="M62 100V46M138 100V46" stroke="#2ac8e8" stroke-width="3"/>
<path d="M92 12h16v10H92z" fill="#8a94a8" ${OUT}/>
${eyes(84, 116, 56, 6, '#ffd900', 'oc-g')}<circle cx="84" cy="57" r="2.5" fill="#120e18"/><circle cx="116" cy="57" r="2.5" fill="#120e18"/>
<path d="M70 42l26 10M130 42l-26 10" stroke="#120e18" stroke-width="7" stroke-linecap="round"/>
<path d="M78 80c10 14 34 14 44 0z" fill="#120e18" ${OUT}/><path d="M82 82l5 7 5-6 5 8 5-8 5 6 5-7" fill="#f6f0e4"/>`;

/** The Overthinker: a pale, bald, wide-eyed round man with worried brows and a hand on his chin, a huge forehead and question marks, equations and tangled arrows orbiting it. */
const overthinker = `
<defs>${rg('ot-f', '#fbf4ec', '#c8b8b0')}${rg('ot-s', '#b8d0f8', '#2a5ab8')}</defs>
${shadow}
<g class="limb" fill="#120e18" font-family="sans-serif"><path d="M24 40c-8-14 6-26 20-22 14 4 14 18 2 22" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="46" cy="50" r="3"/><path d="M148 20c10-10 28-6 28 8M176 28l-8 4M176 28l2 8" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M158 56l22-4M162 66l14-4M164 78l20 6" stroke="#120e18" stroke-width="4" stroke-linecap="round"/><path d="M14 80c14 8 6 24 20 22M30 92l6 8-10 2" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<path d="M72 182l-8 8h26l-2-14zM110 176l-2 14h26l-6-8z" fill="#120e18" ${OUT}/>
<path d="M76 150h20v28H76zM104 150h20v28h-20z" fill="#3a3450" ${OUT}/>
<ellipse cx="100" cy="132" rx="46" ry="40" fill="url(#ot-s)" ${OUT}/>
<path d="M88 96l12 14 12-14" fill="#f6f0e4" ${OUT}/><path d="M96 108h8l3 30-7 6-7-6z" fill="#ff3d9a" ${OUT}/>
<path d="M62 120c-10 8-12 20-8 30l12-4c-2-8 0-14 6-18z" fill="url(#ot-s)" ${OUT}/><circle cx="58" cy="152" r="8" fill="url(#ot-f)" ${OUT}/>
<!-- right arm bent up, hand on the chin -->
<path d="M140 120c14 4 20 12 16 22l-10-2c0-6-4-10-10-12z" fill="url(#ot-s)" ${OUT}/>
<path d="M150 136c6-6 4-18-6-26" stroke="#120e18" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M150 136c6-6 4-18-6-26" stroke="url(#ot-f)" stroke-width="6" fill="none" stroke-linecap="round"/>
<!-- the huge head -->
<ellipse cx="100" cy="64" rx="48" ry="50" fill="url(#ot-f)" ${OUT}/>
<path d="M62 30c14-16 62-16 76 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
<path d="M72 36c8-6 16-6 22-2M104 30c8-2 16 0 22 6" stroke="#c8b8b0" stroke-width="3" fill="none"/>
<path d="M64 62l22 10M136 62l-22 10" stroke="#120e18" stroke-width="6" stroke-linecap="round"/><path d="M62 52c8 4 16 6 24 8M138 52c-8 4-16 6-24 8" stroke="#120e18" stroke-width="3" fill="none" stroke-linecap="round"/>
<g ${OUT}><circle cx="82" cy="78" r="16" fill="#f6f0e4"/><circle cx="118" cy="78" r="16" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="84" cy="80" r="6"/><circle cx="116" cy="80" r="6"/></g><circle cx="86" cy="77" r="2" fill="#fff"/><circle cx="118" cy="77" r="2" fill="#fff"/>
<path d="M90 106c6-3 14-3 20 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M154 38c4 6 5 10 0 12-5-2-4-6 0-12z" fill="#9ab8f0" ${OUT}/>`;

const hrTv = (angry: boolean): string => `
<defs>${rg('hv-w', '#e0a860', '#6a3a1a')}${angry ? '' : rg('hv-s', '#d8ecff', '#4a86e0')}</defs>
${shadow}
<path d="M72 34L${angry ? 46 : 54} ${angry ? 12 : 8}M128 34l${angry ? 20 : 18}-${angry ? 28 : 26}" stroke="#120e18" stroke-width="5" stroke-linecap="round" fill="none"/>
${angry ? '<path d="M38 4l8 8-10 2 12 8M150 2l2 10 8-4" stroke="#ffd900" stroke-width="3" fill="none"/>' : `<circle cx="54" cy="8" r="8" fill="#ff3d9a" ${OUT}/><circle cx="146" cy="8" r="8" fill="#ffd900" ${OUT}/>`}
<path d="M58 158l-10 14 6 4 8-4 6 10h8l-2-24zM142 158l10 14-6 4-8-4-6 10h-8l2-24z" fill="url(#hv-w)" ${OUT}/>
<path d="M50 176l-6 8M58 178l-2 10M148 176l6 8M142 178l2 10" stroke="#f6f0e4" stroke-width="4" stroke-linecap="round"/>
<rect x="22" y="30" width="156" height="134" rx="22" fill="url(#hv-w)" ${OUT}/>
<rect x="32" y="40" width="116" height="112" rx="26" fill="#120e18" ${OUT}/>
<rect x="40" y="48" width="100" height="96" rx="22" fill="${angry ? '#ff3d9a' : 'url(#hv-s)'}"/>
<path d="M40 72h100M40 96h100M40 120h100" stroke="${angry ? '#120e18' : '#1c5fd0'}" stroke-width="3" opacity=".35"/>
${
  angry
    ? `<path d="M56 70l30 14M124 70l-30 14" stroke="#120e18" stroke-width="8" stroke-linecap="round"/><path d="M60 86l24 8-4 10H62zM120 86l-24 8 4 10h18z" fill="#ffd900" ${OUT}/><g class="eye" fill="#120e18"><circle cx="76" cy="98" r="3.5"/><circle cx="104" cy="98" r="3.5"/></g><path d="M58 112h64l-6 22H64z" fill="#120e18"/><path d="M58 112l6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10z" fill="#f6f0e4"/><path d="M126 50l-12 18 12 6-14 16" stroke="#120e18" stroke-width="3" fill="none"/>`
    : `<path d="M64 84c4-8 14-8 18 0M98 84c4-8 14-8 18 0" stroke="#120e18" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M68 108c12 16 32 16 44 0" stroke="#120e18" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="62" cy="100" r="6" fill="#ff8ac8"/><circle cx="118" cy="100" r="6" fill="#ff8ac8"/><path d="M50 56l16 0" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`
}
<g fill="${angry ? '#ff3d9a' : '#ffd900'}" ${OUT}><circle cx="164" cy="62" r="8"/><circle cx="164" cy="90" r="8"/></g>
<g fill="#120e18"><rect x="154" y="112" width="20" height="4"/><rect x="154" y="122" width="20" height="4"/><rect x="154" y="132" width="20" height="4"/></g>`;

/** HR Orientation Video: a haunted wooden TV on clawed legs, antennae with orbs, a serene smiling face on the screen. */
const hrOrientationVideo = hrTv(false);

/** The same TV at half HP, mask off: a cracked red screen, bent sparking antennae, glaring eyes and a jagged grin. */
const hrOrientationVideoAngry = hrTv(true);

/** Change Manager: an agile archmage in a purple robe with pivot-arrow runes, a pointy hat covered in sticky notes, white sneakers under the hem, a kanban-board staff, a DISRUPT mug and a floating backlog grimoire. */
const changeManager = `
${shadow}
<!-- staff topped with a kanban board -->
<rect x="159" y="46" width="7" height="142" fill="#6a4a2a" ${OUT}/>
<rect x="138" y="8" width="50" height="42" fill="#f6f0e4" ${OUT}/><path d="M154 10v38M170 10v38" stroke="#120e18" stroke-width="2.5"/>
<g ${OUT}><rect x="142" y="14" width="9" height="9" fill="#ffd900"/><rect x="142" y="27" width="9" height="9" fill="#ff3d9a"/><rect x="158" y="14" width="9" height="9" fill="#9ab8f0"/><rect x="174" y="14" width="9" height="9" fill="#ff3d9a"/><rect x="174" y="27" width="9" height="9" fill="#ffd900"/><rect x="174" y="40" width="9" height="7" fill="#9ab8f0"/></g>
<!-- sneakers under the hem -->
<path d="M62 180h32l4 10H58zM106 180h32l4 10h-40z" fill="#f6f0e4" ${OUT}/><path d="M58 188h40M102 188h40" stroke="#ff3d9a" stroke-width="3"/>
<!-- robe with pivot-arrow runes -->
<path d="M52 182c0-52 12-80 48-80s48 28 48 80z" fill="#5a3fb0" ${OUT}/>
<path d="M92 112l8 70 8-70z" fill="#3a2480"/>
<path d="M62 160c8-8 14-8 20 0M62 160l2-8M62 160l8 0M138 160c-8-8-14-8-20 0M138 160l-2-8M138 160l-8 0M70 134c4-6 8-6 12 0M118 134c4-6 8-6 12 0" stroke="#ffd900" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M60 146h80v8H60z" fill="#ffd900" ${OUT}/><rect x="94" y="144" width="12" height="12" fill="#ff3d9a" ${OUT}/>
<!-- left arm: a DISRUPT mug, the backlog grimoire floating above it -->
<g class="limb"><path d="M62 112c-16 6-22 20-18 32l12-2c-2-8 0-14 8-20z" fill="#5a3fb0" ${OUT}/>
<circle cx="48" cy="146" r="8" fill="#ffd8b8" ${OUT}/>
<rect x="30" y="140" width="22" height="26" fill="#f6f0e4" ${OUT}/><path d="M52 146h6c4 0 4 12 0 12h-6" fill="none" stroke="#120e18" stroke-width="3"/><rect x="30" y="148" width="22" height="7" fill="#ff3d9a"/>
<path d="M36 134c-3-4 3-6 0-10M44 134c-3-4 3-6 0-10" stroke="#f6f0e4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<g transform="rotate(-12 34 84)"><path d="M10 72h24v30H10zM34 72h24v30H34z" fill="#f6f0e4" ${OUT}/><path d="M10 72l-4 4v30l4-4zM58 72l4 4v30l-4-4z" fill="#3a2480" ${OUT}/><path d="M15 80h14M15 87h14M15 94h10M39 80h14M39 87h14M39 94h8" stroke="#1c5fd0" stroke-width="2.5"/></g>
<path d="M18 56l3 6 6 3-6 3-3 6-3-6-6-3 6-3zM60 62l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#ffd900"/>
<!-- right arm on the staff -->
<path d="M136 112c14 4 22 12 24 24l-12 2c-2-8-6-12-14-14z" fill="#5a3fb0" ${OUT}/><circle cx="162" cy="134" r="8" fill="#ffd8b8" ${OUT}/>
<!-- head, goatee -->
<ellipse cx="100" cy="78" rx="26" ry="28" fill="#ffd8b8" ${OUT}/>
<path d="M92 98c4 10 12 10 16 0l-2 16c-4 4-8 4-12 0z" fill="#6a3a1a" ${OUT}/>
<path d="M82 90c10 10 26 10 36 0z" fill="#120e18" ${OUT}/><path d="M86 91h28v4H86z" fill="#f6f0e4"/>
<path d="M78 66l14 4M122 66l-14 4" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<g ${OUT}><ellipse cx="88" cy="76" rx="8" ry="7" fill="#f6f0e4"/><ellipse cx="112" cy="76" rx="8" ry="7" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="90" cy="77" r="3.5"/><circle cx="110" cy="77" r="3.5"/></g>
<!-- pointy hat with sticky notes -->
<ellipse cx="100" cy="58" rx="42" ry="9" fill="#ff3d9a" ${OUT}/>
<path d="M68 56C78 34 92 18 112 8l12 6C112 22 112 38 132 56z" fill="#ff3d9a" ${OUT}/>
<path d="M70 52c20 6 44 6 62 0v6c-20 6-44 6-62 0z" fill="#ffd900" ${OUT}/>
<g ${OUT}><rect x="88" y="26" width="11" height="11" fill="#ffd900" transform="rotate(-10 93 31)"/><rect x="104" y="30" width="11" height="11" fill="#9ab8f0" transform="rotate(8 109 35)"/></g>
<path d="M92 29h5M91 33h5M107 33h5" stroke="#120e18" stroke-width="1.5"/>`;

/** Act 2 stage prop: an office water cooler, upside-down jug on top (CSS adds the rising bubble). */
const waterCooler = `
${shadow}
<path d="M70 16h60c6 0 10 4 10 10v52c0 6-4 10-10 10h-18v10H88V88H70c-6 0-10-4-10-10V26c0-6 4-10 10-10z" fill="#9ab8f0" ${OUT}/>
<path d="M62 48h76v30c0 5-3 8-8 8H70c-5 0-8-3-8-8z" fill="#1c5fd0"/>
<path d="M60 34h80M60 62h80" stroke="#1b1830" stroke-width="3"/>
<rect x="56" y="98" width="88" height="88" fill="#f6f0e4" ${OUT}/>
<rect x="66" y="134" width="68" height="42" fill="#c8c0d8" ${OUT}/>
<rect x="72" y="108" width="14" height="12" fill="#ff3d9a" ${OUT}/><rect x="114" y="108" width="14" height="12" fill="#1c5fd0" ${OUT}/>
<rect x="68" y="124" width="64" height="6" fill="#1b1830"/>
<rect x="144" y="104" width="14" height="44" fill="#f6f0e4" ${OUT}/><path d="M144 116h14M144 128h14" stroke="#1b1830" stroke-width="3"/>`;

/** The Rogue: the temp in a hi-vis rust hoodie and a bandit mask, a lanyard badge reading TEMP, a tote bag full of other people's stationery, a stolen stapler in one hand. */
const rogue = `
<defs>${lg('ro-h', '#f2a05a', '#c25a1c')}${lg('ro-f', '#ffb4d4', '#ff86bc')}${lg('ro-b', '#fbf4df', '#d8d0c0')}</defs>
<path d="M18 200c0-44 34-66 82-66s82 22 82 66z" fill="url(#ro-h)" ${OUT}/>
<path d="M80 134l20 42 20-42" stroke="#ff3d9a" stroke-width="5" fill="none"/>
<rect x="88" y="170" width="24" height="22" fill="#f6f0e4" ${OUT}/><rect x="92" y="175" width="16" height="5" fill="#1c5fd0"/><rect x="92" y="184" width="10" height="3" fill="#1b1830"/>
<path d="M30 146l-6-30M42 146l2-34M54 146l10-28" stroke="#1c5fd0" stroke-width="5" stroke-linecap="round"/>
<path d="M18 150h50l6 46H12z" fill="url(#ro-b)" ${OUT}/>
<path d="M32 150c0-26 22-26 22 0" stroke="#120e18" stroke-width="5" fill="none"/>
<rect x="24" y="168" width="38" height="8" fill="#ff3d9a"/>
<path d="M100 8c-32 6-52 34-52 66 0 22 8 44 14 56h76c6-12 14-34 14-56 0-32-20-60-52-66z" fill="url(#ro-h)" ${OUT}/>
<path d="M72 76c0-18 12-30 28-30s28 12 28 30v18c0 16-12 28-28 28s-28-12-28-28z" fill="#1b1830"/>
<path d="M78 82c0-14 10-22 22-22s22 8 22 22v12c0 12-10 20-22 20s-22-8-22-20z" fill="url(#ro-f)" ${OUT}/>
<path d="M76 78h48v16H76z" fill="#1b1830"/>
<g class="eye"><rect x="82" y="83" width="12" height="6" fill="#f6f0e4"/><rect x="106" y="83" width="12" height="6" fill="#f6f0e4"/><rect x="87" y="83" width="5" height="6" fill="#c85a20"/><rect x="111" y="83" width="5" height="6" fill="#c85a20"/></g>
<path d="M86 104c8 7 20 7 28 0" stroke="#1b1830" stroke-width="3.5" fill="none"/><path d="M100 109l3-5" stroke="#f6f0e4" stroke-width="3"/>
<g class="limb"><path d="M128 140c14 2 22 12 22 22l-16 4z" fill="url(#ro-h)" ${OUT}/><circle cx="144" cy="164" r="9" fill="url(#ro-f)" ${OUT}/>
<g transform="rotate(-18 150 150)"><rect x="132" y="148" width="46" height="12" fill="#ff3d9a" ${OUT}/><path d="M132 148c0-10 8-14 20-16l26-4v20z" fill="#d03a8a" ${OUT}/><rect x="170" y="140" width="6" height="6" fill="#f6f0e4"/></g></g>`;

const warrior = `
<defs>${lg('wa-h', '#9ac0f8', '#1c5fd0', 1, 1)}${lg('wa-s', '#ffb4d4', '#ff86bc')}${lg('wa-a', '#ff8ac8', '#d03a8a')}${lg('wa-y', '#ffc890', '#ffbc80')}</defs>
<path d="M14 200c0-46 36-70 86-70 34 0 58 10 70 30l6 40z" fill="url(#wa-a)" ${OUT}/>
<path d="M14 176c0-28 18-46 44-48l14 46z" fill="url(#wa-h)" ${OUT}/>
<path d="M22 142l-10-20 22 8zM40 130l-4-22 16 14z" fill="#fbf4df" ${OUT}/>
<!-- right arm lost on the job: a bandaged stump -->
<path d="M132 132c16-8 38-4 46 12 6 12 0 26-14 28l-34-14z" fill="#f6f0e4" ${OUT}/>
<path d="M146 134l-8 28M160 136l-8 30M172 144l-6 26" stroke="#c9bd98" stroke-width="4"/>
<circle cx="168" cy="160" r="6" fill="#ff3d9a"/>
<path d="M72 120h56v26H72z" fill="url(#wa-s)" ${OUT}/>
<path d="M50 86c0-40 22-66 50-66s50 26 50 66v22c0 24-22 40-50 40S50 132 50 108z" fill="url(#wa-s)" ${OUT}/>
<path d="M72 34c7-7 15-10 22-10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<path d="M50 60c0-30 22-46 50-46s50 16 50 46z" fill="#ffd900" ${OUT}/><path d="M95 16h10v44H95z" fill="#e8b820"/>
<path d="M46 60h108v18H46z" fill="url(#wa-h)" ${OUT}/>
<path d="M58 62v14M142 62v14M100 62v14" stroke="#fbf4df" stroke-width="3"/>
<path d="M46 76h18v40c-10-4-18-16-18-28zM154 76h-18v40c10-4 18-16 18-28z" fill="url(#wa-h)" ${OUT}/>
<path d="M95 76h10v26H95z" fill="url(#wa-h)" ${OUT}/>
<path d="M68 84l24 8M132 84l-24 8" stroke="#1b1830" stroke-width="6" stroke-linecap="square"/>
<rect x="74" y="92" width="14" height="8" fill="#f6f0e4" ${OUT}/><rect x="112" y="92" width="14" height="8" fill="#f6f0e4" ${OUT}/>
<rect x="78" y="92" width="7" height="8" fill="#2a8a4a"/><rect x="116" y="92" width="7" height="8" fill="#2a8a4a"/>
<rect x="80" y="94" width="3" height="4" fill="#0c3a1a"/><rect x="118" y="94" width="3" height="4" fill="#0c3a1a"/>
<path d="M120 80l8 28" stroke="#d03a8a" stroke-width="4"/>
<path d="M52 102h96v8c-4 24-22 38-48 38s-44-14-48-38z" fill="url(#wa-y)" ${OUT}/>
<path d="M78 112c8-5 15-5 22-1 7-4 14-4 22 1-4 6-14 7-22 3-8 4-18 3-22-3z" fill="#e8b820" ${OUT}/>
<path d="M88 124h24" stroke="#1b1830" stroke-width="5"/>
<path d="M60 116h4M70 128h4M130 128h4M136 116h4M84 136h4M112 136h4M98 142h4" stroke="#b08a10" stroke-width="3"/>
<g fill="#ffd900" ${OUT}><circle cx="56" cy="152" r="5"/><circle cx="144" cy="152" r="5"/></g>`;

const mage = `
<defs>${lg('ma-h', '#6a9af8', '#1c4fb0')}${lg('ma-f', '#ffb4d4', '#ff86bc')}${lg('ma-b', '#fbf4df', '#d8d0c0')}</defs>
<path d="M18 200c0-44 34-66 82-66s82 22 82 66z" fill="url(#ma-h)" ${OUT}/>
<path d="M100 150l-12 50h24z" fill="#ffd900" opacity=".85"/>
<path d="M100 2c-8 22-24 40-44 56-4 18-2 34 4 46h80c6-12 8-28 4-46C124 42 108 24 100 2z" fill="url(#ma-h)" ${OUT}/>
<path d="M66 70c0-14 14-22 34-22s34 8 34 22v30H66z" fill="url(#ma-f)" ${OUT}/>
<path d="M62 92l6 36c4 14 16 24 32 24s28-10 32-24l6-36-10 4-8 10H80l-8-10z" fill="url(#ma-b)" ${OUT}/>
<path d="M76 104c8-6 16-6 24-2 8-4 16-4 24 2-6 6-16 6-24 2-8 4-18 4-24-2z" fill="url(#ma-b)" ${OUT}/>
<path d="M84 124v14M100 126v18M116 124v14" stroke="#a89880" stroke-width="3"/>
<path d="M60 62c10-10 24-14 40-14s30 4 40 14l-4 12c-10-6-22-8-36-8s-26 2-36 8z" fill="url(#ma-h)" ${OUT}/>
<path d="M60 50c20-8 60-8 80 0" stroke="#1b1830" stroke-width="6" fill="none"/>
<circle cx="84" cy="46" r="10" fill="#1c5fd0" stroke="#ffd900" stroke-width="4"/><circle cx="116" cy="46" r="10" fill="#1c5fd0" stroke="#ffd900" stroke-width="4"/>
<path d="M74 76l16 2M126 76l-16 2" stroke="#1b1830" stroke-width="4"/>
<g fill="#3a3450" opacity=".7"><rect x="70" y="100" width="6" height="4"/><rect x="124" y="96" width="5" height="4"/></g>
<circle cx="85" cy="88" r="10" fill="#f6f0e4" stroke="#1b1830" stroke-width="4"/>
<circle cx="115" cy="88" r="10" fill="#f6f0e4" stroke="#1b1830" stroke-width="4"/>
<path d="M95 88h10M75 86l-9-3M125 86l9-3" stroke="#1b1830" stroke-width="3"/>
<rect x="81" y="84" width="8" height="8" fill="#c85a20"/><rect x="111" y="84" width="8" height="8" fill="#c85a20"/>
<rect x="83" y="86" width="4" height="4" fill="#3a1a08"/><rect x="113" y="86" width="4" height="4" fill="#3a1a08"/>
<path d="M78 82l4-2" stroke="#fff" stroke-width="2"/>
<g fill="#ffe08a"><path d="M78 30l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z"/><path d="M120 44l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z"/></g>`;

const necromancer = `
<defs>${lg('ne-h', '#3aa05a', '#1a5a30')}${lg('ne-f', '#eee6f4', '#b8a8d0')}${lg('ne-s', '#fbf4df', '#f6e27a')}${lg('ne-e', '#ffb0d0', '#e07aa8')}</defs>
<path d="M18 200c0-44 34-66 82-66s82 22 82 66z" fill="url(#ne-h)" ${OUT}/>
<path d="M100 136l-18 64h36z" fill="#1b1830"/>
<path d="M60 134l40 20 40-20" stroke="#ff3d9a" stroke-width="5" fill="none"/>
<path d="M100 8c-30 6-50 34-50 66 0 20 6 42 12 56h76c6-14 12-36 12-56 0-32-20-60-50-66z" fill="url(#ne-h)" ${OUT}/>
<path d="M60 70c-22-10-40-6-44 6-2 12 14 22 42 22zM140 70c22-10 40-6 44 6 2 12-14 22-42 22z" fill="url(#ne-f)" ${OUT}/>
<path d="M58 76c-14-4-26-2-30 4 2 6 14 10 30 10zM142 76c14-4 26-2 30 4-2 6-14 10-30 10z" fill="url(#ne-e)"/>
<path d="M72 76c0-18 12-30 28-30s28 12 28 30v18c0 16-12 28-28 28s-28-12-28-28z" fill="#1b1830"/>
<path d="M78 80c0-14 10-22 22-22s22 8 22 22v12c0 12-10 20-22 20s-22-8-22-20z" fill="url(#ne-f)" ${OUT}/>
<path d="M82 76l12 3M118 76l-12 3" stroke="#1b1830" stroke-width="4"/>
<rect x="84" y="82" width="12" height="9" fill="#f6f0e4" ${OUT}/><rect x="104" y="82" width="12" height="9" fill="#f6f0e4" ${OUT}/>
<rect x="87" y="82" width="7" height="9" fill="#c85a20"/><rect x="107" y="82" width="7" height="9" fill="#c85a20"/>
<rect x="89" y="84" width="3" height="5" fill="#3a1a08"/><rect x="109" y="84" width="3" height="5" fill="#3a1a08"/>
<path d="M98 94l2 6 2-6" stroke="#1b1830" stroke-width="2.5" fill="none"/>
<path d="M90 104c6 3 14 3 20 0" stroke="#1b1830" stroke-width="3" fill="none"/>
<path d="M84 134l16 30 16-30" stroke="#1c5fd0" stroke-width="4" fill="none"/><rect x="90" y="162" width="20" height="24" fill="#f6f0e4" ${OUT}/><rect x="94" y="166" width="12" height="8" fill="#3aa05a"/>
<circle cx="62" cy="168" r="11" fill="#ff3d9a" ${OUT}/><rect x="58" y="161" width="8" height="12" rx="2" fill="#ffd900"/>
<path d="M150 200l8-150" stroke="#1b1830" stroke-width="8"/>
<path d="M146 44c0-12 20-12 20 0 0 8-4 12-10 14-6-2-10-6-10-14z" fill="url(#ne-s)" ${OUT}/>
<circle cx="152" cy="46" r="2.5" fill="#1b1830"/><circle cx="160" cy="46" r="2.5" fill="#1b1830"/>`;

// ------------------------------------------------------------------ Act 2: the afternoon shift

/** Meticulous Colleague: a round green praying mantis in an argyle vest, a ruler in one claw and a magnifying glass in the other, measuring you up. */
const meticulousColleague = `
<defs>${rg('mc-b', '#d8f88a', '#3a8a28')}${rg('mc-v', '#ffd0e8', '#c0508a')}${rg('mc-e', '#fff4a0', '#c88a00')}</defs>
${shadow}
<path d="M84 160l-14 28h18l8-24zM116 160l14 28h-18l-8-24z" fill="url(#mc-b)" ${OUT}/>
<ellipse cx="100" cy="130" rx="46" ry="42" fill="url(#mc-b)" ${OUT}/>
<path d="M62 118c6-16 20-22 38-22s32 6 38 22c4 14 0 30-10 40-8 6-18 8-28 8s-20-2-28-8c-10-10-14-26-10-40z" fill="url(#mc-v)" ${OUT}/>
<path d="M100 100l16 22-16 22-16-22zM100 144l16 20h-32zM76 122l-12 18 12 18M124 122l12 18-12 18" fill="none" stroke="#7a1a4a" stroke-width="3"/>
<path d="M100 100v66" stroke="#120e18" stroke-width="3"/>
<!-- folded forelegs: ruler (left), magnifier (right) -->
<g class="limb"><path d="M64 108l-24-34 10-6 18 26z" fill="url(#mc-b)" ${OUT}/><path d="M42 74l-10-22 10 0z" fill="url(#mc-b)" ${OUT}/><rect x="18" y="52" width="14" height="70" rx="2" fill="#ffd900" ${OUT}/><path d="M18 62h7M18 72h5M18 82h7M18 92h5M18 102h7M18 112h5" stroke="#120e18" stroke-width="2"/></g>
<path d="M60 112c-10 4-12 14-8 22l10-2z" fill="url(#mc-b)" ${OUT}/>
<g class="limb"><path d="M136 108l24-30-10-8-20 26z" fill="url(#mc-b)" ${OUT}/><circle cx="164" cy="60" r="20" fill="#d8ecff" opacity=".8" stroke="#120e18" stroke-width="5"/><circle cx="164" cy="60" r="20" fill="none" stroke="#ffd900" stroke-width="2.5"/><path d="M152 72l-14 24" stroke="#6a3a1a" stroke-width="8" stroke-linecap="round"/><path d="M156 52c4-4 10-4 14 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<path d="M140 112c10 4 12 14 8 22l-10-2z" fill="url(#mc-b)" ${OUT}/>
<!-- triangular head, antennae, huge compound eyes -->
<path d="M84 34c-4-14-2-24 6-28M116 34c4-14 2-24-6-28" stroke="#120e18" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M84 34c-4-14-2-24 6-28M116 34c4-14 2-24-6-28" stroke="#3a8a28" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M60 52c0-18 18-26 40-26s40 8 40 26c0 22-16 42-40 50-24-8-40-28-40-50z" fill="url(#mc-b)" ${OUT}/>
<g ${OUT}><ellipse cx="78" cy="56" rx="17" ry="20" fill="url(#mc-e)"/><ellipse cx="122" cy="56" rx="17" ry="20" fill="url(#mc-e)"/></g>
<g class="eye" fill="#120e18"><ellipse cx="80" cy="58" rx="6" ry="9"/><ellipse cx="120" cy="58" rx="6" ry="9"/></g>
<circle cx="82" cy="52" r="2.5" fill="#fff"/><circle cx="122" cy="52" r="2.5" fill="#fff"/>
<path d="M62 38l30 14M138 38l-30 14" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<path d="M88 88c8 8 16 8 24 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>`;

/** Dave: a big grey troll slumped in an orange beanbag, hoodie up, red headphones on, eyes half shut, thumb on his phone, a bag of crisps on his belly. */
const dave = `
<defs>${rg('dv-t', '#d8dce8', '#5a6078')}${rg('dv-h', '#7a86d0', '#1c2260')}${rg('dv-b', '#ffb060', '#c04a10')}</defs>
${shadow}
<path d="M20 186c-8-30 4-60 36-70 20-6 68-6 88 0 32 10 44 40 36 70z" fill="url(#dv-b)" ${OUT}/>
<path d="M50 130c10 4 14 12 12 24M150 130c-10 4-14 12-12 24" stroke="#8a2a00" stroke-width="3" fill="none" opacity=".6"/>
<ellipse cx="100" cy="132" rx="52" ry="42" fill="url(#dv-h)" ${OUT}/>
<path d="M74 104c8 4 18 6 26 6s18-2 26-6" stroke="#120e18" stroke-width="3" fill="none"/><path d="M86 112v18M114 112v18" stroke="#f6f0e4" stroke-width="3"/>
<rect x="76" y="136" width="48" height="24" rx="4" fill="#4a5ac8" ${OUT}/><path d="M80 144h40" stroke="#120e18" stroke-width="2"/>
<!-- crisp bag on the belly -->
<path d="M114 124h30l-3 24h-24z" fill="#ff3d9a" ${OUT}/><path d="M114 124l4-6h22l4 6" fill="#ffd900" ${OUT}/><circle cx="129" cy="136" r="5" fill="#ffd900"/>
<!-- arms: phone glowing in his hand -->
<path d="M58 120c-10 8-14 20-8 30l14-6c-4-6-2-14 4-18z" fill="url(#dv-h)" ${OUT}/>
<g class="limb"><rect x="52" y="140" width="22" height="34" rx="4" fill="#120e18" ${OUT}/><rect x="56" y="145" width="14" height="24" fill="#9ab8f0"/><path d="M59 152h8M59 158h6" stroke="#1c5fd0" stroke-width="2.5"/></g>
<circle cx="60" cy="168" r="9" fill="url(#dv-t)" ${OUT}/>
<path d="M142 124c10 6 12 16 10 28l-12-2c2-8 0-14-8-16z" fill="url(#dv-h)" ${OUT}/><circle cx="148" cy="154" r="9" fill="url(#dv-t)" ${OUT}/>
<!-- head under the hood, headphones -->
<path d="M52 82c0-34 20-56 48-56s48 22 48 56c0 10-6 16-12 18H64c-6-2-12-8-12-18z" fill="url(#dv-h)" ${OUT}/>
<ellipse cx="100" cy="76" rx="36" ry="34" fill="url(#dv-t)" ${OUT}/>
<path d="M62 70c0-10 6-16 14-16h48c8 0 14 6 14 16-8-6-16-8-38-8s-30 2-38 8z" fill="#2a2a48" opacity=".5"/>
<path d="M58 66c0-30 18-44 42-44s42 14 42 44" fill="none" stroke="#120e18" stroke-width="9"/><path d="M58 66c0-30 18-44 42-44s42 14 42 44" fill="none" stroke="#ff3d9a" stroke-width="4"/>
<rect x="46" y="62" width="18" height="30" rx="8" fill="#ff3d9a" ${OUT}/><rect x="136" y="62" width="18" height="30" rx="8" fill="#ff3d9a" ${OUT}/>
<g ${OUT}><ellipse cx="86" cy="72" rx="10" ry="8" fill="#f6f0e4"/><ellipse cx="114" cy="72" rx="10" ry="8" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="86" cy="76" r="4"/><circle cx="114" cy="76" r="4"/></g>
<path d="M74 72a10 8 0 0 1 24 0zM102 72a10 8 0 0 1 24 0z" fill="#8a90a8" ${OUT}/>
<ellipse cx="100" cy="88" rx="10" ry="7" fill="#9aa0b8" ${OUT}/>
<path d="M90 98c6 2 14 2 20 0M92 104l-3 7M108 104l3 7" stroke="#120e18" stroke-width="3" fill="none" stroke-linecap="round"/>`;

/** The Printer: a cursed photocopier, lid open like a jaw full of teeth, one green scanner eye, cables for tentacles. */
const printer = `
<defs>${lg('pr-b', '#ece6d8', '#9a94ac')}${glow('pr-g', '#1cffc0')}</defs>
${shadow}
<path class="limb" d="M40 150c-24 6-30 24-22 38M160 150c24 6 30 24 22 38" stroke="#1b1830" stroke-width="8" fill="none" stroke-linecap="round"/>
<path class="limb" d="M40 150c-24 6-30 24-22 38M160 150c24 6 30 24 22 38" stroke="#ff3d9a" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="34" y="92" width="132" height="82" fill="url(#pr-b)" ${OUT}/>
<rect x="44" y="150" width="112" height="16" fill="#6d6680" ${OUT}/><rect x="88" y="155" width="24" height="6" fill="#1b1830"/>
<rect x="118" y="100" width="40" height="24" fill="#1b1830" ${OUT}/><rect x="122" y="104" width="16" height="9" fill="#1cc0a0"/><circle cx="148" cy="107" r="3.5" fill="#ffd900"/><circle cx="148" cy="117" r="3.5" fill="#ff3d9a"/>
<path d="M40 92l8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8z" fill="#f6f0e4" ${OUT}/>
<path d="M44 80l6-50h100l6 50z" fill="url(#pr-b)" ${OUT}/>
<path d="M44 80h112l-2 6-6-6-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-6-6z" fill="#f6f0e4" ${OUT}/>
<path d="M58 40h84" stroke="#1cc0a0" stroke-width="5"/>
<circle cx="100" cy="58" r="14" fill="#1b1830" ${OUT}/>
<g class="eye"><circle cx="100" cy="58" r="22" fill="url(#pr-g)"/><circle cx="100" cy="58" r="8" fill="#1cffc0"/><circle cx="97" cy="55" r="3" fill="#fff"/></g>
<g class="limb"><path d="M156 128l38-10 4 22-38 10z" fill="#f6f0e4" ${OUT}/><path d="M164 132l24-6M166 140l24-6" stroke="#1b1830" stroke-width="2.5"/></g>`;

/** The Nerd: the IT guy. Round and pimply, in a shirt with a code bracket and pocket pens, taped glasses and braces; a laptop on a blue screen in one hand, a "well, actually" finger up in the other. */
const theNerd = `
<defs>${rg('nd-f', '#fff0e0', '#e0a890')}${rg('nd-s', '#8ae0c8', '#1a8a78')}${rg('nd-l', '#c8d0e8', '#4a5a88')}</defs>
${shadow}
<path d="M70 182l-8 8h26l-2-14zM112 176l-2 14h26l-6-8z" fill="#f6f0e4" ${OUT}/><path d="M64 188h22M112 188h22" stroke="#ff3d9a" stroke-width="3"/>
<path d="M76 150h20v28H76zM104 150h20v28h-20z" fill="#5a5a78" ${OUT}/>
<ellipse cx="100" cy="128" rx="54" ry="44" fill="url(#nd-s)" ${OUT}/>
<path d="M86 96l14 12 14-12" fill="#f6f0e4" ${OUT}/>
<path d="M88 114l-8 6 8 6M112 114l8 6-8 6M104 112l-8 18" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M120 116h22v22h-22z" fill="#f6f0e4" ${OUT}/><path d="M124 108v12M130 106v14M136 108v12" stroke="#1c5fd0" stroke-width="3"/><path d="M124 108v-1M130 106v-1" stroke="#ff3d9a" stroke-width="3"/>
<path d="M62 150c10 10 66 10 76 0v8c-10 10-66 10-76 0z" fill="#120e18"/><rect x="92" y="148" width="16" height="12" fill="#c8c0d8" ${OUT}/>
<!-- left arm: laptop on a blue screen of death -->
<path d="M58 118c-10 6-12 18-8 28l12-4c-2-6 0-12 4-14z" fill="url(#nd-s)" ${OUT}/>
<g class="limb"><rect x="14" y="108" width="46" height="34" rx="3" fill="#c8c0d8" ${OUT}/><rect x="19" y="113" width="36" height="24" fill="#1c5fd0"/><path d="M24 120h26M24 126h20M24 132h14" stroke="#f6f0e4" stroke-width="2.5"/><path d="M8 144h58l-4 8H12z" fill="#8a94a8" ${OUT}/></g>
<circle cx="56" cy="148" r="8" fill="url(#nd-f)" ${OUT}/>
<!-- right arm: finger up -->
<path d="M140 118c10 2 14 10 12 20l-12 0c2-6 0-10-6-12z" fill="url(#nd-s)" ${OUT}/>
<g class="limb"><circle cx="152" cy="142" r="9" fill="url(#nd-f)" ${OUT}/><rect x="148" y="108" width="8" height="30" rx="4" fill="url(#nd-f)" ${OUT}/></g>
<!-- head: wild hair, taped glasses, pimples, braces -->
<circle cx="100" cy="70" r="40" fill="url(#nd-f)" ${OUT}/>
<path d="M60 62c-4-24 12-42 40-42s44 18 40 42c-6-10-14-14-22-14-6 8-20 8-26 0-12 0-20 6-32 14z" fill="#6a3a1a" ${OUT}/>
<g ${OUT}><circle cx="84" cy="70" r="15" fill="#e0f0ff"/><circle cx="116" cy="70" r="15" fill="#e0f0ff"/></g><path d="M99 70h2" stroke="#120e18" stroke-width="4"/><path d="M96 66l8 6" stroke="#f6f0e4" stroke-width="4"/><path d="M96 66l8 6" stroke="#8a8468" stroke-width="1.5"/>
<g class="eye" fill="#120e18"><circle cx="86" cy="72" r="4"/><circle cx="114" cy="72" r="4"/></g>
<path d="M68 52l16 4M132 52l-16 4" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<g fill="#e04a4a"><circle cx="72" cy="88" r="2.5"/><circle cx="130" cy="86" r="2.5"/><circle cx="124" cy="94" r="2"/></g>
<path d="M82 92c10 10 26 10 36 0z" fill="#120e18" ${OUT}/><path d="M84 93h32v4H86z" fill="#f6f0e4"/><path d="M84 95h32" stroke="#c8c0d8" stroke-width="2.5" stroke-dasharray="2 3"/>`;

/** Chief Happiness Officer: a round pink imp in a party hat, little horns, a grin stretched far too wide and a pizza box held high, confetti everywhere. */
const happinessOfficer = `
<defs>${rg('ho-b', '#ffb8dc', '#c0206a')}${rg('ho-h', '#ffec6a', '#e08a00')}</defs>
${shadow}
<g fill="#ffd900" ${OUT}><rect x="22" y="30" width="8" height="8" transform="rotate(20 26 34)"/><rect x="170" y="60" width="8" height="8" transform="rotate(-20 174 64)"/><rect x="30" y="100" width="8" height="8" transform="rotate(40 34 104)"/></g><g fill="#9ab8f0" ${OUT}><rect x="168" y="22" width="8" height="8" transform="rotate(-30 172 26)"/><rect x="14" y="66" width="8" height="8" transform="rotate(30 18 70)"/></g>
<path d="M170 132c14 4 20-8 14-20" stroke="#ff3d9a" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M70 182l-8 8h28l-2-14zM110 176l-2 14h28l-6-8z" fill="#ffd900" ${OUT}/>
<ellipse cx="100" cy="134" rx="56" ry="46" fill="url(#ho-b)" ${OUT}/>
<path d="M62 124c12 10 28 14 38 14s26-4 38-14" fill="none" stroke="#f6f0e4" stroke-width="5"/>
<g fill="#ffd900" ${OUT}><circle cx="88" cy="150" r="5"/><circle cx="112" cy="156" r="5"/><circle cx="100" cy="168" r="4"/></g>
<!-- both arms up, pizza box on top -->
<path d="M52 130c-14-6-20-24-14-40l12 2c-2 12 2 22 10 28z" fill="url(#ho-b)" ${OUT}/><path d="M148 130c14-6 20-24 14-40l-12 2c2 12-2 22-10 28z" fill="url(#ho-b)" ${OUT}/>
<g class="limb"><rect x="30" y="64" width="140" height="22" rx="3" fill="#c9a060" ${OUT}/><rect x="30" y="64" width="140" height="8" fill="#e0b878"/><circle cx="100" cy="75" r="7" fill="#ff3d9a" opacity="0"/><path d="M76 72l6 6 8-8M110 72h20" stroke="#ff3d9a" stroke-width="4" fill="none"/></g>
<circle cx="38" cy="88" r="9" fill="url(#ho-b)" ${OUT}/><circle cx="162" cy="88" r="9" fill="url(#ho-b)" ${OUT}/>
<!-- head -->
<path d="M64 64l-10-22 22 10zM136 64l10-22-22 10z" fill="#ffd900" ${OUT}/>
<circle cx="100" cy="46" r="0" fill="none"/>
<path d="M76 62c0-24 10-42 24-42s24 18 24 42z" fill="url(#ho-h)" ${OUT}/><path d="M80 52l40 6M82 38l32 6" stroke="#ff3d9a" stroke-width="5"/><circle cx="100" cy="18" r="7" fill="#ff3d9a" ${OUT}/>
<ellipse cx="100" cy="86" rx="38" ry="30" fill="url(#ho-b)" ${OUT}/>
<g ${OUT}><circle cx="84" cy="80" r="10" fill="#f6f0e4"/><circle cx="116" cy="80" r="10" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="86" cy="82" r="4"/><circle cx="118" cy="82" r="4"/></g>
<path d="M66 100c6 22 62 22 68 0z" fill="#120e18" ${OUT}/><path d="M72 102h56v6H74zM80 112c10 6 30 6 40 0z" fill="#f6f0e4"/><path d="M80 102v6M90 102v6M100 102v6M110 102v6M120 102v6" stroke="#120e18" stroke-width="2"/>
<circle cx="70" cy="94" r="5" fill="#ff3d9a" opacity=".6"/><circle cx="130" cy="94" r="5" fill="#ff3d9a" opacity=".6"/>`;

/** Wellness Coach: a round blue spirit floating in lotus pose over a yoga mat, sweatband on, eyes serenely shut, a green smoothie hovering at hand. */
const wellnessCoach = `
<defs>${rg('wc-b', '#c8e8ff', '#2a6ad8')}${rg('wc-m', '#9af0d0', '#1a9a78')}${rg('wc-s', '#d8ff9a', '#5aa81a')}</defs>
${shadow}
<ellipse cx="100" cy="182" rx="76" ry="10" fill="url(#wc-m)" ${OUT}/><path d="M40 182h120" stroke="#f6f0e4" stroke-width="2" opacity=".6"/>
<!-- smoothie -->
<g class="limb"><path d="M150 120h24l-4 40h-16z" fill="url(#wc-s)" ${OUT}/><path d="M150 120h24l-1 6h-22z" fill="#f6f0e4" ${OUT}/><path d="M166 120l6-18h8" stroke="#120e18" stroke-width="4" fill="none"/><circle cx="162" cy="140" r="4" fill="#ff3d9a"/></g>
<!-- crossed legs and a wispy tail -->
<path d="M100 150c-30 6-50 16-50 26 8 4 30 0 50-6 20 6 42 10 50 6 0-10-20-20-50-26z" fill="url(#wc-b)" ${OUT}/>
<path d="M60 170c14 4 28 4 40-2 12 6 26 6 40 2" stroke="#2a6ad8" stroke-width="3" fill="none" opacity=".6"/>
<ellipse cx="100" cy="126" rx="44" ry="42" fill="url(#wc-b)" ${OUT}/>
<path d="M62 130c16 12 60 12 76 0" stroke="#f6f0e4" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
<!-- arms resting on the knees, fingers in a mudra -->
<path d="M62 116c-12 10-16 26-10 40l14-4c-4-10-2-20 6-28z" fill="url(#wc-b)" ${OUT}/><circle cx="56" cy="158" r="9" fill="url(#wc-b)" ${OUT}/><circle cx="56" cy="158" r="4" fill="none" stroke="#120e18" stroke-width="2.5"/>
<path d="M138 116c12 10 16 26 10 40l-14-4c4-10 2-20-6-28z" fill="url(#wc-b)" ${OUT}/><circle cx="144" cy="158" r="9" fill="url(#wc-b)" ${OUT}/><circle cx="144" cy="158" r="4" fill="none" stroke="#120e18" stroke-width="2.5"/>
<!-- head: topknot, sweatband, shut eyes, tiny smile -->
<circle cx="100" cy="58" r="12" fill="url(#wc-b)" ${OUT}/><circle cx="100" cy="30" r="14" fill="url(#wc-b)" ${OUT}/>
<circle cx="100" cy="72" r="38" fill="url(#wc-b)" ${OUT}/>
<path d="M62 62c12-6 26-8 38-8s26 2 38 8v12c-12-6-26-8-38-8s-26 2-38 8z" fill="#ff3d9a" ${OUT}/><path d="M72 64h56" stroke="#f6f0e4" stroke-width="3"/>
<path d="M74 82c6 6 14 6 20 0M106 82c6 6 14 6 20 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M88 98c8 6 16 6 24 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="72" cy="92" r="5" fill="#ff8ac8" opacity=".6"/><circle cx="128" cy="92" r="5" fill="#ff8ac8" opacity=".6"/>
<g class="eye" fill="#f6f0e4" ${OUT}><circle cx="100" cy="40" r="0"/></g>`;

/** Exaggerated Girl: a sleek, impossibly elegant colleague with huge glossy hair, a red pencil skirt and heels, one hand on her hip and a phone held out for the next selfie, duck-face and a pose that is a little too much. */
const exaggeratedGirl = `
<defs>${rg('eg-h', '#8a4ad0', '#1a0a50')}${rg('eg-f', '#fff0e0', '#e0a890')}${rg('eg-r', '#ff6a8a', '#a0102a')}${rg('eg-t', '#fbf6e6', '#b8b0d0')}</defs>
${shadow}
<g fill="#ffd900" ${OUT}><path d="M164 24l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M26 56l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g>
<!-- big glossy hair -->
<path d="M44 80c-6-46 20-66 56-66s62 20 56 66c-2 40-10 66-22 78l-12-70H78l-12 70C54 146 46 120 44 80z" fill="url(#eg-h)" ${OUT}/>
<path d="M70 34c10-6 24-8 36-6" stroke="#c8a0f8" stroke-width="4" fill="none" stroke-linecap="round"/>
<!-- legs and heels -->
<path d="M82 152h14v28H82zM106 152h14l-2 28h-12z" fill="url(#eg-f)" ${OUT}/>
<path d="M74 190l8-12 14 2-4 10zM108 190l4-10 14-2 8 12z" fill="url(#eg-r)" ${OUT}/><path d="M76 190v-2M124 190v-2" stroke="#120e18" stroke-width="3"/>
<!-- pencil skirt and tiny top -->
<path d="M70 124h60l-6 34H76z" fill="url(#eg-r)" ${OUT}/><path d="M88 128v28M112 128v28" stroke="#a0102a" stroke-width="2" opacity=".6"/>
<path d="M72 98c8-6 18-8 28-8s20 2 28 8l2 26H70z" fill="url(#eg-t)" ${OUT}/><path d="M86 94l14 10 14-10" fill="url(#eg-f)" ${OUT}/>
<!-- hand on hip (left), phone out for the selfie (right) -->
<path d="M70 102c-12 8-18 20-10 32l10-10c2 0 4 0 6 2" fill="none" stroke="#120e18" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 102c-12 8-18 20-10 32l10-10" fill="none" stroke="url(#eg-f)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<g class="limb"><path d="M130 102c14-6 26-18 32-36" stroke="#120e18" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M130 102c14-6 26-18 32-36" stroke="url(#eg-f)" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="156" y="40" width="22" height="34" rx="4" fill="#120e18" ${OUT}/><rect x="160" y="45" width="14" height="24" fill="#ff8ac8"/><circle cx="167" cy="56" r="4" fill="#fff" opacity=".7"/></g>
<!-- head: huge lashes, duck-face -->
<circle cx="100" cy="62" r="34" fill="url(#eg-f)" ${OUT}/>
<path d="M66 56c4-24 20-34 34-34s30 10 34 34c-8-12-20-18-34-18-8 0-18 4-24 10 0 0 2 8-10 8z" fill="url(#eg-h)" ${OUT}/>
<g ${OUT}><ellipse cx="86" cy="64" rx="10" ry="9" fill="#f6f0e4"/><ellipse cx="114" cy="64" rx="10" ry="9" fill="#f6f0e4"/></g>
<g class="eye" fill="#8a4ad0"><circle cx="88" cy="65" r="5"/><circle cx="116" cy="65" r="5"/></g><g fill="#120e18"><circle cx="88" cy="65" r="2.5"/><circle cx="116" cy="65" r="2.5"/></g>
<path d="M74 58l-6-6M78 54l-4-7M94 54l4-7M106 54l-4-7M122 54l4-7M126 58l6-6" stroke="#120e18" stroke-width="3" stroke-linecap="round"/>
<path d="M78 50c6-4 14-4 18 0M104 50c6-4 14-4 18 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M90 82c4-5 16-5 20 0-2 6-18 6-20 0z" fill="#ff3d9a" ${OUT}/><path d="M92 82h16" stroke="#a0102a" stroke-width="2"/>
<circle cx="74" cy="76" r="6" fill="#ff8ac8" opacity=".6"/><circle cx="126" cy="76" r="6" fill="#ff8ac8" opacity=".6"/>`;

/** Bean Counter: a round brown mole in shirtsleeves and a green visor, thick glasses, punching an adding machine that spits out a long curling receipt. */
const beanCounter = `
<defs>${rg('bc-b', '#c8946a', '#5a3418')}${rg('bc-s', '#fbf6e6', '#b8b098')}${rg('bc-m', '#9ab8f0', '#2a4fa0')}</defs>
${shadow}
<!-- receipt tape curling to the floor -->
<path d="M146 112c14 0 20 10 16 22s-4 22 6 28c-8 14-26 6-22-8 4-14-4-22-14-22z" fill="#f6f0e4" ${OUT}/><path d="M154 126h8M156 140h8M152 152h10" stroke="#120e18" stroke-width="2"/>
<path d="M70 182l-8 8h26l-2-14zM112 176l-2 14h26l-6-8z" fill="#ff8ac8" ${OUT}/>
<ellipse cx="100" cy="132" rx="52" ry="46" fill="url(#bc-s)" ${OUT}/>
<path d="M62 150c10 16 66 16 76 0v8c-10 18-66 18-76 0z" fill="#5a3418" ${OUT}/>
<path d="M86 96l14 14 14-14" fill="none" stroke="#120e18" stroke-width="3"/><path d="M96 108h8l3 30-7 6-7-6z" fill="#2a8a4a" ${OUT}/>
<path d="M62 124c18 10 58 10 76 0" stroke="#120e18" stroke-width="10" fill="none" stroke-linecap="round" opacity="0"/>
<g fill="#5a3418" ${OUT}><path d="M72 112h6v36h-6zM122 112h6v36h-6z"/></g>
<!-- adding machine -->
<g class="limb"><rect x="116" y="130" width="46" height="40" rx="5" fill="url(#bc-m)" ${OUT}/><rect x="122" y="136" width="34" height="10" fill="#c8f0a0" ${OUT}/><path d="M126 141h14" stroke="#120e18" stroke-width="3"/><g fill="#f6f0e4" ${OUT}><rect x="122" y="152" width="8" height="6"/><rect x="134" y="152" width="8" height="6"/><rect x="146" y="152" width="8" height="6"/><rect x="122" y="161" width="8" height="6"/><rect x="134" y="161" width="8" height="6"/><rect x="146" y="161" width="8" height="6" fill="#ff3d9a"/></g></g>
<path d="M142 118c-8 6-8 16-4 24l12-4c-2-4-2-8 2-12z" fill="url(#bc-s)" ${OUT}/><circle cx="144" cy="150" r="8" fill="url(#bc-b)" ${OUT}/>
<path d="M58 116c-10 6-12 18-6 28l12-4c-2-6 0-12 4-14z" fill="url(#bc-s)" ${OUT}/><circle cx="58" cy="148" r="8" fill="url(#bc-b)" ${OUT}/><path d="M52 154l-4 6M58 156v7M64 154l4 6" stroke="#f6f0e4" stroke-width="3" stroke-linecap="round"/>
<!-- head: little ears, snout, thick glasses, visor -->
<circle cx="64" cy="50" r="12" fill="url(#bc-b)" ${OUT}/><circle cx="136" cy="50" r="12" fill="url(#bc-b)" ${OUT}/>
<circle cx="100" cy="74" r="40" fill="url(#bc-b)" ${OUT}/>
<ellipse cx="100" cy="92" rx="18" ry="14" fill="#e0b890" ${OUT}/><ellipse cx="100" cy="86" rx="10" ry="7" fill="#ff8ac8" ${OUT}/>
<path d="M92 98l3 8h10l3-8" fill="#f6f0e4" ${OUT}/><path d="M100 98v8" stroke="#120e18" stroke-width="2"/>
<g ${OUT}><circle cx="84" cy="68" r="16" fill="#e0f0ff"/><circle cx="116" cy="68" r="16" fill="#e0f0ff"/></g><path d="M100 68h0" stroke="#120e18" stroke-width="4"/>
<g class="eye" fill="#120e18"><circle cx="86" cy="70" r="3.5"/><circle cx="114" cy="70" r="3.5"/></g>
<path d="M72 62c4-4 8-4 12-2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M58 42c4-10 20-16 42-16s38 6 42 16c-10-2-26-4-42-4s-32 2-42 4z" fill="#2a8a4a" ${OUT}/><path d="M56 44c-4 4-2 8 6 8h76c8 0 10-4 6-8-14-4-30-6-44-6s-30 2-44 6z" fill="#3ab85a" ${OUT}/>`;

/** Compliance Officer: a one-eyed ogre in a yellow hard hat and an orange hi-vis vest, checklist in one hand, a giant rubber stamp raised in the other, about to reject something. */
const complianceOfficer = `
<defs>${rg('co-b', '#c8a0f0', '#5a2aa0')}${rg('co-v', '#ffb060', '#d05a10')}${rg('co-h', '#fff08a', '#e0a000')}${glow('co-g', '#ff3b3b')}</defs>
${shadow}
<path d="M70 182l-8 8h28l-2-14zM112 176l-2 14h28l-6-8z" fill="#120e18" ${OUT}/>
<path d="M72 150h24v28H72zM108 150h24v28h-24z" fill="#3a3450" ${OUT}/>
<ellipse cx="100" cy="128" rx="56" ry="46" fill="url(#co-b)" ${OUT}/>
<path d="M62 110c8-10 18-14 30-14l4 70c-12 4-24 2-34-6-4-14-4-34 0-50zM138 110c-8-10-18-14-30-14l-4 70c12 4 24 2 34-6 4-14 4-34 0-50z" fill="url(#co-v)" ${OUT}/>
<path d="M62 134h34M104 134h34M64 154h32M104 154h32" stroke="#f6f0e4" stroke-width="7"/>
<!-- checklist (left) -->
<path d="M58 116c-10 6-14 18-8 28l12-4c-2-6-2-12 2-16z" fill="url(#co-b)" ${OUT}/>
<rect x="14" y="104" width="38" height="54" fill="#c9a060" ${OUT}/><rect x="19" y="114" width="28" height="40" fill="#f6f0e4"/><rect x="23" y="100" width="14" height="8" fill="#120e18"/>
<path d="M24 122l3 3 5-6M24 134l3 3 5-6M24 146l3 3 5-6" stroke="#2ac84a" stroke-width="2.5" fill="none"/><path d="M36 124h8M36 136h8M36 148h8" stroke="#120e18" stroke-width="2.5"/>
<circle cx="56" cy="148" r="9" fill="url(#co-b)" ${OUT}/>
<!-- stamp (right) -->
<path d="M142 116c12 0 20-8 22-22l-12-4c-2 8-6 12-14 12z" fill="url(#co-b)" ${OUT}/>
<g class="limb"><path d="M150 54h26v14h-26z" fill="#6a3a1a" ${OUT}/><path d="M158 68h10v14h-10z" fill="#6a3a1a" ${OUT}/><rect x="144" y="82" width="38" height="14" rx="2" fill="#ff3d9a" ${OUT}/><rect x="144" y="96" width="38" height="5" fill="#c02a80"/></g>
<circle cx="164" cy="98" r="0" fill="none"/>
<!-- head: horns, hard hat, one big eye, tusks -->
<path d="M66 54l-14-20 24 8zM134 54l14-20-24 8z" fill="#f6f0e4" ${OUT}/>
<circle cx="100" cy="72" r="40" fill="url(#co-b)" ${OUT}/>
<path d="M62 62c0-24 16-38 38-38s38 14 38 38z" fill="url(#co-h)" ${OUT}/><path d="M58 62h84c0 6-4 8-10 8H68c-6 0-10-2-10-8z" fill="#e0a000" ${OUT}/><rect x="92" y="14" width="16" height="12" rx="3" fill="url(#co-h)" ${OUT}/>
<ellipse cx="100" cy="82" rx="24" ry="18" fill="#f6f0e4" ${OUT}/>
<g class="eye"><circle cx="100" cy="82" r="13" fill="#ffd900"/><circle cx="100" cy="82" r="6" fill="#120e18"/><circle cx="96" cy="78" r="2.5" fill="#fff"/></g>
<path d="M72 74l24 4M128 74l-24 4" stroke="#120e18" stroke-width="6" stroke-linecap="round"/>
<path d="M72 106c10 8 46 8 56 0v6c-10 8-46 8-56 0z" fill="#120e18" ${OUT}/><path d="M80 106l4 10 5-8M111 108l5 8 4-10" fill="#f6f0e4" ${OUT}/>`;

/** The Veteran: a round mummy who has worked here since forever, a brown cardigan, a cane, thick glasses and a "#1" mug, bandages unravelling. */
const veteran = `
<defs>${rg('vt-b', '#fbf6e6', '#b8ac8a')}${rg('vt-c', '#c8946a', '#5a3418')}</defs>
${shadow}
<path d="M72 182l-8 8h26l-2-14zM112 176l-2 14h26l-6-8z" fill="#3a3450" ${OUT}/>
<path d="M76 150h20v28H76zM104 150h20v28h-20z" fill="url(#vt-b)" ${OUT}/><path d="M76 160h20M76 170h20M104 160h20M104 170h20" stroke="#8a7e5a" stroke-width="2"/>
<ellipse cx="100" cy="130" rx="54" ry="44" fill="url(#vt-c)" ${OUT}/>
<path d="M100 92v82" stroke="#120e18" stroke-width="3"/><g fill="#ffd900" ${OUT}><circle cx="92" cy="110" r="4"/><circle cx="92" cy="130" r="4"/><circle cx="92" cy="150" r="4"/></g>
<path d="M82 94l18 14 18-14" fill="#e8e0f8" ${OUT}/><path d="M96 106h8l3 34-7 6-7-6z" fill="#ff3d9a" ${OUT}/>
<path d="M118 120h22v22h-22z" fill="#a07848" ${OUT}/>
<g fill="#fff" opacity=".0"><circle cx="0" cy="0" r="0"/></g>
<!-- bandage trail -->
<path d="M62 160c-12 4-20 12-18 24 8 0 12-6 14-10" fill="none" stroke="#120e18" stroke-width="9" stroke-linecap="round"/><path d="M62 160c-12 4-20 12-18 24 8 0 12-6 14-10" fill="none" stroke="#fbf6e6" stroke-width="5" stroke-linecap="round"/>
<!-- left: #1 mug -->
<path d="M58 116c-10 6-14 18-8 28l12-4c-2-6-2-12 2-16z" fill="url(#vt-c)" ${OUT}/>
<g class="limb"><rect x="18" y="130" width="28" height="30" fill="#f6f0e4" ${OUT}/><path d="M46 138h8c6 0 6 14 0 14h-8" fill="none" stroke="#120e18" stroke-width="3"/><path d="M26 140l4-4v18M36 140h6M36 148h6" stroke="#ff3d9a" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M26 126c-3-4 3-6 0-10M36 126c-3-4 3-6 0-10" stroke="#f6f0e4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<circle cx="50" cy="148" r="9" fill="url(#vt-b)" ${OUT}/>
<!-- right: cane -->
<path d="M142 118c12 6 16 16 14 26l-12 0c2-8 0-14-8-18z" fill="url(#vt-c)" ${OUT}/>
<g class="limb"><path d="M158 190V142c0-14 22-14 22 0" fill="none" stroke="#120e18" stroke-width="9" stroke-linecap="round"/><path d="M158 190V142c0-14 22-14 22 0" fill="none" stroke="#c9a060" stroke-width="4.5" stroke-linecap="round"/></g>
<circle cx="152" cy="146" r="9" fill="url(#vt-b)" ${OUT}/>
<!-- bandaged head, thick glasses -->
<circle cx="100" cy="68" r="38" fill="url(#vt-b)" ${OUT}/>
<path d="M64 52c20-8 52-8 72 0M62 68c24-8 54-8 76 0M66 84c22-6 46-6 68 0" stroke="#8a7e5a" stroke-width="3" fill="none"/><path d="M62 52c-10-2-14 6-8 12M138 84c10 4 14 12 6 14" stroke="#120e18" stroke-width="3" fill="none"/>
<path d="M72 58h56v22H72z" fill="#120e18"/>
<g ${OUT}><circle cx="86" cy="68" r="14" fill="#e0f0ff"/><circle cx="114" cy="68" r="14" fill="#e0f0ff"/></g><path d="M100 68h0" stroke="#120e18" stroke-width="4"/>
<g class="eye" fill="#120e18"><circle cx="88" cy="70" r="4"/><circle cx="112" cy="70" r="4"/></g><path d="M76 64c4-4 8-4 12-2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M88 92c8 4 16 4 24 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>`;

/** Night Janitor: a hooded wraith with glowing yellow eyes and a wispy hem, a mop and a bucket, a ring of keys at his belt; the light bulb above him is dead. */
const nightJanitor = `
<defs>${rg('nj-c', '#6a5ab0', '#14103a')}${rg('nj-k', '#e8e0f8', '#7a70a8')}${glow('nj-g', '#ffd900')}</defs>
${shadow}
<!-- dead bulb on its cord -->
<path d="M160 0v22" stroke="#120e18" stroke-width="3"/><rect x="154" y="20" width="12" height="8" fill="#3a3450" ${OUT}/><circle cx="160" cy="40" r="12" fill="#c8c0d8" opacity=".5" stroke="#120e18" stroke-width="3"/><path d="M155 38l5 6 5-6" stroke="#120e18" stroke-width="2" fill="none"/>
<!-- bucket -->
<path d="M140 150h36l-4 36h-28z" fill="#ffd900" ${OUT}/><ellipse cx="158" cy="150" rx="18" ry="5" fill="#4a86e0" ${OUT}/><path d="M142 162h32" stroke="#120e18" stroke-width="3"/><path d="M142 150c0-14 34-14 34 0" fill="none" stroke="#120e18" stroke-width="3"/>
<!-- the mop -->
<g class="limb"><path d="M42 40l22 150" stroke="#120e18" stroke-width="9" stroke-linecap="round"/><path d="M42 40l22 150" stroke="#c9a060" stroke-width="4.5" stroke-linecap="round"/><path d="M52 150c-14 6-24 22-16 38h46c8-16-2-34-16-40z" fill="#e8e0f8" ${OUT}/><path d="M44 164v22M54 160v26M64 160v26M74 164v22" stroke="#8a80b8" stroke-width="2.5"/></g>
<!-- wispy cloak -->
<path d="M50 184c-6-50 10-86 50-90 40 4 56 40 50 90-8 6-12-2-18 4-4 6-10 0-16 6-6-6-10-2-16 0-6-6-12 0-16-6-6-6-12 2-18-4z" fill="url(#nj-c)" ${OUT}/>
<path d="M100 100v80" stroke="#14103a" stroke-width="3" opacity=".6"/>
<rect x="64" y="144" width="72" height="8" fill="#120e18"/><circle cx="130" cy="156" r="9" fill="none" stroke="#c8c0d8" stroke-width="4"/><path d="M122 164l-4 10h6zM136 164l4 10h-6z" fill="#ffd900" ${OUT}/>
<path d="M58 118c-8 8-10 20-6 30l12-4c-2-8 0-16 4-20z" fill="url(#nj-c)" ${OUT}/><circle cx="56" cy="150" r="9" fill="url(#nj-k)" ${OUT}/>
<path d="M142 118c8 8 10 18 6 28l-12-4c2-8 0-14-4-18z" fill="url(#nj-c)" ${OUT}/><circle cx="144" cy="148" r="9" fill="url(#nj-k)" ${OUT}/>
<!-- hood, empty dark face, two glowing eyes, a hint of a smile -->
<path d="M56 98c-6-44 8-80 44-84 36 4 50 40 44 84-14 12-74 12-88 0z" fill="url(#nj-c)" ${OUT}/>
<path d="M68 90c-4-30 6-52 32-54 26 2 36 24 32 54-12 8-52 8-64 0z" fill="#0c0818"/>
${eyes(86, 114, 66, 6, '#ffd900', 'nj-g')}
<path d="M84 90c10 8 22 8 32 0" stroke="#e8e0f8" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="3 4"/>`;

/** The Micromanager: a floating eye-tyrant in a headset and tie, every stalk-eye on your work. */
const micromanager = `
<defs>${rg('mm-b', '#ff9ad0', '#8a1a5a')}${glow('mm-g', '#ff3b3b')}</defs>
${shadow}
<path d="M94 162h12l8 26H86z" fill="#1c5fd0" ${OUT}/>
<g class="limb" fill="none" stroke-linecap="round">
<path d="M66 70C48 50 44 30 50 14M84 56c-6-18-2-34 10-44M116 56c6-18 2-34-10-44M134 70c18-20 22-40 16-56M152 98c20-6 32 2 38 16M48 98c-20-6-32 2-38 16" stroke="#120e18" stroke-width="11"/>
<path d="M66 70C48 50 44 30 50 14M84 56c-6-18-2-34 10-44M116 56c6-18 2-34-10-44M134 70c18-20 22-40 16-56M152 98c20-6 32 2 38 16M48 98c-20-6-32 2-38 16" stroke="#e0408a" stroke-width="5"/>
</g>
<g fill="#f6f0e4" ${OUT}><circle cx="50" cy="14" r="10"/><circle cx="94" cy="12" r="10"/><circle cx="106" cy="12" r="10"/><circle cx="150" cy="14" r="10"/><circle cx="190" cy="114" r="10"/><circle cx="10" cy="114" r="10"/></g>
<g class="eye" fill="#ff3b3b"><circle cx="52" cy="16" r="4"/><circle cx="94" cy="14" r="4"/><circle cx="106" cy="14" r="4"/><circle cx="148" cy="16" r="4"/><circle cx="188" cy="116" r="4"/><circle cx="12" cy="116" r="4"/></g>
<circle cx="100" cy="108" r="58" fill="url(#mm-b)" ${OUT}/>
<path d="M44 100c0-38 24-60 56-60s56 22 56 60" stroke="#120e18" stroke-width="7" fill="none"/>
<rect x="36" y="92" width="14" height="28" fill="#1b1830" ${OUT}/><path d="M42 120c0 16 14 26 30 26" stroke="#120e18" stroke-width="4" fill="none"/><rect x="70" y="142" width="12" height="8" fill="#1b1830"/>
<ellipse cx="100" cy="100" rx="30" ry="24" fill="#f6f0e4" ${OUT}/>
<g class="eye"><circle cx="100" cy="100" r="14" fill="#ff3b3b"/><circle cx="100" cy="100" r="6" fill="#120e18"/><circle cx="95" cy="95" r="3" fill="#fff"/></g>
<path d="M64 80l26 10M136 80l-26 10" stroke="#120e18" stroke-width="7" stroke-linecap="round"/>
<path d="M74 134c12 14 40 14 52 0z" fill="#1b1830" ${OUT}/><path d="M80 136l4 6 4-6 4 6 4-6 4 6 4-6 4 6 4-6 4 6 4-6" stroke="#f6f0e4" stroke-width="2.5" fill="none"/>`;

/**
 * Good Cop, Bad Cop: HR's two heads on one grey suit. The good one (left) is round and rosy, all smiles over a mug of tea; the bad one (right) is square,
 * stubbled, in shades, and shines an interrogation lamp at you.
 */
const goodCopBadCop = `
<defs>${rg('gc-s', '#7a80c0', '#22204a')}${rg('gc-g', '#ffd8b8', '#e07858')}${rg('gc-b', '#f8d0b0', '#b07060')}${rg('gc-l', '#fff8a0', '#e0a000')}</defs>
${shadow}
<path d="M68 190l-2-24h28l2 24zM104 190l2-24h28l-2 24z" fill="#120e18" ${OUT}/>
<path d="M48 108c0-10 8-16 18-16h68c10 0 18 6 18 16l4 66H44z" fill="url(#gc-s)" ${OUT}/>
<path d="M70 94l10 18 10-18zM110 94l10 18 10-18z" fill="#f6f0e4" ${OUT}/>
<path d="M77 104h6l3 30-6 7-6-7zM117 104h6l3 30-6 7-6-7z" fill="#ff3d9a" ${OUT}/><path d="M117 104h6l3 30-6 7-6-7z" fill="#1b1830"/>
<path d="M100 96v78" stroke="#120e18" stroke-width="3"/><g fill="#120e18"><circle cx="100" cy="132" r="2.5"/><circle cx="100" cy="150" r="2.5"/></g>
<!-- the good one's mug of tea -->
<g class="limb"><path d="M52 112c-14 6-22 18-20 32" stroke="#120e18" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M52 112c-14 6-22 18-20 32" stroke="#8a90b8" stroke-width="11" fill="none" stroke-linecap="round"/>
<rect x="16" y="140" width="28" height="30" rx="4" fill="#ff8ac8" ${OUT}/><path d="M44 147h6c6 0 6 14 0 14h-6" fill="none" stroke="#120e18" stroke-width="3"/><path d="M24 152l5 5 8-9" stroke="#f6f0e4" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M24 134c-3-5 3-7 0-12M34 134c-3-5 3-7 0-12" stroke="#f6f0e4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<!-- the bad one's interrogation lamp -->
<g class="limb"><path d="M148 112c14 4 20 12 22 22" stroke="#120e18" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M148 112c14 4 20 12 22 22" stroke="#8a90b8" stroke-width="11" fill="none" stroke-linecap="round"/>
<path d="M170 134v-18" stroke="#120e18" stroke-width="5"/><path d="M146 134h48l-8-24h-32z" fill="#1c5fd0" ${OUT}/><path d="M160 112h20" stroke="#9ab8f0" stroke-width="3"/><ellipse cx="170" cy="135" rx="22" ry="7" fill="url(#gc-l)" ${OUT}/>
<path d="M152 148l-10 12M170 150v16M188 148l10 12" stroke="#ffd900" stroke-width="5" stroke-linecap="round"/></g>
<!-- two necks, two heads -->
<path d="M78 94l-10-14M122 94l10-14" stroke="#120e18" stroke-width="16" stroke-linecap="round"/><path d="M78 94l-10-14" stroke="#e8a080" stroke-width="9" stroke-linecap="round"/><path d="M122 94l10-14" stroke="#c09080" stroke-width="9" stroke-linecap="round"/>
<circle cx="62" cy="54" r="30" fill="url(#gc-g)" ${OUT}/>
<path d="M34 46c2-22 20-30 36-26 10 2 18 10 20 20-10-8-22-10-32-6-10 4-18 8-24 12z" fill="#ffd900" ${OUT}/>
<g class="eye"><path d="M45 55c4-7 11-7 14 0M65 55c4-7 11-7 14 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<ellipse cx="44" cy="66" rx="7" ry="4" fill="#ff8ac8"/><ellipse cx="80" cy="66" rx="7" ry="4" fill="#ff8ac8"/>
<path d="M46 68c8 14 24 14 32 0z" fill="#120e18" ${OUT}/><path d="M50 70h24" stroke="#f6f0e4" stroke-width="4"/><path d="M56 76c3 2 9 2 12 0" stroke="#ff3d9a" stroke-width="3" stroke-linecap="round"/>
<rect x="110" y="22" width="56" height="60" rx="12" fill="url(#gc-b)" ${OUT}/>
<path d="M108 36c0-12 4-18 14-18h32c10 0 14 6 14 18-6-6-14-8-30-8s-24 2-30 8z" fill="#1b1830" ${OUT}/>
<g fill="#5a4048" opacity=".45"><circle cx="122" cy="70" r="1.5"/><circle cx="130" cy="74" r="1.5"/><circle cx="146" cy="74" r="1.5"/><circle cx="154" cy="70" r="1.5"/><circle cx="138" cy="76" r="1.5"/><circle cx="126" cy="64" r="1.5"/><circle cx="150" cy="64" r="1.5"/></g>
<g class="eye"><path d="M112 44h52v10c0 4-3 6-6 6h-14l-4-6h-4l-4 6h-14c-3 0-6-2-6-6z" fill="#120e18" ${OUT}/><path d="M117 48l8-3M145 48l8-3" stroke="#ff3d9a" stroke-width="4" stroke-linecap="round"/></g>
<path d="M124 72c8-6 20-6 28 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M152 70l14-4" stroke="#f6f0e4" stroke-width="3" stroke-linecap="round"/>`;

/** Work Wife: a pale ghost girl in a pink cardigan, bow in her hair and a too-wide smile, heart eyes, a #1 mug in one hand and her boxes moving in with you. */
const workWife = `
<defs>${rg('ww-c', '#ffb0dc', '#c02a80')}${rg('ww-s', '#fbf4ff', '#a898d8')}${rg('ww-h', '#8a4ad0', '#2a1060')}${glow('ww-g', '#ff3d9a')}</defs>
${shadow}
<!-- boxes -->
<rect x="8" y="148" width="60" height="40" fill="#d8b070" ${OUT}/><path d="M8 160h60M38 148v12" stroke="#8a5a2a" stroke-width="4"/>
<rect x="16" y="116" width="44" height="32" fill="#e8c080" ${OUT}/><path d="M16 126h44M38 116v10" stroke="#8a5a2a" stroke-width="4"/><path d="M40 110c-5-3-7-6-4-9 2-2 4-1 4 1 1-2 3-3 5-1 2 3 0 6-5 9z" fill="#ff3d9a" ${OUT}/>
<!-- ghost body: wavy hem and a big cardigan -->
<path d="M52 186c-4-8 0-14 8-12 4-10 12-10 16 0 4-8 12-8 16 0 4-8 12-8 16 0 4-8 12-8 16 0 4-10 12-10 16 0 8-2 12 4 8 12 8-60-12-86-50-86S44 126 52 186z" fill="url(#ww-s)" ${OUT}/>
<path d="M54 160c-6-20 0-44 22-52l24 14 24-14c22 8 28 32 22 52-12 10-28 14-46 14s-34-4-46-14z" fill="url(#ww-c)" ${OUT}/>
<path d="M100 122v52" stroke="#120e18" stroke-width="3"/><g fill="#ffd900" ${OUT}><circle cx="92" cy="136" r="4"/><circle cx="92" cy="154" r="4"/></g>
<path d="M74 116l26 14 26-14" fill="#f6f0e4" ${OUT}/>
<!-- arms: hugging her box and holding the mug -->
<path d="M58 132c-8 4-10 14-6 22l12-2c-2-4 0-8 4-10z" fill="url(#ww-c)" ${OUT}/><circle cx="58" cy="152" r="8" fill="url(#ww-s)" ${OUT}/>
<g class="limb"><path d="M142 128c12 0 20 6 22 14l-10 4c-2-4-6-6-12-6z" fill="url(#ww-c)" ${OUT}/><rect x="152" y="108" width="26" height="30" fill="#f6f0e4" ${OUT}/><path d="M178 114c10 0 10 16 0 16" stroke="#120e18" stroke-width="4" fill="none"/><path d="M165 130c-6-4-8-8-5-11 2-2 4-1 5 1 1-2 3-3 5-1 3 3 1 7-5 11z" fill="#ff3d9a"/></g>
<!-- head: long dark hair, huge bow, heart eyes, too-wide smile -->
<path d="M58 66c0-32 16-50 42-50s42 18 42 50v40c-8 8-18 8-26 0V72H84v34c-8 8-18 8-26 0z" fill="url(#ww-h)" ${OUT}/>
<circle cx="100" cy="68" r="36" fill="url(#ww-s)" ${OUT}/>
<path d="M66 60c4-24 18-34 34-34s30 10 34 34c-10-12-20-14-26-14l-8 10-8-10c-8 0-18 2-26 14z" fill="url(#ww-h)" ${OUT}/>
<path d="M100 22l-26-14v28zM100 22l26-14v28z" fill="#ff3d9a" ${OUT}/><circle cx="100" cy="22" r="7" fill="#ffd900" ${OUT}/>
<g class="eye"><circle cx="84" cy="70" r="11" fill="url(#ww-g)"/><circle cx="116" cy="70" r="11" fill="url(#ww-g)"/><path d="M84 78c-8-5-10-10-6-13 2-2 5-1 6 1 1-2 4-3 6-1 4 3 2 8-6 13zM116 78c-8-5-10-10-6-13 2-2 5-1 6 1 1-2 4-3 6-1 4 3 2 8-6 13z" fill="#ff3d9a" stroke="#120e18" stroke-width="2"/></g>
<path d="M78 88c12 12 32 12 44 0z" fill="#120e18" ${OUT}/><path d="M82 90h36l-4 5H86z" fill="#f6f0e4"/>
<circle cx="72" cy="84" r="5" fill="#ff8ac8"/><circle cx="128" cy="84" r="5" fill="#ff8ac8"/>`;

/** The Leaver: a round red imp on his last day, badge already cut in two, a resignation letter in one claw and a lit bomb in the other, whistling. */
const leaver = `
<defs>${rg('lv-b', '#ff9a8a', '#a01a1a')}${rg('lv-s', '#8a9ab0', '#2a3a58')}${glow('lv-g', '#ffd900')}</defs>
${shadow}
<path d="M70 182l-8 8h26l-2-14zM112 176l-2 14h26l-6-8z" fill="#120e18" ${OUT}/>
<path d="M76 150h20v28H76zM104 150h20v28h-20z" fill="url(#lv-s)" ${OUT}/>
<ellipse cx="100" cy="130" rx="46" ry="42" fill="url(#lv-s)" ${OUT}/>
<path d="M86 96l14 14 14-14" fill="#f6f0e4" ${OUT}/><path d="M98 108h4l2 26-4 4-4-4z" fill="#ffd900" ${OUT}/>
<!-- cut badge on a lanyard -->
<path d="M78 98l14 40M122 98l-14 40" stroke="#1c5fd0" stroke-width="3"/><g transform="rotate(-12 86 150)"><rect x="76" y="140" width="12" height="16" fill="#f6f0e4" ${OUT}/></g><g transform="rotate(14 112 154)"><rect x="106" y="144" width="12" height="16" fill="#f6f0e4" ${OUT}/></g>
<!-- left claw: resignation letter -->
<path d="M62 116c-12 4-16 16-12 26l12-2c-2-6 0-12 6-14z" fill="url(#lv-s)" ${OUT}/>
<g transform="rotate(-8 34 136)"><rect x="14" y="108" width="40" height="52" fill="#f6f0e4" ${OUT}/><path d="M20 120h28M20 128h28M20 136h18" stroke="#120e18" stroke-width="3"/><path d="M22 150c6-6 8 2 14-2" stroke="#1c5fd0" stroke-width="2.5" fill="none"/></g>
<circle cx="56" cy="146" r="8" fill="url(#lv-b)" ${OUT}/>
<!-- right claw: a lit bomb -->
<path d="M140 116c12 4 18 14 16 24l-12 0c2-8-2-12-8-14z" fill="url(#lv-s)" ${OUT}/>
<g class="limb"><circle cx="164" cy="142" r="20" fill="#2a2a48" ${OUT}/><path d="M154 132c4-4 8-6 12-6" stroke="#8a8ab8" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="158" y="116" width="12" height="8" fill="#6d6680" ${OUT}/><path d="M164 116c0-8 6-10 10-14" stroke="#120e18" stroke-width="3" fill="none"/><path d="M174 98l4 4 6-8-8 2 2-8-6 6z" fill="#ffd900" ${OUT}/></g>
<circle cx="150" cy="144" r="8" fill="url(#lv-b)" ${OUT}/>
<!-- head: horns, grin -->
<path d="M64 52l-14-26 28 10zM136 52l14-26-28 10z" fill="#1b1830" ${OUT}/>
<circle cx="100" cy="70" r="38" fill="url(#lv-b)" ${OUT}/>
<g ${OUT}><ellipse cx="86" cy="66" rx="9" ry="8" fill="#f6f0e4"/><ellipse cx="114" cy="66" rx="9" ry="8" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="88" cy="68" r="3.5"/><circle cx="116" cy="68" r="3.5"/></g>
<path d="M72 54l20 6M128 54l-20 6" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<path d="M78 86c8 12 36 12 44 0z" fill="#120e18" ${OUT}/><path d="M84 88l4 7 4-6 4 7 4-6 4 7 4-6 4 7" stroke="#f6f0e4" stroke-width="3" fill="none"/>
<path d="M134 90c4 4 8 4 12 0" stroke="#120e18" stroke-width="3" fill="none"/>`;

/** Contract Lawyer: a round green crocodile in a pinstripe suit, a briefcase in one claw and a contract (fine print and all) in the other, grinning with far too many teeth. */
const contractLawyer = `
<defs>${rg('cl-b', '#a8e070', '#2a6a28')}${rg('cl-s', '#5a5a90', '#14143a')}${rg('cl-c', '#c8864a', '#6a3a1a')}</defs>
${shadow}
<path d="M148 150c26 0 40 16 36 34-10-6-22-10-36-8z" fill="url(#cl-b)" ${OUT}/><path d="M164 162l6 6M172 166l4 6" stroke="#2a6a28" stroke-width="3"/>
<path d="M70 182l-8 8h28l-2-14zM112 178l-2 12h28l-6-8z" fill="#120e18" ${OUT}/>
<ellipse cx="100" cy="134" rx="54" ry="46" fill="url(#cl-s)" ${OUT}/>
<path d="M72 106v70M86 98v78M114 98v78M128 106v70" stroke="#8a8ad0" stroke-width="2" opacity=".6"/>
<path d="M82 96l18 22 18-22z" fill="#f6f0e4" ${OUT}/><path d="M96 108h8l4 34-8 6-8-6z" fill="#ff3d9a" ${OUT}/><rect x="124" y="122" width="14" height="10" fill="#f6f0e4" ${OUT}/>
<!-- left claw: briefcase -->
<path d="M58 116c-10 8-12 20-8 30l12-4c-2-8 0-14 6-18z" fill="url(#cl-s)" ${OUT}/>
<g class="limb"><rect x="14" y="140" width="46" height="34" rx="4" fill="url(#cl-c)" ${OUT}/><rect x="30" y="134" width="14" height="8" fill="none" stroke="#120e18" stroke-width="3"/><rect x="33" y="152" width="8" height="8" fill="#ffd900" ${OUT}/></g>
<circle cx="54" cy="148" r="8" fill="url(#cl-b)" ${OUT}/>
<!-- right claw: the contract -->
<path d="M142 116c12 6 16 14 14 24l-12 0c0-6-2-10-8-14z" fill="url(#cl-s)" ${OUT}/>
<g class="limb"><rect x="146" y="86" width="40" height="56" fill="#f6f0e4" ${OUT}/><path d="M152 96h28M152 102h28M152 108h20" stroke="#120e18" stroke-width="3"/><path d="M152 118h28M152 122h28M152 126h28M152 130h20" stroke="#120e18" stroke-width="1.5"/><path d="M158 138c4-6 8 2 14-4" stroke="#1c5fd0" stroke-width="2.5" fill="none"/></g>
<circle cx="146" cy="140" r="8" fill="url(#cl-b)" ${OUT}/>
<!-- head: long snout full of teeth, bulging eyes, slick hair -->
<circle cx="76" cy="46" r="15" fill="url(#cl-b)" ${OUT}/><circle cx="124" cy="46" r="15" fill="url(#cl-b)" ${OUT}/>
<path d="M54 74c0-24 20-32 46-32s46 8 46 32v14c0 10-8 18-18 18H72c-10 0-18-8-18-18z" fill="url(#cl-b)" ${OUT}/>
<g ${OUT}><circle cx="76" cy="44" r="10" fill="#fff08a"/><circle cx="124" cy="44" r="10" fill="#fff08a"/></g><g class="eye" fill="#120e18"><rect x="74" y="36" width="4" height="16" rx="2"/><rect x="122" y="36" width="4" height="16" rx="2"/></g>
<path d="M62 30c10-8 28-10 38-4 10-6 28-4 38 4-10-2-26-2-38 6-12-8-28-8-38-6z" fill="#120e18" ${OUT}/>
<circle cx="90" cy="64" r="2.5" fill="#120e18"/><circle cx="110" cy="64" r="2.5" fill="#120e18"/>
<path d="M62 82c16 14 60 14 76 0v14c-16 12-60 12-76 0z" fill="#120e18" ${OUT}/>
<path d="M66 84l4 8 4-6 4 8 4-6 4 8 4-6 4 8 4-6 4 8 4-6 4 8 4-6 4 8 4-6 4 8" stroke="#f6f0e4" stroke-width="3" fill="none" stroke-linejoin="round"/>`;

/** Outgoing VP: a heavy orange ogre in a burgundy suit, gold chain and cigar, a golden parachute pack on his back and a bag of severance in his fist, grinning on his way out. */
const outgoingVp = `
<defs>${rg('vp-s', '#d8506a', '#4a0a20')}${rg('vp-f', '#ffc080', '#c8602a')}${rg('vp-g', '#fff08a', '#c88a00')}</defs>
${shadow}
<!-- golden parachute pack -->
<path d="M50 90c0-44 30-72 50-72s50 28 50 72z" fill="url(#vp-g)" ${OUT}/><path d="M100 18v72M76 26l-14 64M124 26l14 64" stroke="#8a5a00" stroke-width="3" fill="none"/>
<path d="M62 90l24 30M138 90l-24 30" stroke="#120e18" stroke-width="4"/>
<path d="M74 182l-6 8h28l-2-14zM106 176l-2 14h28l-6-8z" fill="#120e18" ${OUT}/>
<ellipse cx="100" cy="136" rx="58" ry="48" fill="url(#vp-s)" ${OUT}/>
<path d="M100 100v84" stroke="#120e18" stroke-width="3"/><path d="M70 110v70M130 110v70" stroke="#ff8a9a" stroke-width="2" opacity=".5"/>
<path d="M82 98l18 24 18-24z" fill="#f6f0e4" ${OUT}/><path d="M96 112h8l4 36-8 6-8-6z" fill="#ffd900" ${OUT}/>
<path d="M66 108c4 28 20 40 34 40s30-12 34-40" fill="none" stroke="#120e18" stroke-width="10" stroke-linecap="round"/><path d="M66 108c4 28 20 40 34 40s30-12 34-40" fill="none" stroke="#ffd900" stroke-width="5" stroke-dasharray="6 3" stroke-linecap="round"/>
<circle cx="100" cy="150" r="9" fill="#ffd900" ${OUT}/>
<!-- left fist: severance bag -->
<path d="M52 118c-12 8-16 22-12 32l14-4c-2-8 0-14 6-18z" fill="url(#vp-s)" ${OUT}/>
<g class="limb"><path d="M18 150c0-12 8-16 18-16s18 4 18 16c4 10 2 28-18 28S14 160 18 150z" fill="url(#vp-g)" ${OUT}/><path d="M26 134l-4-8h28l-4 8z" fill="#8a5a00" ${OUT}/><path d="M36 146v20M30 150c0-4 12-4 12 0s-12 6-12 10 12 4 12 0" stroke="#8a5a00" stroke-width="3" fill="none"/></g>
<circle cx="50" cy="150" r="10" fill="url(#vp-f)" ${OUT}/>
<path d="M148 118c12 6 16 16 14 26l-12 0c2-8 0-12-8-16z" fill="url(#vp-s)" ${OUT}/><circle cx="156" cy="146" r="10" fill="url(#vp-f)" ${OUT}/>
<!-- head: tusks, cigar, sunglasses up on the forehead -->
<circle cx="100" cy="72" r="40" fill="url(#vp-f)" ${OUT}/>
<path d="M60 70l-14-6 6 14zM140 70l14-6-6 14z" fill="url(#vp-f)" ${OUT}/>
<path d="M66 50c10-14 56-14 68 0-8-4-18-6-34-6s-26 2-34 6z" fill="#e0e0e0" ${OUT}/>
<g ${OUT}><ellipse cx="84" cy="66" rx="9" ry="6" fill="#f6f0e4"/><ellipse cx="116" cy="66" rx="9" ry="6" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="86" cy="67" r="3.5"/><circle cx="114" cy="67" r="3.5"/></g>
<path d="M72 54l20 4M128 54l-20 4" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="100" cy="82" rx="9" ry="6" fill="#e0804a" ${OUT}/>
<path d="M74 94c14 14 38 14 52 0z" fill="#120e18" ${OUT}/><path d="M78 96l6 12 6-10M110 98l6 10 6-12" fill="#f6f0e4" ${OUT}/>
<path d="M120 100l34-12" stroke="#120e18" stroke-width="10" stroke-linecap="round"/><path d="M120 100l34-12" stroke="#8a5a2a" stroke-width="6" stroke-linecap="round"/><circle cx="158" cy="87" r="5" fill="#ff8a1e" ${OUT}/>
<path d="M164 78c-4-6 2-10-2-16" stroke="#c8c0d8" stroke-width="3" fill="none" stroke-linecap="round"/>`;

/** The Graveyard Intern: a hooded intern asleep on his feet at 3 a.m., drool on his chin, lanyard swinging, an empty jumbo coffee in one fist. */
const graveyardIntern = `
<defs>${rg('gi-h', '#7a8ae0', '#1c2a70')}${rg('gi-f', '#fff0e0', '#d8a08a')}</defs>
${shadow}
<g class="eye" fill="#f6f0e4" ${OUT}><path d="M138 34h16v5l-10 11h10v5h-16v-5l10-11h-10z"/><path d="M162 8h22v6l-14 15h14v6h-22v-6l14-15h-14z"/></g>
<path d="M70 182l-8 8h26l-2-14zM112 176l-2 14h26l-6-8z" fill="#f6f0e4" ${OUT}/>
<path d="M76 150h20v28H76zM104 150h20v28h-20z" fill="#3a3450" ${OUT}/>
<ellipse cx="100" cy="132" rx="52" ry="44" fill="url(#gi-h)" ${OUT}/>
<path d="M76 100c4 8 14 12 24 12s20-4 24-12" stroke="#120e18" stroke-width="3" fill="none"/><path d="M88 108v16M112 108v16" stroke="#f6f0e4" stroke-width="3"/>
<path d="M70 140h60v20H70z" fill="#4a5ac8" ${OUT}/><path d="M100 140v20" stroke="#120e18" stroke-width="2"/>
<!-- swinging lanyard and badge -->
<path d="M82 100l14 40M118 100l-14 40" stroke="#ff3d9a" stroke-width="3"/><g transform="rotate(14 100 150)"><rect x="88" y="138" width="24" height="20" rx="2" fill="#f6f0e4" ${OUT}/><rect x="92" y="142" width="8" height="8" fill="#ff3d9a"/><path d="M103 144h6M103 150h6" stroke="#120e18" stroke-width="2"/></g>
<!-- limp arm and a jumbo empty coffee -->
<path d="M58 118c-10 8-12 22-6 34l12-4c-2-8 0-16 4-22z" fill="url(#gi-h)" ${OUT}/><circle cx="56" cy="154" r="8" fill="url(#gi-f)" ${OUT}/>
<path d="M142 118c10 6 14 14 12 24l-12 0c2-6 0-10-6-14z" fill="url(#gi-h)" ${OUT}/>
<g class="limb"><path d="M146 116h36l-5 54h-26z" fill="#f6f0e4" ${OUT}/><path d="M146 116h36l-1 10h-34z" fill="#ff3d9a" ${OUT}/><path d="M164 116l4-18h10" stroke="#120e18" stroke-width="4" fill="none"/><path d="M152 138h24M152 150h24" stroke="#8a5a2a" stroke-width="3"/></g>
<circle cx="150" cy="146" r="9" fill="url(#gi-f)" ${OUT}/>
<!-- hood, sleepy face, drool -->
<path d="M56 74c0-34 18-54 44-54s44 20 44 54c0 14-8 22-12 24H68c-4-2-12-10-12-24z" fill="url(#gi-h)" ${OUT}/>
<ellipse cx="100" cy="76" rx="32" ry="32" fill="url(#gi-f)" ${OUT}/>
<path d="M72 58c4-14 16-20 28-20s24 6 28 20c-10-6-18-8-28-8s-18 2-28 8z" fill="#2a2a48" ${OUT}/>
<path d="M76 74c6 6 14 6 20 0M104 74c6 6 14 6 20 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M76 84c4 6 10 6 14 0M110 84c4 6 10 6 14 0" stroke="#8a4ad0" stroke-width="3" fill="none" opacity=".7"/>
<ellipse cx="100" cy="94" rx="8" ry="6" fill="#120e18" ${OUT}/><path d="M100 98c0 10 0 16 3 18 3-2 3-8 2-18z" fill="#bfeaff" ${OUT}/>
<circle cx="76" cy="88" r="5" fill="#ff8ac8" opacity=".5"/><circle cx="124" cy="88" r="5" fill="#ff8ac8" opacity=".5"/>`;

/** The Rate Limiter: a rack-mounted router with a stop sign for a face, antennas up, a row of angry red status lights and port teeth. */
const rateLimiter = `
<defs>${rg('rl-b', '#8a94c8', '#14183a')}${rg('rl-s', '#ff7a7a', '#a00a0a')}${glow('rl-g', '#ff3b3b')}</defs>
${shadow}
<path d="M70 52L50 14M130 52l20-38" stroke="#120e18" stroke-width="7" stroke-linecap="round"/><path d="M70 52L50 14M130 52l20-38" stroke="#8a94a8" stroke-width="3" stroke-linecap="round"/>
<circle cx="50" cy="12" r="9" fill="#ff3b3b" ${OUT}/><circle cx="150" cy="12" r="9" fill="#ff3b3b" ${OUT}/>
<g class="limb" fill="none" stroke-linecap="round"><path d="M92 176c-10 12-4 16 10 14M108 176c10 12 4 16-10 14" stroke="#120e18" stroke-width="9"/><path d="M92 176c-10 12-4 16 10 14M108 176c10 12 4 16-10 14" stroke="#2ac8e8" stroke-width="4"/></g>
<rect x="38" y="174" width="30" height="14" rx="3" fill="#3a3450" ${OUT}/><rect x="132" y="174" width="30" height="14" rx="3" fill="#3a3450" ${OUT}/>
<!-- rack unit with rack ears -->
<rect x="14" y="50" width="172" height="126" rx="18" fill="url(#rl-b)" ${OUT}/>
<rect x="6" y="60" width="14" height="106" rx="4" fill="#8a94a8" ${OUT}/><rect x="180" y="60" width="14" height="106" rx="4" fill="#8a94a8" ${OUT}/>
<g fill="#120e18"><circle cx="13" cy="76" r="3"/><circle cx="13" cy="150" r="3"/><circle cx="187" cy="76" r="3"/><circle cx="187" cy="150" r="3"/></g>
<!-- stop-sign face -->
<path d="M72 54h56l24 24v44l-24 24H72l-24-24V78z" fill="url(#rl-s)" ${OUT}/>
<path d="M76 62h48l18 18v40l-18 18H76l-18-18V80z" fill="none" stroke="#f6f0e4" stroke-width="3"/>
<g ${OUT}><ellipse cx="84" cy="88" rx="10" ry="9" fill="#f6f0e4"/><ellipse cx="116" cy="88" rx="10" ry="9" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="86" cy="90" r="4"/><circle cx="114" cy="90" r="4"/></g>
<path d="M70 74l26 10M130 74l-26 10" stroke="#120e18" stroke-width="7" stroke-linecap="round"/>
<rect x="76" y="106" width="48" height="18" rx="3" fill="#120e18" ${OUT}/><path d="M84 106v18M92 106v18M100 106v18M108 106v18M116 106v18" stroke="#f6f0e4" stroke-width="3"/>
<!-- status lights and ports -->
<g ${OUT}><circle cx="30" cy="148" r="5" fill="#ff3b3b"/><circle cx="44" cy="148" r="5" fill="#ff3b3b"/><circle cx="156" cy="148" r="5" fill="#ff3b3b"/><circle cx="170" cy="148" r="5" fill="#ff3b3b"/></g>
<g fill="#120e18" ${OUT}><rect x="64" y="154" width="14" height="10"/><rect x="84" y="154" width="14" height="10"/><rect x="104" y="154" width="14" height="10"/><rect x="124" y="154" width="14" height="10"/></g>`;

/** The Line Lead: a bristling, stocky foreman in a yellow hard hat and orange coveralls, a whistle between his teeth, a big moustache and one boot up on the line. */
const lineLead = `
<defs>${rg('ll-f', '#ffd8b0', '#c88a60')}${rg('ll-o', '#ffb060', '#d05a10')}${rg('ll-h', '#fff08a', '#e0a000')}</defs>
${shadow}
<!-- a bit of conveyor under the boot -->
<rect x="4" y="170" width="192" height="18" rx="4" fill="#3a3450" ${OUT}/><path d="M16 178h168" stroke="#8a94a8" stroke-width="4" stroke-dasharray="10 8"/><rect x="150" y="150" width="30" height="20" fill="#c9a060" ${OUT}/>
<path d="M72 150h22v22H72z" fill="url(#ll-o)" ${OUT}/><path d="M104 148l26-8 6 14-28 10z" fill="url(#ll-o)" ${OUT}/>
<path d="M66 174l-8 10h34v-12zM122 140l28 8-6 18-28-6z" fill="#120e18" ${OUT}/>
<ellipse cx="100" cy="124" rx="56" ry="42" fill="url(#ll-o)" ${OUT}/>
<path d="M100 88v68" stroke="#120e18" stroke-width="3"/><g fill="#ffd900" ${OUT}><circle cx="92" cy="104" r="3"/><circle cx="92" cy="124" r="3"/></g>
<path d="M62 126h38M104 126h38M62 142h38M104 142h38" stroke="#f6f0e4" stroke-width="6"/>
<rect x="60" y="150" width="80" height="10" fill="#120e18"/>
<!-- left arm: pointing at you -->
<path d="M62 106c-16 0-28 8-34 22l10 8c4-8 12-12 22-12z" fill="url(#ll-o)" ${OUT}/><g class="limb"><circle cx="26" cy="134" r="9" fill="url(#ll-f)" ${OUT}/><rect x="6" y="118" width="26" height="9" rx="4" fill="url(#ll-f)" ${OUT}/></g>
<!-- right arm on the hip -->
<path d="M138 106c14 2 22 12 20 26l-10-2c0-8-4-12-12-14z" fill="url(#ll-o)" ${OUT}/><circle cx="154" cy="136" r="9" fill="url(#ll-f)" ${OUT}/>
<!-- head: hard hat, bushy brows, whistle -->
<circle cx="100" cy="68" r="38" fill="url(#ll-f)" ${OUT}/>
<path d="M60 58c0-24 16-38 40-38s40 14 40 38z" fill="url(#ll-h)" ${OUT}/><path d="M56 58h88c0 6-4 8-10 8H66c-6 0-10-2-10-8z" fill="#e0a000" ${OUT}/><rect x="90" y="14" width="20" height="12" rx="3" fill="url(#ll-h)" ${OUT}/><path d="M96 20h8" stroke="#120e18" stroke-width="3"/>
<g ${OUT}><ellipse cx="84" cy="74" rx="9" ry="7" fill="#f6f0e4"/><ellipse cx="116" cy="74" rx="9" ry="7" fill="#f6f0e4"/></g>
<g class="eye" fill="#120e18"><circle cx="86" cy="75" r="4"/><circle cx="114" cy="75" r="4"/></g>
<path d="M68 62l26 10M132 62l-26 10" stroke="#6a3a10" stroke-width="8" stroke-linecap="round"/>
<ellipse cx="100" cy="86" rx="8" ry="6" fill="#e0904a" ${OUT}/>
<path d="M66 96c10-8 22-8 34 0 12-8 24-8 34 0-4 12-16 14-22 8-4 4-16 4-24 0-6 6-18 4-22-8z" fill="#6a3a10" ${OUT}/>
<rect x="94" y="102" width="14" height="10" rx="5" fill="#c8c0d8" ${OUT}/><path d="M112 104l10-2M112 108l12 4M110 100l8-8" stroke="#120e18" stroke-width="2.5" stroke-linecap="round"/>`;

/** The VIP Client: a pompous elven noble in a green velvet robe with an ermine collar, a gold crown and a monocle glinting, a scepter raised in one hand and a purse of coins in the other. */
const vipClient = `
<defs>${rg('vc-r', '#4ac860', '#0a4a22')}${rg('vc-f', '#fff0e0', '#e0a890')}${rg('vc-g', '#fff08a', '#c88a00')}${rg('vc-w', '#ffffff', '#b8b0d0')}</defs>
${shadow}
<path d="M72 184l-8 6h28l-2-12zM110 178l-2 12h28l-6-6z" fill="#8a4a1a" ${OUT}/>
<path d="M40 188c-8-52 6-90 60-92 54 2 68 40 60 92z" fill="url(#vc-r)" ${OUT}/>
<path d="M100 96v92" stroke="url(#vc-g)" stroke-width="10"/><path d="M100 96v92" stroke="#120e18" stroke-width="2"/>
<g fill="url(#vc-g)" ${OUT}><circle cx="100" cy="116" r="5"/><circle cx="100" cy="140" r="5"/><circle cx="100" cy="164" r="5"/></g>
<!-- ermine collar -->
<path d="M58 106c6-12 22-18 42-18s36 6 42 18c-10 12-28 18-42 18s-32-6-42-18z" fill="url(#vc-w)" ${OUT}/><g fill="#120e18"><path d="M70 104l2 6 2-6zM90 112l2 6 2-6zM110 112l2 6 2-6zM130 104l2 6 2-6z"/></g>
<!-- left: purse of coins -->
<path d="M58 124c-12 6-16 18-12 28l14-4c-2-6 0-12 6-16z" fill="url(#vc-r)" ${OUT}/>
<g class="limb"><path d="M18 154c0-12 8-16 18-16s18 4 18 16c4 10 2 24-18 24S14 164 18 154z" fill="#c8864a" ${OUT}/><path d="M26 138l-4-8h28l-4 8z" fill="#6a3a1a" ${OUT}/><circle cx="36" cy="156" r="8" fill="url(#vc-g)" ${OUT}/><path d="M36 150v12" stroke="#8a5a00" stroke-width="2.5"/></g>
<circle cx="52" cy="152" r="8" fill="url(#vc-f)" ${OUT}/>
<!-- right: scepter -->
<path d="M142 124c12 0 18-8 20-20l-12-2c-2 8-6 12-12 12z" fill="url(#vc-r)" ${OUT}/>
<g class="limb"><rect x="160" y="40" width="8" height="120" rx="3" fill="url(#vc-g)" ${OUT}/><circle cx="164" cy="30" r="14" fill="#ff3d9a" ${OUT}/><circle cx="164" cy="30" r="14" fill="none" stroke="url(#vc-g)" stroke-width="4"/><circle cx="160" cy="26" r="3.5" fill="#fff" opacity=".8"/></g>
<circle cx="164" cy="108" r="8" fill="url(#vc-f)" ${OUT}/>
<!-- head: long ears, a long nose in the air, monocle, crown -->
<path d="M62 70L24 52l28 30zM138 70l38-18-28 30z" fill="url(#vc-f)" ${OUT}/>
<circle cx="100" cy="68" r="36" fill="url(#vc-f)" ${OUT}/>
<path d="M92 70c-2 10 2 20 10 22 4 0 6-2 6-4-6 0-8-4-6-10z" fill="#ffc8a0" ${OUT}/>
<path d="M64 38l8 14 14-14 14 14 14-14 14 14 8-14 6 24H58z" fill="url(#vc-g)" ${OUT}/><circle cx="72" cy="52" r="0" fill="none"/><g fill="#ff3d9a" ${OUT}><circle cx="86" cy="42" r="4"/><circle cx="114" cy="42" r="4"/></g>
<path d="M62 62h76v6H62z" fill="url(#vc-g)" ${OUT}/>
<g ${OUT}><ellipse cx="84" cy="76" rx="8" ry="5" fill="#f6f0e4"/><ellipse cx="116" cy="76" rx="8" ry="5" fill="#f6f0e4"/></g>
<g class="eye" fill="#1c5fd0"><circle cx="86" cy="77" r="3"/><circle cx="118" cy="77" r="3"/></g>
<path d="M70 72h28M102 72h28" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<circle cx="116" cy="76" r="13" fill="none" stroke="#ffd900" stroke-width="3"/><path d="M126 86c6 8 8 14 8 22" stroke="#ffd900" stroke-width="2" fill="none"/>
<path d="M82 98c8-3 16-3 24 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M82 100l-4 8c4 4 8 2 10-2" stroke="#e0e0e0" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"/>`;

/** The Helpdesk Chatbot: a speech bubble on wheels with a headset, a screen for a face with glowing eyes and a grin that is slightly too wide, ticket notifications floating about. */
const helpdeskChatbot = `
<defs>${rg('hd-b', '#ffffff', '#a8b0d8')}${rg('hd-s', '#4a6ad8', '#0a1048')}${glow('hd-g', '#5aff9a')}</defs>
${shadow}
<!-- notifications -->
<g class="limb"><circle cx="166" cy="40" r="12" fill="#ff3d9a" ${OUT}/><path d="M166 34v8M166 46v1" stroke="#f6f0e4" stroke-width="3.5" stroke-linecap="round"/><circle cx="30" cy="48" r="9" fill="#ffd900" ${OUT}/><path d="M30 44v6" stroke="#120e18" stroke-width="3" stroke-linecap="round"/></g>
<!-- wheels -->
<circle cx="68" cy="178" r="12" fill="#3a3450" ${OUT}/><circle cx="68" cy="178" r="4" fill="#c8c0d8"/><circle cx="132" cy="178" r="12" fill="#3a3450" ${OUT}/><circle cx="132" cy="178" r="4" fill="#c8c0d8"/>
<!-- the bubble body with its tail -->
<path d="M30 80c0-34 30-52 70-52s70 18 70 52v34c0 28-24 44-70 44-12 0-22-2-30-4l-28 16 6-26c-10-8-18-20-18-30z" fill="url(#hd-b)" ${OUT}/>
<!-- headset -->
<path d="M44 82c0-34 24-48 56-48s56 14 56 48" fill="none" stroke="#120e18" stroke-width="9"/><path d="M44 82c0-34 24-48 56-48s56 14 56 48" fill="none" stroke="#ff3d9a" stroke-width="4"/>
<rect x="34" y="76" width="16" height="30" rx="7" fill="#ff3d9a" ${OUT}/><rect x="150" y="76" width="16" height="30" rx="7" fill="#ff3d9a" ${OUT}/>
<path d="M40 104c0 20 14 30 36 34" stroke="#120e18" stroke-width="4" fill="none"/><circle cx="80" cy="138" r="6" fill="#120e18" ${OUT}/>
<!-- screen face -->
<rect x="56" y="62" width="88" height="64" rx="12" fill="#120e18" ${OUT}/><rect x="61" y="67" width="78" height="54" rx="8" fill="url(#hd-s)"/>
<g class="eye"><circle cx="82" cy="90" r="14" fill="url(#hd-g)"/><circle cx="118" cy="90" r="14" fill="url(#hd-g)"/><circle cx="82" cy="90" r="7" fill="#5aff9a"/><circle cx="118" cy="90" r="7" fill="#5aff9a"/></g>
<path d="M72 106c8 14 48 14 56 0z" fill="#5aff9a" ${OUT}/><path d="M80 108v6M90 108v8M100 108v8M110 108v8M120 108v6" stroke="#120e18" stroke-width="2"/>
<path d="M66 72h18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<!-- little arms -->
<path d="M30 126c-12 2-16 12-8 20l12-6z" fill="url(#hd-b)" ${OUT}/><path d="M170 126c12 2 16 12 8 20l-12-6z" fill="url(#hd-b)" ${OUT}/>`;

/** The Punch Clock: a chunky wall clock-in machine with a clock dial for a forehead, a time-card slot for a mouth, a lever for an arm and a card poking out like a tongue. */
const punchClock = `
<defs>${rg('pc-b', '#c8d8f0', '#3a56a0')}${rg('pc-d', '#ffffff', '#c8c0d8')}${glow('pc-g', '#ff3d9a')}</defs>
${shadow}
<path d="M62 176l-8 14h28l-2-14zM118 176l-2 14h28l-6-14z" fill="#3a3450" ${OUT}/>
<rect x="30" y="22" width="140" height="160" rx="20" fill="url(#pc-b)" ${OUT}/>
<g fill="#120e18"><circle cx="42" cy="34" r="3"/><circle cx="158" cy="34" r="3"/><circle cx="42" cy="170" r="3"/><circle cx="158" cy="170" r="3"/></g>
<!-- clock dial forehead -->
<circle cx="100" cy="62" r="30" fill="url(#pc-d)" ${OUT}/><circle cx="100" cy="62" r="24" fill="none" stroke="#120e18" stroke-width="2" stroke-dasharray="2 6"/>
<path d="M100 62V44M100 62l14 8" stroke="#120e18" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="62" r="4" fill="#ff3d9a" ${OUT}/>
<!-- eyes as little displays -->
<rect x="48" y="104" width="38" height="28" rx="6" fill="#120e18" ${OUT}/><rect x="114" y="104" width="38" height="28" rx="6" fill="#120e18" ${OUT}/>
<g class="eye"><circle cx="67" cy="118" r="14" fill="url(#pc-g)"/><circle cx="133" cy="118" r="14" fill="url(#pc-g)"/><circle cx="67" cy="118" r="8" fill="#ff3d9a"/><circle cx="133" cy="118" r="8" fill="#ff3d9a"/><circle cx="67" cy="118" r="3.5" fill="#120e18"/><circle cx="133" cy="118" r="3.5" fill="#120e18"/></g>
<path d="M44 96l38 10M156 96l-38 10" stroke="#120e18" stroke-width="6" stroke-linecap="round"/>
<!-- time-card slot mouth with a card -->
<rect x="56" y="148" width="88" height="18" rx="4" fill="#120e18" ${OUT}/><path d="M64 148l4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8 4 8 4-8" stroke="#f6f0e4" stroke-width="3" fill="none"/>
<g class="limb"><rect x="76" y="150" width="46" height="34" fill="#f6f0e4" ${OUT}/><path d="M82 158h34M82 166h34M82 174h20" stroke="#1c5fd0" stroke-width="2.5"/><rect x="82" y="152" width="12" height="4" fill="#ff3d9a"/></g>
<!-- lever arm -->
<g class="limb"><path d="M172 96c14 0 22-8 24-22" stroke="#120e18" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M172 96c14 0 22-8 24-22" stroke="#8a94a8" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="196" cy="70" r="9" fill="#ff3d9a" ${OUT}/></g>`;

/** The Smoke Detector: a ceiling disc dangling by its wires, one big red eye, vents like a ring of teeth and a nine-volt battery swinging from a lead, beeping. */
const smokeDetector = `
<defs>${rg('sd-b', '#ffffff', '#a8b0d0')}${glow('sd-g', '#ff3b3b')}</defs>
<rect x="0" y="0" width="200" height="18" fill="#3a3450" ${OUT}/><path d="M0 8h200" stroke="#6d6680" stroke-width="3" stroke-dasharray="14 6"/>
${shadow}
<path d="M84 18c-6 14 6 22-2 38M100 18v34M116 18c6 14-6 22 2 38" stroke="#120e18" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M84 18c-6 14 6 22-2 38M100 18v34M116 18c6 14-6 22 2 38" stroke="#ff3d9a" stroke-width="3" fill="none" stroke-linecap="round"/>
<g class="limb" fill="none" stroke="#120e18" stroke-width="4" stroke-linecap="round"><path d="M22 60c-8 6-8 14 0 20M12 54c-14 10-14 28 0 38M178 60c8 6 8 14 0 20M188 54c14 10 14 28 0 38"/></g>
<!-- the disc -->
<ellipse cx="100" cy="104" rx="74" ry="62" fill="url(#sd-b)" ${OUT}/>
<ellipse cx="100" cy="104" rx="56" ry="46" fill="none" stroke="#8a94b8" stroke-width="3" stroke-dasharray="10 6"/>
<ellipse cx="100" cy="104" rx="38" ry="31" fill="#120e18" ${OUT}/>
<g class="eye"><circle cx="100" cy="104" r="30" fill="url(#sd-g)"/><circle cx="100" cy="104" r="19" fill="#ff3b3b" ${OUT}/><circle cx="100" cy="104" r="8" fill="#120e18"/><circle cx="94" cy="98" r="4" fill="#fff"/></g>
<path d="M54 76l32 14M146 76l-32 14" stroke="#120e18" stroke-width="7" stroke-linecap="round"/>
<path d="M60 150c14 10 66 10 80 0" stroke="#120e18" stroke-width="4" fill="none"/><path d="M70 152v8M82 156v8M94 158v8M106 158v8M118 156v8M130 152v8" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<circle cx="150" cy="140" r="6" fill="#ff3b3b" ${OUT}/><circle cx="50" cy="140" r="6" fill="#ffd900" ${OUT}/>
<!-- swinging 9V battery -->
<g class="limb"><path d="M152 162c10 6 14 14 12 22" stroke="#120e18" stroke-width="3" fill="none"/><g transform="rotate(16 168 178)"><rect x="154" y="176" width="28" height="22" rx="3" fill="#2a2a48" ${OUT}/><rect x="154" y="176" width="28" height="8" fill="#ffd900" ${OUT}/><circle cx="162" cy="172" r="3.5" fill="#c8c0d8" ${OUT}/><circle cx="174" cy="172" r="3.5" fill="#c8c0d8" ${OUT}/><path d="M162 190h12" stroke="#f6f0e4" stroke-width="3"/></g></g>`;

/** The Microwave: an old break-room microwave, its window a dark mouth full of fangs with hungry eyes, a smear of old lasagna on the door and sparks in the corners. */
const microwave = `
<defs>${rg('mw-b', '#fbf6e6', '#a89f84')}${rg('mw-w', '#4a3a6a', '#0a0818')}${glow('mw-g', '#ffd900')}</defs>
${shadow}
<path d="M44 176l-6 14h26l-2-14zM136 176l-2 14h26l-6-14z" fill="#3a3450" ${OUT}/>
<g class="eye" fill="#ffd900" ${OUT}><path d="M24 28l12 8-6 4 12 10-14-4 4-4-10-6z"/><path d="M178 20l-12 10 6 2-10 12 14-6-4-4 10-6z"/><path d="M178 148l-10 6 6 4-10 8 14-4-4-4 8-4z"/></g>
<rect x="14" y="52" width="172" height="130" rx="22" fill="url(#mw-b)" ${OUT}/>
<!-- door window as a mouth -->
<rect x="26" y="64" width="108" height="106" rx="16" fill="#120e18" ${OUT}/><rect x="32" y="70" width="96" height="94" rx="12" fill="url(#mw-w)"/>
<g class="eye"><circle cx="64" cy="100" r="16" fill="url(#mw-g)"/><circle cx="102" cy="100" r="16" fill="url(#mw-g)"/><circle cx="64" cy="100" r="9" fill="#ffd900"/><circle cx="102" cy="100" r="9" fill="#ffd900"/><circle cx="64" cy="100" r="3.5" fill="#120e18"/><circle cx="102" cy="100" r="3.5" fill="#120e18"/></g>
<path d="M44 86l32 10M120 86l-32 10" stroke="#120e18" stroke-width="6" stroke-linecap="round"/>
<path d="M40 124c14 14 62 14 76 0v26c-14 10-62 10-76 0z" fill="#120e18" ${OUT}/><path d="M44 126l6 12 6-10 6 12 6-10 6 12 6-10 6 12 6-10 6 12 6-10 6 12" fill="#f6f0e4" stroke="#120e18" stroke-width="2" stroke-linejoin="round"/>
<path d="M50 148l8-8 8 8 8-8 8 8 8-8 8 8 8-8" stroke="#f6f0e4" stroke-width="3" fill="none"/>
<path d="M36 74c6-4 14-4 20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
<!-- lasagna smear -->
<path d="M110 150c8-6 16-2 14 6s-12 8-14 2z" fill="#e0502a" ${OUT}/>
<!-- control panel -->
<rect x="142" y="64" width="38" height="106" rx="8" fill="#c8c0a8" ${OUT}/>
<rect x="148" y="72" width="26" height="14" fill="#120e18" ${OUT}/><path d="M152 79h8" stroke="#ff3b3b" stroke-width="3"/>
<g fill="#ffd900" ${OUT}><rect x="148" y="94" width="12" height="9"/><rect x="162" y="94" width="12" height="9"/></g><g fill="#2a8ae8" ${OUT}><rect x="148" y="108" width="12" height="9"/><rect x="162" y="108" width="12" height="9"/></g><g fill="#ff3d9a" ${OUT}><rect x="148" y="122" width="12" height="9"/><rect x="162" y="122" width="12" height="9"/></g>
<circle cx="161" cy="152" r="10" fill="#8a94a8" ${OUT}/><path d="M161 144v8" stroke="#120e18" stroke-width="3"/>`;

/** The Withered Ficus: a big dried-out office plant in a pink pot, drooping brown leaves, spikes and a sour face. */
const witheredFicus = `
<defs>${glow('wf-g', '#ff3d9a')}${rg('wf-p', '#ff8ac8', '#d4287a')}</defs>
${shadow}
<path d="M100 120C80 90 50 80 24 92c8 6 12 14 12 24-8-2-14 2-18 8 22 6 52 4 82-4zM100 120c20-30 50-40 76-28-8 6-12 14-12 24 8-2 14 2 18 8-22 6-52 4-82-4z" fill="#8a6a2a" ${OUT}/>
<path d="M100 120C86 84 72 54 76 22c14 18 22 38 24 98zM100 120c14-36 28-66 24-98-14 18-22 38-24 98z" fill="#5a8a3a" ${OUT}/>
<path d="M100 120c-4-30-2-60 0-88 2 28 4 58 0 88z" fill="#8aaa4a" ${OUT}/>
<g class="limb" fill="#8a6a2a" ${OUT}><path d="M22 150l24-10-4 14zM178 150l-24-10 4 14zM62 100l-8-14 12 4zM138 100l8-14-12 4z"/></g>
<path d="M54 126h92l-10 54c-1 6-6 8-12 8H76c-6 0-11-2-12-8z" fill="url(#wf-p)" ${OUT}/>
<rect x="48" y="118" width="104" height="16" rx="3" fill="#ff3d9a" ${OUT}/>
<path d="M76 138l-4 40M124 138l4 40" stroke="#d4287a" stroke-width="3" opacity=".6"/>
<path d="M76 146l20 8M124 146l-20 8" stroke="#120e18" stroke-width="7" stroke-linecap="round"/>
${eyes(82, 118, 160, 6, '#ffd900', 'wf-g')}
<path d="M84 176c10-8 22-8 32 0" fill="none" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<g fill="none" stroke="#120e18" stroke-width="3" stroke-linecap="round"><path d="M30 92l-8-6M170 92l8-6M84 52l-6-8M116 52l6-8"/></g>`;

/** The Sushi Chef: a stern chef in a white jacket and a red rising-sun headband, a long knife in one hand and a tray of nigiri in the other, a fish on the board at his feet. */
const sushiChef = `
<defs>${rg('sc-w', '#ffffff', '#c8d0e0')}${rg('sc-f', '#ffd0a0', '#c88050')}${rg('sc-b', '#6a9af8', '#1c3a98')}</defs>
${shadow}
<!-- the board and the fish -->
<rect x="14" y="170" width="172" height="16" rx="4" fill="#c88a4a" ${OUT}/><path d="M24 176h150" stroke="#8a5a2a" stroke-width="3"/>
<path d="M126 170c8-12 24-14 38-8l12-8v22l-12-6c-14 6-30 4-38 0z" fill="#ff8a5a" ${OUT}/><circle cx="134" cy="166" r="2.5" fill="#120e18"/>
<!-- legs and apron -->
<path d="M72 150h22v24H72zM106 150h22v24h-22z" fill="#2a2a3a" ${OUT}/>
<ellipse cx="100" cy="124" rx="46" ry="42" fill="url(#sc-w)" ${OUT}/>
<path d="M74 112h52l4 52H70z" fill="url(#sc-b)" ${OUT}/><path d="M88 112v-12M112 112v-12" stroke="#120e18" stroke-width="3"/>
<path d="M80 126h40v22H80z" fill="#1c3a98" ${OUT}/><path d="M92 106l8 14 8-14" fill="#f6f0e4" ${OUT}/>
<!-- left arm with the tray of nigiri -->
<path d="M62 112c-14 6-20 16-16 28l14-2z" fill="url(#sc-w)" ${OUT}/><circle cx="48" cy="142" r="8" fill="url(#sc-f)" ${OUT}/>
<g class="limb"><rect x="14" y="138" width="56" height="8" rx="3" fill="#c88a4a" ${OUT}/><g ${OUT}><rect x="20" y="126" width="18" height="12" rx="5" fill="#f6f0e4"/><path d="M18 126c4-8 22-8 24 0z" fill="#ff8a5a"/><rect x="44" y="126" width="18" height="12" rx="5" fill="#f6f0e4"/><path d="M42 126c4-8 22-8 24 0z" fill="#ffd900"/></g></g>
<!-- right arm with the knife -->
<path d="M138 112c14 4 22 12 20 24l-14 0z" fill="url(#sc-w)" ${OUT}/>
<g class="limb"><path d="M154 132L180 40l8 3-18 94z" fill="#d8e0ec" ${OUT}/><path d="M154 132l16 6-2 8-16-6z" fill="#120e18"/><circle cx="154" cy="136" r="8" fill="url(#sc-f)" ${OUT}/></g>
<!-- head -->
<ellipse cx="100" cy="64" rx="38" ry="40" fill="url(#sc-f)" ${OUT}/>
<path d="M62 54c4-22 20-30 38-30s34 8 38 30z" fill="#fbf4ec" ${OUT}/><path d="M62 52h76v14H62z" fill="#ff2a2a" ${OUT}/><circle cx="100" cy="59" r="8" fill="#fbf4ec" ${OUT}/>
<path d="M138 56l22 6-4 8-22-6z" fill="#ff2a2a" ${OUT}/>
<path d="M72 78l18 6M128 78l-18 6" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<g ${OUT}><circle cx="84" cy="88" r="9" fill="#f6f0e4"/><circle cx="116" cy="88" r="9" fill="#f6f0e4"/></g><g class="eye" fill="#120e18"><circle cx="86" cy="89" r="4"/><circle cx="114" cy="89" r="4"/></g>
<path d="M84 108c10-6 22-6 32 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M92 114c2 4 14 4 16 0" stroke="#120e18" stroke-width="3" fill="none" stroke-linecap="round"/>`;

/** The Factory Siren: a mermaid with an alarm beacon for a crown and loudspeaker horns for ears, singing the end-of-shift song through a megaphone. */
const factorySiren = `
<defs>${rg('fs-b', '#5ad0e0', '#1c5fd0')}${glow('fs-g', '#ff3b3b')}</defs>
${shadow}
<path d="M64 120h72c6 26-2 44-24 54-8 4-16 6-24 6z" fill="url(#fs-b)" ${OUT}/>
<path d="M92 180c-12 4-32 12-54 6 12-8 14-20 12-34 16 8 34 14 42 28z" fill="#ff3d9a" ${OUT}/>
<path d="M76 132q8 8 16 0M104 132q8 8 16 0M88 148q8 8 16 0M112 150q8 8 14 0M96 164q8 8 14 0" stroke="#120e18" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M66 124c-2-26 10-42 34-42s36 16 34 42z" fill="#d8c8f8" ${OUT}/>
<path d="M68 106h64v16H68z" fill="#8a84a0" ${OUT}/><circle cx="78" cy="114" r="3" fill="#f6f0e4"/><circle cx="100" cy="114" r="3" fill="#f6f0e4"/><circle cx="122" cy="114" r="3" fill="#f6f0e4"/>
<path d="M66 54c-12 30-8 62 4 76 2-14 4-28 8-40zM134 54c12 30 8 62-4 76-2-14-4-28-8-40z" fill="#1b1830" ${OUT}/>
<path d="M70 70c-4 18-2 36 2 50M130 70c4 18 2 36-2 50" stroke="#ff3d9a" stroke-width="4" fill="none" stroke-linecap="round"/>
<g class="limb"><path d="M132 108c14 2 22 10 26 20l-10 8c-4-8-10-12-18-14z" fill="#d8c8f8" ${OUT}/><path d="M148 122l38-26v52z" fill="#ffd900" ${OUT}/><path d="M158 118l14-8M158 128l16-2" stroke="#e0a800" stroke-width="3" stroke-linecap="round"/><rect x="142" y="116" width="10" height="16" rx="2" fill="#3a3450" ${OUT}/></g>
<path d="M68 108c-12 4-14 16-10 26l12-4z" fill="#d8c8f8" ${OUT}/>
<path d="M62 52l-30-14v46l30-14z" fill="#8a84a0" ${OUT}/><path d="M50 50q-6 8 0 16M42 46q-12 14 0 28" stroke="#3a3450" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M138 52l30-14v46l-30-14z" fill="#8a84a0" ${OUT}/><path d="M150 50q6 8 0 16M158 46q12 14 0 28" stroke="#3a3450" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M66 60c0-22 14-34 34-34s34 12 34 34c0 22-14 38-34 38S66 82 66 60z" fill="#d8c8f8" ${OUT}/>
<path d="M62 52c4-24 22-34 38-34s34 10 38 34c-12-10-24-14-38-14s-26 4-38 14z" fill="#1b1830" ${OUT}/>
<g class="eye"><circle cx="100" cy="10" r="30" fill="url(#fs-g)"/></g>
<path d="M80 30c0-16 8-24 20-24s20 8 20 24z" fill="#ff3b3b" ${OUT}/><rect x="74" y="28" width="52" height="9" fill="#3a3450" ${OUT}/><path d="M90 14c2-4 6-6 10-6" stroke="#ffd0d0" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M76 56q8-8 16 0M108 56q8-8 16 0" stroke="#120e18" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M74 46l18 6M126 46l-18 6" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="78" cy="72" rx="7" ry="4.5" fill="#ff3d9a" opacity=".6"/><ellipse cx="122" cy="72" rx="7" ry="4.5" fill="#ff3d9a" opacity=".6"/>
<ellipse cx="100" cy="80" rx="10" ry="12" fill="#120e18" ${OUT}/><ellipse cx="100" cy="86" rx="6" ry="5" fill="#ff3d9a"/>
<g fill="none" stroke="#ff3d9a" stroke-width="4" stroke-linecap="round"><path d="M22 100q-8 10 0 20M10 92q-14 18 0 36"/></g>`;

/** The Tourist: a round, tanned, sunglassed dude in a loud Hawaiian shirt, socks and flip-flops, a selfie stick held high and a suitcase he swears is his rolling behind. */
const tourist = `
<defs>${rg('to-s', '#ff8ac8', '#b0105a')}${rg('to-f', '#ffd0a0', '#c88050')}${rg('to-c', '#6a9af8', '#1c3a98')}${rg('to-k', '#fff08a', '#e0a800')}</defs>
${shadow}
<!-- suitcase -->
<rect x="128" y="120" width="52" height="60" rx="8" fill="url(#to-c)" ${OUT}/><path d="M142 120V108c0-4 4-6 12-6s12 2 12 6v12" fill="none" stroke="#120e18" stroke-width="5"/><path d="M128 140h52M128 160h52" stroke="#120e18" stroke-width="3"/>
<g ${OUT}><circle cx="144" cy="132" r="6" fill="#ffd900"/><circle cx="164" cy="150" r="6" fill="#ff3d9a"/><rect x="138" y="164" width="12" height="10" fill="#f6f0e4"/></g>
<circle cx="140" cy="184" r="5" fill="#120e18"/><circle cx="168" cy="184" r="5" fill="#120e18"/>
<!-- legs, socks and flip-flops -->
<path d="M68 150h20v22H68zM100 150h20v22h-20z" fill="url(#to-f)" ${OUT}/><path d="M68 170h20v8H68zM100 170h20v8h-20z" fill="#f6f0e4" ${OUT}/><path d="M68 174h20M100 174h20" stroke="#ff3d9a" stroke-width="2.5"/>
<path d="M62 182l28 0 0 8H58zM96 182h28l4 8H92z" fill="#2ac8b8" ${OUT}/>
<path d="M62 142h66l4 12H58z" fill="url(#to-k)" ${OUT}/>
<!-- shirt -->
<ellipse cx="94" cy="118" rx="52" ry="40" fill="url(#to-s)" ${OUT}/>
<path d="M76 84l18 22 18-22" fill="url(#to-f)" ${OUT}/><path d="M94 106v50" stroke="#120e18" stroke-width="3"/>
<g fill="#ffd900" ${OUT}><circle cx="70" cy="122" r="7"/><circle cx="116" cy="128" r="7"/><circle cx="82" cy="146" r="6"/></g><g fill="#2ac8b8" ${OUT}><circle cx="108" cy="108" r="6"/><circle cx="62" cy="106" r="5"/><circle cx="120" cy="148" r="5"/></g>
<path d="M70 122l-10-6M70 122l8-8M116 128l8-4" stroke="#2a8a3a" stroke-width="3"/>
<!-- left arm: selfie stick -->
<path d="M52 112c-8 8-8 18-4 26l12-2z" fill="url(#to-s)" ${OUT}/>
<g class="limb"><path d="M38 144L14 36" stroke="#120e18" stroke-width="7" stroke-linecap="round"/><path d="M38 144L14 36" stroke="#8a94a8" stroke-width="3" stroke-linecap="round"/><rect x="2" y="6" width="22" height="34" rx="4" fill="#120e18" ${OUT}/><rect x="6" y="11" width="14" height="24" fill="#9ab8f0"/><circle cx="13" cy="23" r="4" fill="#ff3d9a"/></g>
<circle cx="46" cy="140" r="8" fill="url(#to-f)" ${OUT}/>
<!-- right arm pulling the suitcase -->
<path d="M138 108c10 4 14 12 12 22l-10 0c2-6 0-10-6-12z" fill="url(#to-s)" ${OUT}/><circle cx="148" cy="130" r="8" fill="url(#to-f)" ${OUT}/>
<!-- head: shades, huge grin, slicked hair -->
<circle cx="94" cy="62" r="36" fill="url(#to-f)" ${OUT}/>
<path d="M60 52c2-22 18-34 34-34s32 12 34 34c-8-10-18-14-34-14s-26 4-34 14z" fill="#6a3a1a" ${OUT}/>
<g ${OUT}><rect x="66" y="56" width="26" height="16" rx="6" fill="#120e18"/><rect x="96" y="56" width="26" height="16" rx="6" fill="#120e18"/></g><path d="M92 62h4" stroke="#120e18" stroke-width="4"/>
<path d="M70 60h8M100 60h8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
<path d="M68 82c8 14 36 14 44 0z" fill="#120e18" ${OUT}/><path d="M72 84h36v5H74z" fill="#f6f0e4"/>
<circle cx="66" cy="78" r="5" fill="#ff8ac8" opacity=".6"/><circle cx="122" cy="78" r="5" fill="#ff8ac8" opacity=".6"/>
<g class="eye" fill="#120e18"><circle cx="0" cy="0" r="0"/></g>`;

/** Conveyor Sis: a conveyor belt standing up on its rollers, a furious face on the top roller, boxing gloves up and a box riding her front. */
const conveyorSis = `
<defs>${rg('cs-r', '#e0e8f8', '#4a5a98')}${rg('cs-b', '#5a5a78', '#14142a')}${rg('cs-g', '#ff7a8a', '#a0102a')}${glow('cs-e', '#ffd900')}</defs>
${shadow}
<!-- the belt loop standing up -->
<path d="M56 56c-14 4-22 16-22 32v62c0 16 8 28 22 32h88c14-4 22-16 22-32V88c0-16-8-28-22-32z" fill="url(#cs-b)" ${OUT}/>
<path d="M46 96h108M44 116h112M44 136h112M44 156h112" stroke="#8a94b8" stroke-width="4" stroke-dasharray="10 8"/>
<path d="M62 104l8 8-8 8M62 128l8 8-8 8M130 104l8 8-8 8M130 128l8 8-8 8" stroke="#ffd900" stroke-width="4" fill="none" stroke-linejoin="round"/>
<!-- bottom roller as the feet -->
<ellipse cx="100" cy="178" rx="60" ry="14" fill="url(#cs-r)" ${OUT}/><path d="M60 178h80" stroke="#4a5a98" stroke-width="3" stroke-dasharray="6 6"/>
<circle cx="52" cy="184" r="8" fill="#3a3450" ${OUT}/><circle cx="148" cy="184" r="8" fill="#3a3450" ${OUT}/>
<!-- a box riding her front -->
<rect x="66" y="120" width="68" height="46" fill="#d8b070" ${OUT}/><path d="M66 134h68M100 120v14" stroke="#8a5a2a" stroke-width="4"/><path d="M76 146h22" stroke="#120e18" stroke-width="3"/><circle cx="116" cy="150" r="5" fill="#ff3d9a" ${OUT}/>
<!-- top roller with her face -->
<ellipse cx="100" cy="58" rx="62" ry="40" fill="url(#cs-r)" ${OUT}/>
<path d="M46 58c0-20 24-34 54-34" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M62 42l30 12M138 42l-30 12" stroke="#120e18" stroke-width="8" stroke-linecap="round"/>
<g ${OUT}><ellipse cx="82" cy="62" rx="12" ry="10" fill="#f6f0e4"/><ellipse cx="118" cy="62" rx="12" ry="10" fill="#f6f0e4"/></g>
<g class="eye"><circle cx="84" cy="64" r="8" fill="url(#cs-e)"/><circle cx="84" cy="64" r="4" fill="#120e18"/><circle cx="116" cy="64" r="8" fill="url(#cs-e)"/><circle cx="116" cy="64" r="4" fill="#120e18"/></g>
<path d="M76 80c8 10 40 10 48 0z" fill="#120e18" ${OUT}/><path d="M80 82h40v5H82z" fill="#f6f0e4"/>
<!-- boxing gloves up -->
<g class="limb"><path d="M34 100c-14 0-22-8-24-22" stroke="#120e18" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M34 100c-14 0-22-8-24-22" stroke="#5a5a78" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="12" cy="66" r="15" fill="url(#cs-g)" ${OUT}/><path d="M4 62c2-6 8-8 14-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>
<g class="limb"><path d="M166 100c14 0 22-8 24-22" stroke="#120e18" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M166 100c14 0 22-8 24-22" stroke="#5a5a78" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="188" cy="66" r="15" fill="url(#cs-g)" ${OUT}/><path d="M180 62c2-6 8-8 14-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>`;

/** Where the Board's three necks run (left, right, middle), and where each is cut short when its head is lost. */
const BOARD_NECK = {
  left: { path: 'M66 108c0-10-4-20-8-28', stump: 'M66 108c0-6-2-10-4-14', cap: [62, 94] },
  right: { path: 'M134 108c0-10 4-20 8-28', stump: 'M134 108c0-6 2-10 4-14', cap: [138, 94] },
  mid: { path: 'M100 104V84', stump: 'M100 104V84', cap: [100, 84] },
} as const;
/** A neck with its head, or a stump with a brass cap and a spark where the head was. */
const boardNeck = (n: (typeof BOARD_NECK)[keyof typeof BOARD_NECK], alive: boolean): string => {
  const d = alive ? n.path : n.stump;
  const [x, y] = n.cap;
  const cut = alive
    ? ''
    : `<circle cx="${x}" cy="${y}" r="8" fill="url(#tb-b)" ${OUT}/><path d="M${x} ${y - 24}l4 12 10-2-8 8 6 10-12-6-10 6 4-10-8-8 10 2z" fill="#ffd900" ${OUT}/>`;
  return `<path d="${d}" stroke="#120e18" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#tb-s)" stroke-width="8" fill="none" stroke-linecap="round"/>${cut}`;
};
const boardBody = `
<defs>${rg('tb-m', '#ffffff', '#b8b0d0')}${rg('tb-b', '#ffe8a0', '#8a5a10')}${rg('tb-s', '#6a76c8', '#141c60')}</defs>
${shadow}
<!-- ticker tape pouring out -->
<path d="M82 130c-8 20 6 30-6 44s-4 18 6 16" fill="none" stroke="#120e18" stroke-width="14" stroke-linecap="round"/><path d="M82 130c-8 20 6 30-6 44s-4 18 6 16" fill="none" stroke="#f6f0e4" stroke-width="9" stroke-linecap="round" stroke-dasharray="8 3"/>
<!-- chassis on wheels -->
<circle cx="52" cy="176" r="14" fill="#3a3450" ${OUT}/><circle cx="52" cy="176" r="5" fill="#ffd900"/><circle cx="148" cy="176" r="14" fill="#3a3450" ${OUT}/><circle cx="148" cy="176" r="5" fill="#ffd900"/>
<ellipse cx="100" cy="140" rx="68" ry="40" fill="url(#tb-b)" ${OUT}/>
<g fill="#8a5a10" ${OUT}><circle cx="46" cy="130" r="3.5"/><circle cx="154" cy="130" r="3.5"/><circle cx="60" cy="158" r="3.5"/><circle cx="140" cy="158" r="3.5"/></g>
<path d="M62 126c10 14 66 14 76 0v10c-10 14-66 14-76 0z" fill="#120e18"/><path d="M70 130h60" stroke="#ffd900" stroke-width="3" stroke-dasharray="6 4"/>
<g class="limb" fill="url(#tb-b)" ${OUT}><circle cx="100" cy="150" r="16"/><path d="M100 138v24M88 150h24M92 140l16 20M108 140l-16 20" stroke="#8a5a10" stroke-width="3" fill="none"/></g>
`;
const boardLeft = `
<!-- left: bowler, calm smile -->
<ellipse cx="46" cy="64" rx="26" ry="28" fill="url(#tb-m)" ${OUT}/>
<path d="M28 46c0-14 8-20 18-20s18 6 18 20z" fill="url(#tb-s)" ${OUT}/><path d="M22 46h48" stroke="#120e18" stroke-width="5"/>
<path d="M34 62c3-4 7-4 10 0M50 62c3-4 7-4 10 0" stroke="#120e18" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M36 76c6 8 16 8 22 0" stroke="#120e18" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="32" cy="72" r="4" fill="#ff8ac8" opacity=".7"/><circle cx="62" cy="72" r="4" fill="#ff8ac8" opacity=".7"/>
`;
const boardRight = `
<!-- right: crown, frown -->
<ellipse cx="154" cy="64" rx="26" ry="28" fill="url(#tb-m)" ${OUT}/>
<path d="M134 40l8 10 6-12 6 12 6-12 8 14z" fill="url(#tb-b)" ${OUT}/>
<g class="eye" fill="#120e18"><circle cx="144" cy="64" r="4"/><circle cx="164" cy="64" r="4"/></g><path d="M136 56l16 6M172 56l-16 6" stroke="#120e18" stroke-width="3.5" stroke-linecap="round"/><path d="M142 80c6-6 16-6 22 0" stroke="#120e18" stroke-width="3.5" fill="none" stroke-linecap="round"/>
`;
const boardMid = `
<!-- middle: top hat, monocle, deadpan -->
<ellipse cx="100" cy="52" rx="28" ry="30" fill="url(#tb-m)" ${OUT}/>
<path d="M80 26V4h40v22z" fill="url(#tb-s)" ${OUT}/><rect x="80" y="16" width="40" height="6" fill="#ff3d9a"/><path d="M72 28h56" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<g ${OUT}><ellipse cx="88" cy="50" rx="6" ry="5" fill="#120e18"/></g><circle cx="112" cy="50" r="10" fill="none" stroke="#ffd900" stroke-width="3"/><g class="eye" fill="#120e18"><circle cx="112" cy="50" r="4"/></g><path d="M112 60c2 12 4 18 8 26" stroke="#ffd900" stroke-width="2" fill="none"/>
<path d="M86 68h28" stroke="#120e18" stroke-width="3.5" stroke-linecap="round"/><path d="M90 64l4 0M106 64h4" stroke="#120e18" stroke-width="0"/>`;
/** The Supervisor: a short-sleeved shirt, a pink tie and a headset, shouting from behind his glasses; a clipboard of everything you still owe in one hand, a stopwatch held up in the other. */
const supervisor = `
${shadow}
<path d="M80 140v40M120 140v40" stroke="#3a3450" stroke-width="20" stroke-linecap="round"/>
<g ${OUT}><path d="M62 178h30v10H58z" fill="#120e18"/><path d="M108 178h30l4 10h-34z" fill="#120e18"/></g>
<path d="M60 74c8-8 22-12 40-12s32 4 40 12l6 70H54z" fill="#f6f0e4" ${OUT}/>
<rect x="54" y="138" width="92" height="22" fill="#3a3450" ${OUT}/><rect x="92" y="141" width="16" height="16" fill="#ffd900" ${OUT}/>
<path d="M82 64L100 114M118 64L100 114" stroke="#1c5fd0" stroke-width="5" stroke-linecap="round"/>
<path d="M92 64l8 12 8-12z" fill="#ff3d9a" ${OUT}/><path d="M95 78h10l5 50-10 8-10-8z" fill="#ff3d9a" ${OUT}/>
<g ${OUT}><rect x="108" y="104" width="22" height="28" fill="#ffd900"/></g><rect x="112" y="108" width="14" height="10" fill="#1c5fd0"/><path d="M112 124h14M112 128h10" stroke="#120e18" stroke-width="2"/>
<path d="M76 62l24 18 24-18-8-8H84z" fill="#fff" ${OUT}/>
<g class="limb"><path d="M64 84L46 112L50 136" fill="none" stroke="#120e18" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 84L46 112L50 136" fill="none" stroke="#f2b88a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<g ${OUT}><rect x="22" y="104" width="38" height="52" fill="#c98a4a"/><rect x="27" y="112" width="28" height="40" fill="#f6f0e4"/></g><rect x="33" y="99" width="16" height="9" fill="#9a94ac" ${OUT}/>
<path d="M31 122h20M31 130h20M31 138h12" stroke="#1c5fd0" stroke-width="3"/><path d="M31 146l4 4 9-9" fill="none" stroke="#f63a1e" stroke-width="3.5" stroke-linecap="round"/></g>
<path d="M62 70h18v22H58z" fill="#f6f0e4" ${OUT}/>
<path d="M138 70h-18v22h22z" fill="#f6f0e4" ${OUT}/>
<path d="M138 84L164 98L160 66" fill="none" stroke="#120e18" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M138 84L164 98L160 66" fill="none" stroke="#f2b88a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<g ${OUT}><circle cx="162" cy="42" r="21" fill="#f6f0e4"/><rect x="157" y="14" width="10" height="8" fill="#ffd900"/></g>
<path d="M162 42V28M162 42l10 8" stroke="#120e18" stroke-width="3.5" stroke-linecap="round"/><circle cx="162" cy="42" r="3" fill="#ff3d9a"/>
<rect x="88" y="54" width="24" height="12" fill="#f2b88a"/>
<ellipse cx="100" cy="36" rx="31" ry="33" fill="#f2b88a" ${OUT}/>
<path d="M72 26c4-14 16-20 28-18 12 0 24 6 28 18-8-6-18-8-28-8s-20 2-28 8z" fill="#8a5a2a" ${OUT}/>
<path d="M68 40C64 12 82 2 100 2s36 10 32 38" fill="none" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<rect x="63" y="36" width="10" height="18" rx="3" fill="#ff3d9a" ${OUT}/><path d="M68 54c4 10 14 14 26 10" fill="none" stroke="#120e18" stroke-width="3"/><circle cx="95" cy="64" r="4.5" fill="#120e18"/>
<g ${OUT}><rect x="75" y="30" width="22" height="15" rx="4" fill="#d8e8ff"/><rect x="103" y="30" width="22" height="15" rx="4" fill="#d8e8ff"/></g><path d="M97 36h6" stroke="#120e18" stroke-width="3"/>
<g class="eye"><circle cx="87" cy="38" r="4" fill="#120e18"/><circle cx="113" cy="38" r="4" fill="#120e18"/></g><path d="M79 34l5-2M107 34l5-2" stroke="#fff" stroke-width="2" opacity=".8"/>
<path d="M74 24l24 8M126 24l-24 8" stroke="#120e18" stroke-width="5.5" stroke-linecap="round"/>
<path d="M84 52c6-6 12-4 16 0 4-4 10-6 16 0-4 6-12 6-16 2-4 4-12 4-16-2z" fill="#8a5a2a" ${OUT}/>
<path d="M88 58q12 16 24 0z" fill="#120e18" ${OUT}/><path d="M91 59h18v3H91z" fill="#fff"/><ellipse cx="100" cy="67" rx="6" ry="3" fill="#ff3d9a"/>`;

/**
 * The Algorithm (an act 3 boss): the scheduling software that runs the night shift, grown a body. A tall server tower on a plinth, one great camera eye on its screen,
 * blinking lights down both sides, a loading bar that never fills, and cables that crawl over the floor like roots.
 */
const algorithm = `
<defs>${rg('al-t', '#9aa4f0', '#1c1a50')}${rg('al-s', '#3a3a6a', '#06040e')}${rg('al-e', '#ff9ad0', '#a01a5a')}${rg('al-i', '#9ad8ff', '#1c3fa0')}</defs>
${shadow}
<g class="limb" fill="none" stroke-linecap="round">
<path d="M56 150c-22 4-34 16-44 34M54 120c-24-6-40 2-50 18M144 150c22 4 34 16 44 34M146 120c24-6 40 2 50 18" stroke="#120e18" stroke-width="11"/>
<path d="M56 150c-22 4-34 16-44 34M54 120c-24-6-40 2-50 18M144 150c22 4 34 16 44 34M146 120c24-6 40 2 50 18" stroke="#1c5fd0" stroke-width="5"/>
<path d="M56 150c-22 4-34 16-44 34M144 150c22 4 34 16 44 34" stroke="#ff3d9a" stroke-width="5" stroke-dasharray="4 8"/>
</g>
<g fill="#ffd900" ${OUT}><rect x="6" y="178" width="12" height="9" rx="2"/><rect x="182" y="178" width="12" height="9" rx="2"/><rect x="0" y="132" width="10" height="9" rx="2"/><rect x="190" y="132" width="10" height="9" rx="2"/></g>
<rect x="44" y="172" width="112" height="14" rx="3" fill="#1b1830" ${OUT}/>
<rect x="52" y="14" width="96" height="162" rx="10" fill="url(#al-t)" ${OUT}/>
<path d="M60 124h80M60 132h80M60 140h80M60 148h80M60 156h80M60 164h80" stroke="#120e18" stroke-width="3" opacity=".6"/>
<g class="eye"><circle cx="58" cy="30" r="3" fill="#7af0a0"/><circle cx="58" cy="44" r="3" fill="#ffd900"/><circle cx="58" cy="58" r="3" fill="#7af0a0"/><circle cx="58" cy="72" r="3" fill="#ff3d9a"/><circle cx="58" cy="86" r="3" fill="#7af0a0"/><circle cx="58" cy="100" r="3" fill="#ffd900"/>
<circle cx="142" cy="30" r="3" fill="#ffd900"/><circle cx="142" cy="44" r="3" fill="#7af0a0"/><circle cx="142" cy="58" r="3" fill="#7af0a0"/><circle cx="142" cy="72" r="3" fill="#ffd900"/><circle cx="142" cy="86" r="3" fill="#ff3d9a"/><circle cx="142" cy="100" r="3" fill="#7af0a0"/></g>
<rect x="66" y="26" width="68" height="80" rx="6" fill="url(#al-s)" ${OUT}/>
<circle cx="100" cy="62" r="28" fill="url(#al-e)" ${OUT}/>
<circle cx="100" cy="62" r="18" fill="url(#al-i)" ${OUT}/>
<g class="eye"><circle cx="100" cy="62" r="9" fill="#120e18"/><circle cx="94" cy="56" r="4" fill="#fff"/><circle cx="105" cy="67" r="1.8" fill="#fff"/></g>
<path d="M76 46a28 28 0 0 1 10-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
<rect x="72" y="94" width="56" height="7" fill="#06040e" ${OUT}/><rect x="74" y="96" width="34" height="3" fill="#7af0a0"/>
<rect x="72" y="110" width="56" height="8" rx="2" fill="#1b1830" ${OUT}/><rect x="74" y="112" width="20" height="4" fill="#ff3d9a"/>
<circle cx="138" cy="20" r="4" fill="#ff3b3b" ${OUT}/>
<path d="M100 14V4" stroke="#120e18" stroke-width="3"/><circle cx="100" cy="4" r="4" fill="#9ab8f0" ${OUT}/>`;

/** Patrolbot: an egg-shaped security robot on two wheels, a pink-and-blue light bar on its dome, a dark visor with two blue eyes, a searchlight in its chest, a taser in one claw and a torch in the other. */
const patrolbot = `
<defs>${rg('pb-b', '#fffbe8', '#a8aec0')}${rg('pb-v', '#3a3a6a', '#06040e')}${rg('pb-e', '#e8f6ff', '#5aa8f0')}</defs>
${shadow}
<g ${OUT} fill="#2a2a48"><ellipse cx="68" cy="180" rx="17" ry="10"/><ellipse cx="132" cy="180" rx="17" ry="10"/></g>
<g fill="#9aa4c0"><circle cx="68" cy="180" r="4"/><circle cx="132" cy="180" r="4"/></g>
<g class="limb">
<path d="M52 118c-16 4-28 12-34 24" fill="none" stroke="#120e18" stroke-width="12" stroke-linecap="round"/><path d="M52 118c-16 4-28 12-34 24" fill="none" stroke="#9aa4c0" stroke-width="6" stroke-linecap="round"/>
<rect x="6" y="138" width="24" height="16" rx="3" fill="#ffd900" ${OUT}/><rect x="10" y="132" width="5" height="8" fill="#120e18"/><rect x="21" y="132" width="5" height="8" fill="#120e18"/>
<path d="M12 130l-5-7 7 1-3-8M24 130l5-7-7 1 3-8" stroke="#1c5fd0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<g class="limb">
<path d="M148 118c16 2 28-2 36-12" fill="none" stroke="#120e18" stroke-width="12" stroke-linecap="round"/><path d="M148 118c16 2 28-2 36-12" fill="none" stroke="#9aa4c0" stroke-width="6" stroke-linecap="round"/>
<path d="M174 104l16-16 8 8-16 16z" fill="#2a2a48" ${OUT}/><path d="M188 86l8-8 8 8-8 8z" fill="#ffd900" ${OUT}/>
</g>
<path d="M100 22c-34 0-52 40-52 90v52c0 10 8 18 18 18h68c10 0 18-8 18-18v-52c0-50-18-90-52-90z" fill="url(#pb-b)" ${OUT}/>
<path d="M48 124h104v18H48z" fill="#1c5fd0" ${OUT}/>
<path d="M56 133h10M74 133h10M116 133h10M134 133h10" stroke="#f6f0e4" stroke-width="4"/>
<path d="M100 146l12 5v9c0 7-6 12-12 14-6-2-12-7-12-14v-9z" fill="#ffd900" ${OUT}/><path d="M100 153v12" stroke="#120e18" stroke-width="3"/>
<rect x="76" y="10" width="48" height="14" rx="4" fill="#120e18"/><rect x="79" y="12" width="20" height="10" rx="2" fill="#ff3d9a"/><rect x="101" y="12" width="20" height="10" rx="2" fill="#1c5fd0"/>
<rect x="60" y="56" width="80" height="28" rx="14" fill="url(#pb-v)" ${OUT}/>
<g class="eye"><rect x="72" y="64" width="20" height="11" rx="4" fill="url(#pb-e)"/><rect x="108" y="64" width="20" height="11" rx="4" fill="url(#pb-e)"/><rect x="75" y="66" width="5" height="3" fill="#fff"/><rect x="111" y="66" width="5" height="3" fill="#fff"/></g>
<path d="M64 46c6-10 14-16 22-18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
<circle cx="100" cy="104" r="14" fill="#2a2a48" ${OUT}/><circle cx="100" cy="104" r="9" fill="#ffd900"/><circle cx="97" cy="101" r="3" fill="#fff"/>
<path d="M66 96h12M66 103h12M66 110h12M122 96h12M122 103h12M122 110h12" stroke="#120e18" stroke-width="3" opacity=".5"/>`;

/** The Board, one head lost per phase (`EnemyDef.phases`): three porcelain-masked directors in hats on one brass-and-steel chassis (a silent grin, a frown, a monocle), ticker tape pouring from its chest. */
const board = (left: boolean, right: boolean): string =>
  `${boardBody}${boardNeck(BOARD_NECK.left, left)}${boardNeck(BOARD_NECK.right, right)}${boardNeck(BOARD_NECK.mid, true)}${left ? boardLeft : ''}${right ? boardRight : ''}${boardMid}`;
const theBoard = board(true, true);
const theBoardTwo = board(true, false);
const theBoardOne = board(false, false);

/** Power Socket: a cheeky two-prong plug with a rubber cable tail, a cream round body, big eyes, stubby arms and yellow sparks arcing all around it. */
const powerSocket = `
<defs>${rg('ps-b', '#fffbe8', '#c8bc98')}${rg('ps-m', '#e8f0f8', '#6a7ea0')}${glow('ps-e', '#ffd900')}</defs>
${shadow}
<!-- cable tail -->
<path d="M100 150c0 24-34 20-34 34 0 8 22 6 44 4" fill="none" stroke="#120e18" stroke-width="16" stroke-linecap="round"/><path d="M100 150c0 24-34 20-34 34 0 8 22 6 44 4" fill="none" stroke="#2a2a48" stroke-width="9" stroke-linecap="round"/>
<!-- prongs -->
<rect x="68" y="10" width="16" height="40" rx="3" fill="url(#ps-m)" ${OUT}/><rect x="116" y="10" width="16" height="40" rx="3" fill="url(#ps-m)" ${OUT}/>
<rect x="72" y="18" width="8" height="9" fill="#120e18"/><rect x="120" y="18" width="8" height="9" fill="#120e18"/>
<!-- round plug body -->
<ellipse cx="100" cy="100" rx="58" ry="56" fill="url(#ps-b)" ${OUT}/>
<path d="M54 142h92" stroke="#120e18" stroke-width="3" opacity=".5"/><rect x="82" y="152" width="36" height="12" rx="3" fill="#2a2a48" ${OUT}/>
<!-- stubby arms -->
<g class="limb"><path d="M50 96c-14 2-26 10-30 22 4 2 8 0 10-4 4 4 10 4 14 0 8-6 12-12 12-18z" fill="url(#ps-b)" ${OUT}/></g>
<g class="limb"><path d="M150 96c14 2 26 10 30 22-4 2-8 0-10-4-4 4-10 4-14 0-8-6-12-12-12-18z" fill="url(#ps-b)" ${OUT}/></g>
<!-- face -->
<g ${OUT}><circle cx="78" cy="86" r="15" fill="#f6f0e4"/><circle cx="122" cy="86" r="15" fill="#f6f0e4"/></g>
<g class="eye"><circle cx="78" cy="86" r="10" fill="url(#ps-e)"/><circle cx="122" cy="86" r="10" fill="url(#ps-e)"/><circle cx="80" cy="88" r="5" fill="#120e18"/><circle cx="124" cy="88" r="5" fill="#120e18"/><circle cx="82" cy="85" r="2" fill="#fff"/><circle cx="126" cy="85" r="2" fill="#fff"/></g>
<path d="M62 68l24 8M138 68l-24 8" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<path d="M76 112c10 14 38 14 48 0z" fill="#120e18" ${OUT}/><path d="M84 114v6M94 116v7M106 116v7M116 114v6" stroke="#f6f0e4" stroke-width="3"/>
<circle cx="66" cy="106" r="5" fill="#ff8ac8" opacity=".7"/><circle cx="134" cy="106" r="5" fill="#ff8ac8" opacity=".7"/>
<!-- electricity -->
<g class="eye" fill="#ffd900" ${OUT}>
<path d="M28 40l14 10-8 4 14 12-6 2 10 10-18-8 6-4-12-10 8-2z"/>
<path d="M172 36l-14 12 8 2-14 12 6 2-10 10 18-10-6-2 12-10-8-2z"/>
<path d="M172 138l-12 6 6 4-12 8 16-4-4-4 10-4z"/>
<path d="M28 140l12 6-6 4 12 8-16-4 4-4-10-4z"/>
</g>`;

/** The Debug Enemy: an empty square, nothing in it. */
const debugEnemy = `
${shadow}
<path fill-rule="evenodd" d="M40 40h120v120H40zM54 54v92h92V54z" fill="#f6f0e4" ${OUT}/>`;

/** What anger adds to a sprite: glowing red eyes, steep brows, a fanged snarl, an anger vein and puffs of steam, laid over the calm drawing. */
interface Rage {
  eyes?: [x: number, y: number, r: number][];
  brows: [x1: number, y1: number, x2: number, y2: number][];
  mouth?: [x1: number, x2: number, y: number, h: number];
  vein?: [x: number, y: number];
  steam: [x: number, y: number][];
}
const rage = (o: Rage): string => {
  const eyes = (o.eyes ?? [])
    .map(
      ([x, y, r]) =>
        `<g class="eye"><circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#ff3b3b" ${OUT}/><rect x="${x - 1.5}" y="${y - r}" width="3" height="${r * 2}" rx="1.5" fill="#120e18"/><circle cx="${x - r * 0.5}" cy="${y - r * 0.6}" r="${r * 0.3}" fill="#fff"/></g>`,
    )
    .join('');
  const brows = o.brows.map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#120e18" stroke-width="7" stroke-linecap="round"/>`).join('');
  let mouth = '';
  if (o.mouth) {
    const [x1, x2, y, h] = o.mouth;
    const n = Math.max(3, Math.round((x2 - x1) / 8));
    const w = (x2 - x1) / n;
    const teeth = Array.from({ length: n }, (_, k) => `M${x1 + k * w} ${y}l${w / 2} ${h * 0.7}l${w / 2} ${-h * 0.7}z`).join('');
    mouth = `<path d="M${x1} ${y}H${x2}L${x2 - 4} ${y + h}H${x1 + 4}z" fill="#120e18" ${OUT}/><path d="${teeth}" fill="#f6f0e4"/>`;
  }
  const vein = o.vein
    ? `<path d="M${o.vein[0]} ${o.vein[1]}l7 3-4 5 8 4M${o.vein[0] + 10} ${o.vein[1] - 2}l-3 6 6 2" stroke="#ff3b3b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    : '';
  const steam = o.steam.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/><circle cx="${x + 7}" cy="${y - 9}" r="4"/>`).join('');
  return `${eyes}${brows}${mouth}${vein}<g fill="#f6f0e4" opacity=".9" ${OUT}>${steam}</g>`;
};

/** The half-HP faces: the same creature, angrier (`EnemyDef.halfArt`). */
const snitchAngry = `${snitch}${rage({
  eyes: [
    [84, 68, 7],
    [116, 68, 7],
  ],
  brows: [
    [62, 50, 92, 68],
    [138, 50, 108, 68],
  ],
  mouth: [84, 116, 101, 13],
  vein: [112, 42],
  steam: [
    [36, 22],
    [164, 24],
  ],
})}`;
const securityMonitorAngry = `${securityMonitor}${rage({
  eyes: [[100, 69, 8]],
  brows: [
    [72, 57, 100, 66],
    [128, 57, 100, 66],
  ],
  mouth: [80, 120, 87, 9],
  steam: [
    [44, 70],
    [150, 76],
  ],
})}`;
const slavesCeoAngry = `${slavesCeo}${rage({
  eyes: [
    [84, 68, 8],
    [116, 68, 8],
  ],
  brows: [
    [66, 50, 96, 64],
    [134, 50, 104, 64],
  ],
  vein: [66, 74],
  steam: [
    [150, 58],
    [40, 60],
  ],
})}`;
/** Punchy at half HP: the head has come off (it lies at his feet, still grinning) and the skeleton inside is furious, an intern's lanyard round its neck. */
const mascotAngry = `${mascotBody}
<path d="M88 118l12 14 12-14" stroke="#1c5fd0" stroke-width="5" fill="none"/><rect x="94" y="130" width="12" height="15" rx="2" fill="#ffd900" ${OUT}/>
<path d="M90 104h20v14H90z" fill="url(#ma-s)" ${OUT}/>
<ellipse cx="100" cy="76" rx="30" ry="30" fill="url(#ma-s)" ${OUT}/>
<path d="M80 96h40v8c0 6-5 10-10 10H90c-5 0-10-4-10-10z" fill="url(#ma-s)" ${OUT}/><path d="M90 100v12M100 100v14M110 100v12" stroke="#120e18" stroke-width="2.5"/>
<ellipse cx="88" cy="76" rx="10" ry="11" fill="#120e18" ${OUT}/><ellipse cx="112" cy="76" rx="10" ry="11" fill="#120e18" ${OUT}/>
<path d="M97 90l3 6 3-6z" fill="#120e18"/>
<g transform="translate(-16 120) scale(.56) rotate(-16 100 62)">${mascotHead}</g>
${rage({
  eyes: [
    [88, 77, 6],
    [112, 77, 6],
  ],
  brows: [
    [74, 60, 96, 70],
    [126, 60, 104, 70],
  ],
  vein: [114, 52],
  steam: [
    [146, 46],
    [52, 44],
  ],
})}`;

/** The Algorithm at half HP: version 2.0, its eye gone red and a frown of code over it. */
/** Patrolbot after the fountain: soaked and shorting out, both lights red, red eyes, water dripping off it and sparks at its seams. */
const patrolbotAngry = `${patrolbot}<g ${OUT}><rect x="79" y="12" width="20" height="10" rx="2" fill="#ff3b3b"/><rect x="101" y="12" width="20" height="10" rx="2" fill="#ff3b3b"/></g>
<g fill="#5aa8f0" ${OUT}><path d="M56 150q-4 8 0 12q4-4 0-12z"/><path d="M146 156q-4 8 0 12q4-4 0-12z"/><path d="M84 40q-4 8 0 12q4-4 0-12z"/></g>
<path d="M146 90l10-4-4 8 10-2M50 100l-10-2 6 6-10 2" stroke="#ffd900" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${rage(
  {
    eyes: [
      [82, 70, 6],
      [118, 70, 6],
    ],
    brows: [
      [68, 56, 94, 64],
      [132, 56, 106, 64],
    ],
    steam: [
      [40, 40],
      [160, 44],
    ],
  },
)}`;
const algorithmAngry = `${algorithm}<rect x="66" y="26" width="68" height="80" rx="6" fill="none" stroke="#ff3b3b" stroke-width="4"/><path d="M72 34l24 12M128 34l-24 12" stroke="#ff3b3b" stroke-width="6" stroke-linecap="round"/>${rage(
  {
    eyes: [[100, 62, 10]],
    brows: [],
    steam: [
      [36, 30],
      [164, 34],
    ],
  },
)}`;
const complianceOfficerAngry = `${complianceOfficer}${rage({
  eyes: [[100, 82, 10]],
  brows: [
    [68, 66, 98, 80],
    [132, 66, 102, 80],
  ],
  mouth: [76, 124, 105, 12],
  vein: [64, 88],
  steam: [
    [40, 50],
    [160, 40],
  ],
})}`;
const changeManagerAngry = `${changeManager}${rage({
  eyes: [
    [88, 76, 5],
    [112, 76, 5],
  ],
  brows: [
    [76, 68, 94, 76],
    [124, 68, 106, 76],
  ],
  mouth: [86, 114, 89, 10],
  vein: [120, 84],
  steam: [
    [170, 82],
    [28, 92],
  ],
})}`;
const touristAngry = `${tourist}<g ${OUT}><rect x="66" y="56" width="26" height="16" rx="6" fill="#ff3b3b"/><rect x="96" y="56" width="26" height="16" rx="6" fill="#ff3b3b"/></g><path d="M70 60h8M100 60h8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>${rage(
  {
    brows: [
      [62, 52, 92, 64],
      [126, 52, 98, 64],
    ],
    mouth: [70, 112, 83, 12],
    vein: [112, 50],
    steam: [
      [134, 40],
      [24, 60],
    ],
  },
)}`;

/** The Self-Checkout: a supermarket till on two stubby legs, a screen for a face with furious yellow eyes, a laser scanner for a mouth, a card reader, a bag on the bagging scale and a red lamp on a stalk that never stops flashing. */
const selfCheckout = `
<defs>${rg('sk-b', '#f6f0e4', '#b8c0d0')}${rg('sk-s', '#2a8ae8', '#12286a')}${glow('sk-g', '#ffd900')}${glow('sk-l', '#ff3b3b')}</defs>
${shadow}
<path d="M52 174l-6 16h28l-4-16zM130 174l-4 16h28l-6-16z" fill="#3a3450" ${OUT}/>
<rect x="94" y="22" width="12" height="16" fill="#8a94a8" ${OUT}/>
<g class="eye"><circle cx="100" cy="16" r="22" fill="url(#sk-l)"/><circle cx="100" cy="16" r="10" fill="#ff3b3b" ${OUT}/><circle cx="96" cy="12" r="3" fill="#fff"/></g>
<rect x="28" y="36" width="144" height="142" rx="14" fill="url(#sk-b)" ${OUT}/>
<rect x="42" y="48" width="116" height="66" rx="8" fill="#120e18" ${OUT}/><rect x="47" y="53" width="106" height="56" rx="5" fill="url(#sk-s)"/>
${eyes(76, 124, 76, 9, '#ffd900', 'sk-g')}
<path d="M58 62l28 12M142 62l-28 12" stroke="#120e18" stroke-width="6" stroke-linecap="round"/>
<path d="M70 98h60" stroke="#f6f0e4" stroke-width="5" stroke-dasharray="9 5"/>
<rect x="42" y="124" width="72" height="22" rx="4" fill="#120e18" ${OUT}/><path class="eye" d="M48 135h60" stroke="#ff3b3b" stroke-width="4"/>
<rect x="124" y="122" width="34" height="42" rx="4" fill="#c8c0d8" ${OUT}/>
<g ${OUT}><rect x="129" y="128" width="9" height="8" fill="#ffd900"/><rect x="144" y="128" width="9" height="8" fill="#ffd900"/><rect x="129" y="141" width="9" height="8" fill="#ff3d9a"/><rect x="144" y="141" width="9" height="8" fill="#ff3d9a"/></g>
<rect x="36" y="156" width="82" height="10" fill="#8a94a8" ${OUT}/>
<g class="limb"><path d="M50 156l4-22h30l4 22z" fill="#ffd900" ${OUT}/><path d="M60 134c0-9 18-9 18 0" fill="none" stroke="#120e18" stroke-width="3"/><path d="M62 142h12" stroke="#120e18" stroke-width="3"/></g>`;

/** The Off-Leash Dog: a golden retriever the size of a sofa, tongue out, wild-eyed, a torn leash still on his collar and a slobbery tennis ball at his paws. */
const offLeashDog = `
<defs>${rg('dg-b', '#ffd88a', '#c8842a')}${rg('dg-e', '#b8742a', '#6a3a12')}${rg('dg-t', '#ff8ac8', '#d4287a')}</defs>
${shadow}
<path class="limb" d="M146 150c30 4 46-14 38-40-2-8-12-6-10 2 4 14-4 28-30 28" fill="url(#dg-b)" ${OUT}/>
<ellipse cx="100" cy="146" rx="46" ry="38" fill="url(#dg-b)" ${OUT}/>
<ellipse cx="70" cy="182" rx="17" ry="8" fill="url(#dg-b)" ${OUT}/><ellipse cx="130" cy="182" rx="17" ry="8" fill="url(#dg-b)" ${OUT}/>
<path d="M62 176l2 6M72 176l2 6M126 176l2 6M136 176l2 6" stroke="#120e18" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="100" cy="164" rx="22" ry="20" fill="#ffe8b8" ${OUT}/>
<g class="limb"><path d="M64 48C38 42 22 62 26 98c2 14 14 22 24 14 8-10 10-30 20-52z" fill="url(#dg-e)" ${OUT}/><path d="M136 48c26-6 42 14 38 50-2 14-14 22-24 14-8-10-10-30-20-52z" fill="url(#dg-e)" ${OUT}/></g>
<circle cx="100" cy="84" r="46" fill="url(#dg-b)" ${OUT}/>
<ellipse cx="100" cy="100" rx="26" ry="20" fill="#ffe8b8" ${OUT}/>
<ellipse cx="100" cy="90" rx="11" ry="8" fill="#120e18" ${OUT}/><circle cx="96" cy="87" r="2.5" fill="#fff"/>
<path d="M88 108c4 6 20 6 24 0" fill="#120e18" stroke="#120e18" stroke-width="3" stroke-linecap="round"/>
<path class="limb" d="M92 110h16v22c0 8-16 8-16 0z" fill="url(#dg-t)" ${OUT}/><path d="M100 112v16" stroke="#d4287a" stroke-width="2.5"/>
<g class="eye"><circle cx="76" cy="70" r="13" fill="#fff" ${OUT}/><circle cx="124" cy="70" r="13" fill="#fff" ${OUT}/><circle cx="80" cy="73" r="5" fill="#120e18"/><circle cx="118" cy="66" r="5" fill="#120e18"/></g>
<path d="M62 52l22 6M138 52l-22 6" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<rect x="64" y="124" width="72" height="12" rx="6" fill="#ff3b3b" ${OUT}/><circle cx="100" cy="142" r="8" fill="#ffd900" ${OUT}/><path d="M97 142h6" stroke="#120e18" stroke-width="2"/>
<path d="M64 130C30 130 14 146 10 170" fill="none" stroke="#120e18" stroke-width="7" stroke-linecap="round"/><path d="M64 130C30 130 14 146 10 170" fill="none" stroke="#ff3b3b" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="150" cy="176" r="13" fill="#d8f040" ${OUT}/><path d="M139 172c6 4 16 4 22 0M141 181c6-3 14-3 20 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>`;

/** The Barbecue Dad: a big smiling man in a "Kiss the Cook" apron and sunglasses, tongs in one hand and a beer in the other, behind a kettle grill with the lid up, smoke and sparks rising. */
const grillDad = `
<defs>${rg('gd-s', '#ffc8a0', '#c8785a')}${rg('gd-a', '#ffffff', '#c8d0e0')}${rg('gd-k', '#ff8a5a', '#c8281a')}${rg('gd-f', '#ffd900', '#f63a1e')}</defs>
${shadow}
<g class="limb" fill="#f6f0e4" opacity=".9" ${OUT}><circle cx="150" cy="30" r="9"/><circle cx="164" cy="14" r="7"/><circle cx="142" cy="10" r="5"/></g>
<path d="M62 176l-2 12h28l2-12zM112 176l2 12h28l-2-12z" fill="#3a3450" ${OUT}/>
<path d="M70 120h60l2 58H68z" fill="#4a6aa8" ${OUT}/>
<path d="M62 84h76l8 56H54z" fill="url(#gd-a)" ${OUT}/>
<path d="M68 84l-6 56M80 84l-4 56M92 84l-2 56M108 84l2 56M120 84l4 56M132 84l6 56" stroke="#ff3b3b" stroke-width="5"/>
<rect x="70" y="96" width="60" height="26" rx="3" fill="#fff" ${OUT}/><path d="M76 104h48M76 113h30" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<g class="limb"><path d="M56 90l-24 34 16 10 20-26z" fill="url(#gd-s)" ${OUT}/><path d="M32 126L22 96M32 126l-10-4" stroke="#8a94a8" stroke-width="5" stroke-linecap="round"/><path d="M22 96l-6-8M22 96l6-8" stroke="#8a94a8" stroke-width="4" stroke-linecap="round"/></g>
<g class="limb"><path d="M144 90l22 30-14 12-22-22z" fill="url(#gd-s)" ${OUT}/><rect x="160" y="108" width="20" height="30" rx="3" fill="#ffd900" ${OUT}/><path d="M160 116h20" stroke="#120e18" stroke-width="3"/><rect x="164" y="102" width="12" height="6" fill="#c8c0d8" ${OUT}/></g>
<path d="M30 168c0-24 24-36 70-36s70 12 70 36z" fill="url(#gd-k)" ${OUT}/><path d="M46 156c8-12 24-18 44-20" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".5"/><rect x="92" y="126" width="16" height="8" rx="3" fill="#120e18" ${OUT}/>
<ellipse cx="100" cy="168" rx="72" ry="10" fill="#8a94a8" ${OUT}/>
<path d="M60 168l-6 20M100 168v22M140 168l6 20" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<g class="eye"><path d="M62 158c4-10 8-14 14-8-2 8-8 12-14 8zM104 160c4-12 12-14 16-6-2 8-10 12-16 6zM136 160c2-8 8-10 12-4-2 8-8 10-12 4z" fill="url(#gd-f)"/></g>
<circle cx="100" cy="58" r="34" fill="url(#gd-s)" ${OUT}/>
<path d="M76 40c0-16 48-16 48 0-10-6-38-6-48 0z" fill="#4a3018" ${OUT}/>
<g ${OUT}><rect x="70" y="50" width="26" height="14" rx="5" fill="#120e18"/><rect x="104" y="50" width="26" height="14" rx="5" fill="#120e18"/><path d="M96 56h8"/></g>
<path d="M74 54h14M108 54h14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<path d="M76 76c6-6 14-4 24-4 10 0 18-2 24 4-2 12-12 18-24 18s-22-6-24-18z" fill="#4a3018" ${OUT}/>
<path d="M84 80c10 8 22 8 32 0" fill="#fff" stroke="#120e18" stroke-width="3" stroke-linecap="round"/>`;

/** The Flat-Pack Wardrobe: a pale-wood wardrobe with one door hanging off a single hinge, an Allen key stuck in its side, a cross-eyed look in the gap between the doors and a bag of leftover screws at its feet. */
const flatPackWardrobe = `
<defs>${rg('fw-w', '#ffe0a8', '#c8884a')}${rg('fw-d', '#ffeec8', '#d8a860')}${glow('fw-g', '#ffd900')}</defs>
${shadow}
<path d="M44 178l-4 12h18l2-12zM142 178l2 12h18l-4-12z" fill="#8a5a2a" ${OUT}/>
<rect x="34" y="20" width="132" height="160" rx="6" fill="url(#fw-w)" ${OUT}/>
<rect x="26" y="12" width="148" height="14" rx="4" fill="url(#fw-d)" ${OUT}/>
<rect x="44" y="34" width="52" height="132" fill="#6a3a08" ${OUT}/>
<rect x="104" y="34" width="52" height="132" fill="#6a3a08" ${OUT}/>
<path d="M44 100h52M104 100h52" stroke="#c8884a" stroke-width="5"/>
<g class="eye"><ellipse cx="76" cy="64" rx="13" ry="12" fill="url(#fw-g)"/><ellipse cx="124" cy="64" rx="13" ry="12" fill="url(#fw-g)"/><circle cx="80" cy="64" r="5" fill="#120e18"/><circle cx="120" cy="64" r="5" fill="#120e18"/></g>
<path d="M58 50l30 8M142 50l-30 8" stroke="#120e18" stroke-width="6" stroke-linecap="round"/>
<path d="M68 130c10 8 54 8 64 0" fill="none" stroke="#c8884a" stroke-width="4" stroke-linecap="round"/>
<g class="limb"><path d="M44 34l-30 14 6 124 24-6z" fill="url(#fw-d)" ${OUT}/><circle cx="26" cy="110" r="4" fill="#ffd900" ${OUT}/></g>
<path d="M96 34l8 2v130l-8 0z" fill="#ffe0a8" ${OUT}/><circle cx="92" cy="108" r="4" fill="#ffd900" ${OUT}/><circle cx="108" cy="108" r="4" fill="#ffd900" ${OUT}/>
<g class="limb"><path d="M166 96h22l4 6v6h-26z" fill="#8a94a8" ${OUT}/><path d="M166 99l-14 0" stroke="#8a94a8" stroke-width="6" stroke-linecap="round"/></g>
<g ${OUT}><rect x="132" y="168" width="40" height="18" rx="4" fill="#f6f0e4"/><path d="M138 174h28M138 180h18" stroke="#1c5fd0" stroke-width="3"/></g>
<g fill="#c8c0d8" ${OUT}><circle cx="46" cy="184" r="3.5"/><circle cx="60" cy="188" r="3.5"/><circle cx="74" cy="185" r="3.5"/></g>`;

/** The Mother-in-Law: a short, round matriarch in a flowery dress and pearls, her bun held with a chopstick, a wooden spoon raised in one hand and a tower of plastic tubs in the other, and a look that says you have not eaten enough. */
const motherInLaw = `
<defs>${rg('ml-s', '#ffd0b0', '#d08a6a')}${rg('ml-d', '#ff8ac8', '#b8139b')}${rg('ml-h', '#e8e4f0', '#9a96b0')}${glow('ml-g', '#ff3b3b')}</defs>
${shadow}
<ellipse cx="72" cy="182" rx="18" ry="8" fill="#c88a4a" ${OUT}/><ellipse cx="128" cy="182" rx="18" ry="8" fill="#c88a4a" ${OUT}/>
<path d="M66 150h68l-2 32h-14l-6-8-6 8h-14l-6-8-6 8H68z" fill="#d08a6a" ${OUT}/>
<path d="M44 132c0-34 20-52 56-52s56 18 56 52l8 46H36z" fill="url(#ml-d)" ${OUT}/>
<g fill="#fff" ${OUT}><circle cx="62" cy="136" r="7"/><circle cx="92" cy="150" r="7"/><circle cx="128" cy="140" r="7"/><circle cx="108" cy="168" r="7"/><circle cx="64" cy="166" r="7"/></g><g fill="#ffd900"><circle cx="62" cy="136" r="2.5"/><circle cx="92" cy="150" r="2.5"/><circle cx="128" cy="140" r="2.5"/><circle cx="108" cy="168" r="2.5"/><circle cx="64" cy="166" r="2.5"/></g>
<path d="M72 92c8 12 48 12 56 0" fill="none" stroke="#f6f0e4" stroke-width="7" stroke-linecap="round"/><path d="M72 92c8 12 48 12 56 0" fill="none" stroke="#120e18" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
<g class="limb"><path d="M146 100l22-26 10 10-18 32z" fill="url(#ml-s)" ${OUT}/><g transform="rotate(22 172 70)"><rect x="168" y="14" width="9" height="54" rx="4" fill="#c88a4a" ${OUT}/><ellipse cx="172" cy="16" rx="12" ry="16" fill="#c88a4a" ${OUT}/></g></g>
<g class="limb"><path d="M54 104l-18 26 14 8 22-24z" fill="url(#ml-s)" ${OUT}/><g ${OUT}><rect x="8" y="140" width="38" height="12" rx="3" fill="#8ac8f8"/><rect x="10" y="128" width="34" height="12" rx="3" fill="#ffe08a"/><rect x="12" y="116" width="30" height="12" rx="3" fill="#8ae8d0"/><rect x="10" y="152" width="36" height="12" rx="3" fill="#ff8ac8"/></g></g>
<circle cx="100" cy="58" r="12" fill="url(#ml-h)" ${OUT}/><circle cx="100" cy="34" r="16" fill="url(#ml-h)" ${OUT}/><path d="M86 28l30-18" stroke="#c88a4a" stroke-width="4" stroke-linecap="round"/>
<circle cx="100" cy="68" r="38" fill="url(#ml-s)" ${OUT}/>
<path d="M64 62c2-24 20-34 36-34s34 10 36 34c-10-14-24-18-36-18s-26 4-36 18z" fill="url(#ml-h)" ${OUT}/>
<g ${OUT}><circle cx="84" cy="70" r="13" fill="#fff"/><circle cx="116" cy="70" r="13" fill="#fff"/><path d="M97 70h6"/></g>
<g class="eye"><circle cx="84" cy="71" r="5" fill="#120e18"/><circle cx="116" cy="71" r="5" fill="#120e18"/></g>
<path d="M68 56l26 6M132 56l-26 6" stroke="#9a96b0" stroke-width="5" stroke-linecap="round"/>
<path d="M92 82l8 8 8-8" fill="none" stroke="#c8785a" stroke-width="3" stroke-linecap="round"/>
<path d="M84 94c8 10 24 10 32 0" fill="#ff3b3b" stroke="#120e18" stroke-width="3" stroke-linecap="round"/>
<circle cx="70" cy="86" r="6" fill="#ff8ac8" opacity=".6"/><circle cx="130" cy="86" r="6" fill="#ff8ac8" opacity=".6"/>`;
const motherInLawAngry = `${motherInLaw}${rage({
  eyes: [
    [84, 71, 7],
    [116, 71, 7],
  ],
  brows: [
    [66, 54, 94, 66],
    [134, 54, 106, 66],
  ],
  mouth: [82, 118, 92, 12],
  vein: [128, 40],
  steam: [
    [40, 48],
    [162, 40],
  ],
})}`;

/** The Ribbon-Cutting Mayor: a smooth man in a navy suit and a yellow MAYOR sash, a flawless fake smile, comb-over, a pair of giant scissors in one hand and a microphone in the other, a red ribbon across his waist. */
const ribbonMayor = `
<defs>${rg('rm-s', '#ffd0b0', '#d08a6a')}${rg('rm-u', '#5a7ac8', '#1a2a6a')}${rg('rm-r', '#ff5a5a', '#b81818')}</defs>
${shadow}
<path d="M70 176l-2 12h28l2-12zM108 176l2 12h28l-2-12z" fill="#120e18" ${OUT}/>
<path d="M72 120h56l-2 58H74z" fill="url(#rm-u)" ${OUT}/>
<path d="M58 84h84l8 62H50z" fill="url(#rm-u)" ${OUT}/>
<path d="M88 84l12 28 12-28" fill="#fff" ${OUT}/><path d="M96 90h8l3 38-7 8-7-8z" fill="#ff3d9a" ${OUT}/>
<path d="M60 84l56 82 22 0L80 84z" fill="#ffd900" ${OUT}/><path d="M92 124l8 4 8-4M88 138l12 6 14-6" stroke="#120e18" stroke-width="2.5" fill="none" opacity=".8"/>
<g class="limb"><path d="M146 96l24 18-12 12-22-14z" fill="url(#rm-u)" ${OUT}/><circle cx="168" cy="118" r="9" fill="url(#rm-s)" ${OUT}/><rect x="164" y="74" width="9" height="30" rx="3" fill="#2a2a3a" ${OUT}/><circle cx="168" cy="70" r="9" fill="#8a94a8" ${OUT}/></g>
<g class="limb"><path d="M56 96L30 120l12 12 24-20z" fill="url(#rm-u)" ${OUT}/><circle cx="32" cy="124" r="9" fill="url(#rm-s)" ${OUT}/>
<path d="M30 120L6 60M30 120L50 64" stroke="#120e18" stroke-width="12" stroke-linecap="round"/><path d="M30 120L6 60M30 120L50 64" stroke="#c8c0d8" stroke-width="6" stroke-linecap="round"/><circle cx="26" cy="132" r="7" fill="none" stroke="#ff3b3b" stroke-width="5"/><circle cx="40" cy="128" r="7" fill="none" stroke="#ff3b3b" stroke-width="5"/></g>
<g ${OUT}><path d="M60 156h80v14H60z" fill="url(#rm-r)"/><path d="M60 156l-10 18 14-6zM140 156l10 18-14-6z" fill="url(#rm-r)"/></g>
<rect x="88" y="62" width="24" height="26" fill="url(#rm-s)" ${OUT}/>
<circle cx="100" cy="46" r="34" fill="url(#rm-s)" ${OUT}/>
<path d="M68 38c0-22 64-22 64 0-8-8-18-10-32-10s-24 2-32 10z" fill="#8a8aa0" ${OUT}/><path d="M72 30c10-8 36-10 56-2" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>
<g class="eye"><circle cx="86" cy="48" r="5" fill="#fff" ${OUT}/><circle cx="114" cy="48" r="5" fill="#fff" ${OUT}/><circle cx="87" cy="49" r="2.2" fill="#120e18"/><circle cx="115" cy="49" r="2.2" fill="#120e18"/></g>
<path d="M78 38l16 2M122 38l-16 2" stroke="#8a8aa0" stroke-width="5" stroke-linecap="round"/>
<path d="M76 62c6 18 42 18 48 0z" fill="#fff" ${OUT}/><path d="M82 66h36" stroke="#120e18" stroke-width="2" opacity=".4"/>`;
const ribbonMayorAngry = `${ribbonMayor}${rage({
  eyes: [
    [86, 49, 5],
    [114, 49, 5],
  ],
  brows: [
    [74, 34, 94, 44],
    [126, 34, 106, 44],
  ],
  mouth: [80, 120, 64, 10],
  vein: [70, 26],
  steam: [
    [44, 40],
    [158, 36],
  ],
})}`;

/** The Wedding DJ: a man in a shiny white suit with a rose in the lapel and sunglasses at night, headphones round his neck, a hand on a turntable and a mirror ball spinning over his head. */
const weddingDj = `
<defs>${rg('dj-s', '#ffc8a0', '#c8785a')}${rg('dj-w', '#ffffff', '#b8c0d8')}${rg('dj-b', '#6a9af8', '#1c3a98')}</defs>
${shadow}
<path d="M98 0h4v22h-4z" fill="#8a94a8"/><circle cx="100" cy="36" r="16" fill="url(#dj-b)" ${OUT}/><path d="M86 32h28M88 42h24M100 22v28M92 24v24M108 24v24" stroke="#fff" stroke-width="2" opacity=".7"/>
<path d="M64 176l-2 12h28l2-12zM110 176l2 12h28l-2-12z" fill="#2a2a3a" ${OUT}/>
<path d="M70 120h60l-2 58H72z" fill="url(#dj-w)" ${OUT}/>
<path d="M62 78h76l8 58H54z" fill="url(#dj-w)" ${OUT}/>
<path d="M88 78l12 26 12-26" fill="#d8d0f0" ${OUT}/><path d="M96 84l4 10 4-10z" fill="#ff3d9a" ${OUT}/>
<g ${OUT}><circle cx="122" cy="100" r="6" fill="#ff3b3b"/><path d="M122 106l-2 8" stroke="#2a8a4a" stroke-width="3"/></g>
<rect x="14" y="132" width="172" height="48" rx="5" fill="#2a2a3a" ${OUT}/><rect x="14" y="132" width="172" height="8" fill="#ff3d9a"/>
<g ${OUT}><circle cx="52" cy="158" r="20" fill="#120e18"/><circle cx="148" cy="158" r="20" fill="#120e18"/></g>
<g class="limb"><circle cx="52" cy="158" r="14" fill="#2a2a3a"/><path d="M52 146v24M40 158h24" stroke="#6a6a8a" stroke-width="3"/><circle cx="52" cy="158" r="4" fill="#ff3d9a"/><circle cx="148" cy="158" r="14" fill="#2a2a3a"/><path d="M148 146v24M136 158h24" stroke="#6a6a8a" stroke-width="3"/><circle cx="148" cy="158" r="4" fill="#ffd900"/></g>
<rect x="86" y="144" width="28" height="26" rx="3" fill="#8a94a8" ${OUT}/><path d="M92 150v14M100 150v14M108 150v14" stroke="#1cffc0" stroke-width="4"/>
<g class="limb"><path d="M62 90l-16 44 14 6 14-40z" fill="url(#dj-w)" ${OUT}/><circle cx="52" cy="140" r="9" fill="url(#dj-s)" ${OUT}/></g>
<g class="limb"><path d="M138 90l16 36-12 8-18-32z" fill="url(#dj-w)" ${OUT}/><circle cx="148" cy="130" r="9" fill="url(#dj-s)" ${OUT}/></g>
<path d="M78 76c-4 18 4 22 22 22s26-4 22-22" fill="none" stroke="#120e18" stroke-width="9" stroke-linecap="round"/><path d="M78 76c-4 18 4 22 22 22s26-4 22-22" fill="none" stroke="#ff3d9a" stroke-width="4" stroke-linecap="round"/>
<rect x="88" y="62" width="24" height="18" fill="url(#dj-s)" ${OUT}/>
<circle cx="100" cy="52" r="26" fill="url(#dj-s)" ${OUT}/>
<path d="M74 44c0-18 52-18 52 0-10-6-42-6-52 0z" fill="#120e18" ${OUT}/>
<g ${OUT}><rect x="76" y="44" width="22" height="14" rx="4" fill="#120e18"/><rect x="102" y="44" width="22" height="14" rx="4" fill="#120e18"/><path d="M98 50h4"/></g>
<path d="M80 48h10M106 48h10" stroke="#ff3d9a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<path d="M86 66c8 8 20 8 28 0" fill="#fff" stroke="#120e18" stroke-width="3" stroke-linecap="round"/>`;
const weddingDjAngry = `${weddingDj}<g ${OUT}><rect x="76" y="44" width="22" height="14" rx="4" fill="#ff3b3b"/><rect x="102" y="44" width="22" height="14" rx="4" fill="#ff3b3b"/></g>${rage(
  {
    brows: [
      [72, 38, 98, 48],
      [128, 38, 102, 48],
    ],
    mouth: [84, 116, 64, 10],
    vein: [118, 30],
    steam: [
      [40, 60],
      [164, 52],
    ],
  },
)}`;

/** Monday, the weekend's last boss, as an alarm clock three times over (`mondayOne` is the Sunday night, `mondayTwo` the snooze button and `mondayThree` nine o'clock): twin bells, little legs, a round face. */
const alarmClock = (id: string, body: [string, string], face: string, hands: string, bells: string, legs = '#2a2a3a'): string =>
  `<defs>${rg(`${id}-b`, body[0], body[1])}${rg(`${id}-f`, face, '#c8d0e0')}</defs>
<path d="M58 168l-10 20h22l6-18zM142 168l10 20h-22l-6-18z" fill="${legs}" ${OUT}/>
<g class="limb"><circle cx="48" cy="40" r="26" fill="${bells}" ${OUT}/><path d="M32 30c4-8 12-12 20-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/></g>
<g class="limb"><circle cx="152" cy="40" r="26" fill="${bells}" ${OUT}/><path d="M136 30c4-8 12-12 20-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/></g>
<path d="M92 24h16v14H92z" fill="#8a94a8" ${OUT}/>
<circle cx="100" cy="108" r="76" fill="url(#${id}-b)" ${OUT}/>
<circle cx="100" cy="108" r="60" fill="url(#${id}-f)" ${OUT}/>
<g stroke="#120e18" stroke-width="4" stroke-linecap="round"><path d="M100 54v10M100 152v10M46 108h10M144 108h10M62 70l7 7M138 70l-7 7M62 146l7-7M138 146l-7-7"/></g>
${hands}`;

const mondayOne = `${alarmClock('m1', ['#6a7ae8', '#1c2a88'], '#dfe6ff', '<path d="M100 108V70M100 108l12 22" stroke="#120e18" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="108" r="6" fill="#ff3d9a" stroke="#120e18" stroke-width="3"/>', '#ffd900')}
<g class="eye"><path d="M66 100q12 10 24 0M110 100q12 10 24 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M68 108q10 8 20 0M112 108q10 8 20 0" stroke="#6a7ae8" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/></g>
<path d="M88 126q12 10 24 0" stroke="#120e18" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M62 28c10-18 40-20 52-4-10-4-22 0-30 6 4 12-6 24-22-2z" fill="#ff3d9a" ${OUT}/><circle cx="118" cy="22" r="7" fill="#fff" ${OUT}/>
<g fill="#fff" ${OUT} font-family="monospace"><path d="M164 90l12-4v6l-8 6h8v6l-12 4v-6l8-6h-8z" transform="scale(.9)"/><path d="M176 62l10-3v5l-6 5h6v5l-10 3v-5l6-5h-6z" transform="scale(.9)"/></g>
<path d="M166 160c18-4 22-22 10-34 6 24-14 26-30 22z" fill="#ffd900" ${OUT}/>`;

const mondayTwo = `${alarmClock('m2', ['#ff5a3a', '#b0140e'], '#fff0d0', '<path d="M100 108V68M100 108l-26-2" stroke="#120e18" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="108" r="6" fill="#ffd900" stroke="#120e18" stroke-width="3"/>', '#ffd900')}
<path d="M30 20l-14-8M24 44l-16 2M32 66l-14 10M170 20l14-8M176 44l16 2M168 66l14 10" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<g class="eye"><circle cx="76" cy="98" r="14" fill="#fff" ${OUT}/><circle cx="124" cy="98" r="14" fill="#fff" ${OUT}/><circle cx="76" cy="98" r="7" fill="#ff3b3b"/><circle cx="124" cy="98" r="7" fill="#ff3b3b"/><circle cx="76" cy="98" r="3" fill="#120e18"/><circle cx="124" cy="98" r="3" fill="#120e18"/></g>
<path d="M56 78l32 12M144 78l-32 12" stroke="#120e18" stroke-width="8" stroke-linecap="round"/>
<path d="M72 128h56l-6 18H78z" fill="#120e18" ${OUT}/><path d="M78 128v8M88 128v10M100 128v10M112 128v10M122 128v8" stroke="#f6f0e4" stroke-width="4"/>
<rect x="74" y="8" width="52" height="22" rx="10" fill="#8ae848" ${OUT}/><path d="M86 19h28" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<g class="limb"><rect x="92" y="2" width="16" height="10" fill="#8a94a8" ${OUT}/></g>`;

const mondayThree = `${alarmClock('m3', ['#ff9a1e', '#b04a00'], '#f6f0e4', '<path d="M100 108V62M100 108h28" stroke="#120e18" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="108" r="6" fill="#ff3d9a" stroke="#120e18" stroke-width="3"/>', '#ff3d9a')}
<g class="eye"><circle cx="78" cy="94" r="9" fill="#fff" ${OUT}/><circle cx="122" cy="94" r="9" fill="#fff" ${OUT}/><circle cx="80" cy="96" r="4" fill="#120e18"/><circle cx="120" cy="96" r="4" fill="#120e18"/></g>
<path d="M60 76l32 10M140 76l-32 10" stroke="#120e18" stroke-width="8" stroke-linecap="round"/>
<path d="M82 128c10-6 26-6 36 0" stroke="#120e18" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M92 160l8-30 8 30z" fill="#ff3d9a" ${OUT}/><path d="M100 150v-20" stroke="#120e18" stroke-width="3"/>
<g class="limb"><path d="M150 140l30 8" stroke="#120e18" stroke-width="12" stroke-linecap="round"/><path d="M150 140l30 8" stroke="#ff9a1e" stroke-width="6" stroke-linecap="round"/><path d="M176 134h22v24c0 6-4 10-10 10h-2c-6 0-10-4-10-10z" fill="#fff" ${OUT}/><path d="M198 140c8 0 8 12 0 12" fill="none" stroke="#120e18" stroke-width="3"/><path d="M180 126c-4-6 4-8 0-14M190 126c-4-6 4-8 0-14" stroke="#f6f0e4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<g class="limb"><path d="M50 140l-30 8" stroke="#120e18" stroke-width="12" stroke-linecap="round"/><path d="M50 140l-30 8" stroke="#ff9a1e" stroke-width="6" stroke-linecap="round"/><rect x="-2" y="132" width="26" height="32" rx="3" fill="#fff" ${OUT} transform="rotate(-10 11 148)"/><path d="M4 142h14M4 150h14M4 158h8" stroke="#1c5fd0" stroke-width="3" transform="rotate(-10 11 148)"/></g>
<g ${OUT}><rect x="130" y="64" width="46" height="22" rx="5" fill="#ffd900"/><path d="M138 72h30M138 79h18" stroke="#120e18" stroke-width="3"/><path d="M146 86l-4 8 10-4z" fill="#ffd900"/></g>
<g ${OUT}><rect x="24" y="64" width="40" height="20" rx="5" fill="#fff"/><path d="M32 71h24M32 77h14" stroke="#ff3b3b" stroke-width="3"/><path d="M54 84l4 8-10-4z" fill="#fff"/></g>`;

/** The Condo Board President: a short, bald man in a beige cardigan with elbow patches, thick glasses and a moustache, a clipboard of minutes in one hand and a ring of forty keys in the other, a briefcase of unpaid service charges at his feet. */
const condoPresident = `
<defs>${rg('cp-s', '#ffc8a0', '#c8785a')}${rg('cp-c', '#e8d4a8', '#a8885a')}${rg('cp-g', '#ffe45a', '#b88a10')}</defs>
${shadow}
<rect x="130" y="160" width="46" height="28" rx="4" fill="#5a3a1a" ${OUT}/><rect x="146" y="154" width="14" height="8" rx="3" fill="none" stroke="#120e18" stroke-width="3"/><path d="M130 172h46" stroke="#120e18" stroke-width="2"/><rect x="148" y="170" width="10" height="6" fill="#ffd900" ${OUT}/>
<path d="M66 176l-2 12h28l2-12zM104 176l2 12h28l-2-12z" fill="#2a2a3a" ${OUT}/>
<path d="M72 124h56l-2 54H74z" fill="#6a6a8a" ${OUT}/>
<path d="M56 84h88l10 62H46z" fill="url(#cp-c)" ${OUT}/>
<path d="M100 84v62" stroke="#120e18" stroke-width="3"/><g fill="#8a5a2a" ${OUT}><circle cx="92" cy="104" r="3.5"/><circle cx="92" cy="122" r="3.5"/><circle cx="92" cy="140" r="3.5"/></g>
<path d="M88 84l12 22 12-22" fill="#fff" ${OUT}/><path d="M96 90l4 6 4-6z" fill="#1c5fd0" stroke="#120e18" stroke-width="2"/><path d="M98 96h4l2 22-4 5-4-5z" fill="#1c5fd0" ${OUT}/>
<g fill="#8a5a2a" ${OUT}><ellipse cx="60" cy="116" rx="9" ry="6"/><ellipse cx="140" cy="116" rx="9" ry="6"/></g>
<g class="limb"><path d="M54 92L34 124l16 8 22-30z" fill="url(#cp-c)" ${OUT}/><circle cx="40" cy="130" r="9" fill="url(#cp-s)" ${OUT}/>
<g transform="rotate(-8 28 140)"><rect x="6" y="104" width="40" height="52" rx="3" fill="#f6f0e4" ${OUT}/><rect x="18" y="100" width="16" height="8" rx="2" fill="#8a94a8" ${OUT}/><path d="M12 118h28M12 126h28M12 134h28M12 142h18" stroke="#1c5fd0" stroke-width="3"/><circle cx="36" cy="142" r="4" fill="#ff3b3b"/></g></g>
<g class="limb"><path d="M146 92l22 28-14 12-22-22z" fill="url(#cp-c)" ${OUT}/><circle cx="162" cy="134" r="9" fill="url(#cp-s)" ${OUT}/>
<circle cx="170" cy="152" r="14" fill="none" stroke="#120e18" stroke-width="7"/><circle cx="170" cy="152" r="14" fill="none" stroke="#8a94a8" stroke-width="3"/>
<g ${OUT}><path d="M160 160l-4 16h8z" fill="url(#cp-g)"/><path d="M170 164l0 18h8z" fill="url(#cp-g)"/><path d="M180 158l10 12-6 4z" fill="url(#cp-g)"/><path d="M178 144l12-6 2 8z" fill="url(#cp-g)"/></g></g>
<rect x="86" y="62" width="28" height="22" fill="url(#cp-s)" ${OUT}/>
<circle cx="100" cy="46" r="32" fill="url(#cp-s)" ${OUT}/>
<path d="M70 44c-2-10 2-14 6-16-4 8-4 16-2 24zM130 44c2-10-2-14-6-16 4 8 4 16 2 24z" fill="#8a8aa0" ${OUT}/>
<g ${OUT}><circle cx="86" cy="46" r="11" fill="#fff"/><circle cx="114" cy="46" r="11" fill="#fff"/><path d="M97 46h6"/></g>
<g class="eye"><circle cx="86" cy="47" r="4" fill="#120e18"/><circle cx="114" cy="47" r="4" fill="#120e18"/></g>
<path d="M74 34l24 6M126 34l-24 6" stroke="#8a8aa0" stroke-width="5" stroke-linecap="round"/>
<path d="M82 62c8-6 28-6 36 0-4 10-12 12-18 12s-14-2-18-12z" fill="#8a8aa0" ${OUT}/>
<path d="M90 72c6 3 14 3 20 0" stroke="#120e18" stroke-width="3" fill="none" stroke-linecap="round"/>`;

/** The dog once a squirrel has gone by: eyes fixed on a thought bubble with the squirrel in it, tongue right out. */
const offLeashDogDistracted = `${offLeashDog}
<g ${OUT}><circle cx="172" cy="52" r="5" fill="#fff"/><circle cx="160" cy="68" r="3" fill="#fff"/><ellipse cx="164" cy="26" rx="30" ry="24" fill="#fff"/></g>
<g ${OUT} transform="translate(-66 -10) scale(1.4)"><path d="M154 34c-6-6-6-16 2-18l2 8z" fill="#c8842a"/><ellipse cx="166" cy="26" rx="10" ry="8" fill="#c8842a"/><circle cx="173" cy="20" r="5" fill="#c8842a"/><circle cx="175" cy="19" r="1.5" fill="#120e18"/></g>
<g class="eye"><circle cx="80" cy="64" r="5" fill="#120e18"/><circle cx="124" cy="62" r="5" fill="#120e18"/></g>`;

/** The Couch: an overstuffed corner sofa in mustard, sunk in the middle, a crumpled blanket, a remote and pizza crumbs, two sleepy eyes in the dark gap between the cushions. */
const theCouch = `
<defs>${rg('co-b', '#ffd04a', '#b87a10')}${rg('co-c', '#ffe08a', '#d89a20')}${rg('co-r', '#ff8ac8', '#d4287a')}${glow('co-g', '#ffd900')}</defs>
${shadow}
<path d="M20 178l-4 12h18l2-12zM166 178l2 12h18l-4-12z" fill="#5a3a1a" ${OUT}/>
<rect x="18" y="56" width="164" height="96" rx="26" fill="url(#co-b)" ${OUT}/>
<rect x="6" y="94" width="38" height="84" rx="16" fill="url(#co-b)" ${OUT}/><rect x="156" y="94" width="38" height="84" rx="16" fill="url(#co-b)" ${OUT}/>
<path d="M44 96h112v66H44z" fill="#6a3a08" ${OUT}/>
<rect x="44" y="132" width="56" height="42" rx="12" fill="url(#co-c)" ${OUT}/><rect x="100" y="132" width="56" height="42" rx="12" fill="url(#co-c)" ${OUT}/>
<path d="M54 142c10 6 30 6 40 0M110 142c10 6 30 6 40 0" stroke="#b87a10" stroke-width="3" fill="none" stroke-linecap="round"/>
<g fill="#6a3a08" opacity=".85"><circle cx="72" cy="86" r="3"/><circle cx="128" cy="86" r="3"/><circle cx="100" cy="76" r="3"/></g>
<g class="eye"><ellipse cx="78" cy="112" rx="14" ry="12" fill="url(#co-g)"/><ellipse cx="122" cy="112" rx="14" ry="12" fill="url(#co-g)"/><path d="M66 114h24M110 114h24" stroke="#120e18" stroke-width="5" stroke-linecap="round"/></g>
<path d="M60 100l30 8M140 100l-30 8" stroke="#120e18" stroke-width="5" stroke-linecap="round"/>
<path class="limb" d="M118 138c14-10 34-8 40 6l-4 28c-20 4-34 0-40-8z" fill="url(#co-r)" ${OUT}/><path d="M126 148c8-3 18-3 26 2M124 160c8-3 20-2 28 2" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>
<rect x="24" y="148" width="26" height="12" rx="3" transform="rotate(-18 36 154)" fill="#2a2a3a" ${OUT}/><g fill="#ff3b3b"><circle cx="32" cy="154" r="2"/></g><g fill="#ffd900"><circle cx="40" cy="150" r="2"/></g>
<g fill="#ffb86a" ${OUT}><path d="M146 66l12 4-6 10z"/><circle cx="60" cy="168" r="3"/></g>
<path d="M22 70c4-14 14-18 24-12M178 70c-4-14-14-18-24-12" fill="none" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>`;

/** The Brunch Influencer: a smiling girl in a sage-green set with an enormous ring light for a halo, a phone on a selfie stick held out at arm's length, an avocado toast on a plate and a latte-art cup. */
const brunchInfluencer = `
<defs>${rg('in-s', '#ffd9b8', '#d8946a')}${rg('in-d', '#c8f0a8', '#58a838')}${rg('in-h', '#ffd900', '#c88a00')}${glow('in-g', '#fff6c0')}</defs>
${shadow}
<circle cx="100" cy="64" r="58" fill="url(#in-g)"/>
<circle cx="100" cy="64" r="52" fill="none" stroke="#120e18" stroke-width="14"/><circle cx="100" cy="64" r="52" fill="none" stroke="#fff" stroke-width="8"/>
<path d="M70 178l-2 12h24l2-12zM110 178l2 12h24l-2-12z" fill="#f6f0e4" ${OUT}/>
<path d="M72 120h56l8 60H64z" fill="url(#in-d)" ${OUT}/>
<path d="M74 122h52l-2 18H76z" fill="#fff" opacity=".35"/>
<path d="M84 124l4 54M116 124l-4 54" stroke="#58a838" stroke-width="3" opacity=".6"/>
<path d="M72 126L48 150l10 8 26-18zM128 126l26-14 18-34" fill="#ffd9b8" stroke="none"/>
<path d="M76 126L52 148" stroke="#120e18" stroke-width="13" stroke-linecap="round"/><path d="M76 126L52 148" stroke="#ffd9b8" stroke-width="7" stroke-linecap="round"/>
<g class="limb"><path d="M124 126l32-16 16-40" stroke="#120e18" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M124 126l32-16 16-40" stroke="#ffd9b8" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="164" y="28" width="22" height="38" rx="4" fill="#2a2a3a" ${OUT}/><rect x="167" y="33" width="16" height="26" rx="2" fill="#6ab8f8"/><circle cx="175" cy="30.5" r="1.5" fill="#6ab8f8"/></g>
<g ${OUT}><ellipse cx="62" cy="168" rx="26" ry="8" fill="#fff"/><path d="M46 164c0-8 10-12 18-12s18 4 18 12z" fill="#e8c88a"/><ellipse cx="64" cy="158" rx="12" ry="6" fill="url(#in-d)"/><circle cx="64" cy="156" r="3" fill="#ff8a5a"/></g>
<g ${OUT}><path d="M138 170h24l-3 14h-18z" fill="#fff"/><ellipse cx="150" cy="170" rx="12" ry="4" fill="#c89a6a"/><path d="M144 170c3-3 9-3 12 0" stroke="#fff" stroke-width="2" fill="none"/></g>
<path d="M62 62c-6-26 12-44 38-44s46 16 38 44c0 26-8 30-12 30H74c-4 0-12-4-12-30z" fill="url(#in-h)" ${OUT}/>
<ellipse cx="100" cy="72" rx="30" ry="34" fill="url(#in-s)" ${OUT}/>
<path d="M68 52c12-6 24-20 28-30 4 10 14 20 36 30-4-14-14-26-32-26s-30 12-32 26z" fill="url(#in-h)" ${OUT}/>
<g class="eye"><ellipse cx="86" cy="72" rx="6" ry="8" fill="#fff" ${OUT}/><ellipse cx="114" cy="72" rx="6" ry="8" fill="#fff" ${OUT}/><circle cx="87" cy="73" r="3.5" fill="#2a8a58"/><circle cx="115" cy="73" r="3.5" fill="#2a8a58"/></g>
<path d="M78 60h14M108 60h14" stroke="#120e18" stroke-width="3.5" stroke-linecap="round"/>
<path d="M82 90c8 12 28 12 36 0z" fill="#fff" ${OUT}/><path d="M86 90v5M92 90v6M100 90v6M108 90v6M114 90v5" stroke="#120e18" stroke-width="1.5" opacity=".5"/>
<circle cx="78" cy="84" r="5" fill="#ff8ac8" opacity=".7"/><circle cx="122" cy="84" r="5" fill="#ff8ac8" opacity=".7"/>
<path d="M30 60l-6-6M24 74h-8M32 88l-6 6" stroke="#ffd900" stroke-width="3.5" stroke-linecap="round"/>`;

/** The Neighbour with the Leaf Blower: a red-faced man in a vest and ear defenders, a huge petrol blower pointed at you and a cloud of leaves and a flat cap on the wind. */
const leafBlowerNeighbour = `
<defs>${rg('lb-s', '#ffc8a0', '#c8785a')}${rg('lb-v', '#ff9a1e', '#c85a00')}${rg('lb-m', '#8ae848', '#3a8a18')}</defs>
${shadow}
<g fill="#ff9a1e" ${OUT}><path d="M18 40c14-6 26 0 22 12-10 2-20-2-22-12z"/><path d="M44 20c12 0 18 10 12 18-10-2-14-8-12-18z" fill="#ffd900"/><path d="M26 72c10-8 24-6 24 4-8 6-20 6-24-4z" fill="#ff3d9a"/><path d="M60 52c8-6 18-2 16 8-8 4-14 0-16-8z" fill="#8ac848"/></g>
<path d="M70 176l-4 12h26l2-12zM108 176l2 12h26l-4-12z" fill="#3a3450" ${OUT}/>
<path d="M72 130h56l-2 48H76z" fill="#4a6aa8" ${OUT}/>
<path d="M62 92h76l8 50H54z" fill="url(#lb-v)" ${OUT}/>
<path d="M100 92v50" stroke="#120e18" stroke-width="3"/><path d="M62 118h76" stroke="#ffd900" stroke-width="6"/>
<g class="limb"><path d="M62 98l-26 26 14 18 28-18z" fill="url(#lb-v)" ${OUT}/>
<rect x="8" y="100" width="48" height="26" rx="8" fill="url(#lb-m)" ${OUT}/><path d="M8 108h36M8 118h36" stroke="#2a6a10" stroke-width="3"/>
<path d="M0 104h10v18H0z" fill="#8a94a8" ${OUT}/><path d="M-4 98l8 6M-4 128l8-6" stroke="#fff" stroke-width="3" opacity=".6"/></g>
<rect x="46" y="124" width="40" height="30" rx="6" fill="url(#lb-m)" ${OUT}/><path d="M56 130h20M56 138h20" stroke="#2a6a10" stroke-width="3"/><circle cx="76" cy="146" r="3.5" fill="#ff3b3b"/>
<path d="M130 100l18 26-18 12-8-14z" fill="url(#lb-v)" ${OUT}/><circle cx="132" cy="140" r="9" fill="#ffc8a0" ${OUT}/>
<circle cx="100" cy="64" r="36" fill="url(#lb-s)" ${OUT}/>
<path d="M66 52c4-26 64-26 68 0-14-8-54-8-68 0z" fill="#d8d0c0" ${OUT}/>
<g ${OUT}><rect x="52" y="48" width="18" height="34" rx="8" fill="#ff3b3b"/><rect x="130" y="48" width="18" height="34" rx="8" fill="#ff3b3b"/><path d="M60 50c12-26 68-26 80 0" fill="none" stroke="#2a2a3a" stroke-width="7"/></g>
<path d="M84 56l12 6M116 56l-12 6" stroke="#120e18" stroke-width="6" stroke-linecap="round"/>
<g class="eye"><circle cx="86" cy="66" r="6" fill="#fff" ${OUT}/><circle cx="114" cy="66" r="6" fill="#fff" ${OUT}/><circle cx="88" cy="67" r="2.5" fill="#120e18"/><circle cx="112" cy="67" r="2.5" fill="#120e18"/></g>
<path d="M78 82c8 4 36 4 44 0l-4 14c-12 4-24 4-36 0z" fill="#d8d0c0" ${OUT}/>
<path d="M88 96h24v8c-8 4-16 4-24 0z" fill="#120e18" ${OUT}/>`;

/** The Gym Bro: a tank top about to burst, a thick neck and a very small head, a shaker in one fist and a dumbbell in the other, a towel on the shoulder and one sock pulled up. */
const gymBro = `
<defs>${rg('gb-s', '#ffc090', '#c8704a')}${rg('gb-t', '#6ae8ff', '#1a88c8')}${rg('gb-h', '#4a3018', '#1a1008')}</defs>
${shadow}
<path d="M64 176l-2 12h30l2-12zM108 176l2 12h30l-2-12z" fill="#f6f0e4" ${OUT}/><path d="M66 176h26M110 176h26" stroke="#ff3d9a" stroke-width="4"/>
<path d="M72 138h22v40H72zM106 138h22v40h-22z" fill="url(#gb-s)" ${OUT}/>
<path d="M66 128h68l-2 22H68z" fill="#2a2a3a" ${OUT}/><path d="M66 134h68" stroke="#ff3d9a" stroke-width="4"/>
<path d="M62 60h76l14 36-8 44H56l-8-44z" fill="url(#gb-s)" ${OUT}/>
<path d="M70 62l30 36 30-36 4 74H66z" fill="url(#gb-t)" ${OUT}/><path d="M92 62l8 12 8-12" fill="url(#gb-s)" ${OUT}/>
<path d="M96 110h8v8h-8z" fill="#fff" opacity=".5"/><path d="M80 112c6 4 14 4 20 0M100 112c6 4 14 4 20 0" stroke="#1a88c8" stroke-width="3" fill="none" opacity=".6"/>
<circle cx="40" cy="92" r="24" fill="url(#gb-s)" ${OUT}/><circle cx="160" cy="92" r="24" fill="url(#gb-s)" ${OUT}/>
<g class="limb"><path d="M32 106l-8 34h28l-6-30z" fill="url(#gb-s)" ${OUT}/><g transform="rotate(-10 38 150)"><rect x="12" y="144" width="52" height="10" rx="4" fill="#8a94a8" ${OUT}/><rect x="10" y="132" width="12" height="34" rx="4" fill="#2a2a3a" ${OUT}/><rect x="54" y="132" width="12" height="34" rx="4" fill="#2a2a3a" ${OUT}/></g></g>
<g class="limb"><path d="M168 106l8 34h-26l6-30z" fill="url(#gb-s)" ${OUT}/><rect x="152" y="130" width="26" height="42" rx="8" fill="#ff3d9a" ${OUT}/><rect x="152" y="130" width="26" height="9" rx="3" fill="#fff" ${OUT}/><path d="M158 150h14M158 158h8" stroke="#fff" stroke-width="3"/></g>
<path d="M52 52c4-8 20-10 26-4l-4 22c-12 0-20-6-22-18z" fill="#fff" ${OUT}/>
<rect x="82" y="46" width="36" height="22" fill="url(#gb-s)" ${OUT}/>
<circle cx="100" cy="36" r="24" fill="url(#gb-s)" ${OUT}/>
<path d="M76 30c0-18 48-18 48 0-10-6-38-6-48 0z" fill="url(#gb-h)" ${OUT}/>
<g class="eye"><circle cx="91" cy="38" r="4.5" fill="#fff" ${OUT}/><circle cx="109" cy="38" r="4.5" fill="#fff" ${OUT}/><circle cx="92" cy="39" r="2" fill="#120e18"/><circle cx="108" cy="39" r="2" fill="#120e18"/></g>
<path d="M84 31l12 4M116 31l-12 4" stroke="#120e18" stroke-width="4" stroke-linecap="round"/>
<path d="M92 49c5 4 11 4 16 0" stroke="#120e18" stroke-width="3" fill="#fff" stroke-linecap="round"/>
<path d="M84 142h32" stroke="#fff" stroke-width="3" opacity="0"/>`;

export const CREATURES: Record<string, string> = {
  debugEnemy,
  leaver,
  workWife,
  exaggeratedGirl,
  powerSocket,
  snitch,
  snitchAngry,
  seniorBoomer,
  toxicCoworker,
  teamLeader,
  goblinConsultant,
  securityMonitor,
  securityMonitorAngry,
  slavesCeo,
  slavesCeoAngry,
  mascot,
  mascotAngry,
  hrBitch,
  guyAsleep,
  newHire,
  bossSon,
  sickCoworker,
  facilitiesManager,
  meticulousColleague,
  dave,
  printer,
  theNerd,
  happinessOfficer,
  officeChair,
  hrOrientationVideo,
  hrOrientationVideoAngry,
  changeManager,
  changeManagerAngry,
  overthinker,
  wellnessCoach,
  beanCounter,
  complianceOfficer,
  complianceOfficerAngry,
  veteran,
  supervisor,
  nightJanitor,
  micromanager,
  goodCopBadCop,
  tourist,
  touristAngry,
  conveyorSis,
  patrolbot,
  patrolbotAngry,
  theBoard,
  theBoardTwo,
  theBoardOne,
  algorithm,
  algorithmAngry,
  punchClock,
  smokeDetector,
  microwave,
  witheredFicus,
  selfCheckout,
  offLeashDog,
  offLeashDogDistracted,
  grillDad,
  mondayOne,
  mondayTwo,
  mondayThree,
  flatPackWardrobe,
  motherInLaw,
  motherInLawAngry,
  ribbonMayor,
  ribbonMayorAngry,
  condoPresident,
  weddingDj,
  weddingDjAngry,
  theCouch,
  brunchInfluencer,
  leafBlowerNeighbour,
  gymBro,
  factorySiren,
  sushiChef,
  graveyardIntern,
  rateLimiter,
  lineLead,
  vipClient,
  helpdeskChatbot,
  contractLawyer,
  outgoingVp,
  timeClock,
  waterCooler,
  warrior,
  mage,
  necromancer,
  rogue,
  ...heroMoods({ warrior, mage, necromancer, rogue }),
};

/** Riso-pixel sprite of a creature (see riso.ts). */
export function creature(id: string, cls = ''): string {
  return sprite(id, cls);
}
