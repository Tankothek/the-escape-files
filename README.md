# The Escape Files — Tankothek

A static visual library for GitHub Pages. No build step or backend required.

## Content

The archive is maintained in `data.js`. As of 3 December 2026 it contains 44 Files across nine topic weeks; Files 001–044 have published covers and share pages. New Files are added as they are published, with original text where available and editorial summaries otherwise.

Original editions, editorial summaries, documented information and open questions are distinguished. Published/planned/review statuses are editorially maintained, not a live synchronization with X. Official fees and whitelist documentation checked 12 November 2026.

## Features

Search, topic/week/status filters, sort order, local saved files, direct file links such as `#file-007`, modal reading view, weekly index, Knowledge Base and open questions. Responsive layouts and reduced-motion preference support.

The homepage and navigation support ten languages. Archive controls and File summaries support all ten languages; complete translated texts are shown where provided. Original covers retain their embedded text.

## Hosting

Publish the repository root from the main branch using GitHub Pages. All files, including the PNG and WebP covers, are in the root directory. `.nojekyll` disables Jekyll processing. Expected address after successful deployment: https://tankothek.github.io/the-escape-files/

## Maintenance

Archive content and sources live in `data.js`: `FILES` is the canonical archive, `WEEKS` contains weekly article metadata, and `SOURCES` contains official references. Each edition has a unique three-digit derived ID. Add the published File, cover, thumbnail, German text (`germanFiles`) and translations (`file-locales.js`). Add the weekly Paragraph title, URL and cover only after publication. The three newest published Files are selected automatically. Never invent missing titles or links.

## File share previews

Run `node tools/build-file-share.mjs` on macOS after adding a published File or updating its English title, summary, or cover. The generator uses Swift and the original covers to prepare a public link and a wide JPEG for each File under `file/<id>/`. Include the generated pages, images, and `share-files.js` with the archive update. Files awaiting a generated preview use their existing reader links.

## Consistency checks

Run `node tools/check-archive.mjs` before publishing. The same check runs on GitHub Actions for pushes and pull requests. It validates IDs, metadata, translations, image paths, share pages and article references without external network access. Pending weekly articles may have a null URL.

## Privacy

Saved files stay in browser localStorage on the current device. The footer uses a shared [Hits](https://hits.sh/) counter for page visits from the date it was added. No account system or submission forms. Google Fonts provides typography, with system fallbacks. External links use separate tabs.

## Magazine homepage

The newest published File leads the page. The three newest Files remain in focus. The latest published weekly article is selected independently. Keep the existing File poster and original article cover intact. Optional presentation data lives in `magazine-content.js`.

- `leadEditions["NNN"]` can set `image` to a wide text-free WebP (about 2.45:1, with the subject in the right half) and `term` to the ID of an interactive glossary example. Without a separate illustration, the current File cover is used. Each optional localized `copy` row contains the heading continuation, teaser, quick question, incorrect choice, correct choice and explanation. The main heading comes from the translated File.
- `recapHeadlines[week]` gives a concise localized headline. The link still points to the original article in `WEEKS`.
- `quizTopics[week]` selects five distinct relevant glossary IDs. A quiz can use those definitions directly. For a tailored weekly quiz, provide `weeklyQuestions[week]` with five questions per language in the same order and a shared zero-based answer key. Use verified, published material only.
- Bump the relevant script versions in `index.html`. Run `node tools/check-archive.mjs` before publishing. The term of the day rotates on the Vienna calendar. Read markers, last opened File, theme and saved items stay in browser storage.
