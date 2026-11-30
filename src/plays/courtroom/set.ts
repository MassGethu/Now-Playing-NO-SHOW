const CENTER = 'transform-box:fill-box;transform-origin:center';
const BOTTOM = 'transform-box:fill-box;transform-origin:50% 100%';
const HIDDEN = `opacity:0;${CENTER}`;

const jurors = [
  { x: 86, y: 144 }, { x: 137, y: 146 }, { x: 188, y: 144 },
  { x: 88, y: 189 }, { x: 140, y: 190 }, { x: 191, y: 189 },
] as const;

const jury = jurors.map(({ x, y }, i) => `
  <g transform="translate(${x} ${y})">
    <path d="M0 12 V39 M-11 22 H11 M-8 28 H8 M-12 39 L-11 22 M12 39 L11 22" fill="none" stroke="#b9ab9a" stroke-width="3" stroke-linecap="round"/>
    <g ${i === 2 ? 'data-part="throwing-skull"' : ''}>
      <use href="#crt-skull"/>
      ${i === 5 ? '<path d="M-8 -3 q3 3 6 0 M2 -3 q3 3 6 0" fill="none" stroke="#12090c" stroke-width="2" stroke-linecap="round"/>'
        : '<ellipse cx="-5" cy="-3" rx="3.2" ry="4" fill="#12090c"/><ellipse cx="5" cy="-3" rx="3.2" ry="4" fill="#12090c"/>'}
      <g ${i === 2 ? `data-part="loose-jaw" style="${CENTER}"` : ''}>
        <path d="M-7 7 h14 v4 q-7 8-14 0z" fill="#f1e6d6" stroke="#12090c"/>
        <path d="M-5 10 H5 M-2 9 v4 M2 9 v4" fill="none" stroke="#3a2018" stroke-width="0.8"/>
      </g>
    </g>
  </g>`);

const oathHands = jurors.map(({ x, y }, i) => `
  <g transform="translate(${x + 18} ${y + 20})">
    <g data-part="oath-hand-${i + 1}" style="opacity:0;${BOTTOM}">
      <use href="${i === 5 ? '#crt-borrowed-hand' : '#crt-hand'}"/>
    </g>
  </g>`).join('');

const hats = jurors.map(({ x, y }, i) => `
  <g transform="translate(${x} ${y - 15})">
    <g data-part="hat-${i + 1}" style="${HIDDEN}"><use href="#crt-hat"/></g>
  </g>`).join('');

