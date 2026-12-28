# GYANX VIDEO STUDIO

A browser-based lyric video maker for personal music projects.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy to Vercel by importing this repository. Projects are stored in browser-local storage; uploaded media stays in the browser unless exported.

## Current scope

- Lyric editor with manual timestamps and automatic timing suggestions
- Audio upload and playback
- Template, typography, background and visualizer controls
- Live canvas preview
- Browser-based WebM export where supported

MP4 export and multilingual singing alignment are planned enhancements; browser support and transcription quality vary.


## Gemini automatic lyric recognition

The Lyrics tab includes **Auto recognise (Gemini)**. Upload an audio file in the Audio tab first, then run recognition. The app uses Gemini Transcribe 1 to recognise words and word-level timing, then groups the words into editable lyric phrases. Singing, backing vocals, instrumental sections, and noisy mixes can reduce accuracy, so review the transcript and timing before exporting.

### Configure the API key on Vercel

1. Open your Vercel project.
2. Go to **Settings → Environment Variables**.
3. Add `GEMINI_API_KEY` with your Google AI Studio Gemini API key.
4. Select the environments you use (Preview and Production), save, and redeploy.

Keep the key only in Vercel Environment Variables. Do not add it to frontend code, GitHub files, or a public `.env` file. No login or signup is required.

The current direct serverless upload accepts audio up to 3 MB. Vercel Functions have a hard request-body ceiling, so this is not a good path for large songs. To support larger uploads (for example 20–100 MB), add a private temporary object-storage upload flow and configure its server-side token. The Gemini key stays server-side. The audio is sent to the server endpoint and then to Gemini for transcription; the API key is never sent to the browser.


### Languages

Automatic language detection is selected by default. You can also choose a language hint from the selector, including Malayalam (`ml-IN`). Gemini Transcribe 1 lists 85+ languages. Some, including Malayalam, are marked experimental by Google, so accuracy may vary. Language selection is a hint, not a guarantee; review the transcript before exporting.
