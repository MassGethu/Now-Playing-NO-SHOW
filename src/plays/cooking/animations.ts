import type { StageAnimation } from '../../engine/index.ts';

const settle = 'cubic-bezier(.27,1.34,.46,1)';

export const COOKING_ANIMATIONS: Record<string, StageAnimation> = {
  'studio-open': {
    steps: [
      { target: 'show-light', keyframes: [{ opacity: 0.22 }, { opacity: 0.76 }], duration: 780 },
      {
        target: 'chef-costume',
        keyframes: [{ transform: 'translateY(15px)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }],
        duration: 840, easing: 'ease-in-out',
      },
    ],
    sound: 'chord',
  },
  'div-overflow': {
    steps: [
      {
        target: 'nested-divs',
        keyframes: [
          { opacity: 0, transform: 'translateY(4px) scale(.26,.02)' },
          { opacity: 1, transform: 'translateY(0) scale(.52,.24)', offset: 0.27 },
          { opacity: 1, transform: 'translateY(0) scale(.7,.48)', offset: 0.47 },
          { opacity: 1, transform: 'translateY(0) scale(.84,.78)', offset: 0.62 },
          { opacity: 1, transform: 'translateY(-4px) scale(1.15,1.04)', offset: 0.88 },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        duration: 1540, easing: 'linear',
      },
      {
        target: 'ghost:souschef',
        keyframes: [{ transform: 'translateX(0)' }, { transform: 'translateX(-15px) rotate(-5deg)' }],
        duration: 540, delay: 780,
      },
    ],
    expressions: [{ ghost: 'souschef', expression: 'panicked', at: 700 }],
    sound: 'sting',
  },
  'oven-error': {
    steps: [
      {
        target: 'ghost:assistant',
        keyframes: [
          { transform: 'rotate(0)' }, { transform: 'translate(3px,9px) rotate(-8deg)' },
          { transform: 'translate(3px,9px) rotate(-8deg)' }, { transform: 'translateX(-7px)' },
        ],
        duration: 1340,
      },
      {
        target: 'oven-interior',
        keyframes: [{ opacity: 0 }, { opacity: 0.14 }, { opacity: 0.96 }],
        delay: 300, duration: 1000, easing: 'ease-in',
      },
      {
        target: 'timer-error',
        keyframes: [{ opacity: 0, transform: 'scaleY(.12)' }, { opacity: 1, transform: 'scaleY(1)' }],
        delay: 660, duration: 420,
      },
    ],
    expressions: [{ ghost: 'assistant', expression: 'panicked', at: 660 }],
    sound: 'buzz',
  },
  applesauce: {
    steps: [
      {
        target: 'applesauce-sign',
        keyframes: [{ opacity: 0, transform: 'scaleY(.2)' }, { opacity: 1, transform: 'scaleY(1)' }],
        duration: 540,
      },
      {
        target: 'applesauce-splat',
        keyframes: [
          { opacity: 0, transform: 'translate(85px,106px) scale(.16)' },
          { opacity: 1, transform: 'translate(30px,-26px) rotate(35deg) scale(.24)', offset: 0.48 },
          { opacity: 1, transform: 'translate(-12px,5px) scale(1.07,.86)', offset: 0.76 },
          { opacity: 1, transform: 'translate(-12px,17px) scale(1,.68)' },
        ],
        delay: 490, duration: 1250, easing: 'linear',
      },
      {
        target: 'ghost:taster',
        keyframes: [{ transform: 'translateX(0)' }, { transform: 'translate(5px,-6px) rotate(7deg)' }, { transform: 'translateX(0)' }],
        delay: 1060, duration: 480,
      },
    ],
    expressions: [{ ghost: 'taster', expression: 'smug', at: 1100 }],
    sound: 'thud',
  },
  'bowling-bowl': {
    steps: [
      { target: 'nested-divs', keyframes: [{ opacity: 0 }], duration: 150 },
      { target: 'applesauce-sign', keyframes: [{ opacity: 0 }], duration: 370, delay: 350 },
      {
        target: 'mixing-bowl',
        keyframes: [
          { transform: 'translateX(0) rotate(0)' }, { transform: 'translate(51px,-8px) rotate(12deg)', offset: 0.44 },
          { transform: 'translate(59px,0) rotate(-17deg)', offset: 0.57 }, { transform: 'translateX(52px) rotate(0)' },
        ],
        duration: 970, easing: 'ease-in-out',
      },
      {
        target: 'ghost:souschef',
        keyframes: [
          { transform: 'translateX(0)' }, { transform: 'translate(88px,-8px) rotate(14deg)', offset: 0.48 },
          { transform: 'translateX(40px) rotate(0)' },
        ],
        duration: 1140, easing: 'ease-in-out',
      },
    ],
    expressions: [{ ghost: 'souschef', expression: 'neutral', at: 800 }],
    sound: 'click',
  },
  'batter-loop': {
    steps: [
      {
        target: 'link-loop',
        keyframes: [
          { opacity: 0, transform: 'translate(81px,-14px) rotate(0) scale(.3)' },
          { opacity: 1, transform: 'translate(15px,-5px) rotate(80deg) scale(.72)', offset: 0.3 },
          { opacity: 1, transform: 'translate(15px,-5px) rotate(770deg) scale(.95)', offset: 0.83 },
          { opacity: 1, transform: 'translate(15px,-5px) rotate(720deg) scale(.88)' },
        ],
        duration: 1720, easing: 'linear',
      },
      {
        target: 'mixing-bowl',
        keyframes: [
          { transform: 'translateX(52px) rotate(-4deg)' }, { transform: 'translateX(52px) rotate(4deg)' },
          { transform: 'translateX(52px) rotate(0)' },
        ],
        duration: 520, delay: 560, iterations: 2,
      },
    ],
    expressions: [{ ghost: 'chef', expression: 'smug', at: 1050 }],
    sound: 'buzz',
  },
  'fold-chef': {
    steps: [
      {
        target: 'ghost:souschef',
        keyframes: [
          { transform: 'translateX(40px)' }, { transform: 'translate(63px,-38px) skewX(-10deg)', offset: 0.44 },
          { transform: 'translate(63px,6px) skewX(10deg)', offset: 0.69 }, { transform: 'translateX(24px)' },
        ],
        duration: 1300, easing: 'ease-in-out',
      },
      {
        target: 'chef-costume',
        keyframes: [
          { transform: 'perspective(360px) rotateX(0) scaleY(1)', offset: 0 },
          { transform: 'perspective(360px) rotateX(-15deg) scaleY(1.07)', offset: 0.3 },
          { transform: 'perspective(360px) rotateX(43deg) scaleY(.32)', offset: 0.7 },
          { transform: 'perspective(360px) rotateX(29deg) scaleY(.46)' },
        ],
        duration: 1000, delay: 300, easing: 'ease-in-out',
      },
    ],
    expressions: [{ ghost: 'chef', expression: 'offended', at: 650 }],
    sound: 'thud',
  },
  'toque-lift': {
    steps: [
      { target: 'chef-costume', keyframes: [{ transform: 'scaleY(1)' }], duration: 230 },
      { target: 'toque-on-chef', keyframes: [{ opacity: 1 }, { opacity: 0 }], duration: 40, delay: 230 },
      {
        target: 'mixer-head',
        keyframes: [
          { transform: 'rotate(-4deg) translateY(1px)' }, { transform: 'rotate(7deg) translateY(-1px)' },
          { transform: 'rotate(-6deg) translateY(1px)' }, { transform: 'rotate(0)' },
        ],
        duration: 440, iterations: 3,
      },
      {
        target: 'toque',
        keyframes: [
          { opacity: 0, transform: 'translate(0) rotate(0)' },
          { opacity: 1, transform: 'translate(13px,-15px) rotate(-18deg)', offset: 0.19 },
          { transform: 'translate(90px,-104px) rotate(146deg) scale(.89)', offset: 0.56 },
          { transform: 'translate(170px,-72px) rotate(310deg) scale(.85)', offset: 0.86 },
          { opacity: 1, transform: 'translate(175px,-52px) rotate(331deg) scale(.85)' },
        ],
        duration: 1780, delay: 230, easing: 'ease-in-out',
      },
      {
        target: 'ghost:chef',
        keyframes: [{ transform: 'scale(1)' }, { transform: 'scale(1.07,.91)' }, { transform: 'scale(1)' }],
        duration: 550, delay: 570,
      },
    ],
    expressions: [
      { ghost: 'chef', expression: 'panicked', at: 320 }, { ghost: 'chef', expression: 'smug', at: 1500 },
      { ghost: 'taster', expression: 'neutral', at: 1650 },
    ],
    sound: 'buzz',
  },
  'toque-landing': {
    steps: [
      { target: 'chef-costume', keyframes: [{ transform: 'scaleY(1)' }], duration: 210 },
      {
        target: 'toque',
        keyframes: [
          { opacity: 1, transform: 'translate(175px,-52px) rotate(331deg) scale(.85)' },
          { transform: 'translate(175px,-52px) rotate(312deg) scale(.85)', offset: 0.3 },
          { transform: 'translate(197px,22px) rotate(371deg) scale(.84)', offset: 0.72 },
          { transform: 'translate(201px,65px) rotate(340deg) scale(.83)', offset: 0.93 },
          { opacity: 1, transform: 'translate(201px,65px) rotate(342deg) scale(.85)' },
        ],
        duration: 1500, easing: 'ease-in',
      },
      {
        target: 'mixer-head',
        keyframes: [
          { transform: 'rotate(0)' }, { transform: 'translateX(9px) rotate(12deg)' }, { transform: 'translateX(3px) rotate(6deg)' },
        ],
        duration: 610,
      },
      {
        target: 'ghost:taster',
        keyframes: [{ transform: 'scale(1)' }, { transform: 'scale(1.07,.91)' }, { transform: 'scale(1)' }],
        duration: 350, delay: 1150,
      },
    ],
    expressions: [{ ghost: 'taster', expression: 'offended', at: 1420 }],
    sound: 'thud',
  },
  'tin-in-oven': {
    steps: [
      { target: 'link-loop', keyframes: [{ opacity: 0 }], duration: 500 },
      {
        target: 'oven-door',
        keyframes: [
          { transform: 'scaleY(1)', offset: 0 }, { transform: 'scaleY(.24)', offset: 0.34 },
          { transform: 'scaleY(.24)', offset: 0.63 }, { transform: 'scaleY(1)' },
        ],
        delay: 320, duration: 1250, easing: 'ease-in-out',
      },
      {
        target: 'baking-tin',
        keyframes: [
          { opacity: 0, transform: 'translate(0) rotate(82deg)' },
          { opacity: 1, transform: 'translate(-30px,2px) rotate(82deg)', offset: 0.2 },
          { opacity: 1, transform: 'translate(-151px,10px) rotate(102deg)', offset: 0.6 },
          { opacity: 1, transform: 'translate(-185px,42px) rotate(0) scale(.67)', offset: 0.88 },
          { opacity: 0, transform: 'translate(-185px,42px) rotate(0) scale(.67)' },
        ],
        duration: 1400, easing: 'ease-in-out',
      },
    ],
    expressions: [{ ghost: 'assistant', expression: 'smug', at: 790 }],
    sound: 'thud',
  },
  'oven-settles': {
    steps: [
      { target: 'timer-error', keyframes: [{ opacity: 0 }], duration: 250 },
      { target: 'oven-interior', keyframes: [{ opacity: 0.19 }, { opacity: 0.69 }], duration: 760 },
      { target: 'chef-costume', keyframes: [{ transform: 'scaleY(1)' }], duration: 350 },
      { target: 'toque', keyframes: [{ opacity: 0 }], duration: 180 },
      { target: 'toque-on-chef', keyframes: [{ opacity: 1 }], duration: 180 },
      { target: 'ghost:souschef', keyframes: [{ transform: 'translateX(0)' }], duration: 350 },
    ],
    expressions: [
      { ghost: 'chef', expression: 'smug', at: 200 }, { ghost: 'taster', expression: 'offended', at: 300 },
    ],
    sound: 'click',
  },
  'smoke-404': {
    steps: [
      {
        target: 'oven-door',
        keyframes: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.96)' }, { transform: 'scaleY(.25)' }],
        duration: 520, easing: 'ease-in',
      },
      {
        target: 'smoke-letters',
        keyframes: [
          { opacity: 0, transform: 'translate(0,16px) scale(.09)' },
          { opacity: 1, transform: 'translate(21px,-5px) scale(.48)', offset: 0.32 },
          { opacity: 0.96, transform: 'translate(41px,-112px) scale(.86) rotate(-7deg)', offset: 0.79 },
          { opacity: 1, transform: 'translate(79px,-96px) scale(.9) rotate(-3deg)' },
        ],
        delay: 390, duration: 1480, easing: 'ease-out',
      },
      {
        target: 'oven-interior',
        keyframes: [{ opacity: 0.7 }, { opacity: 0.08 }],
        delay: 440, duration: 560,
      },
    ],
    expressions: [{ ghost: 'assistant', expression: 'panicked', at: 490 }],
    sound: 'gasp',
  },
  'glove-ears': {
    steps: [
      {
        target: 'oven-mitts',
        keyframes: [
          { opacity: 0, transform: 'translate(1px,0) rotate(30deg) scale(.54)' },
          { opacity: 1, transform: 'translate(6px,-28px) rotate(-26deg) scale(.75)', offset: 0.36 },
          { opacity: 1, transform: 'translate(-3px,-72px) rotate(10deg) scale(.94)', offset: 0.64 },
          { opacity: 1, transform: 'translate(0,-51px) rotate(-3deg) scale(.88)' },
        ],
        duration: 1330, easing: settle,
      },
      {
        target: 'ghost:assistant',
        keyframes: [
          { transform: 'translateX(0)' }, { transform: 'translateY(5px) scale(1.02,.95)' },
          { transform: 'translateY(0) scale(1)' },
        ],
        duration: 470, delay: 830,
      },
    ],
    expressions: [{ ghost: 'assistant', expression: 'smug', at: 970 }],
    sound: 'bell',
  },
  'garnish-fall': {
    steps: [
      {
        target: 'plated-page',
        keyframes: [{ opacity: 0, transform: 'scale(.89)' }, { opacity: 1, transform: 'scale(1)' }],
        delay: 110, duration: 400,
      },
      {
        target: 'closing-tag',
        keyframes: [
          { opacity: 0, transform: 'translate(0) rotate(-20deg) scale(.6)' },
          { opacity: 1, transform: 'translate(85px,-26px) rotate(6deg)', offset: 0.35 },
          { opacity: 1, transform: 'translate(88px,-8px) rotate(0)', offset: 0.45 },
          { opacity: 1, transform: 'translate(88px,-8px) rotate(0)', offset: 0.64 },
          { opacity: 1, transform: 'translate(115px,5px) rotate(65deg)', offset: 0.78 },
          { opacity: 1, transform: 'translate(130px,91px) rotate(165deg) scale(.8)' },
        ],
        duration: 2060, easing: 'linear',
      },
      {
        target: 'ghost:taster',
        keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(14deg) translateX(10px)' }, { transform: 'rotate(5deg)' }],
        duration: 520, delay: 1390,
      },
    ],
    expressions: [{ ghost: 'taster', expression: 'offended', at: 1460 }],
    sound: 'click',
  },
  'uncover-page': {
    steps: [
      { target: 'smoke-letters', keyframes: [{ opacity: 0 }], duration: 220 },
      { target: 'oven-door', keyframes: [{ transform: 'scaleY(1)' }], duration: 400 },
      {
        target: 'timer-done',
        keyframes: [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }],
        duration: 440,
      },
      {
        target: 'cloche',
        keyframes: [
          { opacity: 1, transform: 'translate(0) scale(1.18)' },
          { opacity: 1, transform: 'translate(0) scale(1.18)', offset: 0.32 },
          { opacity: 1, transform: 'translate(7px,-59px) rotate(17deg) scale(1.12)', offset: 0.76 },
          { opacity: 0, transform: 'translate(41px,-95px) rotate(43deg)' },
        ],
        duration: 1400, easing: 'ease-in-out',
      },
      { target: 'plated-page', keyframes: [{ opacity: 0 }, { opacity: 1, transform: 'translate(0) scale(1)' }], delay: 350, duration: 580 },
    ],
    expressions: [{ ghost: 'taster', expression: 'neutral', at: 900 }],
    sound: 'bell',
  },
  'minimalist-ovation': {
    steps: [
      {
        target: 'show-light',
        keyframes: [{ transform: 'translateX(0) scaleX(1)', opacity: 0.76 }, { transform: 'translateX(59px) scaleX(1.62)', opacity: 1 }],
        duration: 1170,
      },
      {
        target: 'taster-tear',
        keyframes: [
          { opacity: 0, transform: 'translate(0) scale(.42)' },
          { opacity: 1, transform: 'translate(2px,8px)', offset: 0.56 },
          { opacity: 1, transform: 'translate(8px,29px) scale(.9,.6)' },
        ],
        delay: 850, duration: 1030, easing: 'ease-in',
      },
      {
        target: 'bracket-confetti',
        keyframes: [
          { opacity: 0, transform: 'translateY(-93px) scale(.87)' },
          { opacity: 1, transform: 'translateY(72px) rotate(5deg) scale(1.06)', offset: 0.65 },
          { opacity: 1, transform: 'translateY(102px) rotate(-4deg) scale(1.09)' },
        ],
        delay: 490, duration: 1690, easing: 'ease-out',
      },
      {
        target: 'chef-costume',
        keyframes: [{ transform: 'scale(1)' }, { transform: 'scale(1.07,.73)' }, { transform: 'scale(1)' }],
        delay: 600, duration: 1000,
      },
    ],
    expressions: [{ ghost: 'taster', expression: 'smug', at: 620 }],
    sound: 'applause',
  },
  'kitchen-strike': {
    steps: [
      {
        target: 'alarm-light',
        keyframes: [
          { opacity: 0.07 }, { opacity: 0.89, offset: 0.3 }, { opacity: 0.27, offset: 0.59 }, { opacity: 1 },
        ],
        duration: 1800, easing: 'linear',
      },
      {
        target: 'plated-page',
        keyframes: [
          { opacity: 1, transform: 'translate(0) rotate(0)' },
          { opacity: 1, transform: 'translate(-70px,-44px) rotate(-22deg)', offset: 0.36 },
          { opacity: 1, transform: 'translate(-190px,-13px) rotate(22deg)', offset: 0.75 },
          { opacity: 1, transform: 'translate(-212px,-2px) rotate(-9deg)' },
        ],
        delay: 420, duration: 1280, easing: 'ease-in-out',
      },
      {
        target: 'strike-board',
        keyframes: [
          { opacity: 0, transform: 'translateY(-91px) rotate(0)' },
          { opacity: 1, transform: 'translateY(8px) rotate(-5deg)', offset: 0.78 },
          { opacity: 1, transform: 'translateY(0) rotate(1deg)' },
        ],
        delay: 830, duration: 1280, easing: 'ease-out',
      },
    ],
    expressions: [
      { ghost: 'assistant', expression: 'panicked', at: 430 }, { ghost: 'taster', expression: 'offended', at: 420 },
      { ghost: 'chef', expression: 'offended', at: 1060 },
    ],
    sound: 'boo',
  },
  'last-serving': {
    steps: [
      { target: 'house-dim', keyframes: [{ opacity: 0 }, { opacity: 0.38 }], duration: 1800, delay: 320 },
      {
        target: 'ghost:taster',
        keyframes: [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translate(160px,2px)' }],
        duration: 1360, easing: 'ease-in-out',
      },
      {
        target: 'ghost:souschef',
        keyframes: [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translate(-230px,10px)' }],
        delay: 130, duration: 1140, easing: 'ease-in-out',
      },
      {
        target: 'ghost:assistant',
        keyframes: [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translate(-170px,10px)' }],
        delay: 440, duration: 1000, easing: 'ease-in-out',
      },
      {
        target: 'plated-page',
        keyframes: [{ opacity: 1, transform: 'translate(0)' }, { opacity: 0, transform: 'translate(-172px,-8px) scale(.67)' }],
        delay: 340, duration: 760,
      },
      {
        target: 'last-slice',
        keyframes: [
          { opacity: 0, transform: 'translate(0) scale(.78)' },
          { opacity: 1, transform: 'translate(7px,-26px) scale(1)', offset: 0.25 },
          { opacity: 1, transform: 'translate(7px,-26px) scale(1)', offset: 0.43 },
          { opacity: 1, transform: 'translate(3px,-66px) rotate(-23deg) scale(.86)', offset: 0.67 },
          { opacity: 1, transform: 'translate(8px,-32px) rotate(7deg) scale(.96)' },
        ],
        delay: 650, duration: 1840, easing: 'ease-in-out',
      },
      {
        target: 'chef-costume',
        keyframes: [
          { transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(8px) rotate(6deg)', offset: 0.5 },
          { transform: 'translateY(2px) rotate(-2deg)' },
        ],
        delay: 1360, duration: 990,
      },
    ],
    expressions: [{ ghost: 'chef', expression: 'neutral', at: 1770 }, { ghost: 'chef', expression: 'smug', at: 2180 }],
  },
};