export const COURTROOM_SET = `
<defs>
  <linearGradient id="crt-backdrop" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="#0a0507"/><stop offset="1" stop-color="#3a2018"/>
  </linearGradient>
  <linearGradient id="crt-velvet" x1="0" x2="1" y1="0" y2="0">
    <stop stop-color="#4a1018"/><stop offset="0.48" stop-color="#7a1f27"/><stop offset="1" stop-color="#4a1018"/>
  </linearGradient>
  <linearGradient id="crt-flood" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="#ffd9a0" stop-opacity="0.04"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0.23"/>
  </linearGradient>
  <linearGradient id="crt-floor" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="#3a2018"/><stop offset="0.78" stop-color="#5c3424"/><stop offset="1" stop-color="#3a2018"/>
  </linearGradient>
  <linearGradient id="crt-glass" x1="0" x2="1" y1="0" y2="1">
    <stop stop-color="#f1e6d6"/><stop offset="1" stop-color="#ffd9a0"/>
  </linearGradient>
  <path id="crt-skull" d="M-12 0 a12 13 0 1 1 24 0 q0 5-6 8 H-6 q-6-3-6-8z" fill="#f1e6d6" stroke="#12090c" stroke-width="1.3"/>
  <g id="crt-hand" fill="none" stroke="#f1e6d6" stroke-linecap="round">
    <path d="M0 6 V-8" stroke-width="3"/><path d="M0-7 l-6-5 M0-7 l-2-8 M0-7 l2-8 M0-7 l5-6" stroke-width="2"/>
  </g>
  <g id="crt-borrowed-hand">
    <path d="M-5 7 V-4 L-9-9 Q-9-13-5-12 L-2-8 -3-17 Q-2-21 2-19 L3-12 5-17 Q8-18 9-15 L8-3 5 7Z" fill="#ff5c61" stroke="#12090c" stroke-width="1.2"/>
    <path d="M-6 7 H6" fill="none" stroke="#f1e6d6" stroke-width="2"/>
  </g>
  <g id="crt-hat">
    <path d="M-8 2 L-6-10 H6 L8 2Z" fill="#4a1018" stroke="#ffd9a0" stroke-width="1"/>
    <path d="M-6-2 H6 M-11 2 H11" stroke="#ffd9a0" stroke-width="2" stroke-linecap="round"/>
  </g>
  <g id="crt-tomato">
    <ellipse rx="10" ry="8" fill="#ff5c61" stroke="#12090c" stroke-width="1.5"/>
    <path d="M-5-6 Q1-5 4-8 M0-5 v-5" fill="none" stroke="#4f8a3c" stroke-width="2" stroke-linecap="round"/>
  </g>
</defs>

<!-- Painted walls, backstage doors and floorboards. -->
<rect width="640" height="360" fill="url(#crt-backdrop)"/>
<g fill="none" stroke="#5c3424" stroke-width="3">
  <path d="M56 237 V111 Q90 79 130 111 V237 M426 237 V111 Q455 85 481 111 V237"/>
  <path d="M226 237 V100 Q244 59 320 44 Q396 59 414 100 V237"/>
  <path d="M234 235 V103 Q249 70 320 52 Q391 70 406 103 V235" stroke-width="1"/>
  <path d="M52 225 H585 M52 230 H585"/>
</g>
<g fill="none" stroke="#b9ab9a" stroke-opacity="0.24">
  <path d="M320 67 v24 M302 75h36 M307 76 l-7 13h14z M333 76l-7 13h14z M309 91h22" stroke-width="1.5"/>
  <path d="M80 106 h27 M79 100 h29 M448 106 h20 M445 100 h26"/>
</g>
<g transform="translate(497 87)">
  <path d="M0 138 V34 Q38-6 76 34 V138Z" fill="#0a0507" stroke="#5c3424" stroke-width="5"/>
  <g data-part="backstage-door" style="transform-box:fill-box;transform-origin:100% 50%">
    <path d="M3 138 V36 Q38 0 73 36 V138Z" fill="#3a2018" stroke="#5c3424" stroke-width="2"/>
    <path d="M10 131 V42 Q39 13 66 42 V131Z M10 94 H66" fill="none" stroke="#5c3424" stroke-width="2"/>
    <circle cx="16" cy="100" r="4" fill="#ffd9a0"/>
    <rect x="16" y="51" width="46" height="18" rx="2" fill="#12090c"/>
    <text x="39" y="64" fill="#f1e6d6" font-family="Georgia,serif" font-size="10" text-anchor="middle">WINGS</text>
  </g>
</g>
<rect y="246" width="640" height="85" fill="url(#crt-floor)"/>
<path d="M0 267 H640 M0 296 H640 M65 331 L192 246 M214 331 L263 246 M426 331 L375 246 M576 331 L447 246" fill="none" stroke="#12090c" stroke-opacity="0.55" stroke-width="2"/>
<path d="M0 332 H640 V360 H0Z" fill="#12090c"/>
<path d="M0 329 H640 M0 337 H640" fill="none" stroke="#5c3424" stroke-width="3"/>
<g fill="#ffd9a0" opacity="0.76">
  <circle cx="88" cy="333" r="3"/><circle cx="166" cy="333" r="3"/><circle cx="243" cy="333" r="3"/>
  <circle cx="320" cy="333" r="3"/><circle cx="397" cy="333" r="3"/><circle cx="474" cy="333" r="3"/><circle cx="552" cy="333" r="3"/>
</g>

<!-- The judge sits behind the bench so the bench can swallow his sheet. -->
<g transform="translate(282 62) scale(0.76)"><g data-slot="judge"></g></g>
<g data-part="bench" style="${BOTTOM}">
  <ellipse cx="319" cy="216" rx="91" ry="9" fill="#12090c" opacity="0.7"/>
  <path d="M235 154 H405 L394 212 H246Z" fill="#3a2018" stroke="#12090c" stroke-width="3"/>
  <path d="M251 168 H389 L384 201 H256Z" fill="#5c3424"/>
  <path d="M254 174 H386 L381 195 H259Z" fill="none" stroke="#b9ab9a" stroke-opacity="0.35"/>
  <rect x="227" y="147" width="187" height="11" rx="3" fill="#5c3424" stroke="#12090c" stroke-width="2"/>
  <path d="M229 211 H410 V218 H229Z" fill="#5c3424" stroke="#12090c" stroke-width="2"/>
  <rect x="271" y="173" width="96" height="24" rx="2" fill="#12090c"/>
  <text x="319" y="189.5" fill="#ffd9a0" font-family="Georgia,serif" font-size="12" text-anchor="middle" letter-spacing="1.5">THE COURT</text>
</g>
<g transform="translate(369 137)">
  <g data-part="gavel" style="${CENTER}">
    <path d="M0 0 l21 12" stroke="#ffd9a0" stroke-width="5" stroke-linecap="round"/>
    <rect x="-8" y="-8" width="16" height="17" rx="3" fill="#5c3424" stroke="#ffd9a0" stroke-width="2"/>
    <path d="M-7-4 H7 M-7 5 H7" stroke="#ffd9a0" stroke-opacity="0.6"/>
  </g>
</g>
<g data-part="bench-brace" style="${HIDDEN}">
  <path d="M248 207 h56 v27h-56Z" fill="#12090c" stroke="#b9ab9a" stroke-width="2" transform="rotate(-12 276 220)"/>
  <text x="276" y="224" fill="#f1e6d6" font-family="Georgia,serif" font-size="12" text-anchor="middle" transform="rotate(-12 276 220)">FLAT 2</text>
</g>

<!-- The six jurors are stage skeletons seated in two rows. -->
<path d="M55 126 H219 V233 H55Z" fill="#12090c" stroke="#5c3424" stroke-width="4"/>
<path d="M60 169 H214 M60 211 H214" stroke="#5c3424" stroke-width="4" opacity="0.75"/>
<g data-part="jury" style="${BOTTOM}">
  <g data-part="awake-jurors" style="${CENTER}">${jury.slice(0, 5).join('')}</g>
  ${jury[5]}${oathHands}
</g>
<path d="M49 217 H223 L214 254 H58Z" fill="#3a2018" stroke="#12090c" stroke-width="3"/>
<rect x="63" y="226" width="103" height="20" rx="2" fill="#12090c"/>
<text x="114" y="240.5" fill="#ffd9a0" font-family="Georgia,serif" font-size="12" text-anchor="middle" letter-spacing="2">JURY</text>

<!-- A separate light is aimed at the empty defendant's chair. -->
<g data-part="chair-light" style="${BOTTOM}">
  <path d="M316 27 h9 l49 274 H268Z" fill="url(#crt-flood)"/>
  <ellipse cx="321" cy="301" rx="53" ry="9" fill="#ffd9a0" opacity="0.23"/>
</g>
<g transform="translate(322 253)">
  <g data-part="defendant-chair" style="${CENTER}">
    <ellipse cy="44" rx="33" ry="7" fill="#12090c" opacity="0.48"/>
    <path d="M-21-27 Q0-35 21-27 V8 H-21Z" fill="#5c3424" stroke="#12090c" stroke-width="3"/>
    <g data-part="chair-front">
      <path d="M-15-22 Q0-27 15-22 V6 H-15Z" fill="#7a1f27" stroke="#b9ab9a" stroke-opacity="0.65"/>
      <path d="M-20 15 L-24 43 M20 15 L24 43 M-13 15 L-13 33 M13 15 L13 33" fill="none" stroke="#12090c" stroke-width="4" stroke-linecap="round"/>
      <path d="M-20 7 H20 L26 17 H-26Z" fill="#7a1f27" stroke="#12090c" stroke-width="3"/>
      <path d="M-29 4 H-14 M14 4 H29 M-26 5 V14 M26 5 V14" fill="none" stroke="#b9ab9a" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g data-part="chair-back" style="opacity:0">
      <path d="M-17-22 Q0-28 17-22 L17 11 H-17Z" fill="#3a2018" stroke="#12090c" stroke-width="3"/>
      <path d="M-15-21 L15 7 M15-21L-15 7" stroke="#b9ab9a" stroke-opacity="0.64" stroke-width="2"/>
      <path d="M-20 10 L-24 43 M20 10 L24 43 M-22 28 H22 M-20 11H20" stroke="#12090c" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>
</g>
<rect x="270" y="305" width="104" height="18" rx="2" fill="#12090c"/>
<text x="322" y="318" fill="#ffd9a0" font-family="Georgia,serif" font-size="12" text-anchor="middle" letter-spacing="1">DEFENDANT</text>

<!-- Witness rostrum, prosecution and the stenotype. -->
<g transform="translate(418 126) scale(0.64)"><g data-slot="witness"></g></g>
<g>
  <path d="M424 190 H477 V251 H424Z" fill="#3a2018" stroke="#12090c" stroke-width="3"/>
  <path d="M432 200 H469 V244 H432Z" fill="#5c3424" stroke="#b9ab9a" stroke-opacity="0.28"/>
  <rect x="416" y="186" width="69" height="10" rx="2" fill="#5c3424" stroke="#12090c" stroke-width="2"/>
  <path d="M422 249 H479 V254 H422Z" fill="#5c3424" stroke="#12090c" stroke-width="2"/>
</g>
<g transform="translate(170 205) scale(0.82)"><g data-slot="prosecutor"></g></g>
<g transform="translate(488 209) scale(0.78)"><g data-slot="stenographer"></g></g>
<g>
  <path d="M462 270 H561 V303 H462Z" fill="#3a2018" stroke="#12090c" stroke-width="3"/>
  <path d="M476 279 H548 V298 H476Z" fill="#5c3424"/>
  <path d="M462 300 v16 M561 300 v16" stroke="#12090c" stroke-width="5"/>
  <rect x="450" y="264" width="122" height="10" rx="2" fill="#5c3424" stroke="#12090c" stroke-width="2"/>
  <path d="M489 259 h38 l7 7h-53Z" fill="#12090c" stroke="#b9ab9a" stroke-width="1.5"/>
  <path d="M490 261 h37" stroke="#ffd9a0" stroke-width="1.5" stroke-dasharray="2 2"/>
</g>
<g transform="translate(506 103) scale(0.67)">
  <g data-part="surprise-slot-visibility" style="opacity:0"><g data-slot="surprise"></g></g>
</g>

<!-- Practical props and their final-frame punchlines. -->
<g data-part="transcript" style="opacity:0;${BOTTOM}">
  <path d="M450 212 Q482 204 547 210 L547 247 Q547 256 526 260 L468 260 Q450 259 450 249Z" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
  <text x="499" y="236" fill="#12090c" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">DUN DUN</text>
  <text x="499" y="251" fill="#12090c" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">DUNNN.</text>
</g>
<g data-part="exhibit" style="${HIDDEN}">
  <path d="M232 237 l-17 42 M232 237l15 42" fill="none" stroke="#12090c" stroke-width="4" stroke-linecap="round"/>
  <rect x="207" y="185" width="51" height="53" rx="1" fill="none" stroke="#ffd9a0" stroke-width="5"/>
  <rect x="210" y="188" width="45" height="47" rx="1" fill="none" stroke="#12090c" stroke-width="1.5"/>
  <rect x="216" y="242" width="33" height="16" rx="2" fill="#12090c"/>
  <text x="232.5" y="254" fill="#f1e6d6" font-family="Georgia,serif" font-size="11" text-anchor="middle">A</text>
</g>
<g data-part="exhibit-cloth" style="opacity:0;transform-box:fill-box;transform-origin:50% 0">
  <path d="M202 183 Q226 169 263 184 L265 235 Q245 226 233 240 Q217 230 200 240Z" fill="url(#crt-velvet)" stroke="#b9ab9a" stroke-opacity="0.5" stroke-width="2"/>
  <path d="M214 181 L212 228 M237 177 L234 228 M252 180 L254 227" stroke="#4a1018" stroke-width="2"/>
</g>
<g data-part="route-sign" style="opacity:0;transform-box:fill-box;transform-origin:0 50%">
  <path d="M363 205 h106 v-9 l26 23-26 23v-9 H363Z" fill="#9dff7a" stroke="#12090c" stroke-width="2"/>
  <text x="424" y="223.5" fill="#12090c" font-family="Georgia,serif" font-size="12" font-weight="bold" text-anchor="middle">REAL PAGE</text>
</g>
<g data-part="wrong-trial" style="${HIDDEN}">
  <rect x="458" y="66" width="108" height="23" rx="2" fill="#12090c" stroke="#ffd9a0"/>
  <text x="512" y="81" fill="#ffd9a0" font-family="Georgia,serif" font-size="12" text-anchor="middle">WRONG TRIAL</text>
</g>
<g transform="translate(211 258)">
  <g data-part="case-file" style="${HIDDEN}">
    <path d="M-14-9 H-5 L0-5 H16 V13 H-14Z" fill="#b9ab9a" stroke="#12090c" stroke-width="2"/>
    <rect x="-7" y="-3" width="20" height="12" fill="#f1e6d6" stroke="#12090c"/>
    <text x="0" y="2" fill="#12090c" font-family="monospace" font-size="4">404</text>
    <path d="M-5 4 H10 M-5 6 H10" stroke="#12090c" stroke-width="0.5"/>
  </g>
</g>
<g transform="translate(345 107)">
  <g data-part="case-monocle" style="${HIDDEN}">
    <path d="M14 9 Q26 24 12 39" fill="none" stroke="#ffd9a0" stroke-width="2" stroke-dasharray="2 2"/>
    <circle r="18" fill="url(#crt-glass)" stroke="#5c3424" stroke-width="3"/>
    <circle r="15" fill="none" stroke="#12090c" stroke-width="1"/>
    <text x="0" y="4.5" fill="#12090c" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">404</text>
  </g>
</g>
<g data-part="prosecutor-sheet" style="${HIDDEN}">
  <path d="M177 248 Q172 237 182 225 Q194 215 210 229 Q229 244 239 240 Q235 252 224 260 Q214 269 198 261 Q187 256 177 262Z" fill="#f1e6d6" stroke="#b9ab9a" stroke-width="2"/>
  <path d="M187 252 Q203 240 225 249" fill="none" stroke="#b9ab9a" stroke-width="2"/>
  <path d="M192 246 l7 3-7 3z M206 246 l-7 3 7 3z" fill="#ff5c61"/>
</g>
<g transform="translate(179 208)">
  <g data-part="verdict-note" style="${HIDDEN}">
    <path d="M-12-10 H12 V10 H-12Z" fill="#f1e6d6" stroke="#12090c" stroke-width="1.5"/>
    <path d="M-8-5 H8 M-8 0 H8 M-8 5 H2" stroke="#5c3424" stroke-width="1.3"/>
  </g>
</g>
<g transform="translate(75 168)">
  <g data-part="paper-plane" style="${HIDDEN}">
    <path d="M-15-9 L18 0 -15 10 -7 1Z" fill="#f1e6d6" stroke="#12090c" stroke-width="1.6"/>
    <path d="M-7 1 L18 0 -3 6 -6 10Z" fill="#b9ab9a" stroke="#12090c" stroke-width="0.8"/>
  </g>
</g>
<g data-part="verdict-board" style="opacity:0;transform-box:fill-box;transform-origin:50% 0">
  <path d="M321 0 v35" stroke="#b9ab9a" stroke-width="1.5"/>
  <path d="M321 34 l-44 13 h88Z" fill="none" stroke="#b9ab9a" stroke-width="1.5"/>
  <rect x="267" y="47" width="108" height="23" rx="2" fill="#12090c" stroke="#ffd9a0" stroke-width="1.5"/>
  <text x="321" y="63" fill="#ffd9a0" font-family="Georgia,serif" font-size="13" text-anchor="middle">VERDICT</text>
</g>

<!-- Finale props. The case furniture remains in the same playing space. -->
${hats}
<g transform="translate(188 144)"><g data-part="flying-skull" style="${HIDDEN}"><use href="#crt-skull"/><path d="M-8-4 l4 1 m4-1 4-1" stroke="#12090c" stroke-width="3" stroke-linecap="round"/><path d="M-6 7 H6 V13 H-6Z" fill="#f1e6d6" stroke="#12090c"/></g></g>
<g transform="translate(251 357)"><g data-part="tomato-left" style="${HIDDEN}"><use href="#crt-tomato"/></g></g>
<g transform="translate(467 361)"><g data-part="tomato-right" style="${HIDDEN}"><use href="#crt-tomato"/></g></g>
<g transform="translate(322 172)">
  <g data-part="paperwork" style="${HIDDEN}">
    <g fill="#f1e6d6" stroke="#12090c" stroke-width="1.2">
      <rect x="-72" y="-22" width="24" height="17" rx="1" transform="rotate(-28 -60 -15)"/>
      <rect x="25" y="4" width="23" height="17" rx="1" transform="rotate(17 35 10)"/>
      <rect x="82" y="-39" width="20" height="15" rx="1" transform="rotate(28 90 -33)"/>
    </g>
    <path d="M-68-14 H-54 M29 12 h14 M84-32 h12" stroke="#5c3424" stroke-width="1"/>
  </g>
</g>
<g data-part="strike-sign" style="opacity:0;${BOTTOM}">
  <path d="M216 118 Q322 111 428 118 V151 Q322 158 216 151Z" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
  <text x="322" y="139" fill="#12090c" font-family="Georgia,serif" font-size="13" text-anchor="middle" font-weight="bold">UNDERPAID. OVERHAUNTED.</text>
</g>
<g data-part="steno-last-line" style="opacity:0;${BOTTOM}">
  <path d="M418 219 H521 V255 Q501 262 481 260 H432 L418 250Z" fill="#f1e6d6" stroke="#12090c" stroke-width="2"/>
  <text x="469.5" y="237" text-anchor="middle" fill="#12090c" font-size="11" font-family="monospace" font-weight="bold">AND THEN</text>
  <text x="469.5" y="251" text-anchor="middle" fill="#12090c" font-size="11" font-family="monospace" font-weight="bold">EVERYONE LEFT.</text>
</g>
<g data-part="court-dim" style="opacity:0">
  <path d="M0 32 H640 V331 H0Z" fill="#0a0507"/>
</g>

<!-- Proscenium and tied-back curtains keep the courtroom a stage flat. -->
<g fill="url(#crt-velvet)" stroke="#4a1018" stroke-width="2">
  <path d="M0 0 H640 V28 Q584 54 530 30 Q477 52 424 27 Q373 48 320 28 Q267 48 216 27 Q163 52 110 30 Q56 54 0 28Z"/>
  <path d="M0 0 H66 Q61 94 39 158 Q36 208 57 330 H0Z"/>
  <path d="M640 0 H574 Q579 94 601 158 Q604 208 583 330 H640Z"/>
</g>
<g fill="none" stroke="#ffd9a0" stroke-opacity="0.58" stroke-width="1.8">
  <path d="M8 21 Q56 45 110 25 Q163 47 216 22 Q267 43 320 23 Q373 43 424 22 Q477 47 530 25 Q584 45 632 21"/>
  <path d="M0 151 Q24 167 40 154 M640 151 Q616 167 600 154" stroke-width="4"/>
</g>
`;
