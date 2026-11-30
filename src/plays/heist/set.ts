/**
 * Painted flats, practical props, and a few very visible stage ropes.
 * Animated pieces own only their inner transform. Their outer group positions them.
 */
const CENTER = 'transform-box:fill-box;transform-origin:center';
const HIDDEN = `opacity:0;${CENTER}`;

export const HEIST_SET = `
<defs>
  <linearGradient id="hst-wall" x2="0" y2="1">
    <stop stop-color="#0a0507"/><stop offset="1" stop-color="#1e1015"/>
  </linearGradient>
  <linearGradient id="hst-curtain" x2="1" y2="0">
    <stop stop-color="#4a1018"/><stop offset=".45" stop-color="#7a1f27"/><stop offset="1" stop-color="#4a1018"/>
  </linearGradient>
  <linearGradient id="hst-metal" x2=".7" y2="1">
    <stop stop-color="#b9ab9a"/><stop offset=".42" stop-color="#5c3424"/><stop offset="1" stop-color="#1e1015"/>
  </linearGradient>
  <radialGradient id="hst-face" cx=".33" cy=".28" r=".8">
    <stop stop-color="#5c3424"/><stop offset="1" stop-color="#12090c"/>
  </radialGradient>
  <linearGradient id="hst-beam" x2="0" y2="1">
    <stop stop-color="#ffd9a0" stop-opacity=".46"/><stop offset="1" stop-color="#ffd9a0" stop-opacity=".06"/>
  </linearGradient>
  <linearGradient id="hst-apron" x2="0" y2="1">
    <stop stop-color="#3a2018"/><stop offset="1" stop-color="#12090c"/>
  </linearGradient>
  <pattern id="hst-brick" width="46" height="24" patternUnits="userSpaceOnUse">
    <path d="M0 0H46 M0 12H46 M0 24H46 M23 0V12 M0 12V24" fill="none" stroke="#5c3424" stroke-opacity=".28"/>
  </pattern>
  <pattern id="hst-mesh" width="10" height="8" patternUnits="userSpaceOnUse">
    <path d="M0 0H10V8" fill="none" stroke="#b9ab9a" stroke-width=".8" opacity=".75"/>
  </pattern>
  <g id="hst-skull">
    <path d="M-12 1C-15-18 15-18 12 1L8 5V9H-8V5Z" fill="#f1e6d6" stroke="#12090c" stroke-width="1.6"/>
    <path d="M-9-2q3 3 6 0m6 0q3 3 6 0M-1 3h2M-5 6v3m5-3v3m5-3v3" fill="none" stroke="#12090c" stroke-width="1.8" stroke-linecap="round"/>
  </g>
  <g id="hst-wheel">
    <circle r="9" fill="#12090c" stroke="#b9ab9a" stroke-width="1.7"/>
    <path d="M-5 0H5M0-5V5" stroke="#b9ab9a" stroke-width="1.4"/>
    <circle r="2.2" fill="#ff5c61"/>
  </g>
  <g id="hst-tomato">
    <path d="M0-6C11-11 15 7 2 9C-13 11-15-9 0-6Z" fill="#ff5c61" stroke="#12090c" stroke-width="1.3"/>
    <path d="M-6-7 0-5 3-11 5-6 10-7 4-3 0-5Z" fill="#4f8a3c"/>
  </g>
</defs>

<rect width="640" height="300" fill="url(#hst-wall)"/>
<rect x="50" y="66" width="540" height="190" fill="url(#hst-brick)"/>
<path d="M51 236V65H589V236 M57 236V71H583V236 M66 236V80H574V236" fill="none" stroke="#5c3424" stroke-width="2"/>
<path d="M49 252H591L640 310H0Z" fill="#3a2018"/>
<path d="M49 252H591 M36 269H604 M20 285H620 M0 303H640 M100 253l-45 50m111-50-33 50m100-50-15 50m98-50v50m91-50 18 50m53-50 34 50m39-50 47 50" fill="none" stroke="#12090c" stroke-opacity=".65" stroke-width="2"/>
<path d="M0 301H640V360H0Z" fill="url(#hst-apron)"/>
<path d="M0 301H640 M0 311H640" stroke="#5c3424" stroke-width="2"/>
<path d="M140 264h30m85-4h40m119 8h40" stroke="#ffd9a0" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 3"/>
<g data-part="house-lights" style="opacity:0">
  <path d="M52 77H588L640 340H0Z" fill="#ffd9a0" opacity=".15"/>
  <path d="M88 42h38l88 251H0Zm187 0h42l101 262H184Zm205 0h37l118 260H393Z" fill="url(#hst-beam)" opacity=".42"/>
</g>

<g transform="translate(141 79)">
  <path d="M0 0H132V45H108V29H0Z" fill="#1e1015" stroke="#b9ab9a" stroke-opacity=".55" stroke-width="2"/>
  <rect x="104" y="26" width="30" height="39" rx="3" fill="url(#hst-brick)" stroke="#5c3424" stroke-width="2"/>
  <g data-part="duct-grille" style="transform-box:fill-box;transform-origin:100% 50%">
    <rect x="104" y="27" width="30" height="38" rx="3" fill="url(#hst-metal)" stroke="#12090c" stroke-width="2"/>
    <path d="M109 34h20m-20 5h20m-20 5h20m-20 5h20m-20 5h20m-20 5h20" stroke="#12090c" stroke-width="2"/>
  </g>
  <path d="M13 1v28m20-28v28m88 1v15m-12-21h14" fill="none" stroke="#b9ab9a" stroke-opacity=".45"/>
</g>
<g data-part="ceiling-mark" style="${HIDDEN}">
  <path d="M227 54 181 166h87L245 54Z" fill="url(#hst-beam)" opacity=".48"/>
  <ellipse cx="236" cy="55" rx="30" ry="12" fill="none" stroke="#ff5c61" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="m229 50 14 10m0-10-14 10" stroke="#ff5c61" stroke-width="2.5" stroke-linecap="round"/>
</g>

<g transform="translate(102 100)">
  <path d="M-25 2 0-22 25 2H20V38H-20V2Z" fill="#3a2018" stroke="#b9ab9a" stroke-width="2"/>
  <path d="M-27 4 0-21 27 4M-21 36H21" stroke="#ffd9a0" stroke-width="2" opacity=".65" fill="none"/>
  <rect x="-7" y="-1" width="14" height="13" rx="2" fill="#12090c"/>
  <circle cy="23" r="10" fill="#f1e6d6" stroke="#12090c" stroke-width="1.5"/>
  <g transform="translate(0 23)">
    <g data-part="clock-hand" style="transform-box:view-box;transform-origin:0 0">
      <path d="M0 0V-7M0 0l4 2" stroke="#12090c" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  </g>
  <g data-part="cuckoo" style="${HIDDEN}">
    <path d="M0 1 7-5 11 2 16-5 20 0" fill="none" stroke="#b9ab9a" stroke-width="2"/>
    <path d="M17-1q4-15 15-8l3 5 7 2-7 3q-7 9-18 5Z" fill="#ffd9a0" stroke="#12090c" stroke-width="1.6"/>
    <circle cx="31" cy="-5" r="1.6" fill="#12090c"/>
  </g>
</g>

<g transform="translate(86 215)">
  <path d="M-16-27v42h37m-30 0-6 24m32-41 7 41" fill="none" stroke="#b9ab9a" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M-18 3h38v11h-38Z" fill="#7a1f27" stroke="#12090c" stroke-width="1.6"/>
</g>
<g transform="translate(87 197)">
  <g data-part="guard" style="${CENTER}">
    <g transform="rotate(-12)"><use href="#hst-skull"/></g>
    <path d="M0 7v24m-10-17q10 7 20 0m-10 7q10 6 17 1m-17 9 18 4-1 20m-17-24 8 12 2 14m-19-42 14 15h14" stroke="#f1e6d6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M-15-9q11-12 28-3l1 4Z" fill="#7a1f27" stroke="#12090c" stroke-width="1.4"/>
  </g>
</g>
<g transform="translate(103 171)" fill="#ffd9a0" font-family="Georgia, serif" font-style="italic">
  <text x="0" y="0" font-size="12">z</text><text x="10" y="-9" font-size="9">z</text>
</g>

<rect x="321" y="63" width="216" height="185" rx="14" fill="#1e1015" stroke="url(#hst-metal)" stroke-width="4"/>
<g fill="#b9ab9a" opacity=".8">
  <circle cx="337" cy="80" r="2.7"/><circle cx="520" cy="80" r="2.7"/><circle cx="337" cy="232" r="2.7"/><circle cx="520" cy="232" r="2.7"/>
</g>
<circle cx="429" cy="155" r="78" fill="url(#hst-metal)" stroke="#12090c" stroke-width="3"/>
<circle cx="429" cy="155" r="68" fill="#12090c" stroke="#b9ab9a" stroke-opacity=".72" stroke-width="2"/>
<path d="M366 178h126m-120 9h113m-104 12h96" stroke="#5c3424" opacity=".5"/>
<ellipse cx="429" cy="188" rx="35" ry="7" fill="#ffd9a0" opacity=".12"/>
<g transform="translate(429 170)">
  <g data-part="empty-note" style="${HIDDEN}">
    <path d="M-21-22H19V13L11 20H-21Z" fill="#f1e6d6" stroke="#5c3424" stroke-width="2"/>
    <path d="M11 20V13h8" fill="none" stroke="#5c3424" stroke-width="1.3"/>
    <text x="-1" y="6" text-anchor="middle" fill="#12090c" font-size="21" font-family="monospace" font-weight="700">404</text>
  </g>
</g>
<g data-part="safe-door" style="transform-box:fill-box;transform-origin:100% 50%">
  <circle cx="429" cy="155" r="69" fill="url(#hst-face)" stroke="#b9ab9a" stroke-width="3"/>
  <circle cx="429" cy="155" r="58" fill="none" stroke="#5c3424" stroke-width="2.4"/>
  <circle cx="429" cy="155" r="51" fill="none" stroke="#b9ab9a" stroke-width="2.3" stroke-dasharray="2 12" opacity=".72"/>
  <path d="M392 132a44 44 0 0 1 63-16m-59 67a44 44 0 0 0 64 3" fill="none" stroke="#ffd9a0" stroke-width="2.5" opacity=".36"/>
  <circle cx="429" cy="155" r="30" fill="#12090c" stroke="#b9ab9a" stroke-width="2"/>
  <g transform="translate(429 155)">
    <g data-part="safe-dial" style="${CENTER}">
      <circle r="24" fill="url(#hst-metal)" stroke="#12090c" stroke-width="2"/>
      <circle r="19" fill="#1e1015" stroke="#f1e6d6" opacity=".78" stroke-width="1.1" stroke-dasharray="1.5 3.5"/>
      <circle r="8" fill="#12090c" stroke="#b9ab9a" stroke-width="1.4"/>
      <path d="M0-20V-10" stroke="#ff5c61" stroke-width="3.4" stroke-linecap="round"/>
    </g>
  </g>
</g>
<path d="M494 113h23v19h-23Zm0 62h23v19h-23Z" fill="url(#hst-metal)" stroke="#12090c" stroke-width="2"/>
<path d="M513 113v19m0 43v19" stroke="#f1e6d6" stroke-opacity=".6"/>

<g transform="translate(162 225)">
  <path d="M7 2 4 36m95-34 5 34" stroke="#5c3424" stroke-width="5" stroke-linecap="round"/>
  <path d="M-6-5H113l-9 10H0Z" fill="#5c3424" stroke="#12090c" stroke-width="2"/>
  <path d="M0-2H107" stroke="#ffd9a0" stroke-opacity=".42"/>
</g>
<g transform="translate(221 206) scale(.56)"><g data-slot="lookout"></g></g>
<g transform="translate(153 131) scale(.89)"><g data-slot="mastermind"></g></g>
<g transform="translate(274 168) scale(.79)"><g data-slot="safecracker"></g></g>
<g transform="translate(208 214)">
  <g data-part="napkin" style="${CENTER}">
    <path d="M-25-14H18l8 10v18h-51Z" fill="#f1e6d6" stroke="#12090c" stroke-width="1.6"/>
    <circle cx="-10" cy="3" r="8" fill="none" stroke="#5c3424" opacity=".42"/>
    <path d="M18-14v10h8m-41-4h22m-22 5H-4m-11 5H-4" fill="none" stroke="#5c3424" stroke-width="1.2"/>
    <path d="M9-5V9m-5-5 5 5 5-5" fill="none" stroke="#7a1f27" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</g>
<g transform="translate(473 244)">
  <g data-part="cart" style="transform-box:fill-box;transform-origin:82% 88%">
    <ellipse cx="50" cy="45" rx="62" ry="6" fill="#12090c" opacity=".66"/>
    <g transform="translate(15 -64) scale(.64)"><g data-slot="driver"></g></g>
    <path d="M0-8h106L91 28H15Z" fill="#12090c" fill-opacity=".78" stroke="#b9ab9a" stroke-width="2"/>
    <path d="M0-8h106L91 28H15Z" fill="url(#hst-mesh)" stroke="#b9ab9a" stroke-width="1.7"/>
    <path d="M15 27l7 11h69M105-8l6-11h11" fill="none" stroke="#b9ab9a" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M111-19h12" stroke="#ff5c61" stroke-width="3.5" stroke-linecap="round"/>
    <g transform="translate(25 40)"><use href="#hst-wheel"/></g>
    <g transform="translate(84 40)"><g data-part="loose-wheel" style="${CENTER}"><use href="#hst-wheel"/></g></g>
  </g>
</g>

<g data-part="string-grid" style="opacity:0;transform-box:fill-box;transform-origin:12% 50%">
  <path d="M304 101q10 19 25 8l182 96q21 10 29 0 M295 141q12 5 20 0l199 36q17 3 24-6 M305 213q12 0 19-11l193-80q14-7 21 0" fill="none" stroke="#12090c" stroke-opacity=".72" stroke-width="6" stroke-linecap="round"/>
  <path d="M304 101q10 19 25 8l182 96q21 10 29 0 M295 141q12 5 20 0l199 36q17 3 24-6 M305 213q12 0 19-11l193-80q14-7 21 0" fill="none" stroke="#ff5c61" stroke-width="2.4" stroke-linecap="round"/>
  <g fill="none" stroke="#ff5c61" stroke-width="1.6">
    <circle cx="305" cy="105" r="6"/><circle cx="296" cy="141" r="5"/><circle cx="307" cy="213" r="5"/>
    <circle cx="537" cy="205" r="5"/><circle cx="537" cy="171" r="5"/><circle cx="537" cy="119" r="4"/>
  </g>
</g>
<g transform="translate(324 165)">
  <g data-part="string-bow" style="${HIDDEN}">
    <path d="M0 0C-12-28-39-25-29-11-24-2-10 2 0 0C11-26 30-21 23-9 18 1 8 3 0 0q1 20 14 26M0 0q-9 19-26 28" fill="none" stroke="#12090c" stroke-width="8" stroke-linecap="round"/>
    <path d="M0 0C-12-28-39-25-29-11-24-2-10 2 0 0C11-26 30-21 23-9 18 1 8 3 0 0q1 20 14 26M0 0q-9 19-26 28" fill="none" stroke="#ff5c61" stroke-width="3.8" stroke-linecap="round"/>
    <circle r="4" fill="#ff5c61" stroke="#12090c" stroke-width="1.2"/>
  </g>
</g>
<g transform="translate(379 219)">
  <g data-part="bike-bell" style="${HIDDEN}">
    <path d="M-13 6q0-24 13-24T13 6Z" fill="#ffd9a0" stroke="#12090c" stroke-width="2"/>
    <path d="M-15 5h30v4h-30Z" fill="#b9ab9a" stroke="#12090c" stroke-width="1.3"/>
    <path d="M0-19v-5m-14 2-5-4m33 4 5-4" stroke="#ffd9a0" stroke-width="2" stroke-linecap="round"/>
  </g>
</g>
<g transform="translate(290 188)">
  <g data-part="mirror" style="${HIDDEN}">
    <ellipse rx="10" ry="16" fill="#f1e6d6" stroke="#5c3424" stroke-width="3"/>
    <path d="M-5 2 5-7M-4 7 4 0" stroke="#4f8a3c" stroke-width="1.4"/>
    <path d="M0 16v9" stroke="#5c3424" stroke-width="4" stroke-linecap="round"/>
  </g>
</g>
<g data-part="mirror-string" style="opacity:0;transform-box:fill-box;transform-origin:100% 50%">
  <path d="M291 187 249 226" stroke="#12090c" stroke-width="7" stroke-linecap="round"/>
  <path d="M291 187 249 226" stroke="#ff5c61" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M249 220v-5m-7 8-5-3m7 12-6 4" fill="none" stroke="#ffd9a0" stroke-width="2.2" stroke-linecap="round"/>
</g>
<g transform="translate(358 192)">
  <g data-part="stethoscope" style="${HIDDEN}">
    <path d="M-16-14v12a10 10 0 0 0 20 0v-12M-6 8v6q0 12 14 12h9q9 0 9-9V8" fill="none" stroke="#ffd9a0" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M-19-14h6m14 0h6" stroke="#b9ab9a" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="26" cy="7" r="5" fill="#ff5c61" stroke="#12090c" stroke-width="2"/>
  </g>
</g>

<g transform="translate(552 127)">
  <path d="M0 13v108m-11 0h22M0 29q17 15 8 29" fill="none" stroke="#b9ab9a" stroke-opacity=".83" stroke-width="2.5" stroke-linecap="round"/>
  <g data-part="lamp-head" style="transform-box:fill-box;transform-origin:100% 50%">
    <path d="M0 1q-18-10-25 8l-4 9 30 4-1-8q6-6 0-13Z" fill="#7a1f27" stroke="#12090c" stroke-width="2"/>
    <ellipse cx="-13" cy="20" rx="16" ry="4.8" transform="rotate(8 -13 20)" fill="#b9ab9a" stroke="#12090c" stroke-width="1.7"/>
    <path d="M-19 13q3-6 9-7" stroke="#ff5c61" stroke-width="2" stroke-linecap="round"/>
  </g>
</g>
<g data-part="lamp-beam" style="opacity:0;transform-box:fill-box;transform-origin:100% 0">
  <path d="M532 145h16L357 276H177Z" fill="url(#hst-beam)"/>
  <ellipse cx="268" cy="273" rx="89" ry="12" fill="#ffd9a0" opacity=".2"/>
</g>

<g transform="translate(405 205)">
  <g data-part="invisible-loot" style="${HIDDEN}">
    <path d="M-37-18q-16 15-6 31l9 5 7-5m64-31q16 15 6 31l-9 5-7-5" fill="none" stroke="#ffd9a0" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-27-15h53v29h-53Z" fill="none" stroke="#b9ab9a" stroke-width="1.2" stroke-dasharray="2 6"/>
    <path d="m-21-3 2-5 2 5 5 2-5 2-2 5-2-5-5-2Z" fill="#ffd9a0" opacity=".85"/>
  </g>
</g>
<g transform="translate(521 204)">
  <g data-part="bag" style="${HIDDEN}">
    <path d="M-12-19h24l-5 10q19 15 16 31-3 9-23 8-21 1-23-8-3-16 16-31Z" fill="#b9ab9a" stroke="#12090c" stroke-width="2"/>
    <path d="M-9-8H9m-4 0 6 7m-6-7L0 0m-15 18q10 4 27 0" fill="none" stroke="#5c3424" stroke-width="2" stroke-linecap="round"/>
  </g>
</g>
<g transform="translate(-23 232)">
  <g data-part="kazoo-player" style="${CENTER}">
    <use href="#hst-skull" transform="translate(0 -27)"/>
    <path d="M0-18V5m-11-15q10 5 21 0M-9-3q10 6 18 0M0 5-7 23M0 5l8 18m-20-34L3-16l12-11m-8 14 10-7" fill="none" stroke="#f1e6d6" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M8-24h17l3-6H10Z" fill="#ff5c61" stroke="#12090c" stroke-width="1.4"/>
  </g>
</g>
<g transform="translate(139 155)">
  <g data-part="kazoo-card" style="${HIDDEN}">
    <path d="M-32-12h63v25H-32Z" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <text x="0" y="5" text-anchor="middle" fill="#12090c" font-size="15" font-family="monospace" font-weight="700">WEEOO</text>
  </g>
</g>
<g transform="translate(139 155)">
  <g data-part="breath-card" style="${HIDDEN}">
    <path d="M-26-12h52v25H-26Z" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <text x="0" y="5" text-anchor="middle" fill="#12090c" font-size="15" font-family="monospace" font-weight="700">WEE…</text>
  </g>
</g>
<g data-part="escape-arrow" style="${HIDDEN}">
  <path d="M545 269H435l-8-10 8-10h110l16 10Z" fill="#ffd9a0" stroke="#12090c" stroke-width="2"/>
  <text x="488" y="263" text-anchor="middle" fill="#12090c" font-size="11" font-family="monospace" font-weight="700">GETAWAY</text>
  <path d="M530 259h19m-6-4 6 4-6 4" fill="none" stroke="#12090c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<g transform="translate(601 167)">
  <g data-part="usher-flat" style="${HIDDEN}">
    <path d="M-20 11q0-29 24-29t24 29v48l-9-4-7 5-8-5-8 5-8-5-8 4Z" fill="#b9ab9a" stroke="#12090c" stroke-width="2"/>
    <path d="M-10 1q13-15 27 0v4h-27Z" fill="#7a1f27" stroke="#12090c" stroke-width="2"/>
    <path d="M-8 15l6 2m11 0 6-2m-5 17H0" fill="none" stroke="#12090c" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M5 58v23m-17 0h37" fill="none" stroke="#5c3424" stroke-width="3" stroke-linecap="round"/>
    <path d="M-54 31H30v22h-84Z" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
    <text x="-12" y="46" text-anchor="middle" fill="#12090c" font-size="12" font-family="monospace" font-weight="700">ARRESTED</text>
  </g>
</g>
<g transform="translate(195 359)"><g data-part="tomato-left" style="${HIDDEN}"><use href="#hst-tomato"/></g></g>
<g transform="translate(327 359)"><g data-part="tomato-right" style="${HIDDEN}"><use href="#hst-tomato"/></g></g>
<g data-part="empty-spotlight" style="opacity:0">
  <path d="M400 63h56l19 123H382Z" fill="url(#hst-beam)" opacity=".7"/>
  <ellipse cx="429" cy="187" rx="47" ry="9" fill="#ffd9a0" opacity=".18"/>
  <text x="451" y="136" fill="#ffd9a0" font-family="Georgia, serif" font-size="14" font-style="italic">z</text>
  <text x="461" y="125" fill="#ffd9a0" font-family="Georgia, serif" font-size="10" font-style="italic">z</text>
</g>
<g data-part="waving-house" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
  <path d="M107 359l4-20q2-17 15-16t11 17l-3 19-7-6-6 6-6-4Zm52 0-3-24q-2-17 12-18t16 17l3 25-8-5-7 5-6-4Zm283 0 2-29q1-14 14-13t12 15l-1 27-7-5-7 5-6-4Zm48 0-3-21q-3-17 11-19t16 17l4 23-8-4-6 4-7-5Z" fill="#b9ab9a" stroke="#12090c" stroke-width="2" stroke-linejoin="round"/>
  <path d="M119 338h1m7 0h1m39-3h1m7 0h1m278 0h1m6 0h1m34 2h1m7 0h1" stroke="#12090c" stroke-width="2.7" stroke-linecap="round"/>
</g>

<path d="M0 0H640V28q-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0-40 15-80 0Q40 43 0 28Z" fill="#4a1018" stroke="#7a1f27" stroke-width="3"/>
<path d="M0 0h52L45 112q-2 54 4 142L0 279Z" fill="url(#hst-curtain)" stroke="#4a1018" stroke-width="2"/>
<path d="M640 0h-52l7 112q2 54-4 142l49 25Z" fill="url(#hst-curtain)" stroke="#4a1018" stroke-width="2"/>
<path d="M13 5q12 55 8 147l-2 111M31 4q5 62-1 139l4 113M627 5q-12 55-8 147l2 111M609 4q-5 62 1 139l-4 113" fill="none" stroke="#4a1018" stroke-width="3" opacity=".7"/>
<path d="M6 165q19 7 40-2m548 0q20 8 40 2" fill="none" stroke="#ffd9a0" stroke-opacity=".49" stroke-width="2"/>
<g fill="#ffd9a0" opacity=".62">
  <circle cx="52" cy="307" r="2.5"/><circle cx="88" cy="307" r="2.5"/><circle cx="552" cy="307" r="2.5"/><circle cx="588" cy="307" r="2.5"/>
</g>
`;
