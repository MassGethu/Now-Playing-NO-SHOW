import type { AnimationStep, StageAnimation } from '../../engine/index.ts';

const hide = (target: string): AnimationStep => ({ target, keyframes: [{ opacity: 0 }], duration: 1 });

const oathHands = [120, 210, 275, 350, 390, 740].map((delay, i): AnimationStep => ({
  target: `oath-hand-${i + 1}`,
  keyframes: [
    { opacity: 0, transform: 'translateY(9px) rotate(-18deg)' },
    { opacity: 1, transform: 'translateY(-28px) rotate(6deg)' },
    { opacity: 1, transform: 'translateY(-24px) rotate(0)' },
  ],
  duration: 390,
  delay,
}));

const hats = [
  { delay: 120, x: -12, y: 132, spin: -125 },
  { delay: 250, x: 35, y: 145, spin: 175 },
  { delay: 390, x: 78, y: 139, spin: 210 },
  { delay: 180, x: -15, y: 111, spin: -160 },
  { delay: 470, x: 85, y: 123, spin: 250 },
  { delay: 650, x: 202, y: 105, spin: 325 },
].map(({ delay, x, y, spin }, i): AnimationStep => ({
  target: `hat-${i + 1}`,
  keyframes: [
    { opacity: 0, transform: 'translate(0,8px) rotate(0)' },
    { opacity: 1, transform: `translate(${x * 0.5}px,-67px) rotate(${spin * 0.5}deg)`, offset: 0.47 },
    { opacity: 1, transform: `translate(${x}px,${y}px) rotate(${spin}deg)` },
  ],
  duration: 1150,
  delay,
  easing: 'ease-in-out',
}));

