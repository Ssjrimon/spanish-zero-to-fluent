# Language-Learning Skills Map

Suggested bot and use for each of the 23 language-learning skills in the shared skill library. Simon's own assistants can also load any of these skills directly.

## Tutoring, placement, and exams

| App feature | Skill | Loaded by (bot) | How it's used |
| --- | --- | --- | --- |
| Tutor | `lang-tutor` | Tutor/coach assistant (Claude Duet, etc.) | Give ongoing feedback on grammar, idioms, and vocabulary during tutoring, using the skill's Spanish guide. |
| Tutor | `language-learning-plan` | Tutor/coach assistant (Claude Duet, etc.) | Build a study plan from the learner's goals, current level, and available time. |
| Tutor; DELE prep | `spanish-learner` | Tutor/coach assistant (Claude Duet, etc.) | Guide a structured Spanish path from A1 to B2 and prepare the learner for DELE. |
| CEFR placement | `assess-language-level` | Tutor/coach assistant (Claude Duet, etc.) | Run an informal placement check and estimate the learner's CEFR level. |
| DELE prep; Writing feedback | `grade-language-writing-task` | Tutor/coach assistant (Claude Duet, etc.) | Give feedback on the learner's writing, including DELE exam tasks. |

## Speaking and listening

| App feature | Skill | Loaded by (bot) | How it's used |
| --- | --- | --- | --- |
| Conversation/Speak | `language-exchange-partner` | Tutor/coach assistant (Claude Duet, etc.) | Hold a conversation in Spanish with gentle corrections. |
| Conversation/Speak | `communication-coach` | Tutor/coach assistant (Claude Duet, etc.) | Coach clear expression and active listening during speaking practice. |
| Conversation/Speak; Practice Hub drills | `design-language-class-activity` | Spanish Bot | Create role plays for `data/roleplays.json` and other communicative activities. |
| Pronunciation | `coach-pronunciation` | Tutor/coach assistant (Claude Duet, etc.) | Teach Spanish sounds with IPA, articulation tips, and minimal pairs. |
| Shadowing | `create-shadowing-script` | Spanish Bot | Write scripts for `data/shadowing.json` marked for stress, linking, and intonation. |
| Listening/dictation | `create-listening-exercise` | Spanish Bot | Create listening and dictation exercises with answer keys for `data/listening.json` and `data/dictation.json`. |

## Vocabulary, grammar, and drills

| App feature | Skill | Loaded by (bot) | How it's used |
| --- | --- | --- | --- |
| Vocabulary | `build-vocabulary-list` | Spanish Bot | Create themed vocabulary lists, with Anki export when flashcards are needed outside the app. |
| Flashcards (SRS) | `fluent-sm2-calculator` | UI/UX Product Engineer (Language) | Use the SM-2 spaced-repetition algorithm as the reference for implementing or reviewing flashcard scheduling. |
| Vocabulary; Reading | `vocabulary-tiering-tool` | Spanish Bot | Choose which words to introduce before a lesson, story, or listening exercise. |
| Grammar | `explain-grammar-point` | Tutor/coach assistant (Claude Duet, etc.) | Explain a Spanish grammar point by comparing it with the learner's native language. |
| Grammar; Practice Hub drills | `generate-language-drills` | Spanish Bot | Create graded grammar drills with answers for `data/drills.json`. |

## Reading, music, and review

| App feature | Skill | Loaded by (bot) | How it's used |
| --- | --- | --- | --- |
| Reading | `write-graded-reader` | Spanish Bot | Write level-appropriate stories with glossaries for `data/stories.json`. |
| Reading | `write-reading-comprehension-set` | Spanish Bot | Create passages and comprehension questions matched to the learner's level. |
| Reading | `reading-comprehension-strategy-selector` | Tutor/coach assistant (Claude Duet, etc.) | Suggest reading strategies for the text the learner is working on. |
| Reading; all generated lessons | `language-demand-analyser` | Spanish Bot | Identify the language a lesson or task demands and add suitable scaffolds. |
| All generated Spanish content | `espanol-natural` | Spanish Bot | Review and rewrite generated Spanish so it sounds natural for the intended dialect. |
| Music & Lyrics (tap-to-highlight word inspector) | `lyric-translator` | Spanish Bot | Support lyric study with literal and singable translations and Spanish syllable counts for short excerpts in `lyrics.excerpt[]`. |
| Study notebook | `language-learning-notebook` | Tutor/coach assistant (Claude Duet, etc.) | Organize the learner's vocabulary, grammar notes, mistakes, and phrases into study notes. |

## Not yet mapped / gaps

Every feature listed above has at least one related skill. The tap-to-highlight word inspector has only partial coverage: `lyric-translator` handles translations and syllables, while the inspector's meanings and other word forms still come from `lyrics.vocab[]` and `data/dictionary.json`.
