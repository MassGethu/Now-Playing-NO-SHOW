import { definePlay } from '../../engine/index.ts';
import { COOKING_ANIMATIONS } from './animations.ts';
import { COOKING_SET } from './set.ts';

export default definePlay({
  genre: 'cooking',
  genreLabel: 'A Cooking Show',
  defaultUrl: '/recipes/grandmas-cookies',
  premise: 'The ghost chef bakes the missing page from scratch. The recipe calls for four tags and a working oven.',
  doorHint: 'Something sizzling. Something burning.',
  set: {
    viewBox: '0 0 640 360',
    markup: COOKING_SET,
    description:
      'A velvet-curtained television kitchen. The chef and sous-chef float behind a red prep counter with a mixing bowl and jars of HTML tags. The assistant minds a glass-fronted oven and a large timer. The taster waits at a checked-cloth table under the studio applause sign.',
  },
  cast: {
    chef: { name: 'The Chef', expression: 'smug', accessory: 'chef-hat' },
    souschef: { name: 'The Sous-Chef', expression: 'panicked', accessory: 'bowtie' },
    taster: { name: 'The Taster', expression: 'offended', accessory: 'monocle' },
    assistant: { name: 'The Assistant', expression: 'neutral', tone: 'dim' },
  },
  moodStart: 50,
  acts: [
    {
      id: 'mise-en-place',
      title: 'Mise en Place',
      setting: 'Live from Haunted Kitchen. Tonight’s recipe is {url}. The recipe card is blank on both sides.',
      lines: [
        { speaker: 'chef', text: 'Today we bake {url} from scratch. Scratch is all we have.' },
        { speaker: 'assistant', text: 'I’ve checked the back. The instructions are very consistent.' },
      ],
      animation: 'studio-open',
      choices: [
        {
          id: 'nest-divs',
          label: 'Hand the chef a <div>',
          kind: 'prop',
          outcomes: [{
            caption: 'The chef nests one cardboard <div> inside another. The stack unfolds upward like a set of pastry boxes and sticks out of the mixing bowl.',
            lines: [{ speaker: 'chef', text: 'My masterpiece will have layers. If they fit.' }],
            mood: 11,
            animation: 'div-overflow',
            audience: 'laugh',
            review: 'Seven layers of divs and the only flavour was cardboard.',
          }],
        },
        {
          id: 'preheat',
          label: 'Tell them to preheat the oven',
          kind: 'direction',
          outcomes: [{
            caption: 'The assistant turns the oven dial to 404 degrees. The glass glows red and the timer gives up counting. It reads ERROR.',
            lines: [{ speaker: 'assistant', text: 'Is it Celsius if the dial has stopped answering?' }],
            mood: -12,
            animation: 'oven-error',
            audience: 'boo',
            review: 'Baked at 404 degrees. Served at room temperature. Missing entirely.',
          }],
        },
        {
          id: 'studio-audience',
          label: 'Cue the studio audience',
          kind: 'cue',
          outcomes: [{
            caption: 'The floor manager lights the audience sign. It says APPLESAUCE. A helping flies out of the stalls and sticks to the front of the counter.',
            lines: [{ speaker: 'taster', text: 'At last. Produce.' }],
            mood: -9,
            animation: 'applesauce',
            audience: 'gasp',
            review: 'I came ready to clap. The sign gave me a side dish and a dry-cleaning bill.',
          }],
        },
        {
          id: 'pass-bowl',
          label: 'Hand over the mixing bowl',
          kind: 'prop',
          advances: true,
          outcomes: [{
            caption: 'The bowl skates across the counter. The sous-chef catches it against the mixer. It finishes doing a little bow.',
            lines: [{ speaker: 'souschef', text: 'We have a bowl. That’s the furthest we’ve got all week.' }],
            mood: 3,
            animation: 'bowling-bowl',
            audience: 'laugh',
          }],
        },
      ],
    },
    {
      id: 'mixing',
      title: 'Mixing',
      setting: 'Add ingredients until the batter looks like {url}. The cast have been advised to use their judgement.',
      lines: [
        { speaker: 'souschef', text: 'What consistency is {url} supposed to be?' },
        { speaker: 'chef', text: 'If you can see it, you’ve gone too far.' },
      ],
      choices: [
        {
          id: 'self-link',
          label: 'Add a pinch of <a href>',
          kind: 'prop',
          outcomes: [{
            caption: 'A paper link drops into the bowl. Its arrow runs around the rim and points straight back into the same batter.',
            lines: [{ speaker: 'chef', text: 'Good. It refers back to my earlier work.' }],
            mood: 8,
            animation: 'batter-loop',
            audience: 'laugh',
            review: 'The batter went round in circles. It knew the script.',
          }],
        },
        {
          id: 'fold',
          label: 'Tell them to fold gently',
          kind: 'direction',
          outcomes: [{
            caption: 'The sous-chef tackles the direction literally. The chef folds in half like a tea towel and stays folded behind the counter.',
            lines: [{ speaker: 'chef', text: 'You may unfold me when the commercial breaks.' }],
            mood: -10,
            animation: 'fold-chef',
            audience: 'gasp',
            review: 'I now know which end of the chef is the crease.',
          }],
        },
        {
          id: 'stand-mixer',
          label: 'Cue the stand mixer',
          kind: 'cue',
          outcomes: [
            {
              caption: 'The whisk rattles its housing. The chef’s big television hat takes off, spins over the set and catches on the applause sign. He was wearing a smaller hat underneath.',
              lines: [{ speaker: 'chef', text: 'The small one is for radio.' }],
              mood: 12,
              animation: 'toque-lift',
              audience: 'applause',
              review: 'The hat had lift, direction and a third act. I cannot say the same for the recipe.',
            },
            {
              caption: 'The mixer jerks again. The hat drops off the sign and lands over the taster’s monocle.',
              lines: [{ speaker: 'taster', text: 'I asked to taste the hat after the main course.' }],
              mood: 7,
              animation: 'toque-landing',
              audience: 'laugh',
              review: 'Finally, a course that arrived unasked and stayed on my head.',
            },
          ],
        },
        {
          id: 'load-oven',
          label: 'Direct the cast to put it in the oven',
          kind: 'direction',
          advances: true,
          outcomes: [{
            caption: 'The baking tin slides towards the oven sideways. It catches the lip, flips upright and disappears through the glass door.',
            lines: [{ speaker: 'assistant', text: 'I was about to turn it the right way round.' }],
            mood: 4,
            animation: 'tin-in-oven',
            audience: 'gasp',
          }],
        },
      ],
    },
    {
      id: 'bake',
      title: 'The Bake',
      setting: 'The oven glows. Something inside is becoming {url}. The timer has agreed to cooperate for the last act.',
      lines: [
        { speaker: 'chef', text: 'My masterpiece will have a golden edge and an absent middle.' },
        { speaker: 'taster', text: 'I’ve brought my own salt in case it exists.' },
      ],
      animation: 'oven-settles',
      choices: [
        {
          id: 'open-early',
          label: 'Cue the oven door early',
          kind: 'cue',
          outcomes: [{
            caption: 'The glass door drops. A puff of prop smoke comes out already cut into three numbers. It hangs over the oven reading 404.',
            lines: [{ speaker: 'assistant', text: 'There’s a number on the smoke. That feels official.' }],
            mood: -12,
            animation: 'smoke-404',
            audience: 'boo',
            review: 'The smoke was fully cooked. Everything else needed longer.',
          }],
        },
        {
          id: 'oven-mitts',
          label: 'Hand over the oven gloves',
          kind: 'prop',
          outcomes: [{
            caption: 'The assistant lifts the two red oven gloves, fits them over its head and models them as ears.',
            lines: [{ speaker: 'assistant', text: 'They fit. I can hear the baking now.' }],
            mood: 9,
            animation: 'glove-ears',
            audience: 'laugh',
            review: 'The oven gloves did more listening than the management.',
          }],
        },
        {
          id: 'garnish',
          label: 'Tell the chef to garnish it',
          kind: 'direction',
          outcomes: [{
            caption: 'The chef balances a single </> on the page. It holds perfectly for the camera, tips over the tasting table and ends up on the floor.',
            lines: [{ speaker: 'chef', text: 'We garnish until just before the last angle.' }],
            mood: -7,
            animation: 'garnish-fall',
            audience: 'gasp',
            review: 'The garnish was the best part, and it left.',
          }],
        },
        {
          id: 'serve',
          label: 'Cue the ding and serve it',
          kind: 'cue',
          advances: true,
          outcomes: [{
            caption: 'The timer spells DING. The serving lid lifts away and leaves a golden-edged blank page on the taster’s plate.',
            lines: [{ speaker: 'chef', text: 'And voilà. My masterpiece, {url}. Baked all the way through the absence.' }],
            mood: 1,
            animation: 'uncover-page',
            audience: 'silence',
          }],
        },
      ],
    },
  ],
  endings: {
    ovation: {
      title: 'Standing Ovation',
      caption: 'Angle brackets rain down from the lighting rig. The taster calls the blank page minimalist and sheds one precise tear onto the plate.',
      lines: [
        { speaker: 'taster', text: 'Minimalist. I can’t fault a single word.' },
        { speaker: 'chef', text: 'Thank you. I left every word out myself.' },
      ],
      animation: 'minimalist-ovation',
      audience: 'applause',
    },
    riot: {
      title: 'Riot',
      caption: 'The prop smoke alarm lights up. The tasting panel slides the plate straight back across the set, and the chef drops a strike placard over the prep counter.',
      lines: [{ speaker: 'chef', text: 'UNDERPAID. OVERHAUNTED. UNDERBAKED.' }],
      animation: 'kitchen-strike',
      audience: 'tomatoes',
    },
    empty: {
      title: 'Empty House',
      caption: 'The audience leaves for a snack. The chef offers the last slice of {url} to the empty seats, takes a bite, and puts it down.',
      lines: [{ speaker: 'chef', text: 'More {url} for me, then. I’ll wrap the rest in the recipe.' }],
      animation: 'last-serving',
      audience: 'walkout',
    },
  },
  animations: COOKING_ANIMATIONS,
});
