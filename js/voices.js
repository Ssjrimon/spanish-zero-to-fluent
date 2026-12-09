// Voice catalogue + audio file paths (pure: no DOM, shared with the Node tools).
import { hash } from './hash.js';
import { speakable } from './text.js';

/** The two main voices: short name -> edge-tts voice id. Files live in audio/<short>/. */
export const MAIN_VOICES = { dalia: 'es-MX-DaliaNeural', jorge: 'es-MX-JorgeNeural' };

/** Directory (relative to audio/) for a voice; main voices by short name or full id, others under accents/. */
export function voiceDir(voice) {
  if (MAIN_VOICES[voice]) return voice;
  const main = Object.keys(MAIN_VOICES).find((k) => MAIN_VOICES[k] === voice);
  return main || `accents/${voice}`;
}
export const audioHash = (text) => hash(speakable(text));
/** Relative URL of the mp3 for (voice, hash). */
export const audioPathForHash = (voice, h, base = 'audio') => `${base}/${voiceDir(voice)}/${h}.mp3`;
/** Relative URL of the mp3 for (voice, any app text). */
export const audioPath = (voice, text, base = 'audio') => audioPathForHash(voice, audioHash(text), base);
