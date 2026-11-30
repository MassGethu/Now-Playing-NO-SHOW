import type { AnimationStep, StageAnimation } from '../../engine/index.ts';

function fadeOut(target: string, duration: number): AnimationStep {
  return { target, duration, keyframes: [{ offset: 0 }, { opacity: 0 }] };
}

function settle(target: string, duration: number, transform: string, delay = 0): AnimationStep {
  return { target, duration, delay, keyframes: [{ offset: 0 }, { transform }] };
}

export const HEIST_ANIMATIONS = {
  'house-in': {
    steps: [
      { target: 'ghost:mastermind', duration: 680, keyframes: [
        { opacity: 0, transform: 'translateX(-35px) rotate(-9deg)' },
        { opacity: 1, transform: 'translateX(0) rotate(0)' },
      ] },
    ],
    sound: 'chord',
  },
  'ceiling-job': {
    steps: [
      { target: 'napkin', duration: 1060, keyframes: [
        { transform: 'translate(0) rotate(0)' },
        { transform: 'translate(9px,-55px) rotate(4deg)', offset: .45 },
        { transform: 'translate(13px,-61px) rotate(180deg)' },
      ] },
      settle('ghost:mastermind', 760, 'translateY(-8px) rotate(-13deg) scaleY(1.09)', 420),
      { target: 'ceiling-mark', duration: 590, delay: 900, keyframes: [
        { opacity: 0, transform: 'translateX(-19px) skewX(14deg)' },
        { opacity: 1, transform: 'translateX(0) skewX(0)' },
      ] },
    ],
    expressions: [{ ghost: 'mastermind', expression: 'smug', at: 900 }],
    sound: 'click',
  },
  'cuckoo-clock': {
    steps: [
      { target: 'clock-hand', duration: 1450, keyframes: [
        { transform: 'rotate(0turn)' }, { transform: 'rotate(5.13turn)' },
      ], easing: 'ease-in-out' },
      { target: 'cuckoo', duration: 1620, delay: 190, keyframes: [
        { opacity: 0, transform: 'scaleX(.2) translateX(-8px)' },
        { opacity: 1, transform: 'scaleX(1.04)', offset: .16 },
        { opacity: 0, transform: 'scaleX(.37)', offset: .29 },
        { opacity: 1, transform: 'scaleX(1.12)', offset: .5 },
        { opacity: .6, transform: 'scaleX(.62) rotate(0)', offset: .65 },
        { opacity: 1, transform: 'scaleX(1) rotate(8deg)' },
      ], easing: 'linear' },
    ],
    expressions: [
      { ghost: 'safecracker', expression: 'neutral', at: 200 },
      { ghost: 'safecracker', expression: 'offended', at: 940 },
    ],
    sound: 'bell',
  },
  'house-lights': {
    steps: [
      { target: 'house-lights', duration: 1150, keyframes: [
        { opacity: 0 }, { opacity: .34, offset: .45 }, { opacity: 1 },
      ] },
      { target: 'waving-house', duration: 1520, delay: 520, keyframes: [
        { opacity: 0, transform: 'translateY(31px) skewX(0)' },
        { opacity: 1, transform: 'skewX(-13deg)', offset: .35 },
        { opacity: 1, transform: 'skewX(13deg)', offset: .62 },
        { opacity: 1, transform: 'translateY(3px) skewX(-6deg)' },
      ], easing: 'ease-in-out' },
      settle('ghost:mastermind', 420, 'scale(1.16,.85) rotate(3deg)', 550),
      settle('ghost:driver', 570, 'translateY(11px) scaleY(.86)', 640),
    ],
    expressions: [
      { ghost: 'mastermind', expression: 'panicked', at: 580 },
      { ghost: 'driver', expression: 'panicked', at: 650 },
    ],
  },
  'wrong-vent': {
    steps: [
      fadeOut('waving-house', 500),
      fadeOut('house-lights', 620),
      fadeOut('ceiling-mark', 570),
      fadeOut('napkin', 670),
      fadeOut('cuckoo', 740),
      { target: 'ghost:mastermind', duration: 1460, keyframes: [
        { offset: 0 },
        { transform: 'translate(56px,-46px) scale(.85) rotate(16deg)', offset: .45 },
        { transform: 'translate(35px,-28px) scale(1.11,.81) rotate(-15deg)', offset: .64 },
        { transform: 'translate(45px,6px) scale(1) rotate(0)' },
      ], easing: 'ease-in-out' },
      { target: 'duct-grille', duration: 670, delay: 460, keyframes: [
        { transform: 'scaleX(1)' }, { transform: 'scaleX(-.65)', offset: .74 },
        { transform: 'scaleX(-.54)' },
      ] },
    ],
    expressions: [
      { ghost: 'mastermind', expression: 'panicked', at: 630 },
      { ghost: 'mastermind', expression: 'neutral', at: 1100 },
      { ghost: 'driver', expression: 'neutral', at: 1200 },
    ],
    sound: 'thud',
  },
  'rig-strings': {
    steps: [
      { target: 'string-grid', duration: 820, keyframes: [
        { opacity: 0, transform: 'scaleX(.1) skewY(-7deg)' },
        { opacity: 1, transform: 'scaleX(1.03) skewY(2deg)', offset: .76 },
        { opacity: 1, transform: 'scaleX(1) skewY(0)' },
      ] },
      settle('ghost:driver', 530, 'scale(1)'),
      settle('ghost:lookout', 680, 'rotate(-12deg) scaleY(.87)'),
    ],
    expressions: [{ ghost: 'safecracker', expression: 'panicked', at: 210 }],
    sound: 'chord',
  },
  'straight-through': {
    steps: [
      { target: 'ghost:mastermind', duration: 1540, keyframes: [
        { offset: 0 },
        { transform: 'translate(42px,10px) rotate(-31deg) scale(.94,.72)', offset: .22 },
        { transform: 'translate(126px,1px) rotate(0) scale(1)', offset: .56 },
        { transform: 'translateX(175px)', offset: .77 },
        { transform: 'translate(81px,5px) scale(1) rotate(-8deg)' },
      ], easing: 'ease-in-out' },
      { target: 'bike-bell', duration: 860, delay: 720, keyframes: [
        { opacity: 0, transform: 'rotate(0) scale(.6)' },
        { opacity: 1, transform: 'rotate(-24deg) scale(1.08)', offset: .24 },
        { opacity: 1, transform: 'rotate(20deg)', offset: .46 },
        { opacity: 1, transform: 'rotate(-5deg) scale(1)' },
      ] },
    ],
    expressions: [{ ghost: 'mastermind', expression: 'offended', at: 780 }],
    sound: 'bell',
  },
  'mirror-alarm': {
    steps: [
      { target: 'mirror', duration: 870, keyframes: [
        { opacity: 0, transform: 'translateY(20px) scale(.65) rotate(20deg)' },
        { opacity: 1, transform: 'translateY(-6px) scale(1) rotate(-21deg)' },
      ] },
      { target: 'mirror-string', duration: 820, delay: 470, keyframes: [
        { opacity: 0, transform: 'scaleX(.1)' },
        { opacity: 1, transform: 'scaleX(1)' },
      ] },
      { target: 'ghost:lookout', duration: 1000, delay: 580, keyframes: [
        { offset: 0 },
        { transform: 'translateY(-26px) rotate(8deg) scale(1.05,1.14)', offset: .28 },
        { transform: 'translateY(-5px) rotate(21deg) scale(.94,1.03)' },
      ] },
    ],
    expressions: [
      { ghost: 'lookout', expression: 'panicked', at: 680 },
    ],
    sound: 'gasp',
  },
  'guard-ties-bow': {
    steps: [
      { target: 'guard', duration: 2180, keyframes: [
        { transform: 'translateX(0) rotate(0)' },
        { transform: 'translateX(243px) rotate(7deg)', offset: .47 },
        { transform: 'translate(243px,4px) rotate(17deg)', offset: .65 },
        { transform: 'translateX(0) rotate(0)' },
      ], easing: 'linear' },
      { target: 'string-grid', duration: 610, delay: 960, keyframes: [
        { opacity: 1, transform: 'scaleX(1) skewY(0)' },
        { opacity: 1, transform: 'scaleX(.12) skewY(13deg)', offset: .72 },
        { opacity: 0, transform: 'scaleX(0)' },
      ] },
      { target: 'string-bow', duration: 540, delay: 1320, keyframes: [
        { opacity: 0, transform: 'scale(.2) rotate(-35deg)' },
        { opacity: 1, transform: 'scale(1) rotate(0)' },
      ] },
    ],
    sound: 'click',
  },
  'open-vault': {
    steps: [
      fadeOut('string-grid', 680),
      fadeOut('string-bow', 620),
      fadeOut('mirror', 470),
      fadeOut('mirror-string', 390),
      fadeOut('bike-bell', 480),
      { target: 'stethoscope', duration: 1660, keyframes: [
        { opacity: 0, transform: 'translate(-40px,14px) rotate(-24deg)' },
        { opacity: 1, transform: 'translate(45px,-33px) rotate(-11deg)', offset: .45 },
        { opacity: 0, transform: 'translate(60px,22px) rotate(47deg)' },
      ] },
      { target: 'safe-dial', duration: 870, delay: 430, keyframes: [
        { transform: 'rotate(0turn)' }, { transform: 'rotate(3.08turn)' },
      ], easing: 'ease-in-out' },
      { target: 'safe-door', duration: 870, delay: 1100, keyframes: [
        { transform: 'scaleX(1)' }, { transform: 'scaleX(-.16)', offset: .82 },
        { transform: 'scaleX(-.1)' },
      ] },
    ],
    expressions: [{ ghost: 'safecracker', expression: 'panicked', at: 1050 }],
    sound: 'click',
  },
  'reveal-note': {
    steps: [
      { target: 'empty-note', duration: 820, keyframes: [
        { opacity: 0, transform: 'translateY(-23px) rotate(-8deg)' },
        { opacity: 1, transform: 'translateY(0) rotate(5deg)' },
      ] },
      settle('ghost:mastermind', 800, 'translate(86px,3px) rotate(6deg)'),
      settle('ghost:safecracker', 820, 'translateX(17px) rotate(-8deg)'),
      settle('ghost:lookout', 620, 'translate(-115px,-7px) rotate(-10deg) scaleY(.9)'),
    ],
    expressions: [
      { ghost: 'mastermind', expression: 'neutral', at: 560 },
      { ghost: 'safecracker', expression: 'offended', at: 570 },
      { ghost: 'lookout', expression: 'asleep', at: 590 },
    ],
  },
  'lift-nothing': {
    steps: [
      { target: 'invisible-loot', duration: 1890, keyframes: [
        { opacity: 0, transform: 'translate(0) scale(.84)' },
        { opacity: 1, transform: 'translate(-7px,-19px) rotate(-7deg)', offset: .3 },
        { opacity: 1, transform: 'translate(-91px,-11px) rotate(2deg)', offset: .69 },
        { opacity: 1, transform: 'translate(-116px,31px) rotate(0)' },
      ], easing: 'ease-in-out' },
      { target: 'ghost:mastermind', duration: 1700, delay: 190, keyframes: [
        { offset: 0 }, { transform: 'translate(100px,-7px) scale(1.02,.9)', offset: .27 },
        { transform: 'translate(32px,11px) rotate(14deg) scaleY(.88)' },
      ], easing: 'ease-in-out' },
      { target: 'ghost:safecracker', duration: 1690, delay: 200, keyframes: [
        { offset: 0 }, { transform: 'translate(24px,-7px) rotate(-12deg)', offset: .27 },
        { transform: 'translate(-30px,12px) rotate(-14deg) scaleY(.88)' },
      ], easing: 'ease-in-out' },
    ],
    expressions: [{ ghost: 'mastermind', expression: 'smug', at: 1650 }],
  },
  'kazoo-alarm': {
    steps: [
      { target: 'kazoo-player', duration: 1840, keyframes: [
        { transform: 'translateX(0) rotate(0)' },
        { transform: 'translate(136px,-17px) rotate(12deg)', offset: .39 },
        { transform: 'translate(149px,0) rotate(-9deg) scale(1.02,.92)', offset: .54 },
        { transform: 'translateX(141px) rotate(0)' },
      ], easing: 'ease-in-out' },
      { target: 'kazoo-card', duration: 910, delay: 730, keyframes: [
        { opacity: 0, transform: 'translate(-19px,21px) scale(.45)' },
        { opacity: 1, transform: 'translate(9px,-10px) scale(1) rotate(-5deg)' },
      ] },
    ],
    expressions: [{ ghost: 'driver', expression: 'offended', at: 920 }],
    sound: 'buzz',
  },
  'kazoo-out-of-breath': {
    steps: [
      fadeOut('kazoo-card', 400),
      { target: 'kazoo-player', duration: 1310, keyframes: [
        { offset: 0 }, { transform: 'translate(140px,-10px) rotate(-16deg)', offset: .32 },
        { transform: 'translate(159px,19px) rotate(68deg) scaleY(.87)' },
      ] },
      { target: 'breath-card', duration: 770, delay: 540, keyframes: [
        { opacity: 0, transform: 'translate(-9px,23px) rotate(12deg)' },
        { opacity: 1, transform: 'translate(5px,62px) rotate(21deg)' },
      ] },
    ],
    expressions: [{ ghost: 'driver', expression: 'neutral', at: 825 }],
  },
  'cart-pirouette': {
    steps: [
      { target: 'bag', duration: 790, keyframes: [
        { opacity: 0, transform: 'translate(4px,-14px) scale(.7) rotate(-15deg)' },
        { opacity: 1, transform: 'translate(0,27px) scale(1,.82) rotate(3deg)', offset: .66 },
        { opacity: 0, transform: 'translate(-3px,34px) scale(.85,.62) rotate(7deg)' },
      ] },
      { target: 'cart', duration: 1720, delay: 410, keyframes: [
        { transform: 'translateX(0) rotate(0deg) scaleX(1)' },
        { transform: 'translateX(-16px) rotate(-16deg) scaleX(.95)', offset: .17 },
        { transform: 'translateX(-32px) rotate(3deg) scaleX(-.67)', offset: .46 },
        { transform: 'translateX(-56px) rotate(-23deg) scaleX(.86)', offset: .77 },
        { transform: 'translateX(-42px) rotate(-11deg) scaleX(1)' },
      ], easing: 'ease-in-out' },
      { target: 'loose-wheel', duration: 1120, delay: 560, keyframes: [
        { transform: 'translate(0,0) rotate(0)' },
        { transform: 'translate(-54px,20px) rotate(-1turn)', offset: .38 },
        { transform: 'translate(-144px,5px) rotate(-3turn)' },
      ], easing: 'ease-in' },
    ],
    expressions: [{ ghost: 'driver', expression: 'panicked', at: 545 }],
    sound: 'thud',
  },
  'getaway-mark': {
    steps: [
      fadeOut('invisible-loot', 300),
      fadeOut('kazoo-card', 410),
      fadeOut('breath-card', 410),
      fadeOut('kazoo-player', 490),
      { target: 'escape-arrow', duration: 900, keyframes: [
        { opacity: 0, transform: 'translateY(-75px) rotate(-14deg)' },
        { opacity: 1, transform: 'translateY(9px) rotate(0)' },
      ] },
      { target: 'cart', duration: 1230, delay: 470, keyframes: [
        { offset: 0 }, { transform: 'translateX(-57px) rotate(-5deg)', offset: .64 },
        { transform: 'translateX(-36px) rotate(0)' },
      ] },
    ],
    expressions: [{ ghost: 'driver', expression: 'smug', at: 1300 }],
    sound: 'click',
  },
  'empty-bag-bow': {
    steps: [
      fadeOut('escape-arrow', 380),
      { target: 'cart', duration: 2210, keyframes: [
        { offset: 0 }, { transform: 'translateX(180px)', offset: .4 },
        { transform: 'translateX(180px)', offset: .55 }, { transform: 'translateX(0)' },
      ] },
      { target: 'bag', duration: 1410, delay: 890, keyframes: [
        { opacity: 0, transform: 'translate(110px,1px) scaleX(.6) rotate(13deg)' },
        { opacity: 1, transform: 'translate(-112px,-66px) scaleX(.72) rotate(-12deg)', offset: .74 },
        { opacity: 1, transform: 'translate(-137px,-78px) scaleX(.55) rotate(-5deg)' },
      ] },
      { target: 'ghost:mastermind', duration: 1480, delay: 680, keyframes: [
        { offset: 0 }, { transform: 'translate(145px,21px) scaleY(.75)', offset: .66 },
        { transform: 'translate(152px,13px) scaleY(1.03)' },
      ] },
      { target: 'ghost:safecracker', duration: 1220, delay: 900, keyframes: [
        { offset: 0 }, { transform: 'translate(123px,24px) scaleY(.65)', offset: .63 },
        { transform: 'translate(115px,14px) scaleY(.95)' },
      ] },
    ],
    expressions: [
      { ghost: 'mastermind', expression: 'smug', at: 1450 },
      { ghost: 'safecracker', expression: 'smug', at: 1650 },
    ],
    sound: 'applause',
  },
  'lamp-arrest': {
    steps: [
      fadeOut('escape-arrow', 340),
      { target: 'lamp-head', duration: 820, keyframes: [
        { transform: 'rotate(0)' }, { transform: 'rotate(-26deg)' },
      ] },
      { target: 'lamp-beam', duration: 1020, delay: 380, keyframes: [
        { opacity: 0, transform: 'scaleX(.32)' },
        { opacity: 1, transform: 'scaleX(1)' },
      ] },
      { target: 'tomato-left', duration: 1000, delay: 530, keyframes: [
        { opacity: 0, transform: 'translate(0,0)' },
        { opacity: 1, transform: 'translate(22px,-174px) rotate(140deg)', offset: .53 },
        { opacity: 1, transform: 'translate(50px,-83px) rotate(290deg) scale(1.4,.73)' },
      ] },
      { target: 'tomato-right', duration: 980, delay: 690, keyframes: [
        { opacity: 0, transform: 'translate(0,0)' },
        { opacity: 1, transform: 'translate(18px,-203px) rotate(-83deg)', offset: .58 },
        { opacity: 1, transform: 'translate(57px,-105px) rotate(-180deg) scale(1.26,.64)' },
      ] },
      { target: 'usher-flat', duration: 1390, delay: 760, keyframes: [
        { opacity: 0, transform: 'translateX(0) rotate(-3deg)' },
        { opacity: 1, transform: 'translate(-300px,22px) rotate(8deg)', offset: .84 },
        { opacity: 1, transform: 'translate(-292px,22px) rotate(-3deg)' },
      ] },
      settle('ghost:mastermind', 960, 'translate(73px,18px) rotate(-14deg) scaleY(.77)', 670),
      settle('ghost:safecracker', 730, 'translateX(89px) scaleY(.82)', 810),
    ],
    expressions: [
      { ghost: 'mastermind', expression: 'offended', at: 840 },
      { ghost: 'safecracker', expression: 'panicked', at: 950 },
    ],
    sound: 'boo',
  },
  'vault-nap': {
    steps: [
      fadeOut('escape-arrow', 400),
      fadeOut('empty-note', 1310),
      { target: 'ghost:mastermind', duration: 1460, keyframes: [
        { offset: 0 }, { transform: 'translate(61px,2px) rotate(-9deg)', offset: .41 },
        { transform: 'translate(46px,11px) rotate(5deg) scaleY(.92)' },
      ] },
      { target: 'ghost:lookout', duration: 1670, delay: 330, keyframes: [
        { offset: 0 },
        { transform: 'translate(272px,-150px) rotate(-9deg)', offset: .71 },
        { transform: 'translate(283px,-140px) rotate(21deg) scale(.89,.81)' },
      ], easing: 'ease-in-out' },
      { target: 'empty-spotlight', duration: 1190, delay: 990, keyframes: [
        { opacity: 0 }, { opacity: 1 },
      ] },
    ],
    expressions: [{ ghost: 'lookout', expression: 'asleep', at: 710 }],
  },
} satisfies Record<string, StageAnimation>;
