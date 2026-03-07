# Chinese Number Speaking Quiz

A tiny browser app that quizzes you on random Arabic numbers and asks you to **speak the Mandarin Chinese form**.

## Features

- Random numbers (supports larger combinations such as `1027`, `15420`, etc.)
- Converts each number to Chinese characters for answer key (e.g. `1027` → `一千零二十七`)
- Uses browser speech recognition (`SpeechRecognition` / `webkitSpeechRecognition`) with `zh-CN`
- Grades your spoken answer and tracks score

## Run locally

Because browsers require secure contexts for microphone APIs, run through a local web server:

```bash
python3 -m http.server 8000
```

Then open: http://localhost:8000

## Host it online for free (recommended)

Yes — this app is static HTML/CSS/JS, so you can host it for free and open it from your phone.

### Option A: GitHub Pages (manual setup)

1. Create a GitHub repo and upload these files (`index.html`, `app.js`, `styles.css`, `README.md`).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` (or `master`) and `/ (root)`
4. Click **Save**.
5. Wait ~1 minute, then your site appears at:
   - `https://<your-github-username>.github.io/<repo-name>/`

### Option B: GitHub Pages (automatic deploy on every push)

This repo now includes a workflow at `.github/workflows/deploy-pages.yml` that deploys automatically when you push to `main`.

1. Push this project to GitHub on the `main` branch.
2. In GitHub, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push any change to `main`.
4. GitHub Actions runs the workflow and publishes your site.
5. Your site URL will be shown in the workflow run and under **Settings → Pages**.

### Option C: Netlify Drop (fastest no-config)

1. Go to https://app.netlify.com/drop
2. Drag and drop the project folder.
3. Netlify gives you an HTTPS URL immediately.
4. Open that URL on your smartphone.

## Smartphone notes (important)

- You need **HTTPS** for microphone/speech recognition when hosted online.
- **Android Chrome/Edge** usually works best for Web Speech APIs.
- On iPhone/iPad, speech-recognition support can be limited/inconsistent depending on browser engine and iOS version.

## Troubleshooting

- If you see “Speech recognition is not supported in this browser,” try Android Chrome.
- Make sure microphone permission is allowed for the site.
- If recognition quality is poor, speak clearly and keep `zh-CN` pronunciation.
