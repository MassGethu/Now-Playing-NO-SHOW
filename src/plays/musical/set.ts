/**
 * The Musical's set: authored, constant SVG (viewBox 0 0 640 360).
 * Animatable pieces carry data-part; ghosts are dropped into data-slot groups.
 * Animated parts never carry their own transform attribute (the animation owns
 * it); they are positioned by a parent <g transform>.
 */
const FILL_BOX = 'transform-box:fill-box;';

export const MUSICAL_SET = `
<defs>
  <linearGradient id="mus-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0a0507"/>
    <stop offset="1" stop-color="#1e1015"/>
  </linearGradient>
  <linearGradient id="mus-velvet" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#4a1018"/>
    <stop offset="0.5" stop-color="#7a1f27"/>
    <stop offset="1" stop-color="#4a1018"/>
  </linearGradient>
</defs>

<rect width="640" height="360" fill="url(#mus-sky)"/>
<g opacity="0.7" fill="#f1e6d6">
  <circle cx="80" cy="60" r="1.6"/><circle cx="150" cy="40" r="1.2"/><circle cx="210" cy="80" r="1.4"/>
  <circle cx="380" cy="50" r="1.2"/><circle cx="560" cy="90" r="1.6"/><circle cx="600" cy="40" r="1.1"/>
</g>

<g transform="translate(470 60)">
  <g data-part="moon" style="opacity:0;${FILL_BOX}transform-origin:50% 0">
    <line x1="0" y1="-80" x2="0" y2="-30" stroke="#b9ab9a" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="30" fill="#ffd9a0"/>
    <circle cx="-9" cy="-6" r="5" fill="#12090c" fill-opacity="0.14"/><circle cx="10" cy="8" r="7" fill="#12090c" fill-opacity="0.14"/>
    <path d="M0 30 q-4 6 0 10 q4 4 0 10" fill="none" stroke="#b9ab9a" stroke-width="1.5"/>
  </g>
</g>
<g transform="translate(470 60)">
  <g data-part="plate" style="opacity:0;${FILL_BOX}transform-origin:center">
    <ellipse cx="0" cy="0" rx="32" ry="30" fill="#f1e6d6"/>
    <ellipse cx="0" cy="0" rx="22" ry="20" fill="none" stroke="#b9ab9a" stroke-width="2"/>
  </g>
</g>

<rect x="0" y="248" width="640" height="112" fill="#3a2018"/>
<g stroke="#12090c" stroke-opacity="0.5">
  <line x1="0" y1="270" x2="640" y2="270"/><line x1="0" y1="292" x2="640" y2="292"/>
</g>

<g data-part="spotlight" style="${FILL_BOX}transform-origin:50% 0;opacity:0.85">
  <polygon points="300,0 340,0 400,252 240,252" fill="#ffd9a0" fill-opacity="0.16"/>
  <ellipse cx="320" cy="252" rx="80" ry="10" fill="#ffd9a0" fill-opacity="0.22"/>
</g>

<g transform="translate(200 180)">
  <g data-part="stand">
    <line x1="10" y1="10" x2="10" y2="70" stroke="#b9ab9a" stroke-width="3"/>
    <line x1="-4" y1="70" x2="24" y2="70" stroke="#b9ab9a" stroke-width="3"/>
  </g>
</g>
<g transform="translate(196 168)">
  <g data-part="sheet" style="${FILL_BOX}transform-origin:center">
    <rect x="0" y="0" width="28" height="22" rx="2" fill="#f1e6d6"/>
    <path d="M4 6 H24 M4 11 H24 M4 16 H24" stroke="#12090c" stroke-width="1"/>
    <circle cx="9" cy="11" r="2" fill="#12090c"/><circle cx="18" cy="16" r="2" fill="#12090c"/>
  </g>
</g>

<g transform="translate(130 148) scale(0.85)"><g data-slot="chorusLeft"></g></g>
<g transform="translate(424 148) scale(0.85)"><g data-slot="chorusRight"></g></g>
<g transform="translate(265 118) scale(1.1)"><g data-slot="lead"></g></g>

<g transform="translate(300 160)">
  <g data-part="moth" style="opacity:0;${FILL_BOX}transform-origin:center">
    <path d="M0 0 q-10 -10 -14 0 q4 8 14 0 q10 -10 14 0 q-4 8 -14 0z" fill="#b9ab9a"/>
  </g>
</g>

<g transform="translate(330 -60)">
  <g data-part="sandbag" style="${FILL_BOX}transform-origin:50% 0">
    <line x1="0" y1="-200" x2="0" y2="0" stroke="#b9ab9a" stroke-width="1.5"/>
    <path d="M-16 0 h32 l6 34 h-44z" fill="#5c3424"/>
    <text x="0" y="24" text-anchor="middle" font-size="11" font-family="Georgia, serif" fill="#f1e6d6">SAND</text>
  </g>
</g>

<g transform="translate(-90 186)">
  <g data-part="stagehand">
    <circle cx="20" cy="10" r="10" fill="#f1e6d6"/>
    <circle cx="16" cy="9" r="2.5" fill="#12090c"/><circle cx="24" cy="9" r="2.5" fill="#12090c"/>
    <path d="M20 20 V44 M8 28 H32 M12 34 H28 M20 44 L10 64 M20 44 L30 64" stroke="#f1e6d6" stroke-width="3" fill="none" stroke-linecap="round"/>
    <line x1="34" y1="18" x2="46" y2="64" stroke="#5c3424" stroke-width="3"/>
    <path d="M40 60 l14 0 l-4 6 l-6 0z" fill="#b9ab9a"/>
  </g>
</g>

<rect x="0" y="300" width="640" height="60" fill="#12090c"/>
<rect x="0" y="298" width="640" height="4" fill="#5c3424"/>
<g transform="translate(62 318)">
  <g data-part="trapdoor" style="${FILL_BOX}transform-origin:0 50%">
    <rect x="0" y="0" width="56" height="8" fill="#5c3424" stroke="#12090c"/>
  </g>
</g>
<g transform="translate(66 262) scale(0.48)"><g data-slot="conductor"></g></g>
<g transform="translate(124 272)">
  <g data-part="notes" style="opacity:0;${FILL_BOX}transform-origin:0 100%">
    <path d="M0 0 v-16 l8 -3 v16" stroke="#9dff7a" stroke-width="2" fill="none"/>
    <circle cx="-2" cy="0" r="3" fill="#9dff7a"/><circle cx="6" cy="-3" r="3" fill="#9dff7a"/>
    <path d="M22 -14 v-12" stroke="#9dff7a" stroke-width="2"/><circle cx="20" cy="-14" r="3" fill="#9dff7a"/>
  </g>
</g>

<g transform="translate(250 380)"><circle data-part="tomato-1" r="9" fill="#ff5c61" style="opacity:0"/></g>
<g transform="translate(330 390)"><circle data-part="tomato-2" r="8" fill="#ff5c61" style="opacity:0"/></g>
<g transform="translate(410 385)"><circle data-part="tomato-3" r="10" fill="#ff5c61" style="opacity:0"/></g>

<g transform="translate(240 -20)"><g data-part="rose-1" style="opacity:0;${FILL_BOX}transform-origin:center"><path d="M0 0 l0 22" stroke="#4f8a3c" stroke-width="2"/><circle r="6" fill="#ff5c61"/></g></g>
<g transform="translate(320 -30)"><g data-part="rose-2" style="opacity:0;${FILL_BOX}transform-origin:center"><path d="M0 0 l0 22" stroke="#4f8a3c" stroke-width="2"/><circle r="6" fill="#ff5c61"/></g></g>
<g transform="translate(400 -25)"><g data-part="rose-3" style="opacity:0;${FILL_BOX}transform-origin:center"><path d="M0 0 l0 22" stroke="#b9ab9a" stroke-width="2"/><path d="M-4 -8 v10 M0 -8 v10 M4 -8 v10" stroke="#b9ab9a" stroke-width="2"/></g></g>

<g transform="translate(200 60)">
  <g data-part="strike-sign" style="opacity:0;${FILL_BOX}transform-origin:50% 100%">
    <rect x="0" y="0" width="240" height="40" rx="3" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <text x="120" y="26" text-anchor="middle" font-size="17" font-weight="700" font-family="Georgia, serif" fill="#12090c">UNDERPAID. OVERHAUNTED.</text>
  </g>
</g>

<rect x="0" y="0" width="640" height="26" fill="#4a1018"/>
<path d="M0 26 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0" fill="#7a1f27"/>
<g data-part="curtain-left" style="${FILL_BOX}transform-origin:0 50%">
  <rect x="0" y="0" width="60" height="300" fill="url(#mus-velvet)"/>
</g>
<g data-part="curtain-right" style="${FILL_BOX}transform-origin:100% 50%">
  <rect x="580" y="0" width="60" height="300" fill="url(#mus-velvet)"/>
</g>
`;
