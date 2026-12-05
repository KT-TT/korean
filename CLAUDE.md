# Korean

A free, offline Korean learning app for personal use. Plain HTML, CSS and JavaScript with no build step, no dependencies, no server and no paid services.

## Running

Double-click `Start Korean.bat`. It opens `index.html` in a Microsoft Edge app window. Progress is stored in that browser's localStorage under the key `korean.v1`.

## Structure

- `index.html` - page shell
- `assets/data.js` - all learning content (`window.KR`): Hangul letters, syllable tables, vocabulary decks
- `assets/app.js` - the app: views, spaced repetition, quizzes, speech
- `assets/app.css` - styles

## Constraints

- The page is opened from `file://`, so use plain script tags. No ES modules, no fetch of local files.
- Everything must stay free. No paid APIs or subscriptions. Audio uses the browser's built-in speech synthesis with a Korean voice.
- Card ids are `deckId:korean`. Changing the Korean text of an existing card resets its progress, so fix typos carefully and never rename deck ids.
- New content goes in `assets/data.js` as `[korean, romanization, english]`. Check Korean spelling and Revised Romanization before adding.

## Working rules

- Do only what was asked. If a request is ambiguous, take the simplest reading and say so.
- No comments in shipped code. No emojis anywhere.
- Edit and commit without pausing to ask.
- No `window.confirm` or `alert`. Use in-page confirmation.
- Do not edit text files with PowerShell.
- Confirm before deleting anything that holds user progress.
