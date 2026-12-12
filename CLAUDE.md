# Korean

A free, offline Korean learning app for personal use. Plain HTML, CSS and JavaScript with no build step, no dependencies, no server and no paid services.

## Running

Double-click `Start Korean.bat`. It opens `index.html` in a Google Chrome app window. The user uses Chrome, not Edge. Progress is stored in that browser's localStorage under the key `korean.v1`.

It is also published for phone use with GitHub Pages from the public repository `KT-TT/korean` (branch `master`, root) at https://kt-tt.github.io/korean/. Pushing to `master` updates the site. The repository is public, so commits in this folder use GitHub's no-reply email and nothing personal goes in tracked files. The planned custom address is `korean.pokemonrebirth.com`; the main `pokemonrebirth.com` is a separate live site and must not be touched. Progress is per device and does not sync.

## Structure

- `index.html` - page shell
- `assets/data.js` - all learning content (`window.KR`): Hangul letters, syllable tables, vocabulary decks
- `assets/app.js` - the app: views, spaced repetition, quizzes, speech
- `assets/app.css` - styles

## Constraints

- The page is opened from `file://`, so use plain script tags. No ES modules, no fetch of local files.
- Everything must stay free. No paid APIs or subscriptions. Audio uses the browser's built-in speech synthesis with a Korean voice.
- Card ids are `deckId:korean`. Changing the Korean text of an existing card resets its progress, so fix typos carefully and never rename deck ids.
- New content goes in `assets/data.js` as `[korean, romanization, english]`. Check Korean spelling, meaning and Revised Romanization against outside sources before adding, because the user is a beginner and cannot catch mistakes.
- `KR.primer` is the Hangul reading week that comes before the course (day ids `h1` to `h6`), and `KR.pairs` holds the listening sets for the sound drill.
- Finished course lessons add their phrases to the flashcards as deck `course` (card ids `course:korean`), skipping any phrase already in a vocabulary deck.
- Speech recognition ("Check my speech") is optional, off by default, and the only feature that needs the internet beyond an online voice.
- The pronunciation breakdown derives "sounds like" spellings and per-syllable romanization from the sound rules in `soundOut` in `app.js`. Words the rules get wrong go in `KR.sounds` as written to pronounced. Mouth and tongue tips are in `KR.mouth`.
- The conversation course is `KR.course`: weeks of five lessons, each with `lines` as `[speaker, korean, romanization, english]` (the learner is speaker `B`) and `words`. Recap and test days are generated in `app.js`, with a monthly recap and test after every fourth week. Course progress is keyed by position (`w1d1`, `w1test`, `m1test`), so append new weeks and lessons rather than reordering.

