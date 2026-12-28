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

For this initial serverless endpoint, uploaded audio must be smaller than 2.7 MB because of the request-size limit. The audio is sent to the server endpoint and then to Gemini for transcription; the API key is never sent to the browser.
