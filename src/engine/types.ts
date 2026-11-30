/**
 * THE PLAY-SCRIPT SCHEMA (frozen). A play is a single default-exported
 * PlayScript object in /src/plays/<genre>/index.ts. Plays are pure data: the
 * engine renders the stage, runs animations, captions, audio, mood, reviews and
 * endings. Plays never touch the DOM, storage or audio directly.
 *
 * Text fields may contain the token {url}; the engine replaces it with the lost
 * URL as plain text (textContent), never as markup.
 */
import type { Expression, GhostOptions } from '../shared/ghost.ts';
import type { SoundKey } from './audio.ts';

export const GENRES = ['musical', 'courtroom', 'heist', 'cooking'] as const;
export type Genre = (typeof GENRES)[number];

export type EndingId = 'ovation' | 'riot' | 'empty';
export type ChoiceKind = 'prop' | 'cue' | 'direction';
export type AudienceReaction = 'applause' | 'laugh' | 'gasp' | 'boo' | 'tomatoes' | 'walkout' | 'silence';

/** A cast member. Its ghost is placed in the set at <g data-slot="<castId>">. */
export interface CastMember {
  name: string;
  expression: Expression;
  accessory?: GhostOptions['accessory'];
  tone?: GhostOptions['tone'];
}

/** A spoken line. speaker is a cast id; text may use {url}. */
export interface Line {
  speaker: string;
  text: string;
}

/**
 * One Web Animations step. target is either the value of a data-part attribute
 * in the set markup (e.g. "moon") or "ghost:<castId>" for a cast ghost.
 */
export interface AnimationStep {
  target: string;
  keyframes: Keyframe[];
  duration: number;
  delay?: number;
  easing?: string;
  iterations?: number;
}

/** Change a ghost's face at a time offset (ms) during the animation. */
export interface ExpressionCue {
  ghost: string;
  expression: Expression;
  at: number;
}

export interface StageAnimation {
  steps: AnimationStep[];
  expressions?: ExpressionCue[];
  sound?: SoundKey;
}

export interface Outcome {
  /** Stage direction, shown and announced. Required. Also the reduced-motion description. */
  caption: string;
  lines?: Line[];
  /** Change in audience mood (0–100 scale). */
  mood: number;
  /** Key into PlayScript.animations. */
  animation?: string;
  audience?: AudienceReaction;
  /** The Critic's Bad Review unlocked by this outcome (collectible). */
  review?: string;
}

export interface Choice {
  id: string;
  label: string;
  kind: ChoiceKind;
  /** Exactly one choice per act advances the show. All others are gags. */
  advances?: boolean;
  /**
   * Escalating outcomes: the 1st click plays outcomes[0], the 2nd outcomes[1],
   * and so on; the last one repeats. Advancing choices use outcomes[0] only.
   */
  outcomes: [Outcome, ...Outcome[]];
}

export interface Act {
  id: string;
  title: string;
  /** Stage direction when the act opens. */
  setting: string;
  lines: Line[];
  /** Animation key played when the act opens (optional). */
  animation?: string;
  choices: Choice[];
}

export interface Ending {
  title: string;
  caption: string;
  lines: Line[];
  animation?: string;
  audience: AudienceReaction;
}

export interface PlayScript {
  genre: Genre;
  /** Genre label for the marquee, e.g. "A Musical". */
  genreLabel: string;
  /** The lost URL this play is about when it is not the visitor's door. */
  defaultUrl: string;
  premise: string;
  /** Visual hint leaking from the door in the hallway, e.g. "Muffled singing". */
  doorHint: string;
  set: {
    viewBox: string;
    /** Authored, constant SVG markup. Use data-part="name" for animatable pieces and <g data-slot="castId"> for ghosts. */
    markup: string;
    /** Plain-language description of the set for screen readers. */
    description: string;
  };
  cast: Record<string, CastMember>;
  moodStart: number;
  acts: [Act, Act, Act];
  endings: Record<EndingId, Ending>;
  animations: Record<string, StageAnimation>;
}

/** Identity helper so play files get full type checking. */
export function definePlay(script: PlayScript): PlayScript {
  return script;
}