- `PLAN.md` is the one year plan: month themes, grammar, and the reading and speaking ladders. It marks what is built and what is still to write. Follow it when adding course months or texts, and update its status column.
- `KR.library` holds the graded texts behind the Reading and Speaking pages: six levels, each text with `lines` as `[speaker, korean, english]`, `words`, an English `quiz`, Korean `ask` questions with model answers, and a `talk` prompt with `starters`. Progress is keyed by text `id` (`r1`, `r2`), so never reuse or renumber ids. Manga and webtoon chapters are copyrighted, so comic scenes are original.
- `KR.why` explains the shape of each letter and `KR.guide` holds the Guide page (how the alphabet works, how Korean differs from English). Guide `rows` are `[korean shown, explanation, optional text to speak]`.
- Mouth pictures: `mouthPic` in `app.js` draws an SVG for each letter. Consonants get a side view of the mouth (place from `PLACES`, air from `AIRS`), vowels a front view of the lips (`LIPS`), and glide vowels two lip pictures (`GLIDES`). They show in the Hangul letter detail, the Hangul day intros, any Guide part with `pic: true`, and the Hangul units of the printed workbook (always in the light palette on paper). Only the consonant shapes are pictures of the mouth; never describe the vowel strokes as mouth pictures.
- Say and means: romanization is labelled "say" and the English meaning "means", because the learner mistook romanization for a translation. `easyOf` in `app.js` adds an approximate English-style spelling after the romanization (`ai - ah-ee`), generated from `soundOut` with the vowel table `EASY`. Tables use a Korean / Say / Means header row instead.
- Back: `go` records each page change in `trail` (view, printout sheet, homework unit, guide tab, scroll position) and pushes a browser history entry, so the Back button at the top of each page and the phone or browser back button both return to where the learner was. An open lesson stays open while they are away. Change pages through `go`, not by setting `view` directly, when the learner should be able to come back.
- Listening: the Listening page plays audio lessons with the browser's speech synthesis, an English voice for the teaching and the Korean voice for the Korean, with timed pauses to repeat and answer. `lessonAudio` builds the script for a course lesson and `storyAudio` for a library text, so new course weeks and texts get audio automatically. `audioParts` splits mixed English and Korean text so each part is read by the right voice. There are no audio files; playback pauses when the learner leaves the page.
- Appearance: `app.css` defines a light and a dark palette as CSS variables. `state.settings.theme` is `system`, `light` or `dark`, applied as `data-theme` on the html element (a small inline script in `index.html` sets it before first paint). Use the variables, never fixed colours.
- Ad slots: `#ad-side` (sidebar, desktop only) and `#ad-foot` (below the content) in `index.html` are hidden while the html element has `data-ads="off"`. Set it to `on` and put the ad code inside the slots to use them. Opening the page with `?ads=preview` shows them as dashed placeholders. No ads inside lesson cards.
- Consent: when ads are `on` or `preview`, the `#consent` prompt asks before anything loads, and the choice is kept in localStorage as `korean.consent`. Ad network scripts go inside `<template id="ad-code">` in `index.html`; they are only injected after the visitor accepts. `privacy.html` is the privacy policy and must stay true to what the site does. Its contact section is still a placeholder.
- Refresher and putting mistakes right: every Hangul, basics and lesson day after the first opens with a refresher built by `refreshSteps` from the most recent earlier day that has words (weakest letters first on Hangul days, most missed phrases otherwise). Nothing is retried inside a day. The result page counts the questions answered wrongly and `fixMistakes` replays them, each one coming back until it is right; that round never changes the saved score.
- Day length: `state.settings.dayLen` is `long` or `short`, chosen on the Course page or in Settings. `cut` halves the practice counts on a short day; every new letter and phrase is still taught, and tests are never shortened.
- Letter groups: a `KR.primer` day with `sets` teaches its letters a few at a time, each set with its own page (`groupHtml`) and questions, then a mixed round on long days. `KR.hooks` holds an invented English memory hook per letter, shown on those pages, in the Hangul letter detail and after a wrong answer on that letter. The hooks are memory aids, not the real design of the letters, which is in `KR.why`.
- Warm-up and tonight: `startWarm` runs the Home page warm-up (the two chants from `KR.guide[2]`, then the weakest letters from finished Hangul days) and saves no score. `KR.tonight` is `[korean, english, note]`, one phrase shown on each course day's result page, cycling by day number; its romanization is generated by `romOf`. The Home page letter grid reads `state.hangul`.
- Games: the Games page (`gamesView`) has two tap games built on one engine (`startGame`, `gameNext`, `gamePick`: hear a letter and tap it, or see a letter and tap its sound, with three lives and a streak multiplier) and two pairs games (`pairPick`: letters with sounds, words with meanings). They use the letters of finished Hangul days unless the learner picks all letters, and words from finished days. Best scores are kept in `state.games` by game key (`hear`, `see`, `pl`, `pw`); tap game answers also move `state.hangul`. The games hold no content of their own.
- `KR.guide[2]` is the Guide tab on how Korean children learn (chants, syllable rows, letter names, first words, animal sounds). The course and the printed workbook read `KR.guide[0]` and `KR.guide[1]` by index, so append new tabs after them.
- Workbook: the Workbook page builds a worksheet per course week from that week's own sentences (matching, fill in the blank, word order, translation, dictation) using the course step engine, with results stored as `wb1`, `wb2` in `state.course.done`. Do not copy exercises or text from published workbooks. The page also has grammar drills built from `KR.verbs` (`[dictionary, english, present, past, future, rule key]` with explanations in `KR.verbRules`), `KR.particles` (`[sentence with the answer in braces, english, three wrong options, explanation]`; a wrong option must never make a correct sentence with the same meaning) and `KR.mistakes` (`[wrong sentence, right sentence, english, explanation]`, differing in exactly one word), plus listening and short answer sheets generated from `KR.library`. Romanization for drill answers is generated by `romOf` from the sound rules, so drill data carries none.
- Basics in the course: each `KR.primer` day lists the alphabet Guide sections it teaches in `guide` (indexes into `KR.guide[0].parts`), and `KR.basics` defines the two days after the Hangul week (ids `b1`, `b2`) that teach `KR.guide[1].parts`. Each Guide part has `q`, English questions as `[question, options, index of the answer]`, asked right after the reading.
- Printouts: the Printouts page builds handwriting sheets from existing data (`g:` letter group, `d:` Hangul day, `l:week:lesson`) and prints with the browser. Print styles hide everything except `.paper`. Lesson and Hangul day intros and result pages carry a pen and paper prompt linking to the matching sheet.
- Beginner workbook: `bookUnits` in `app.js` builds the workbook as structured units from existing data, in a fixed order with no randomness, so the printed page, the answer key and the Homework marking always agree. `bookHtml` prints the whole book (key `book`) or one unit (`book:N`). The Homework page lets the learner type in answers for a unit; `hwGrade` marks them and `hwHint` plus each item's `why` give feedback. Answers and marks are stored in `state.hw` under `u1`, `u2` and item ids `e{exercise}i{item}`, so changing the order of exercises or items in a unit invalidates saved answers. `Korean-Beginner-Workbook.pdf` in the project root is that page printed to PDF from Chrome at A4; regenerate and recommit it whenever the content it draws on changes.

## Working rules

- Do only what was asked. If a request is ambiguous, take the simplest reading and say so.
- No comments in shipped code. No emojis anywhere.
- Edit and commit without pausing to ask.
- No `window.confirm` or `alert`. Use in-page confirmation.
- Do not edit text files with PowerShell.
- Confirm before deleting anything that holds user progress.
