# Bedrock Math

A foundations-first maths app for ages 10 to first-year university. It works offline and installs on iPad, iPhone, Android and computers like an app.

Progress stays on the device. There are no accounts, ads or tracking.

## Put it on GitHub Pages

**Option A: upload this folder (no tools needed)**

1. On github.com, create a new public repository, for example `bedrock-math`.
2. Choose **Add file → Upload files**. Drag in everything in this folder: `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, and the `icons` and `fonts` folders. Commit.
   - `.nojekyll` is hidden on Mac and Windows. On a Mac press Cmd + Shift + . in Finder to see it. It isn't essential.
3. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, then pick `main` and `/ (root)`. Save.
4. After a minute or two the app is live at `https://<your-username>.github.io/bedrock-math/`.

**Option B: use the source repository**

The source repository builds this same app into its `docs/` folder (`npm run site`). Set **Settings → Pages** to deploy from `main` / `docs`.

## Install it on an iPad or iPhone

1. Open the link in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open Bedrock from the new icon once while online. After that it works without internet.

The home-screen app keeps its own progress, separate from Safari. To bring progress from another device, go to **Me → Bring progress here** and use a profile file, progress code or QR code.

## Install it on Android or a computer

In Chrome or Edge, open the link and choose **Install app**. It's in the address bar or the browser menu.

## Updates

When you upload a new version, installed copies download it in the background. A notice says **A new version of Bedrock is ready**. Tap **Reload** when convenient. It never reloads in the middle of a lesson on its own.

## AI tutor

The tutor is off until a grown-up sets it up in **Me → AI tutor**.

- **Claude API key:** works in this version on any device.
- **Ollama:** works on a computer that runs Ollama. Add your Pages address to Ollama's allowed origins, for example `OLLAMA_ORIGINS=https://<your-username>.github.io`, then restart Ollama. iPads can't run Ollama.
- **Claude through claude.ai:** only appears when the app is opened on claude.ai.

## Licences

The fonts are Space Grotesk and Atkinson Hyperlegible, under the SIL Open Font License. Their licence files are in `fonts/`.
