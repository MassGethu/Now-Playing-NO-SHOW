const centered = 'transform-box:fill-box;transform-origin:center';
const bottom = 'transform-box:fill-box;transform-origin:50% 100%';
const hidden = `opacity:0;${centered}`;

/** A painted television kitchen on a velvet stage. Everything edible is a prop. */
export const COOKING_SET = `
<defs>
  <radialGradient id="ck-backdrop" cx="50%" cy="61%" r="68%">
    <stop stop-color="#5c3424"/><stop offset="0.61" stop-color="#1e1015"/><stop offset="1" stop-color="#0a0507"/>
  </radialGradient>
  <linearGradient id="ck-velvet">
    <stop stop-color="#4a1018"/><stop offset="0.38" stop-color="#7a1f27"/><stop offset="0.64" stop-color="#4a1018"/><stop offset="1" stop-color="#7a1f27"/>
  </linearGradient>
  <linearGradient id="ck-counter" x2="0" y2="100%">
    <stop stop-color="#7a1f27"/><stop offset="1" stop-color="#4a1018"/>
  </linearGradient>
  <radialGradient id="ck-oven-glow">
    <stop stop-color="#ffd9a0"/><stop offset="0.47" stop-color="#ff5c61"/><stop offset="1" stop-color="#4a1018"/>
  </radialGradient>
  <radialGradient id="ck-footlight">
    <stop stop-color="#ffd9a0" stop-opacity="0.36"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/>
  </radialGradient>
  <pattern id="ck-tile" width="26" height="26" patternUnits="userSpaceOnUse">
    <rect width="26" height="26" fill="#3a2018"/>
    <path d="M0 0h26v26" fill="none" stroke="#b9ab9a" stroke-opacity="0.3"/>
    <path d="M13 9l4 4-4 4-4-4z" fill="#b9ab9a" opacity="0.24"/>
  </pattern>
  <pattern id="ck-cloth" width="27" height="27" patternUnits="userSpaceOnUse">
    <rect width="27" height="27" fill="#4a1018"/>
    <path d="M0 0h14v27H0zM0 0h27v14H0z" fill="#f1e6d6" opacity="0.14"/>
  </pattern>
  <g id="ck-television-toque">
    <path d="M-20 10Q-33 7-29-5Q-26-16-15-13Q-10-28 0-23Q10-28 15-13Q26-16 29-5Q33 7 20 10L19 18H-19Z"
      fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <path d="M-19 13H19M-13 8v-9M0 8v-14M13 8v-9" fill="none" stroke="#b9ab9a" stroke-width="1.5" stroke-linecap="round"/>
  </g>
</defs>

<!-- Canvas, painted floorboards, and two riveted studio flats. -->
<rect width="640" height="360" fill="url(#ck-backdrop)"/>
<path d="M54 286V111Q54 76 85 76H555Q586 76 586 111V286Z" fill="#1e1015" stroke="#5c3424" stroke-width="2"/>
<rect x="61" y="108" width="518" height="170" rx="4" fill="url(#ck-tile)"/>
<path d="M55 263h530v27H55z" fill="#3a2018" stroke="#12090c" stroke-width="2"/>
<path d="M0 276H640V360H0Z" fill="#3a2018"/>
<path d="M0 299h640M0 324h640M0 347h640M174 276 106 360M247 276 221 360M393 276 419 360M466 276 534 360" fill="none" stroke="#12090c" stroke-opacity="0.6" stroke-width="2"/>
<ellipse cx="314" cy="301" rx="254" ry="39" fill="url(#ck-footlight)"/>
<g data-part="show-light" style="${centered};opacity:0.58">
  <path d="M293 18h51l124 284H160z" fill="#ffd9a0" opacity="0.14"/>
  <ellipse cx="310" cy="290" rx="167" ry="29" fill="url(#ck-footlight)" opacity="0.35"/>
</g>

<!-- The title board, countdown and ceiling alarm all belong to the set. -->
<g transform="translate(320 70)" text-anchor="middle" font-family="Georgia, serif">
  <path d="M-115-27H115v45l-16 12H-99l-16-12z" fill="#12090c" stroke="#ffd9a0" stroke-width="1.6"/>
  <path d="M-106-20H106v35l-10 7H-96l-10-7z" fill="none" stroke="#ffd9a0" stroke-opacity="0.5"/>
  <path d="M-100-12l4-4 4 4-4 4zM92-12l4-4 4 4-4 4z" fill="#ff5c61"/>
  <text y="6" fill="#f1e6d6" font-size="16" letter-spacing="1.1" font-weight="bold">HAUNTED KITCHEN</text>
  <text y="19" fill="#ffd9a0" font-size="7.5" letter-spacing="1.9">STUDIO B · LIVE</text>
</g>
<g transform="translate(486 66)">
  <path d="M-27-5V-31M27-5V-31" stroke="#b9ab9a" stroke-opacity="0.7"/>
  <rect x="-49" y="-8" width="98" height="30" rx="4" fill="#1e1015" stroke="#b9ab9a" stroke-width="2"/>
  <rect x="-43" y="-2" width="86" height="18" rx="2" fill="#12090c"/>
  <text y="11" text-anchor="middle" fill="#b9ab9a" font-family="monospace" font-size="12" letter-spacing="2">APPLAUSE</text>
  <g data-part="applesauce-sign" style="${hidden}">
    <rect x="-44" y="-3" width="88" height="20" rx="2" fill="#ffd9a0"/>
    <text y="11" text-anchor="middle" fill="#12090c" font-family="monospace" font-size="12" font-weight="bold">APPLESAUCE</text>
  </g>
</g>
<g transform="translate(148 39)">
  <path d="M-17 0h34l-3 8h-28z" fill="#b9ab9a" stroke="#12090c" stroke-width="1.5"/>
  <path d="M-8 3h16" stroke="#12090c" stroke-width="1.5"/>
  <circle cx="0" cy="7" r="2" fill="#ff5c61"/>
  <g data-part="alarm-light" style="${hidden}">
    <circle cx="0" cy="7" r="5" fill="#ff5c61"/>
    <path d="M-8 12l-6 7m22-7 6 7M0 15v9" fill="none" stroke="#ff5c61" stroke-width="2" stroke-linecap="round"/>
  </g>
</g>
<g transform="translate(122 96)">
  <rect x="-47" y="-16" width="94" height="61" rx="9" fill="#4a1018" stroke="#b9ab9a" stroke-width="2"/>
  <text x="0" y="-3" text-anchor="middle" fill="#f1e6d6" font-family="monospace" font-size="8" letter-spacing="2">OVEN TIMER</text>
  <rect x="-40" y="3" width="80" height="28" rx="3" fill="#12090c"/>
  <text x="0" y="23" text-anchor="middle" fill="#ffd9a0" font-family="monospace" font-size="22" font-weight="bold">00:00</text>
  <path d="M-14 38h28" stroke="#b9ab9a" stroke-width="2" stroke-linecap="round"/>
  <g data-part="timer-error" style="${hidden}">
    <rect x="-40" y="3" width="80" height="28" rx="3" fill="#12090c"/>
    <text x="0" y="17" text-anchor="middle" fill="#ff5c61" font-family="monospace" font-size="15" font-weight="bold">ERROR</text>
    <text x="0" y="27" text-anchor="middle" fill="#f1e6d6" font-family="monospace" font-size="9" font-weight="bold">404°</text>
  </g>
  <g data-part="timer-done" style="${hidden}">
    <rect x="-40" y="3" width="80" height="28" rx="3" fill="#12090c"/>
    <text x="0" y="23" text-anchor="middle" fill="#9dff7a" font-family="monospace" font-size="18" font-weight="bold">DING</text>
  </g>
</g>

<!-- The costumes and practical props sit at three depths. -->
<g transform="translate(80 145) scale(0.70)"><g data-slot="assistant"></g></g>
<g transform="translate(182 157) scale(0.67)"><g data-slot="souschef"></g></g>
<g transform="translate(263 117)">
  <g data-part="chef-costume" style="${bottom}">
    <g transform="scale(0.96)"><g data-slot="chef"></g></g>
    <g transform="translate(48 7)">
      <g data-part="toque-on-chef">
        <use href="#ck-television-toque"/>
      </g>
    </g>
  </g>
</g>
<g transform="translate(467 150) scale(0.76)"><g data-slot="taster"></g></g>
<g transform="translate(311 124)">
  <g data-part="toque" style="${hidden}"><use href="#ck-television-toque"/></g>
</g>

<!-- Oven body, inner lamp and hinged glass. -->
<g transform="translate(66 216)">
  <ellipse cx="55" cy="82" rx="60" ry="8" fill="#12090c" opacity="0.7"/>
  <rect x="5" y="0" width="107" height="77" rx="5" fill="#5c3424" stroke="#12090c" stroke-width="2"/>
  <path d="M15 75v6h8v-6m76 0v6h8v-6" stroke="#12090c" stroke-width="4"/>
  <rect x="8" y="3" width="101" height="17" rx="2" fill="#1e1015"/>
  <circle cx="21" cy="11" r="4" fill="#ff5c61"/>
  <path d="M38 8v6m12-6v6m12-6v6" stroke="#b9ab9a" stroke-width="2" stroke-linecap="round"/>
  <rect x="13" y="23" width="91" height="45" rx="3" fill="#12090c" stroke="#b9ab9a"/>
  <path d="M19 53h79m-79 6h79" stroke="#b9ab9a" stroke-opacity="0.5"/>
  <rect data-part="oven-interior" style="opacity:0" x="15" y="25" width="87" height="41" rx="2" fill="url(#ck-oven-glow)"/>
  <g data-part="oven-door" style="${bottom}">
    <rect x="12" y="21" width="93" height="49" rx="3" fill="#1e1015" fill-opacity="0.42" stroke="#b9ab9a" stroke-width="2"/>
    <path d="M20 31h76" stroke="#f1e6d6" stroke-width="3" stroke-linecap="round"/>
    <path d="M28 60l22-20m-10 24 16-14" stroke="#f1e6d6" stroke-opacity="0.38" stroke-width="2" stroke-linecap="round"/>
  </g>
</g>

<!-- The prep counter, stand mixer and ingredient labels face the audience. -->
<g transform="translate(180 226)">
  <ellipse cx="125" cy="71" rx="130" ry="12" fill="#12090c" opacity="0.6"/>
  <path d="M6 7h255v61H6z" fill="url(#ck-counter)" stroke="#12090c" stroke-width="2"/>
  <path d="M18 19h71v38H18zm84 0h69v38h-69zm82 0h65v38h-65z" fill="none" stroke="#ffd9a0" stroke-opacity="0.45"/>
  <path d="M26 26h55v24H26zm166 0h49v24h-49z" fill="#1e1015" opacity="0.53"/>
  <path d="M-3 0h268v9H-3z" fill="#ffd9a0" stroke="#12090c" stroke-width="2"/>
  <rect x="101" y="28" width="71" height="16" rx="1" fill="#1e1015"/>
  <text x="136.5" y="39" text-anchor="middle" font-family="monospace" fill="#f1e6d6" font-size="9" font-weight="bold" letter-spacing="1.5">PREP</text>
</g>
<g transform="translate(360 221)">
  <path d="M-16 0h32v5h-32zM9 0v-40h8V0" fill="#7a1f27" stroke="#12090c" stroke-width="2"/>
  <g data-part="mixer-head" style="${centered}">
    <path d="M-16-43h29q8 0 8 10h-38q-4-4 1-10z" fill="#ff5c61" stroke="#12090c" stroke-width="1.5"/>
    <path d="M-11-33v15m0 0c-12-13-10-16 0-11 10-5 12-2 0 11z" fill="none" stroke="#f1e6d6" stroke-width="1.4"/>
  </g>
</g>
<g transform="translate(203 202)" text-anchor="middle" font-size="10" font-family="monospace" font-weight="bold">
  <g>
    <rect x="-18" y="-5" width="36" height="29" rx="4" fill="#5c3424" stroke="#b9ab9a"/>
    <path d="M-16-6h32v5h-32z" fill="#ffd9a0"/>
    <rect x="-16" y="5" width="32" height="13" fill="#12090c"/>
    <text y="15" fill="#f1e6d6">&lt;div&gt;</text>
  </g>
  <g transform="translate(36 2)">
    <rect x="-14" y="-5" width="28" height="27" rx="4" fill="#4f8a3c" stroke="#b9ab9a"/>
    <path d="M-12-6h24v5h-24z" fill="#ffd9a0"/>
    <rect x="-12" y="3" width="24" height="13" fill="#12090c"/>
    <text y="13" fill="#f1e6d6">&lt;p&gt;</text>
  </g>
  <g transform="translate(190 0)">
    <rect x="-27" y="-5" width="54" height="29" rx="4" fill="#5c3424" stroke="#b9ab9a"/>
    <path d="M-25-6h50v5h-50z" fill="#ffd9a0"/>
    <rect x="-24" y="5" width="48" height="13" fill="#12090c"/>
    <text y="15" fill="#f1e6d6">&lt;a href&gt;</text>
  </g>
  <g transform="translate(231 7)">
    <rect x="-13" y="-3" width="29" height="20" rx="3" fill="#7a1f27" stroke="#b9ab9a"/>
    <path d="M-12-5h27v5h-27z" fill="#ffd9a0"/>
    <rect x="-12" y="2" width="27" height="12" fill="#12090c"/>
    <text x="1" y="12" fill="#f1e6d6">&lt;/&gt;</text>
  </g>
</g>
<g transform="translate(276 217)">
  <g data-part="mixing-bowl" style="${centered}">
    <path d="M-25-7Q-20 11 0 11Q20 11 25-7Z" fill="#7a1f27" stroke="#12090c" stroke-width="2"/>
    <ellipse cy="-7" rx="25" ry="5" fill="#12090c" stroke="#ffd9a0" stroke-width="2"/>
    <path d="M-13 3Q0 10 13 3" fill="none" stroke="#ffd9a0" stroke-opacity="0.8"/>
  </g>
</g>
<g transform="translate(432 162) rotate(11)">
  <path d="M-15-17h30v34h-30z" fill="#f1e6d6" stroke="#12090c" stroke-width="1.5"/>
  <text x="0" y="-6" text-anchor="middle" font-family="monospace" font-size="6" font-weight="bold" fill="#12090c">RECIPE</text>
  <path d="M-10-2H10" stroke="#5c3424" stroke-width="1"/>
</g>

<!-- Tasting desk and a movable plate with an unusually empty page. -->
<g transform="translate(496 234)">
  <ellipse cx="14" cy="63" rx="70" ry="8" fill="#12090c" opacity="0.58"/>
  <path d="M-40 9h109v49h-109z" fill="#3a2018" stroke="#12090c" stroke-width="3"/>
  <path d="M-45 4H73v49l-15-4-14 5-16-5-15 4-13-4-17 5-13-5-15 4z" fill="url(#ck-cloth)" stroke="#12090c" stroke-width="2"/>
  <path d="M-50 0H77v8H-50z" fill="#ffd9a0" stroke="#12090c" stroke-width="2"/>
  <rect x="-39" y="23" width="103" height="20" rx="2" fill="#12090c"/>
  <text x="12.5" y="36" text-anchor="middle" font-family="Georgia, serif" font-size="9.5" fill="#f1e6d6" font-weight="bold" letter-spacing="1">TASTING PANEL</text>
</g>
<g transform="translate(518 228)">
  <g data-part="plated-page" style="${hidden}">
    <ellipse rx="31" ry="8" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <path d="M-14-25L12-27 19-3-10 1Z" fill="#ffd9a0" stroke="#12090c" stroke-width="1.7"/>
    <path d="M-10-22l19-2 5 17-21 3z" fill="#f1e6d6"/>
  </g>
  <g data-part="cloche" style="${hidden}">
    <path d="M-27-3Q-26-24 0-24Q26-24 27-3Z" fill="#b9ab9a" stroke="#12090c" stroke-width="2"/>
    <path d="M-16-9q2-8 12-10M-30-3h60" fill="none" stroke="#f1e6d6" stroke-width="2" stroke-linecap="round"/>
    <circle cy="-25" r="3.5" fill="#ffd9a0" stroke="#12090c" stroke-width="1.5"/>
  </g>
</g>

<!-- Follow-through pieces stay in shot for the final still. -->
<g transform="translate(273 208)">
  <g data-part="nested-divs" style="opacity:0;${bottom}">
    <g fill="#1e1015" stroke-width="1.8">
      <path d="M-24-27l10-39 56 14-10 39z" stroke="#ffd9a0"/>
      <path d="M-32-50l16-36 68 29-16 35z" fill="none" stroke="#ff5c61"/>
      <path d="M-17-38l59 3-2 33-59-5z" stroke="#f1e6d6"/>
      <path d="M-16-20h51V0h-51z" stroke="#9dff7a"/>
    </g>
    <text x="9" y="-6" text-anchor="middle" font-family="monospace" font-size="13" font-weight="bold" fill="#f1e6d6">&lt;div&gt;</text>
  </g>
</g>
<g transform="translate(336 235)">
  <g data-part="applesauce-splat" style="${hidden}" fill="#ffd9a0">
    <path d="M-32 5c-4-9 3-13 12-11-3-11 8-12 17-6 8-13 18-9 19 0 14-4 26 4 18 11-8 6-21 1-20 9 1 8-10 12-13 2-2-6-10 2-16 4-9 3-8-4-13-4z"/>
    <circle cx="-40" cy="-4" r="4"/><circle cx="31" cy="-14" r="3"/><circle cx="45" cy="1" r="2.5"/>
    <path d="M-4 1q6-5 13-2" fill="none" stroke="#f1e6d6" stroke-width="2" stroke-linecap="round"/>
  </g>
</g>
<g transform="translate(312 199)">
  <g data-part="link-loop" style="${hidden}">
    <circle r="27" fill="none" stroke="#9dff7a" stroke-width="2.5" stroke-dasharray="5 5"/>
    <path d="M23-24v13L11-14" fill="none" stroke="#9dff7a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-5-28l-8 4 1 11 8 8 10-1 7-9-4-12z" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <path d="M-7-19h6m2 0h5" stroke="#4f8a3c" stroke-width="2" stroke-linecap="round"/>
  </g>
</g>
<g transform="translate(306 214)">
  <g data-part="baking-tin" style="${hidden}">
    <path d="M-29-2h58l-5 13h-48z" fill="#b9ab9a" stroke="#12090c" stroke-width="2"/>
    <path d="M-16-7h32l7 5h-46z" fill="#ffd9a0" stroke="#12090c" stroke-width="1.5"/>
  </g>
</g>
<g transform="translate(119 238)">
  <g data-part="smoke-letters" style="${hidden}">
    <path d="M-79 11c-6-17 4-26 17-26-1-16 19-22 36-19C-13-53 9-48 20-36c20-8 36 1 34 15C76-18 81 2 63 11 56 21 38 22 26 16 9 29-17 24-29 16c-21 11-41 6-50-5z"
      fill="#b9ab9a" stroke="#f1e6d6" stroke-width="2"/>
    <text x="-2" y="9" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="32" letter-spacing="3" fill="#12090c">404</text>
    <path d="M-56 27q6-6 12 0m13 10q4-4 8 0" fill="none" stroke="#b9ab9a" stroke-width="4" stroke-linecap="round"/>
  </g>
</g>
<g transform="translate(114 208)">
  <g data-part="oven-mitts" style="${hidden}" fill="#ff5c61" stroke="#12090c" stroke-width="1.6">
    <path d="M-18 5q-9-5-10-17l-2-10q0-7 6-8t8 6l2 5q5-5 8 0t-1 11l-2 13z"/>
    <path d="M18 5q9-5 10-17l2-10q0-7-6-8t-8 6l-2 5q-5-5-8 0t1 11l2 13z"/>
    <path d="M-19 0h10M9 0h10" fill="none" stroke="#ffd9a0" stroke-width="2"/>
  </g>
</g>
<g transform="translate(434 207)">
  <g data-part="closing-tag" style="${hidden}">
    <text x="0" y="0" text-anchor="middle" font-family="monospace" font-size="20" font-weight="bold" fill="#9dff7a" stroke="#12090c" stroke-width="3" paint-order="stroke">&lt;/&gt;</text>
  </g>
</g>

<!-- Curtain-call effects. -->
<g transform="translate(503 191)">
  <path data-part="taster-tear" style="${hidden}" d="M0-5Q9 5 0 8Q-9 5 0-5Z" fill="#9dff7a" stroke="#12090c" stroke-width="1.1"/>
</g>
<g transform="translate(318 57)">
  <g data-part="bracket-confetti" style="${hidden}" font-family="monospace" font-size="20" font-weight="bold">
    <text x="-172" y="-1" rotate="-28" fill="#ffd9a0">&lt;</text>
    <text x="-130" y="41" rotate="14" fill="#9dff7a">&gt;</text>
    <text x="-86" y="3" rotate="-31" fill="#ff5c61">&gt;</text>
    <text x="-45" y="34" rotate="21" fill="#ffd9a0">&lt;</text>
    <text x="-6" y="-2" rotate="9" fill="#f1e6d6">&gt;</text>
    <text x="45" y="33" rotate="19" fill="#9dff7a">&gt;</text>
    <text x="83" y="3" rotate="31" fill="#ff5c61">&lt;</text>
    <text x="126" y="20" rotate="-12" fill="#f1e6d6">&gt;</text>
    <text x="170" y="43" rotate="-23" fill="#ffd9a0">&lt;</text>
  </g>
</g>
<g transform="translate(313 92)">
  <g data-part="strike-board" style="opacity:0;${bottom}">
    <path d="M-134-13v-31m268 31v-31" stroke="#b9ab9a" stroke-width="2"/>
    <rect x="-153" y="-13" width="306" height="42" rx="2" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <text y="12" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#12090c">UNDERPAID. OVERHAUNTED. UNDERBAKED.</text>
  </g>
</g>
<rect data-part="house-dim" style="opacity:0" width="640" height="360" fill="#0a0507"/>
<g transform="translate(316 267)">
  <g data-part="last-slice" style="${hidden}">
    <ellipse rx="26" ry="6" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <path d="M-15-4l9-25 13 8-3 5 7 4-2 5 7 6z" fill="#ffd9a0" stroke="#12090c" stroke-width="1.6"/>
    <path d="M-10-5l6-17 8 5-3 5 7 6z" fill="#f1e6d6"/>
    <circle cx="15" cy="-4" r="2" fill="#5c3424"/>
  </g>
</g>

<!-- Velvet wings and footlights frame the painted studio. -->
<path d="M0 0h640v22q-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0z"
  fill="#4a1018" stroke="#7a1f27" stroke-width="2"/>
<path d="M0 0H77Q62 87 43 153q7 83 19 151H0zM640 0H563q15 87 34 153-7 83-19 151h62z" fill="url(#ck-velvet)"/>
<path d="M14 3q6 88 23 149m-6-150q9 93 10 149m585-148q-6 88-23 149m6-150q-9 93-10 149" fill="none" stroke="#ff5c61" stroke-opacity="0.27" stroke-width="2"/>
<path d="M7 144l36 5-2 8-35-3m627-10-36 5 2 8 35-3" fill="#ffd9a0" opacity="0.8"/>
<path d="M0 320h640v40H0z" fill="#12090c"/>
<path d="M0 319h640" stroke="#5c3424" stroke-width="4"/>
<g fill="#ffd9a0">
  <path d="M94 325q6-6 12 0zm96 0q6-6 12 0zm123 0q6-6 12 0zm123 0q6-6 12 0zm96 0q6-6 12 0z"/>
</g>
`;
