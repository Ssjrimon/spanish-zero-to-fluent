// Pure text helpers (no DOM access): safe to import from Node tools.

/** Strip display-only marks so the voice (and speech compare) get clean Spanish. */
export function speakable(es) {
  return es
    .replace(/\(([^)]*)\)/g, '$1')
    .replace(/\b(\p{L}+)\/[a-z]{1,2}\b/gu, '$1')
    .replace(/…/g, ' ')
    .replace(/\s+\/\s+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}
/** The single phrase used as a speaking target (first alternative). */
export function target(es) {
  return speakable(es.split(/\s+\/\s+/)[0]);
}

/** The phrase Settings uses to preview a voice. */
export const TEST_PHRASE = 'Hola, me llamo Simon. Mucho gusto.';

/* What the app actually speaks at each call site. Views and tools/audio-manifest.mjs both use these,
   so the generated audio set always matches what can be played. */
/** Flashcards, lesson vocabulary rows, speaking practice. */
export const vocabText = (c) => c.say || c.es;
/** Quiz / check "Hear it" button (typed questions). */
export const exerciseText = (ex) => (ex.accepted && ex.accepted[0]) || ex.answer;
