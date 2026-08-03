# Harsha Designer Studio

A full-stack-feeling storefront for Harsha Designer Studio: portfolio gallery,
shop with cart/checkout (studio pickup), appointment booking, contact form,
and a password-gated admin panel.

⚠️ **Before you launch to real customers**, read the "About data storage"
section below. The current version stores data in the browser only.

---

## Phase 1 — Run it locally

Requirements: [Node.js](https://nodejs.org) 18+ installed on your computer.

```bash
cd harsha-studio-app
npm install
npm run dev
```

This starts a local server (usually `http://localhost:5173`). Open that in
your browser — the whole site runs there, including the shop, cart, booking
forms, and the admin panel (`Studio admin` link in the footer, passcode
`harsha2026`).

To build a production-ready version:

```bash
npm run build      # outputs to dist/
npm run preview    # serve that build locally to sanity-check it
```

---

## Phase 2 — Push to GitHub

```bash
cd harsha-studio-app
git init
git add .
git commit -m "Initial commit: Harsha Designer Studio app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/harsha-designer-studio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username (and the repo name if you
named it differently). If GitHub asks for a password on push, it actually
wants a **personal access token** now — generate one at:
GitHub → Settings → Developer settings → Personal access tokens.

---

## Phase 3 — Deploy to Vercel

Easiest path — no CLI needed:

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
2. Click **"Add New" → "Project"**
3. Select your `harsha-designer-studio` repo
4. Vercel auto-detects Vite — leave the defaults, click **Deploy**

You'll get a live URL like `harsha-designer-studio.vercel.app` within a
minute. Every future push to `main` auto-deploys.

(CLI alternative: `npm i -g vercel`, then run `vercel` in the project folder
and follow the prompts.)

---

## Phase 4 — Wrap it as an Android app

The cleanest way to turn an existing web app into a real Android app is
[Capacitor](https://capacitorjs.com) — it wraps your built site in a native
shell.

```bash
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli
npx cap init "Harsha Designer Studio" "com.harshadesigner.studio" --web-dir=dist
npm run build
npx cap add android
npx cap sync
npx cap open android
```

That last command opens the project in **Android Studio** (install it first
from [developer.android.com/studio](https://developer.android.com/studio) —
Windows/Mac/Linux). From there you can run it on an emulator or a plugged-in
phone, and later build a signed release `.aab` file for the Play Store via
**Build → Generate Signed Bundle / APK**.

---

## Phase 5 — Publish on the Google Play Store

You'll need:
- A [Google Play Developer account](https://play.google.com/console) — **$25 one-time fee**
- A signed `.aab` release build (from Phase 4)
- App icon, screenshots (Play Console will tell you the exact sizes), a short
  and long description
- A **privacy policy URL** — required even for simple apps; a single hosted
  page describing what data you collect (name/phone/email from bookings and
  orders) is enough. I can draft the text for you when you're ready.
- Content rating questionnaire (filled out in Play Console)

Steps: Play Console → Create app → fill in the store listing → upload the
`.aab` under Production (or start with Internal Testing) → submit for review.
Review typically takes a few hours to a few days for a first submission.

---

## Phase 6 — Package for the Apple App Store (later)

This one has a hard requirement: **you need a Mac** (Xcode only runs on
macOS) and an [Apple Developer account](https://developer.apple.com) —
**$99/year**.

```bash
npm install @capacitor/ios
npx cap add ios
npx cap sync
npx cap open ios
```

That opens the project in Xcode, where you set up signing (your Apple
Developer account), build an archive, and submit it through
**App Store Connect**. Same broad requirements as Android: icons,
screenshots per device size, description, and a privacy policy URL.

---

## About data storage (important)

This app was originally prototyped inside Claude's artifact preview, which
provides a small hosted database automatically. That doesn't exist once the
app runs as its own website, so `src/lib/storage.js` currently swaps it for
the browser's `localStorage` — enough to click through and test everything,
but with a real limitation:

**Data doesn't sync across devices or people.** An order placed by a
customer on their phone won't appear in your admin panel on your computer,
because each browser has its own separate storage.

Before you take real customers through the shop or booking form, you'll want
a real backend. The lowest-effort option that pairs well with everything
above is [Supabase](https://supabase.com) (free tier available, works
cleanly with Vercel and with Capacitor for the mobile apps). I can wire that
in for you when you're ready — just say the word.