export const COURTROOM_ANIMATIONS: Record<string, StageAnimation> = {
  'court-opens': {
    steps: [
      { target: 'chair-light', keyframes: [{ opacity: 0.15 }, { opacity: 1 }], duration: 760 },
      { target: 'ghost:judge', keyframes: [{ transform: 'translateY(11px) scaleY(0.83)' }, { transform: 'translateY(0) scaleY(1)' }], duration: 760 },
    ],
    sound: 'chord',
  },

  'bench-folds': {
    steps: [
      {
        target: 'gavel',
        keyframes: [
          { transform: 'translate(0,0) rotate(0)' },
          { transform: 'translate(-22px,-24px) rotate(-35deg)', offset: 0.31 },
          { transform: 'translate(-7px,8px) rotate(67deg)', offset: 0.46 },
          { transform: 'translate(-54px,69px) rotate(167deg)', offset: 0.8 },
          { transform: 'translate(-58px,73px) rotate(147deg)' },
        ],
        duration: 1220,
        easing: 'linear',
      },
      {
        target: 'bench',
        keyframes: [
          { transform: 'scaleY(1) skewX(0)' },
          { transform: 'scaleY(0.86) skewX(-5deg)' },
          { transform: 'scaleY(0.16) skewX(18deg)' },
          { transform: 'scaleY(0.22) skewX(15deg)' },
        ],
        duration: 630,
        delay: 570,
      },
      {
        target: 'bench-brace',
        keyframes: [{ opacity: 0, transform: 'rotate(13deg) scale(0.7)' }, { opacity: 1, transform: 'rotate(0) scale(1)' }],
        duration: 390,
        delay: 890,
      },
      {
        target: 'ghost:judge',
        keyframes: [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-17px) scale(1.06,0.88)' }, { transform: 'translateY(50px) scale(1)' }],
        duration: 750,
        delay: 610,
      },
    ],
    expressions: [{ ghost: 'judge', expression: 'panicked', at: 560 }, { ghost: 'judge', expression: 'smug', at: 1240 }],
    sound: 'thud',
  },

  'jaw-drops': {
    steps: [
      {
        target: 'gavel',
        keyframes: [
          { transform: 'translate(-58px,73px) rotate(147deg)' },
          { transform: 'translate(-56px,65px) rotate(174deg)' },
          { transform: 'translate(-58px,73px) rotate(147deg)' },
        ],
        duration: 640,
      },
      {
        target: 'loose-jaw',
        keyframes: [
          { transform: 'translate(0,0) rotate(0)' },
          { transform: 'translate(5px,10px) rotate(21deg)', offset: 0.46 },
          { transform: 'translate(14px,55px) rotate(300deg)', offset: 0.84 },
          { transform: 'translate(24px,59px) rotate(342deg)' },
        ],
        duration: 680,
        delay: 540,
        easing: 'ease-in',
      },
    ],
    expressions: [{ ghost: 'stenographer', expression: 'smug', at: 990 }],
    sound: 'click',
  },

  'chair-turns': {
    steps: [
      {
        target: 'defendant-chair',
        keyframes: [
          { transform: 'scaleX(1) skewY(0)' },
          { transform: 'scaleX(0.06) skewY(-7deg)', offset: 0.51 },
          { transform: 'scaleX(1.04) skewY(2deg)', offset: 0.94 },
          { transform: 'scaleX(1) skewY(0)' },
        ],
        duration: 1580,
        delay: 340,
        easing: 'ease-in-out',
      },
      {
        target: 'chair-front',
        keyframes: [{ opacity: 1, offset: 0 }, { opacity: 1, offset: 0.49 }, { opacity: 0, offset: 0.51 }, { opacity: 0 }],
        duration: 1580,
        delay: 340,
        easing: 'linear',
      },
      {
        target: 'chair-back',
        keyframes: [{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.49 }, { opacity: 1, offset: 0.51 }, { opacity: 1 }],
        duration: 1580,
        delay: 340,
        easing: 'linear',
      },
      { target: 'ghost:prosecutor', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(11deg)' }], duration: 580 },
      { target: 'ghost:witness', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(-12deg)' }], duration: 460, delay: 90 },
    ],
    expressions: [{ ghost: 'judge', expression: 'offended', at: 1430 }],
    sound: 'sting',
  },

  'types-the-sting': {
    steps: [
      {
        target: 'ghost:stenographer',
        keyframes: [{ transform: 'translateY(0) scaleY(1)' }, { transform: 'translateY(6px) scaleY(0.91)' }, { transform: 'translateY(0) scaleY(1)' }],
        duration: 330,
        iterations: 3,
      },
      {
        target: 'transcript',
        keyframes: [
          { opacity: 0, transform: 'scaleY(0) translateY(6px)' },
          { opacity: 1, transform: 'scaleY(0.31) translateY(0)', offset: 0.31 },
          { opacity: 1, transform: 'scaleY(0.6) translateY(0)', offset: 0.63 },
          { opacity: 1, transform: 'scaleY(1) translateY(0)' },
        ],
        duration: 1110,
        easing: 'steps(3, end)',
      },
    ],
    expressions: [{ ghost: 'stenographer', expression: 'neutral', at: 0 }, { ghost: 'stenographer', expression: 'smug', at: 1030 }],
    sound: 'click',
  },

  oath: { steps: oathHands, sound: 'bell' },

  'exhibits-ready': {
    steps: [
      ...oathHands.map(({ target }) => hide(target)),
      hide('transcript'),
      hide('bench-brace'),
      { target: 'bench', keyframes: [{ transform: 'none' }], duration: 1 },
      { target: 'gavel', keyframes: [{ transform: 'none' }], duration: 1 },
      { target: 'loose-jaw', keyframes: [{ transform: 'none' }], duration: 1 },
      { target: 'ghost:judge', keyframes: [{ transform: 'none' }], duration: 1 },
      { target: 'ghost:prosecutor', keyframes: [{ transform: 'none' }], duration: 1 },
      { target: 'ghost:witness', keyframes: [{ transform: 'none' }], duration: 1 },
      { target: 'exhibit', keyframes: [{ opacity: 0, transform: 'translateX(-32px)' }, { opacity: 1, transform: 'translateX(0)' }], duration: 560 },
      { target: 'exhibit-cloth', keyframes: [{ opacity: 0, transform: 'translateX(-32px)' }, { opacity: 1, transform: 'translateX(0)' }], duration: 560 },
    ],
    expressions: [{ ghost: 'judge', expression: 'smug', at: 0 }],
  },

  'exhibit-is-empty': {
    steps: [
      {
        target: 'exhibit-cloth',
        keyframes: [
          { opacity: 1, transform: 'translate(0,0) scale(1)' },
          { opacity: 1, transform: 'translate(5px,-22px) scale(1.04,0.72)', offset: 0.25 },
          { opacity: 1, transform: 'translate(-17px,-95px) scale(0.64,0.78) rotate(-17deg)' },
          { opacity: 0, transform: 'translate(-18px,-208px) scale(0.52,0.8) rotate(-14deg)' },
        ],
        duration: 1040,
        easing: 'ease-in',
      },
      {
        target: 'jury',
        keyframes: [{ transform: 'translateY(0) scaleY(1)' }, { transform: 'translateY(-9px) scaleY(1.12)' }, { transform: 'translateY(0) scaleY(1)' }],
        duration: 670,
        delay: 570,
      },
    ],
    expressions: [{ ghost: 'prosecutor', expression: 'smug', at: 390 }],
    sound: 'gasp',
  },

  'witness-directions': {
    steps: [
      {
        target: 'route-sign',
        keyframes: [
          { opacity: 0, transform: 'scaleX(0.05) rotate(-4deg)' },
          { opacity: 1, transform: 'scaleX(0.53) rotate(2deg)', offset: 0.4 },
          { opacity: 1, transform: 'scaleX(1.08) rotate(-2deg)', offset: 0.81 },
          { opacity: 1, transform: 'scaleX(1) rotate(0)' },
        ],
        duration: 840,
        delay: 330,
      },
      { target: 'ghost:witness', keyframes: [{ transform: 'skewX(0)' }, { transform: 'skewX(-9deg)' }, { transform: 'skewX(7deg)' }], duration: 980 },
    ],
    expressions: [{ ghost: 'witness', expression: 'smug', at: 640 }, { ghost: 'prosecutor', expression: 'offended', at: 860 }],
    sound: 'bell',
  },

  'wrong-witness': {
    steps: [
      {
        target: 'backstage-door',
        keyframes: [
          { transform: 'scaleX(1) skewY(0)' },
          { transform: 'scaleX(0.16) skewY(-17deg)', offset: 0.21 },
          { transform: 'scaleX(0.16) skewY(-17deg)', offset: 0.82 },
          { transform: 'scaleX(1) skewY(0)' },
        ],
        duration: 2150,
        easing: 'linear',
      },
      {
        target: 'surprise-slot-visibility',
        keyframes: [{ opacity: 0 }, { opacity: 1, offset: 0.16 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }],
        duration: 1820,
        delay: 260,
        easing: 'linear',
      },
      {
        target: 'ghost:surprise',
        keyframes: [
          { transform: 'translate(18px,0) scale(0.72)' },
          { transform: 'translate(-80px,8px) scale(1)', offset: 0.39 },
          { transform: 'translate(-80px,8px) rotate(-9deg)', offset: 0.68 },
          { transform: 'translate(25px,0) scale(0.72)' },
        ],
        duration: 1820,
        delay: 260,
        easing: 'ease-in-out',
      },
      {
        target: 'wrong-trial',
        keyframes: [
          { opacity: 0, transform: 'translate(10px,30px) rotate(16deg)' },
          { opacity: 1, transform: 'translate(3px,-4px) rotate(-14deg)' },
          { opacity: 1, transform: 'translate(0,1px) rotate(-9deg)' },
        ],
        duration: 700,
        delay: 1360,
      },
    ],
    expressions: [{ ghost: 'surprise', expression: 'smug', at: 0 }, { ghost: 'surprise', expression: 'panicked', at: 1040 }],
    sound: 'sting',
  },

  'read-the-file': {
    steps: [
      {
        target: 'case-file',
        keyframes: [
          { opacity: 0, transform: 'translate(0,0) rotate(-8deg)' },
          { opacity: 1, transform: 'translate(40px,-39px) rotate(-12deg)', offset: 0.32 },
          { opacity: 1, transform: 'translate(119px,-122px) rotate(5deg)' },
        ],
        duration: 860,
      },
      {
        target: 'case-monocle',
        keyframes: [
          { opacity: 0, transform: 'translate(31px,-19px) rotate(-22deg) scale(0.42)' },
          { opacity: 1, transform: 'translate(0,0) rotate(0) scale(1.1)' },
          { opacity: 1, transform: 'translate(0,0) rotate(0) scale(1)' },
        ],
        duration: 740,
        delay: 730,
      },
    ],
    expressions: [{ ghost: 'judge', expression: 'offended', at: 740 }],
    sound: 'click',
  },

  'verdict-ready': {
    steps: [
      ...['exhibit', 'exhibit-cloth', 'route-sign', 'wrong-trial', 'case-file', 'case-monocle'].map(hide),
      { target: 'ghost:witness', keyframes: [{ transform: 'none' }], duration: 1 },
      {
        target: 'chair-light',
        keyframes: [{ opacity: 1, transform: 'scaleX(1)' }, { opacity: 0.77, transform: 'scaleX(0.73)' }],
        duration: 660,
      },
    ],
    expressions: [{ ghost: 'judge', expression: 'neutral', at: 0 }],
  },

  'judge-sinks': {
    steps: [
      {
        target: 'gavel',
        keyframes: [
          { transform: 'translate(0,0) rotate(0)' },
          { transform: 'translate(-28px,-34px) rotate(-55deg)', offset: 0.58 },
          { transform: 'translate(-10px,7px) rotate(32deg)' },
        ],
        duration: 770,
      },
      {
        target: 'ghost:judge',
        keyframes: [
          { transform: 'translateY(0) scaleY(1)' },
          { transform: 'translateY(24px) scaleY(0.94)', offset: 0.48 },
          { transform: 'translateY(95px) scaleY(1)' },
        ],
        duration: 1040,
        delay: 720,
        easing: 'ease-in',
      },
    ],
    expressions: [{ ghost: 'judge', expression: 'smug', at: 0 }, { ghost: 'judge', expression: 'panicked', at: 880 }],
    sound: 'thud',
  },

  'sheet-comes-off': {
    steps: [
      {
        target: 'ghost:prosecutor',
        keyframes: [
          { opacity: 1, transform: 'rotate(0)' },
          { opacity: 1, transform: 'rotate(-20deg) scale(0.97,1.08)', offset: 0.5 },
          { opacity: 1, transform: 'rotate(18deg) scale(1.09,0.9)', offset: 0.7 },
          { opacity: 0, transform: 'rotate(24deg) scale(0.93,0.93)' },
        ],
        duration: 970,
      },
      {
        target: 'prosecutor-sheet',
        keyframes: [
          { opacity: 0, transform: 'translate(16px,-22px) rotate(-15deg) scale(0.87)' },
          { opacity: 1, transform: 'translate(-19px,-15px) rotate(12deg) scale(1.03)' },
          { opacity: 1, transform: 'translate(-23px,3px) rotate(5deg) scale(1)' },
        ],
        duration: 760,
        delay: 770,
      },
    ],
    expressions: [{ ghost: 'prosecutor', expression: 'panicked', at: 500 }],
    sound: 'gasp',
  },

  'flying-verdict': {
    steps: [
      {
        target: 'verdict-note',
        keyframes: [
          { opacity: 0, transform: 'translate(0,0) rotate(10deg)' },
          { opacity: 1, transform: 'translate(-6px,-25px) rotate(0)' },
          { opacity: 1, transform: 'translate(-48px,-11px) rotate(-13deg)' },
          { opacity: 1, transform: 'translate(-92px,-39px) rotate(11deg)' },
          { opacity: 0, transform: 'translate(-104px,-40px) rotate(21deg) scale(0.22)' },
        ],
        duration: 1030,
        easing: 'linear',
      },
      {
        target: 'paper-plane',
        keyframes: [
          { opacity: 0, transform: 'translate(0,0) rotate(0) scale(0.48)' },
          { opacity: 1, transform: 'translate(110px,46px) rotate(18deg) scale(1)' },
          { opacity: 1, transform: 'translate(276px,104px) rotate(4deg) scale(1)' },
          { opacity: 1, transform: 'translate(314px,39px) rotate(-98deg) scale(0.92)' },
          { opacity: 1, transform: 'translate(258px,3px) rotate(-159deg) scale(0.85)' },
        ],
        duration: 1280,
        delay: 870,
        easing: 'linear',
      },
    ],
    expressions: [{ ghost: 'judge', expression: 'smug', at: 1920 }],
    sound: 'click',
  },

  'lower-verdict': {
    steps: [
      hide('paper-plane'),
      {
        target: 'verdict-board',
        keyframes: [
          { opacity: 0, transform: 'translateY(-75px) rotate(180deg)' },
          { opacity: 1, transform: 'translateY(37px) rotate(180deg)', offset: 0.56 },
          { opacity: 1, transform: 'translateY(-8px) rotate(-13deg)', offset: 0.83 },
          { opacity: 1, transform: 'translateY(0) rotate(0)' },
        ],
        duration: 1130,
        easing: 'linear',
      },
    ],
    sound: 'chord',
  },

  ovation: {
    steps: [
      ...hats,
      {
        target: 'throwing-skull',
        keyframes: [{ opacity: 1 }, { opacity: 0 }],
        duration: 100,
        delay: 390,
      },
      {
        target: 'flying-skull',
        keyframes: [
          { opacity: 0, transform: 'translate(0,0) rotate(0)' },
          { opacity: 1, transform: 'translate(41px,-64px) rotate(135deg)', offset: 0.4 },
          { opacity: 1, transform: 'translate(76px,160px) rotate(350deg)', offset: 0.89 },
          { opacity: 1, transform: 'translate(78px,166px) rotate(345deg)' },
        ],
        duration: 1350,
        delay: 395,
        easing: 'ease-in-out',
      },
      {
        target: 'ghost:judge',
        keyframes: [
          { transform: 'translateY(0) scaleY(1)' },
          { transform: 'translateY(16px) scaleY(0.74)' },
          { transform: 'translateY(0) scaleY(1)' },
        ],
        duration: 1050,
        delay: 420,
      },
      { target: 'chair-light', keyframes: [{ opacity: 0.77 }, { opacity: 1 }], duration: 760 },
    ],
    expressions: [{ ghost: 'judge', expression: 'smug', at: 380 }],
    sound: 'applause',
  },

  riot: {
    steps: [
      {
        target: 'jury',
        keyframes: [
          { transform: 'translate(0,0)' },
          { transform: 'translate(46px,-18px) rotate(7deg)', offset: 0.35 },
          { transform: 'translate(97px,11px) rotate(-4deg)', offset: 0.6 },
          { transform: 'translate(170px,-3px) rotate(6deg)' },
        ],
        duration: 980,
      },
      {
        target: 'paperwork',
        keyframes: [
          { opacity: 0, transform: 'translate(-25px,27px) rotate(-20deg) scale(0.28)' },
          { opacity: 1, transform: 'translate(10px,-60px) rotate(15deg) scale(1.12)', offset: 0.54 },
          { opacity: 1, transform: 'translate(1px,66px) rotate(-17deg) scale(1.22)' },
        ],
        duration: 1260,
        delay: 600,
      },
      {
        target: 'tomato-left',
        keyframes: [
          { opacity: 0, transform: 'translate(0,0) rotate(0)' },
          { opacity: 1, transform: 'translate(8px,-174px) rotate(105deg)', offset: 0.65 },
          { opacity: 1, transform: 'translate(34px,-154px) rotate(150deg) scale(1.3,0.54)' },
        ],
        duration: 940,
        delay: 370,
      },
      {
        target: 'tomato-right',
        keyframes: [
          { opacity: 0, transform: 'translate(0,0) rotate(0)' },
          { opacity: 1, transform: 'translate(-39px,-121px) rotate(-120deg)', offset: 0.67 },
          { opacity: 1, transform: 'translate(-67px,-45px) rotate(-180deg) scale(1.45,0.57)' },
        ],
        duration: 880,
        delay: 730,
      },
      {
        target: 'strike-sign',
        keyframes: [
          { opacity: 0, transform: 'translateY(-12px) scaleY(0.05)' },
          { opacity: 1, transform: 'translateY(0) scaleY(1.15)' },
          { opacity: 1, transform: 'translateY(0) scaleY(1)' },
        ],
        duration: 800,
        delay: 1280,
      },
      { target: 'ghost:judge', keyframes: [{ transform: 'translateY(14px)' }, { transform: 'translateY(-8px)' }], duration: 810, delay: 760 },
    ],
    expressions: [{ ghost: 'judge', expression: 'offended', at: 750 }, { ghost: 'witness', expression: 'panicked', at: 720 }],
    sound: 'boo',
  },

  'empty-house': {
    steps: [
      hide('prosecutor-sheet'),
      {
        target: 'awake-jurors',
        keyframes: [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(-175px)' }],
        duration: 1500,
      },
      {
        target: 'ghost:judge',
        keyframes: [{ opacity: 1, transform: 'translate(0,10px)' }, { opacity: 0, transform: 'translate(-309px,-20px)' }],
        duration: 1300,
        delay: 100,
      },
      {
        target: 'ghost:prosecutor',
        keyframes: [{ opacity: 0.8, transform: 'translate(0,0)' }, { opacity: 0, transform: 'translate(-190px,-10px)' }],
        duration: 1100,
      },
      {
        target: 'ghost:witness',
        keyframes: [{ opacity: 1, transform: 'translate(0,0)' }, { opacity: 0, transform: 'translate(260px,-12px)' }],
        duration: 1500,
        delay: 130,
      },
      {
        target: 'steno-last-line',
        keyframes: [{ opacity: 0, transform: 'scaleY(0.08)' }, { opacity: 1, transform: 'scaleY(1)' }],
        duration: 620,
        delay: 1130,
        easing: 'steps(2, end)',
      },
      { target: 'court-dim', keyframes: [{ opacity: 0 }, { opacity: 0.29 }], duration: 1330, delay: 470 },
    ],
    expressions: [{ ghost: 'stenographer', expression: 'neutral', at: 1200 }],
    sound: 'click',
  },
};
