import { definePlay } from '../../engine/index.ts';
import { MUSICAL_SET } from './set.ts';

/**
 * THE MUSICAL — the reference play. The cast must sing a show about the
 * missing page. Nobody knows the words.
 */
export default definePlay({
  genre: 'musical',
  genreLabel: 'A Musical',
  defaultUrl: '/the-sound-of-404',
  premise: 'The cast must sing a show about the missing page. Nobody knows the words.',
  doorHint: 'Muffled singing. Badly.',
  set: {
    viewBox: '0 0 640 360',
    markup: MUSICAL_SET,
    description:
      'A small velvet-curtained stage. The Lead Ghost, in a top hat, stands centre under a spotlight, flanked by two chorus ghosts. A music stand holds sheet music. In the orchestra pit, a tiny ghost conductor holds a kazoo.',
  },
  cast: {
    lead: { name: 'The Lead Ghost', expression: 'smug', accessory: 'top-hat' },
    chorusLeft: { name: 'Chorus Ghost (left)', expression: 'neutral', accessory: 'bowtie' },
    chorusRight: { name: 'Chorus Ghost (right)', expression: 'neutral', accessory: 'bowtie' },
    conductor: { name: 'The Conductor', expression: 'neutral', accessory: 'wig' },
  },
  moodStart: 50,

  acts: [
    {
      id: 'overture',
      title: 'Overture (Nobody Rehearsed)',
      setting:
        'Curtain up. The orchestra is one ghost with a kazoo. The Lead Ghost stands centre stage, ready to sing about {url}, a page none of them have ever seen.',
      lines: [{ speaker: 'lead', text: 'Ladies and ghosts! Tonight’s tragedy: {url}. One page. No words. Let us begin.' }],
      animation: 'act1-open',
      choices: [
        {
          id: 'sheet-music',
          label: 'Hand the Lead Ghost the sheet music',
          kind: 'prop',
          outcomes: [
            {
              caption: 'The Lead Ghost holds the sheet music upside down and sings the notes exactly as written. The melody goes downhill. The kazoo follows it faithfully.',
              lines: [{ speaker: 'lead', text: 'Dum. Dum. Dum. DOOM.' }],
              mood: -5,
              animation: 'sheet-upside-down',
              audience: 'laugh',
              review: 'One star. The melody went downhill because the sheet music did. Literally.',
            },
            {
              caption: 'He turns the sheet the right way up. It is a shopping list. He sings it anyway, with enormous feeling.',
              lines: [{ speaker: 'lead', text: 'Eggs! Ectoplasm! Another… egg!' }],
              mood: 8,
              animation: 'sheet-shopping-list',
              audience: 'applause',
              review: 'Two stars. The shopping list had a stronger second verse than most musicals.',
            },
            {
              caption: 'The sheet music, tired of being handled, flutters into the orchestra pit. The conductor eats it, as a precaution.',
              mood: -6,
              animation: 'sheet-escapes',
              audience: 'gasp',
              review: 'The sheet music made a braver exit than I did.',
            },
          ],
        },
        {
          id: 'spotlight',
          label: 'Cue the spotlight',
          kind: 'cue',
          outcomes: [
            {
              caption: 'The spotlight swings onto the wrong ghost. The left chorus ghost panics, then sings one perfect note. The Lead Ghost is deeply offended.',
              lines: [{ speaker: 'lead', text: 'That light was contractually MINE.' }],
              mood: 10,
              animation: 'spotlight-wrong-ghost',
              audience: 'applause',
              review: 'Three stars, all for the ghost who was not supposed to be lit.',
            },
            {
              caption: 'The operator overcorrects. The spotlight sweeps the stalls and lands squarely on the Critic, who lowers a monocle and refuses to perform.',
              mood: -8,
              animation: 'spotlight-hunts',
              audience: 'gasp',
              review: 'The spotlight found me. I did not consent to being part of this production.',
            },
          ],
        },
        {
          id: 'from-the-heart',
          label: 'Tell them: “Sing from the heart!”',
          kind: 'direction',
          outcomes: [
            {
              caption: 'The Lead Ghost searches his sheet for a heart. He finds a moth. He sings to the moth. The moth leaves.',
              lines: [{ speaker: 'lead', text: 'This one’s for you, little… and it’s gone.' }],
              mood: -4,
              animation: 'heart-moth',
              audience: 'silence',
              review: 'They sang from the heart. The heart was a moth. The moth was flat.',
            },
            {
              caption: 'Asked again, the whole cast clutches where hearts would be and sighs in unison. It sounds like a draught under a door. The front row shivers.',
              mood: 3,
              animation: 'heart-sigh',
              audience: 'laugh',
              review: 'The emotional climax was a draught. I have had warmer evenings in a fridge.',
            },
          ],
        },
        {
          id: 'overture-go',
          label: 'Strike up the overture',
          kind: 'cue',
          advances: true,
          outcomes: [
            {
              caption: 'The kazoo plays the overture. All four bars of it. The chorus line drifts on, very nearly in time.',
              lines: [{ speaker: 'conductor', text: 'Bzzzz-bzz. (That was the whole overture.)' }],
              mood: 6,
              animation: 'overture',
              audience: 'applause',
            },
          ],
        },
      ],
    },
    {
      id: 'big-number',
      title: 'The Big Number',
      setting:
        'A painted moon is lowered over the stage. The big number is called “{url} (I Can’t Find You)”. The chorus forms a line, mostly.',
      lines: [{ speaker: 'lead', text: 'This one goes out to {url}. Wherever you are. Which is nowhere.' }],
      animation: 'act2-open',
      choices: [
        {
          id: 'moon',
          label: 'Lower the moon a little further',
          kind: 'prop',
          outcomes: [
            {
              caption: 'The moon, which is a balloon, slips its string and escapes stage left. A skeleton stagehand chases it with a broom.',
              mood: 7,
              animation: 'moon-escapes',
              audience: 'laugh',
              review: 'One star. The moon was a balloon. I have never felt so betrayed.',
            },
            {
              caption: 'The stagehand returns with a replacement moon. It is a dinner plate. The Lead Ghost serenades the plate, who takes it well.',
              lines: [{ speaker: 'lead', text: 'Fly me to the… plate.' }],
              mood: 4,
              animation: 'moon-plate',
              audience: 'laugh',
              review: 'The plate gave the most grounded performance of the night.',
            },
          ],
        },
        {
          id: 'key-change',
          label: 'Cue the dramatic key change',
          kind: 'cue',
          outcomes: [
            {
              caption: 'The kazoo changes key. The Lead Ghost changes key. The chorus changes key. No two of them pick the same one. It sounds like a dial-up modem with feelings.',
              mood: -10,
              animation: 'key-change',
              audience: 'boo',
              review: 'The key change went up, then sideways, then somewhere you can only reach on dial-up.',
            },
            {
              caption: 'Ordered to try again, everyone drops back to the old key except the conductor, who stays up there alone, buzzing, refusing to come down.',
              mood: -4,
              animation: 'key-change-stuck',
              audience: 'boo',
              review: 'The conductor is still holding that note. I can hear it from my car.',
            },
          ],
        },
        {
          id: 'kick-line',
          label: 'Tell the chorus to kick higher',
          kind: 'direction',
          outcomes: [
            {
              caption: 'Ghosts have no legs, so the chorus kicks with their sheets. The right-hand ghost kicks so hard it launches into the flies, then floats back down waving.',
              mood: 9,
              animation: 'kick-launch',
              audience: 'gasp',
              review: 'The chorus kicked so hard one of them left the building. Relatable.',
            },
            {
              caption: 'They kick again, carefully. Too carefully. It looks like a committee meeting hovering in place.',
              mood: -5,
              animation: 'kick-careful',
              audience: 'silence',
              review: 'A kick line performed at the speed of paperwork.',
            },
          ],
        },
        {
          id: 'confetti',
          label: 'Drop the confetti',
          kind: 'prop',
          advances: true,
          outcomes: [
            {
              caption: 'The rope marked CONFETTI drops a sandbag instead. It lands a sheet’s width from the Lead Ghost. He decides this was planned and bows to the sandbag.',
              lines: [{ speaker: 'lead', text: 'As rehearsed!' }],
              mood: 4,
              animation: 'sandbag',
              audience: 'gasp',
            },
          ],
        },
      ],
    },
    {
      id: 'finale',
      title: 'Finale (The Words Finally Arrive)',
      setting:
        'The finale. The spotlight narrows. The Lead Ghost needs one last line that rhymes with {url}. Nobody has one.',
      lines: [{ speaker: 'lead', text: 'And now, the final note, for {url}, a page we never knew…' }],
      animation: 'act3-open',
      choices: [
        {
          id: 'whisper',
          label: 'Whisper him the last line',
          kind: 'direction',
          outcomes: [
            {
              caption: 'You whisper. He mishears, and belts “Page not found, please try again” as a power ballad. It is, somehow, moving. A chorus ghost dabs its eyes with its own sheet.',
              lines: [{ speaker: 'lead', text: 'Page not fouuuund… please try agaaaain!' }],
              mood: 12,
              animation: 'power-ballad',
              audience: 'applause',
              review: 'Four stars. I wept at an error message. I will be speaking to my editor.',
            },
            {
              caption: 'He sings the error message again, louder, with a wind machine. The wind machine is the stagehand blowing very hard from the wings.',
              mood: 3,
              animation: 'wind-machine',
              audience: 'laugh',
              review: 'The wind machine was a skeleton with good lungs, which is anatomically suspicious.',
            },
          ],
        },
        {
          id: 'trapdoor',
          label: 'Cue the trapdoor',
          kind: 'cue',
          outcomes: [
            {
              caption: 'The trapdoor opens under the conductor, who keeps playing the kazoo all the way down. The note fades for an uncomfortably long time.',
              lines: [{ speaker: 'conductor', text: 'Bzzzzzzzzzzzzzzz……' }],
              mood: -8,
              animation: 'trapdoor',
              audience: 'laugh',
              review: 'The trapdoor was the most committed member of the company.',
            },
            {
              caption: 'The trapdoor opens again. The conductor climbs back out, sighs, and climbs back in by himself to save everyone time.',
              mood: 2,
              animation: 'trapdoor-again',
              audience: 'laugh',
              review: 'The conductor showed more self-awareness than the script.',
            },
          ],
        },
        {
          id: 'fake-death',
          label: 'Tell the Lead to die dramatically',
          kind: 'direction',
          outcomes: [
            {
              caption: 'The Lead Ghost clutches his sheet and collapses. The audience points out that he is already dead. He refuses to get up until applauded.',
              lines: [{ speaker: 'lead', text: 'I shall not rise. Not for less than a standing ovation.' }],
              mood: -12,
              animation: 'fake-death',
              audience: 'boo',
              review: 'He faked his death. He was already dead. Lazy writing.',
            },
            {
              caption: 'He dies again, this time in slow motion with three false endings. Each time he sits up to check whether anyone is clapping.',
              mood: -6,
              animation: 'fake-death-encore',
              audience: 'boo',
              review: 'He died four times tonight and none of them were convincing.',
            },
          ],
        },
        {
          id: 'curtain',
          label: 'Bring down the curtain',
          kind: 'cue',
          advances: true,
          outcomes: [
            {
              caption: 'The curtains close. Behind them, someone drops something heavy. Then silence, while the audience decides.',
              mood: 0,
              animation: 'curtain-close',
              audience: 'silence',
            },
          ],
        },
      ],
    },
  ],

  endings: {
    ovation: {
      title: 'Standing Ovation',
      caption:
        'The curtains part again. The ghosts in the seats rise, which for ghosts means floating slightly higher. Roses land on the stage. Most of them are roses. One is a fork.',
      lines: [{ speaker: 'lead', text: 'Thank you! I wrote every word! There were no words, and I wrote them!' }],
      animation: 'ovation',
      audience: 'applause',
    },
    riot: {
      title: 'Riot',
      caption:
        'Tomatoes arc out of the stalls. The chorus hides behind the music stand. The Lead Ghost goes on strike and unfurls a banner.',
      lines: [{ speaker: 'lead', text: 'UNDERPAID. OVERHAUNTED. I want my agent. I want a body.' }],
      animation: 'riot',
      audience: 'tomatoes',
    },
    empty: {
      title: 'Empty House',
      caption:
        'One by one, the audience drifts out through the walls. A single ghost stays, asleep in the back row. The Lead Ghost finishes the song for him, quietly, to the empty seats.',
      lines: [{ speaker: 'lead', text: '…a page we never knew. Goodnight, {url}.' }],
      animation: 'empty-house',
      audience: 'walkout',
    },
  },

  animations: {
    'act1-open': {
      steps: [
        { target: 'spotlight', keyframes: [{ opacity: 0 }, { opacity: 0.85 }], duration: 900 },
        { target: 'ghost:lead', keyframes: [{ transform: 'translateY(-30px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], duration: 900, delay: 200 },
      ],
      sound: 'chord',
    },
    'sheet-upside-down': {
      steps: [
        { target: 'sheet', keyframes: [{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(70px,-20px) rotate(180deg)' }], duration: 700 },
        { target: 'ghost:lead', keyframes: [{ transform: 'translateY(0)' }, { transform: 'translateY(6px) scale(1.05,0.92)' }, { transform: 'translateY(16px) scale(1.1,0.85)' }], duration: 1200, delay: 700 },
        { target: 'notes', keyframes: [{ opacity: 0, transform: 'translateY(0)' }, { opacity: 1, transform: 'translateY(10px)' }, { opacity: 0, transform: 'translateY(30px)' }], duration: 1200, delay: 800 },
      ],
      expressions: [{ ghost: 'lead', expression: 'neutral', at: 700 }],
      sound: 'boo',
    },
    'sheet-shopping-list': {
      steps: [
        { target: 'sheet', keyframes: [{ transform: 'translate(70px,-20px) rotate(180deg)' }, { transform: 'translate(70px,-30px) rotate(360deg) scale(1.3)' }], duration: 600 },
        { target: 'ghost:lead', keyframes: [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-14px) rotate(-6deg)' }, { transform: 'translateY(0) rotate(4deg)' }, { transform: 'translateY(0) rotate(0)' }], duration: 1400, delay: 500 },
        { target: 'notes', keyframes: [{ opacity: 0, transform: 'translateY(0) scale(1)' }, { opacity: 1, transform: 'translateY(-30px) scale(1.4)' }, { opacity: 0, transform: 'translateY(-60px) scale(1.6)' }], duration: 1400, delay: 600 },
      ],
      expressions: [{ ghost: 'lead', expression: 'smug', at: 500 }],
      sound: 'sting',
    },
    'sheet-escapes': {
      steps: [
        { target: 'sheet', keyframes: [{ transform: 'translate(70px,-30px) rotate(0)' }, { transform: 'translate(20px,-60px) rotate(-200deg)' }, { transform: 'translate(-110px,60px) rotate(-420deg) scale(0.6)', opacity: 0 }], duration: 1600, easing: 'ease-in-out' },
        { target: 'ghost:conductor', keyframes: [{ transform: 'scale(1)' }, { transform: 'scale(1.25,0.8)' }, { transform: 'scale(1)' }], duration: 500, delay: 1500 },
      ],
      expressions: [{ ghost: 'lead', expression: 'panicked', at: 200 }, { ghost: 'conductor', expression: 'smug', at: 1700 }],
      sound: 'gasp',
    },
    'spotlight-wrong-ghost': {
      steps: [
        { target: 'spotlight', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(18deg)' }, { transform: 'rotate(33deg)' }], duration: 900, easing: 'cubic-bezier(.5,1.6,.4,1)' },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-10px) scale(1.08,1.08)' }, { transform: 'translateY(-4px) scale(1.04)' }], duration: 1100, delay: 900 },
        { target: 'ghost:lead', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(-8deg) translateX(-6px)' }], duration: 500, delay: 1600 },
      ],
      expressions: [{ ghost: 'chorusLeft', expression: 'panicked', at: 900 }, { ghost: 'chorusLeft', expression: 'smug', at: 1500 }, { ghost: 'lead', expression: 'offended', at: 1600 }],
      sound: 'bell',
    },
    'spotlight-hunts': {
      steps: [
        { target: 'spotlight', keyframes: [{ transform: 'rotate(33deg)' }, { transform: 'rotate(-40deg)' }, { transform: 'rotate(25deg)' }, { transform: 'rotate(-10deg) scaleY(1.6)' }], duration: 1800, easing: 'ease-in-out' },
      ],
      expressions: [{ ghost: 'lead', expression: 'offended', at: 0 }, { ghost: 'chorusLeft', expression: 'neutral', at: 300 }],
      sound: 'gasp',
    },
    'heart-moth': {
      steps: [
        { target: 'ghost:lead', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(-10deg) scale(0.95,1.05)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(0)' }], duration: 1000 },
        { target: 'moth', keyframes: [{ opacity: 0, transform: 'translate(0,0)' }, { opacity: 1, transform: 'translate(10px,-20px) rotate(10deg)' }, { opacity: 1, transform: 'translate(80px,-90px) rotate(-20deg)' }, { opacity: 0, transform: 'translate(220px,-160px)' }], duration: 1800, delay: 900 },
      ],
      expressions: [{ ghost: 'lead', expression: 'panicked', at: 900 }, { ghost: 'lead', expression: 'asleep', at: 2400 }],
    },
    'heart-sigh': {
      steps: [
        { target: 'ghost:lead', keyframes: [{ transform: 'scale(1)' }, { transform: 'scale(1.08,0.9)' }, { transform: 'scale(1)' }], duration: 1200 },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'scale(1)' }, { transform: 'scale(1.08,0.9)' }, { transform: 'scale(1)' }], duration: 1200, delay: 80 },
        { target: 'ghost:chorusRight', keyframes: [{ transform: 'scale(1)' }, { transform: 'scale(1.08,0.9)' }, { transform: 'scale(1)' }], duration: 1200, delay: 160 },
        { target: 'curtain-left', keyframes: [{ transform: 'skewY(0)' }, { transform: 'skewY(4deg)' }, { transform: 'skewY(0)' }], duration: 1200, delay: 400 },
        { target: 'curtain-right', keyframes: [{ transform: 'skewY(0)' }, { transform: 'skewY(-4deg)' }, { transform: 'skewY(0)' }], duration: 1200, delay: 400 },
      ],
      expressions: [{ ghost: 'lead', expression: 'asleep', at: 0 }, { ghost: 'chorusLeft', expression: 'asleep', at: 0 }, { ghost: 'chorusRight', expression: 'asleep', at: 0 }, { ghost: 'lead', expression: 'smug', at: 1300 }],
    },
    overture: {
      steps: [
        { target: 'notes', keyframes: [{ opacity: 0, transform: 'translate(0,0)' }, { opacity: 1, transform: 'translate(40px,-40px)' }, { opacity: 0, transform: 'translate(120px,-80px)' }], duration: 1600, iterations: 2 },
        { target: 'ghost:conductor', keyframes: [{ transform: 'rotate(-6deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(-6deg)' }], duration: 600, iterations: 4 },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'translateX(-120px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], duration: 1400, delay: 600 },
        { target: 'ghost:chorusRight', keyframes: [{ transform: 'translateX(140px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], duration: 1600, delay: 900 },
        { target: 'spotlight', keyframes: [{ transform: 'rotate(0)' }], duration: 400 },
      ],
      expressions: [{ ghost: 'conductor', expression: 'smug', at: 0 }, { ghost: 'lead', expression: 'smug', at: 0 }, { ghost: 'chorusLeft', expression: 'neutral', at: 0 }],
      sound: 'buzz',
    },
    'act2-open': {
      steps: [
        { target: 'moon', keyframes: [{ opacity: 0, transform: 'translateY(-140px)' }, { opacity: 1, transform: 'translateY(0)' }], duration: 1400, easing: 'cubic-bezier(.3,1.4,.5,1)' },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], duration: 700, delay: 1000 },
        { target: 'ghost:chorusRight', keyframes: [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], duration: 700, delay: 1150 },
      ],
      expressions: [{ ghost: 'lead', expression: 'smug', at: 0 }],
      sound: 'chord',
    },
    'moon-escapes': {
      steps: [
        { target: 'moon', keyframes: [{ opacity: 1, transform: 'translate(0,0) rotate(0)' }, { opacity: 1, transform: 'translate(-60px,-30px) rotate(-15deg)' }, { opacity: 1, transform: 'translate(-300px,-70px) rotate(10deg)' }, { opacity: 0, transform: 'translate(-560px,-120px) rotate(-20deg)' }], duration: 2200, easing: 'ease-in' },
        { target: 'stagehand', keyframes: [{ transform: 'translateX(0)' }, { transform: 'translateX(380px) translateY(-6px)' }, { transform: 'translateX(780px)' }], duration: 2000, delay: 600, easing: 'linear' },
      ],
      expressions: [{ ghost: 'lead', expression: 'panicked', at: 400 }, { ghost: 'chorusLeft', expression: 'panicked', at: 500 }, { ghost: 'chorusRight', expression: 'panicked', at: 600 }],
      sound: 'gasp',
    },
    'moon-plate': {
      steps: [
        { target: 'stagehand', keyframes: [{ transform: 'translateX(780px)' }, { transform: 'translateX(560px)' }, { transform: 'translateX(780px)' }], duration: 1600 },
        { target: 'plate', keyframes: [{ opacity: 0, transform: 'scale(0.4) rotate(-90deg)' }, { opacity: 1, transform: 'scale(1) rotate(0)' }], duration: 700, delay: 700 },
        { target: 'ghost:lead', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(12deg) translateX(8px)' }, { transform: 'rotate(8deg) translateX(6px)' }], duration: 1100, delay: 1300 },
      ],
      expressions: [{ ghost: 'lead', expression: 'smug', at: 1300 }, { ghost: 'chorusLeft', expression: 'neutral', at: 1300 }, { ghost: 'chorusRight', expression: 'neutral', at: 1300 }],
      sound: 'bell',
    },
    'key-change': {
      steps: [
        { target: 'ghost:lead', keyframes: [{ transform: 'scale(1,1)' }, { transform: 'scale(0.9,1.25)' }, { transform: 'scale(1.1,0.85)' }, { transform: 'scale(1,1)' }], duration: 900, iterations: 2 },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'translateY(0)' }, { transform: 'translateY(-22px)' }, { transform: 'translateY(4px)' }, { transform: 'translateY(0)' }], duration: 700, iterations: 2 },
        { target: 'ghost:chorusRight', keyframes: [{ transform: 'translateY(0)' }, { transform: 'translateY(10px) scale(1.1,0.8)' }, { transform: 'translateY(0)' }], duration: 500, iterations: 3 },
        { target: 'notes', keyframes: [{ opacity: 1, transform: 'rotate(0)' }, { opacity: 1, transform: 'rotate(160deg) translate(20px,-30px)' }, { opacity: 0, transform: 'rotate(320deg) translate(40px,-60px)' }], duration: 1500 },
      ],
      expressions: [{ ghost: 'lead', expression: 'panicked', at: 0 }, { ghost: 'chorusLeft', expression: 'offended', at: 200 }, { ghost: 'chorusRight', expression: 'panicked', at: 300 }],
      sound: 'buzz',
    },
    'key-change-stuck': {
      steps: [
        { target: 'ghost:conductor', keyframes: [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-40px) scale(1.1,1.3)' }], duration: 1400, easing: 'ease-out' },
        { target: 'notes', keyframes: [{ opacity: 0, transform: 'translateY(0)' }, { opacity: 1, transform: 'translateY(-60px)' }], duration: 1400 },
      ],
      expressions: [{ ghost: 'conductor', expression: 'smug', at: 0 }, { ghost: 'lead', expression: 'offended', at: 600 }, { ghost: 'chorusLeft', expression: 'neutral', at: 600 }, { ghost: 'chorusRight', expression: 'neutral', at: 600 }],
      sound: 'buzz',
    },
    'kick-launch': {
      steps: [
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg) scale(1.05,0.95)' }, { transform: 'rotate(0)' }], duration: 600, iterations: 2 },
        { target: 'ghost:chorusRight', keyframes: [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(10px) scale(1.2,0.7)' }, { transform: 'translateY(-330px) rotate(360deg)' }, { transform: 'translateY(-330px) rotate(360deg)' }, { transform: 'translateY(0) rotate(0)' }], duration: 2600, easing: 'ease-in-out' },
      ],
      expressions: [{ ghost: 'chorusRight', expression: 'panicked', at: 300 }, { ghost: 'chorusRight', expression: 'smug', at: 2300 }, { ghost: 'lead', expression: 'offended', at: 800 }],
      sound: 'gasp',
    },
    'kick-careful': {
      steps: [
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(0)' }], duration: 1800, easing: 'linear' },
        { target: 'ghost:chorusRight', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(0)' }], duration: 1800, easing: 'linear' },
      ],
      expressions: [{ ghost: 'chorusLeft', expression: 'asleep', at: 0 }, { ghost: 'chorusRight', expression: 'asleep', at: 0 }, { ghost: 'lead', expression: 'neutral', at: 0 }],
    },
    sandbag: {
      steps: [
        { target: 'sandbag', keyframes: [{ transform: 'translateY(0)' }, { transform: 'translateY(258px)' }, { transform: 'translateY(248px) scale(1.15,0.85)' }, { transform: 'translateY(250px)' }], duration: 900, easing: 'cubic-bezier(.55,0,1,.45)' },
        { target: 'ghost:lead', keyframes: [{ transform: 'translateX(0)' }, { transform: 'translateX(-28px) scale(0.9,1.1)' }, { transform: 'translateX(-28px) rotate(20deg)' }, { transform: 'translateX(-20px) rotate(0)' }], duration: 1600, delay: 500 },
      ],
      expressions: [{ ghost: 'lead', expression: 'panicked', at: 500 }, { ghost: 'lead', expression: 'smug', at: 1600 }],
      sound: 'thud',
    },
    'act3-open': {
      steps: [
        { target: 'sandbag', keyframes: [{ transform: 'translateY(250px)' }, { transform: 'translateY(0)' }], duration: 800 },
        { target: 'spotlight', keyframes: [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0.6)' }], duration: 1000 },
        { target: 'ghost:lead', keyframes: [{ transform: 'translateX(-20px)' }, { transform: 'translateX(0)' }], duration: 800 },
      ],
      expressions: [{ ghost: 'lead', expression: 'neutral', at: 0 }],
      sound: 'chord',
    },
    'power-ballad': {
      steps: [
        { target: 'ghost:lead', keyframes: [{ transform: 'scale(1) translateY(0)' }, { transform: 'scale(1.15,1.2) translateY(-18px)' }, { transform: 'scale(1.12,1.18) translateY(-16px)' }, { transform: 'scale(1) translateY(0)' }], duration: 2400, easing: 'ease-in-out' },
        { target: 'spotlight', keyframes: [{ transform: 'scaleX(0.6)', opacity: 0.85 }, { transform: 'scaleX(1.3)', opacity: 1 }], duration: 1200, delay: 400 },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(-12deg) translateY(4px)' }, { transform: 'rotate(-12deg) translateY(4px)' }], duration: 1600, delay: 800 },
      ],
      expressions: [{ ghost: 'lead', expression: 'asleep', at: 200 }, { ghost: 'chorusLeft', expression: 'asleep', at: 900 }, { ghost: 'chorusRight', expression: 'panicked', at: 900 }],
      sound: 'chord',
    },
    'wind-machine': {
      steps: [
        { target: 'stagehand', keyframes: [{ transform: 'translateX(780px)' }, { transform: 'translateX(650px) scale(1.1,0.9)' }], duration: 700 },
        { target: 'ghost:lead', keyframes: [{ transform: 'skewX(0)' }, { transform: 'skewX(-14deg) translateX(-10px)' }, { transform: 'skewX(-20deg) translateX(-16px)' }, { transform: 'skewX(-6deg)' }], duration: 1800, delay: 500 },
        { target: 'curtain-right', keyframes: [{ transform: 'skewY(0)' }, { transform: 'skewY(-6deg) scaleX(1.2)' }, { transform: 'skewY(0)' }], duration: 1400, delay: 500 },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'translateX(0)' }, { transform: 'translateX(-40px) rotate(-10deg)' }, { transform: 'translateX(-20px)' }], duration: 1400, delay: 600 },
      ],
      expressions: [{ ghost: 'lead', expression: 'panicked', at: 800 }, { ghost: 'lead', expression: 'smug', at: 2100 }],
      sound: 'gasp',
    },
    trapdoor: {
      steps: [
        { target: 'trapdoor', keyframes: [{ transform: 'rotate(0)' }, { transform: 'rotate(80deg)' }], duration: 400 },
        { target: 'ghost:conductor', keyframes: [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(40px)', opacity: 1 }, { transform: 'translateY(220px)', opacity: 0 }], duration: 2400, delay: 300, easing: 'ease-in' },
        { target: 'notes', keyframes: [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0.6, transform: 'translateY(30px)' }, { opacity: 0, transform: 'translateY(90px)' }], duration: 2600, delay: 300 },
      ],
      expressions: [{ ghost: 'conductor', expression: 'panicked', at: 300 }, { ghost: 'lead', expression: 'smug', at: 900 }],
      sound: 'thud',
    },
    'trapdoor-again': {
      steps: [
        { target: 'ghost:conductor', keyframes: [{ transform: 'translateY(220px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(220px)', opacity: 0 }], duration: 2600 },
        { target: 'trapdoor', keyframes: [{ transform: 'rotate(80deg)' }, { transform: 'rotate(80deg)' }], duration: 2600 },
      ],
      expressions: [{ ghost: 'conductor', expression: 'asleep', at: 900 }],
      sound: 'thud',
    },
    'fake-death': {
      steps: [
        { target: 'ghost:lead', keyframes: [{ transform: 'rotate(0) translateY(0)' }, { transform: 'rotate(-12deg) translateY(-8px)' }, { transform: 'rotate(-90deg) translate(-20px, 30px)' }], duration: 1500, easing: 'cubic-bezier(.6,0,.9,.5)' },
      ],
      expressions: [{ ghost: 'lead', expression: 'panicked', at: 0 }, { ghost: 'lead', expression: 'fake-dead', at: 1300 }, { ghost: 'chorusLeft', expression: 'offended', at: 1500 }, { ghost: 'chorusRight', expression: 'offended', at: 1500 }],
      sound: 'thud',
    },
    'fake-death-encore': {
      steps: [
        { target: 'ghost:lead', keyframes: [
          { transform: 'rotate(-90deg) translate(-20px, 30px)' }, { transform: 'rotate(-30deg) translate(0,0)' },
          { transform: 'rotate(-90deg) translate(-20px, 30px)' }, { transform: 'rotate(-40deg) translate(0,0)' },
          { transform: 'rotate(-90deg) translate(-20px, 30px)' }, { transform: 'rotate(-20deg)' }, { transform: 'rotate(-90deg) translate(-20px, 30px)' },
        ], duration: 3600, easing: 'ease-in-out' },
      ],
      expressions: [{ ghost: 'lead', expression: 'neutral', at: 500 }, { ghost: 'lead', expression: 'fake-dead', at: 1000 }, { ghost: 'lead', expression: 'neutral', at: 1600 }, { ghost: 'lead', expression: 'fake-dead', at: 2200 }, { ghost: 'lead', expression: 'smug', at: 2800 }, { ghost: 'lead', expression: 'fake-dead', at: 3400 }],
      sound: 'thud',
    },
    'curtain-close': {
      steps: [
        { target: 'curtain-left', keyframes: [{ transform: 'scaleX(1)' }, { transform: 'scaleX(5.4)' }], duration: 1400, easing: 'ease-in-out' },
        { target: 'curtain-right', keyframes: [{ transform: 'scaleX(1)' }, { transform: 'scaleX(5.4)' }], duration: 1400, easing: 'ease-in-out' },
      ],
      sound: 'thud',
    },
    ovation: {
      steps: [
        { target: 'curtain-left', keyframes: [{ transform: 'scaleX(5.4)' }, { transform: 'scaleX(1)' }], duration: 1200, easing: 'ease-in-out' },
        { target: 'curtain-right', keyframes: [{ transform: 'scaleX(5.4)' }, { transform: 'scaleX(1)' }], duration: 1200, easing: 'ease-in-out' },
        { target: 'ghost:lead', keyframes: [{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(0) scale(1,0.75)' }, { transform: 'scale(1)' }], duration: 800, delay: 1200, iterations: 2 },
        { target: 'rose-1', keyframes: [{ opacity: 1, transform: 'translateY(0) rotate(0)' }, { opacity: 1, transform: 'translateY(250px) rotate(200deg)' }], duration: 1100, delay: 1300, easing: 'ease-in' },
        { target: 'rose-2', keyframes: [{ opacity: 1, transform: 'translateY(0) rotate(0)' }, { opacity: 1, transform: 'translateY(262px) rotate(-160deg)' }], duration: 1200, delay: 1500, easing: 'ease-in' },
        { target: 'rose-3', keyframes: [{ opacity: 1, transform: 'translateY(0) rotate(0)' }, { opacity: 1, transform: 'translateY(255px) rotate(90deg)' }], duration: 1000, delay: 1800, easing: 'ease-in' },
        { target: 'spotlight', keyframes: [{ transform: 'scaleX(1)', opacity: 0.85 }, { transform: 'scaleX(1.4)', opacity: 1 }], duration: 900, delay: 1000 },
      ],
      expressions: [{ ghost: 'lead', expression: 'smug', at: 1000 }, { ghost: 'chorusLeft', expression: 'smug', at: 1200 }, { ghost: 'chorusRight', expression: 'smug', at: 1200 }, { ghost: 'conductor', expression: 'smug', at: 1200 }],
      sound: 'applause',
    },
    riot: {
      steps: [
        { target: 'curtain-left', keyframes: [{ transform: 'scaleX(5.4)' }, { transform: 'scaleX(1)' }], duration: 700 },
        { target: 'curtain-right', keyframes: [{ transform: 'scaleX(5.4)' }, { transform: 'scaleX(1)' }], duration: 700 },
        { target: 'tomato-1', keyframes: [{ opacity: 1, transform: 'translate(0,0)' }, { opacity: 1, transform: 'translate(30px,-240px)' }, { opacity: 1, transform: 'translate(60px,-150px) scale(1.6,0.5)' }], duration: 1000, delay: 700, easing: 'ease-out' },
        { target: 'tomato-2', keyframes: [{ opacity: 1, transform: 'translate(0,0)' }, { opacity: 1, transform: 'translate(-10px,-260px)' }, { opacity: 1, transform: 'translate(-20px,-200px) scale(1.6,0.5)' }], duration: 1100, delay: 1000, easing: 'ease-out' },
        { target: 'tomato-3', keyframes: [{ opacity: 1, transform: 'translate(0,0)' }, { opacity: 1, transform: 'translate(-60px,-250px)' }, { opacity: 1, transform: 'translate(-90px,-140px) scale(1.6,0.5)' }], duration: 1000, delay: 1300, easing: 'ease-out' },
        { target: 'ghost:chorusLeft', keyframes: [{ transform: 'translateX(0)' }, { transform: 'translateX(-60px) scale(0.8)' }], duration: 600, delay: 900 },
        { target: 'ghost:chorusRight', keyframes: [{ transform: 'translateX(0)' }, { transform: 'translateX(80px) scale(0.8)' }], duration: 600, delay: 900 },
        { target: 'strike-sign', keyframes: [{ opacity: 0, transform: 'scaleY(0)' }, { opacity: 1, transform: 'scaleY(1.1)' }, { opacity: 1, transform: 'scaleY(1)' }], duration: 700, delay: 2100 },
      ],
      expressions: [{ ghost: 'lead', expression: 'offended', at: 800 }, { ghost: 'chorusLeft', expression: 'panicked', at: 800 }, { ghost: 'chorusRight', expression: 'panicked', at: 800 }, { ghost: 'conductor', expression: 'panicked', at: 800 }],
      sound: 'boo',
    },
    'empty-house': {
      steps: [
        { target: 'curtain-left', keyframes: [{ transform: 'scaleX(5.4)' }, { transform: 'scaleX(1)' }], duration: 1600 },
        { target: 'curtain-right', keyframes: [{ transform: 'scaleX(5.4)' }, { transform: 'scaleX(1)' }], duration: 1600 },
        { target: 'spotlight', keyframes: [{ opacity: 0.85, transform: 'scaleX(1)' }, { opacity: 0.3, transform: 'scaleX(0.45)' }], duration: 2200, delay: 800 },
        { target: 'ghost:lead', keyframes: [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(6px) rotate(-4deg) scale(0.95)' }], duration: 2000, delay: 1200 },
      ],
      expressions: [{ ghost: 'lead', expression: 'asleep', at: 1400 }, { ghost: 'chorusLeft', expression: 'asleep', at: 1600 }, { ghost: 'chorusRight', expression: 'asleep', at: 1700 }, { ghost: 'conductor', expression: 'asleep', at: 1800 }],
      sound: 'thud',
    },
  },
});
