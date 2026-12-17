# VIV AUDIO Privacy Policy Website

Official static Privacy Policy website for **VIV AUDIO — Audio Editor** (`com.vivaudio.editor`), structured for free public hosting on **GitHub Pages**.

---

## Project Description

This repository provides a lightweight, pure-HTML5/CSS3/vanilla-JavaScript website for VIV AUDIO's Privacy Policy and Google Play compliance disclosures. It includes:

- **`index.html`** — Main entry page introducing VIV AUDIO, summarizing key on-device privacy practices, and linking directly to the full Privacy Policy.
- **`privacy-policy.html`** — Complete, standalone 15-section Privacy Policy detailing permissions, microphone usage, local storage paths, data retention, third-party disclosures, and developer contact information.

All asset paths are relative (`assets/css/style.css`, `assets/js/main.js`, `assets/images/logo.png`) so the site works seamlessly from a GitHub Pages repository subpath such as `https://USERNAME.github.io/viv-audio-privacy/`.

---

## Folder Structure

```text
viv-audio-privacy/
│
├── index.html
├── privacy-policy.html
├── README.md
│
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        └── logo.png
```

---

## How to Upload the Project to GitHub

1. Sign in to GitHub and click **New repository**.
2. Name the repository **`viv-audio-privacy`** and set visibility to **Public** (required for free GitHub Pages hosting).
3. Upload all files inside `viv-audio-privacy/` (`index.html`, `privacy-policy.html`, `README.md`, `.nojekyll`, and the `assets/` folder) to the root of the **`main`** branch—either via **Add file > Upload files** in the browser or using Git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: VIV AUDIO Privacy Policy website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/viv-audio-privacy.git
   git push -u origin main
   ```

---

## How to Enable GitHub Pages

1. Open your repository on GitHub and click **Settings**.
2. In the left sidebar, select **Pages** (under *Code and automation*).
3. Under **Build and deployment > Source**, choose **Deploy from a branch**.
4. Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–3 minutes for GitHub Pages to build and deploy.
6. Refresh **Settings > Pages** to see your live public HTTPS URLs:
   - Entry page: `https://USERNAME.github.io/viv-audio-privacy/`
   - Privacy Policy page: `https://USERNAME.github.io/viv-audio-privacy/privacy-policy.html`
7. Submit `https://USERNAME.github.io/viv-audio-privacy/privacy-policy.html` (or the root URL) in **Google Play Console > App content > Privacy policy**.

---

## How to Update the Website After Publishing

1. Edit `index.html`, `privacy-policy.html`, `assets/css/style.css`, or `assets/js/main.js` locally and test in a browser.
2. Update the **Last Updated** date in `index.html` and `privacy-policy.html` if you modify legal disclosures.
3. Commit and push your changes to the `main` branch (or upload the updated files via GitHub's web interface):
   ```bash
   git add .
   git commit -m "Update privacy policy"
   git push
   ```
4. GitHub Pages automatically redeploys the updated static files within 1–2 minutes.
