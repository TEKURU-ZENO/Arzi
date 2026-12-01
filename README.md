# Arzi

Arzi is a voice-first grievance letter helper for India. A person describes a pension problem in Hindi, Tamil, Hinglish, or English; Arzi gathers missing details, drafts a formal English letter, reads a plain-language summary of each paragraph aloud, and unlocks PDF download and sharing only after confirmation.

## Run

Requirements: Node.js 18+. No backend, API keys, or `.env` file are needed.

```sh
npm install
npm run dev
```

Build and run unit tests with `npm run build` and `npm test`.

## Run with Docker

One command, no keys or environment variables needed.

```sh
docker compose up --build
```

Then open http://localhost:8080 in Chrome. The microphone works on localhost without HTTPS.

## Deploy to Netlify

Import the repository as a Netlify project. The root `netlify.toml` configures `npm run build`, publishes `dist`, and rewrites SPA paths to `index.html`. No environment variables are needed.

## Browser support

Speech input uses `webkitSpeechRecognition` or `SpeechRecognition` and works best in Chrome on Android or desktop. Arzi displays a Chrome suggestion if speech recognition is unavailable. “Test without mic” is a collapsed-by-default typed input that enters the same deterministic flow. Speech output uses device voices, preferring the selected language and falling back to Hindi or Indian English. Stop and restart recognition cancels speech synthesis first.

## Architecture

The app is a Vite, React, TypeScript, and Tailwind single-page frontend. `src/flow/machine.ts` defines the states, input classification, field prefill, paragraph summaries, and correction detection. `src/i18n/strings.ts` holds prompts and summaries for Hindi, Tamil, and English. `src/nlp/numbers.ts` and `src/nlp/months.ts` normalize supported number and month words. `src/templates/pension.ts` renders the formal letter. jsPDF creates the PDF locally.

```text
LANG_SELECT → LISTEN_PROBLEM → CONFIRM_TYPE → ASK_FIELD (up to 5)
                                              ↓
DONE ← FINAL_CONFIRM ← READBACK (each paragraph) ← DRAFT
```

The app uses fixed templates and keyword rules; it has no generative model. Values provided by the user are highlighted in the on-screen letter. Missing values stay blank as `[not provided]` rather than being invented. A 30-day follow-up date is stored locally after confirmation and shown when Arzi is opened again after the due date.

## Limitations

This is a prototype for pension grievances, not an official government service. Speech recognition quality depends on the browser, device, language pack, and ambient noise. Arzi does not submit the letter. The local reminder cannot send a push notification while the browser is closed; it appears the next time the app is opened. Verify the draft and enclosures before submitting the letter.
