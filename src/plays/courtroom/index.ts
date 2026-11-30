import { definePlay } from '../../engine/index.ts';
import { COURTROOM_ANIMATIONS } from './animations.ts';
import { COURTROOM_SET } from './set.ts';

export default definePlay({
  genre: 'courtroom',
  genreLabel: 'A Courtroom Drama',
  defaultUrl: '/terms-and-conditions-v2-FINAL',
  premise: 'The missing page is on trial for disappearing. Its chair has been charged with contempt.',
  doorHint: 'A gavel, banging off-beat.',
  set: {
    viewBox: '0 0 640 360',
    markup: COURTROOM_SET,
    description:
      'Velvet curtains frame a courtroom set. A wigged ghost sits at a raised judge’s bench. Six skeletons fill the jury box, one asleep. A spotlight shines on the empty defendant’s chair between the prosecutor and the witness stand. The stenographer waits at a typing machine.',
  },
  cast: {
    judge: { name: 'Judge', expression: 'smug', accessory: 'wig' },
    prosecutor: { name: 'Prosecutor', expression: 'offended', accessory: 'bowtie' },
    stenographer: { name: 'Stenographer', expression: 'neutral', tone: 'dim' },
    witness: { name: 'The Usher', expression: 'offended', accessory: 'cap' },
    surprise: { name: 'Guest Witness', expression: 'neutral', accessory: 'top-hat', tone: 'dim' },
  },
  moodStart: 50,
  acts: [
    {
      id: 'all-rise',
      title: 'All Rise (Most of Them)',
      setting: 'Court is in session. The Internet v. {url}. The defendant’s chair is empty. The court takes this personally.',
      lines: [
        { speaker: 'prosecutor', text: 'The defendant, {url}, is charged with failure to appear. Ever.' },
        { speaker: 'judge', text: 'Your Spookiness will do. We can dispense with the modesty.' },
      ],
      animation: 'court-opens',
      choices: [
        {
          id: 'hand-gavel',
          label: 'Hand the judge the gavel',
          kind: 'prop',
          outcomes: [
            {
              caption: 'The judge tests the gavel. The bench folds forward on its scenery hinge. The gavel lands on a brace marked FLAT 2.',
              lines: [{ speaker: 'judge', text: 'The court will stand. Its furniture may sit.' }],
              mood: -11,
              animation: 'bench-folds',
              audience: 'boo',
              review: 'The gavel had better comic timing than the judge. The bench knew when to fold.',
            },
            {
              caption: 'The judge taps the gavel very gently. A juror gasps so hard its prop jaw drops onto the rail.',
              lines: [{ speaker: 'stenographer', text: 'One jaw. Entered into evidence.' }],
              mood: 8,
              animation: 'jaw-drops',
              audience: 'laugh',
              review: 'Two stars. A member of the jury lost the argument by several teeth.',
            },
          ],
        },
        {
          id: 'call-defendant',
          label: 'Call the defendant',
          kind: 'direction',
          outcomes: [
            {
              caption: 'The cast leans toward the defendant. A stagehand turns the empty chair for its big entrance. It presents the court with its back.',
              lines: [{ speaker: 'judge', text: 'Let the record show that the chair is refusing to cooperate.' }],
              mood: 9,
              animation: 'chair-turns',
              audience: 'laugh',
              review: 'Three stars. The chair turned in the only performance with a clear point of view.',
            },
          ],
        },
        {
          id: 'dramatic-music',
          label: 'Cue the dramatic music',
          kind: 'cue',
          outcomes: [
            {
              caption: 'The music cue lands on the stenographer’s desk. They type DUN DUN DUNNN in enormous letters and read it back to the court.',
              lines: [{ speaker: 'stenographer', text: 'Dun. Dun. Dunnn. Would you like the last one read back?' }],
              mood: -8,
              animation: 'types-the-sting',
              audience: 'boo',
              review: 'The score was typed in all caps. I miss the orchestra and have never met it.',
            },
          ],
        },
        {
          id: 'swear-in',
          label: 'Swear in the jury',
          kind: 'cue',
          advances: true,
          outcomes: [
            {
              caption: 'The jurors raise six hands. Five are bones. A stagehand raises a red glove for the one who is still asleep.',
              lines: [{ speaker: 'judge', text: 'Close enough. Bring in the evidence.' }],
              mood: 3,
              animation: 'oath',
              audience: 'laugh',
            },
          ],
        },
      ],
    },
    {
      id: 'exhibit-a',
      title: 'Exhibit A (There Is No Exhibit A)',
      setting: 'The prosecution wheels in a covered exhibit. It promises incontrovertible evidence against {url}. The cover does most of the work.',
      lines: [{ speaker: 'prosecutor', text: 'The evidence speaks for itself. We have asked it several times.' }],
      animation: 'exhibits-ready',
      choices: [
        {
          id: 'reveal-exhibit',
          label: 'Reveal Exhibit A',
          kind: 'prop',
          outcomes: [
            {
              caption: 'The cloth flies up. The frame is empty. The jury gasps together because that is what the cue card says.',
              lines: [{ speaker: 'prosecutor', text: 'You can see the absence better from the stalls.' }],
              mood: 8,
              animation: 'exhibit-is-empty',
              audience: 'gasp',
              review: 'Exhibit A contained a gap. The gap held my attention through two recesses.',
            },
          ],
        },
        {
          id: 'cross-examine',
          label: 'Cross-examine the witness',
          kind: 'direction',
          outcomes: [
            {
              caption: 'The usher mistakes the witness stand for the information desk. An arrow marked REAL PAGE unfolds across the court.',
              lines: [
                { speaker: 'prosecutor', text: 'Where were you when {url} disappeared?' },
                { speaker: 'witness', text: 'Back through the hallway. Take the suggested page. That also answers your next question.' },
              ],
              mood: -10,
              animation: 'witness-directions',
              audience: 'boo',
              review: 'The witness gave directions to every page except the one in the script.',
            },
          ],
        },
        {
          id: 'surprise-witness',
          label: 'Cue the surprise witness',
          kind: 'cue',
          outcomes: [
            {
              caption: 'The wings door swings wide. A ghost makes a grand entrance, reads the docket and backs out. Their WRONG TRIAL cue card gets caught above the door.',
              lines: [{ speaker: 'surprise', text: 'I was told this was a custody dispute over a hat.' }],
              mood: 10,
              animation: 'wrong-witness',
              audience: 'laugh',
              review: 'The surprise witness was equally surprised. A rare moment of solidarity with the audience.',
            },
          ],
        },
        {
          id: 'hand-case-file',
          label: 'Hand the judge the case file',
          kind: 'prop',
          advances: true,
          outcomes: [
            {
              caption: 'The judge receives a whole folder containing one tiny slip. He fits his stage monocle and magnifies the only print on it: 404.',
              lines: [{ speaker: 'judge', text: 'Four. Nought. Four. Please strike the rest from the record.' }],
              mood: 3,
              animation: 'read-the-file',
              audience: 'gasp',
            },
          ],
        },
      ],
    },
    {
      id: 'the-verdict',
      title: 'The Verdict',
      setting: 'The jury deliberates on {url}. One juror deliberates with his eyes closed. Nobody wants to disturb his process.',
      lines: [{ speaker: 'judge', text: 'Does {url} have anything to say for itself? Let the record show: nothing.' }],
      animation: 'verdict-ready',
      choices: [
        {
          id: 'order-in-court',
          label: 'Call for order in the court',
          kind: 'direction',
          outcomes: [
            {
              caption: 'The judge strikes the gavel. The stagehand pulls the bench’s trap lever a page early. His Spookiness sinks until only his wig is visible.',
              lines: [{ speaker: 'judge', text: 'Order. A little lower. Thank you.' }],
              mood: -12,
              animation: 'judge-sinks',
              audience: 'boo',
              review: 'Justice was eventually served below desk level.',
            },
          ],
        },
        {
          id: 'closing-argument',
          label: 'Cue the closing argument',
          kind: 'cue',
          outcomes: [
            {
              caption: 'The prosecutor leans into his argument. His sheet snags on the jury rail and slips off. There is nobody inside it. The bow tie still faces the bench.',
              lines: [{ speaker: 'stenographer', text: 'The prosecution rests. It appears to be cotton.' }],
              mood: -9,
              animation: 'sheet-comes-off',
              audience: 'gasp',
              review: 'The closing argument had plenty of fabric and no substance.',
            },
          ],
        },
        {
          id: 'pass-verdict',
          label: 'Pass the verdict note',
          kind: 'prop',
          outcomes: [
            {
              caption: 'The jury passes the note down the row. Someone folds it. A paper aeroplane circles the chair and noses into the judge’s bench.',
              lines: [{ speaker: 'judge', text: 'The jury has arrived at a landing.' }],
              mood: 12,
              animation: 'flying-verdict',
              audience: 'laugh',
              review: 'Four stars. The verdict had elevation, direction and no visible understanding of the law.',
            },
          ],
        },
        {
          id: 'read-verdict',
          label: 'Read the verdict',
          kind: 'cue',
          advances: true,
          outcomes: [
            {
              caption: 'The verdict placard comes down on a rope. Its stagehand lowers it upside down before turning it for the court’s decision.',
              mood: 0,
              animation: 'lower-verdict',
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
      caption: 'The jury launches six hats into the air. A loose prop skull goes up with them and lands facing the empty chair. The judge bows.',
      lines: [{ speaker: 'judge', text: '{url} is not guilty, by reason of never having existed.' }],
      animation: 'ovation',
      audience: 'applause',
    },
    riot: {
      title: 'Riot',
      caption: 'The skeleton jury rushes the bench. Paperwork and tomatoes fly. The judge steadies the set with a strike banner.',
      lines: [{ speaker: 'judge', text: 'UNDERPAID. OVERHAUNTED. And I brought my own wig.' }],
      animation: 'riot',
      audience: 'tomatoes',
    },
    empty: {
      title: 'Empty House',
      caption: 'The cast drifts into the wings. The stenographer types AND THEN EVERYONE LEFT to empty seats. One juror sleeps through adjournment.',
      lines: [{ speaker: 'stenographer', text: 'The court adjourns the case of {url}. No objections. No one left to make any.' }],
      animation: 'empty-house',
      audience: 'walkout',
    },
  },
  animations: COURTROOM_ANIMATIONS,
});
