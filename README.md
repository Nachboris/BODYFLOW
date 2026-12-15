# 💪 BodyFlow

**A minimalist progressive workout tracker for bodyweight + resistance band training — built as a single self-contained HTML file, installable as a PWA.**

🔗 **Live app:** [nachboris.github.io/BODYFLOW](https://nachboris.github.io/BODYFLOW/)

---

## What is BodyFlow?

BodyFlow is a personal workout tracker designed around one principle: **zero friction**. No account, no server, no install, no setup. Open it in your browser and start training.

It tracks two alternating full-body sessions (A & B), each ~30 min, using bodyweight + resistance bands. Every workout logs your reps, accumulates XP, maintains your streak, and pushes your progression automatically.

Everything is stored locally on your device (no account, no cloud).

---

## Features

### 🏋️ Workout Sessions
- **Session A** — Full Body Push/Glutes: Jumping Jacks, Squat, Push-Ups, Plank, Glute Bridge, Romanian Deadlift (band)
- **Session B** — Full Body Pull/Posture: Jumping Jacks, Bulgarian Squat, W-Raise, Side Plank, Overhead Press (band), Superman, Face Pull (band)
- Built-in rest timer (timestamp-based, no background drift), rep logging, and technique cues for every exercise
- **Gentle restart mode**: 2 sets per exercise (~20-25 min), on by default until your first strength session is logged, toggleable on the Today screen
- **Workout draft**: an in-progress session survives reloads and app kills for 12 hours — reopen and resume where you left off
- YouTube demo links for each exercise (always accessible, no dead links)
- Resistance band indicators with color-coded levels (gray / dark-gray / black)

### 📈 Auto-Progression
- 5 progressive tiers per exercise (e.g. push-ups: 3×10 → 3×12 → 3×15 → 4×12 → 4×15)
- After 2 successful sessions at a tier — **all sets at target, logged at that tier** — you automatically advance and earn +50 XP
- Progression indicator on every exercise card

### 🎮 XP & Levels
- 100 levels on a curve tuned for ~1 session + badminton per week (level 2 in ~1 week, 10 in ~2 months, 25 in ~6 months, 50 in ~1 year, 100 in ~2.5-3 years)
- Full session: +100 XP · Partial session (≥3 exercises): +50 XP · External activity: +100 XP bonus (never required)
- **Streak multiplier**: 2 weeks ×1.2 · 3 weeks ×1.5 · 4+ weeks ×2.0
- **No XP penalty for missed sessions** — a missed week only pauses the streak, it never removes XP
- The streak stays alive during the current week until the week is actually over: it never drops to 0 on Monday morning before your session
- Milestone bonuses at levels 10, 25, 50, 75

### 🏃 External Activities
- Log any activity: hiking, cycling, swimming, running, badminton, yoga, and more
- +100 XP bonus and counts toward the streak — but never required, and it does not replace the weekly strength session or count toward the 30-day challenge

### 🎯 Weekly Goal & 30-Day Challenge
- Weekly strength goal is adjustable in Settings (default: **1 session/week**, Monday by default)
- Until the weekly goal is met, the session stays startable any day of the week (catch-up session) — missing your preferred day never kills the week; once met, the Today screen switches to "Semaine tenue ✅" with external activities as a bonus
- Challenge: hit that weekly goal over 4 weeks (default 1×4), judged on the total (capped per week, so 4 sessions in one week don't validate a 1×4) so one shifted week does not kill it
- Set a reward (if you succeed) and a personal stake (if you fail)
- Automatic result: +500 XP for success, **no XP penalty for failure**

### 📊 Tracking Tab
- Reps chart per exercise (last 8 sessions)
- Sessions chart per week (last 8 weeks, with dates)
- XP history and level progress
- 12 unlockable badges
- Full session history

### ⚙️ No-Nonsense Tech
- Single HTML file, no dependencies, no build step
- Data stored in `localStorage` with a rotating local backup, corruption guard, and validated JSON export/import (replace or merge) — 100% private, no account
- Service Worker: versioned offline cache, network-first for the page so updates are never stale
- Installable as a PWA (see below)

---

## Quick Start Guide

1. **Open the app** at [nachboris.github.io/BODYFLOW](https://nachboris.github.io/BODYFLOW/)
2. Go to **Settings** (⚙️ tab) → enter your name, weekly goal (default 1 session/week) and preferred training day(s)
3. On the **Today** screen, tap the session card (green = Session A, blue = Session B)
4. For each exercise: use the timer buttons for exercise/rest, type your reps per set, then mark it done
5. Finish the session — confetti, XP, and level-up await
6. Check your progress anytime in the **Tracking** tab

**Tips:**
- Log every session, even partial ones (≥3 exercises still earns 50 XP and counts for your streak)
- Use **🏃 Log another activity** any day (e.g. badminton) — +100 XP bonus and streak credit, never required
- Your streak is weekly, not daily — missing one day in a week is fine as long as you train that week

---

## Install on Your Phone (PWA)

BodyFlow works as a Progressive Web App — it runs like a native app, works offline, and lives on your home screen.

### iPhone / Safari
1. Open [nachboris.github.io/BODYFLOW](https://nachboris.github.io/BODYFLOW/) in **Safari** (must be Safari, not Chrome)
2. Tap the **Share** button (the square with an arrow pointing up)
3. Scroll down and tap **"Add to Home Screen"**
4. Name it `BodyFlow` and tap **Add**

### Android / Chrome
1. Open the app in **Chrome**
2. Tap the **three-dot menu** (⋮) in the top right
3. Tap **"Add to Home Screen"** (or "Install app" if prompted automatically)
4. Confirm — done

> Once loaded once, the app shell is cached and training works offline (airplane mode included). Google Fonts are cached after first load too, with system-font fallback.

---

**Are reminders reliable with the app closed?**  
Web notifications are a bonus while the app is open or recently used — browsers kill background timers, so they are not guaranteed. For a reliable reminder, export the **.ics** from Settings into your calendar app (native alarm, weekly recurrence, Europe/Zurich).

## FAQ

**Is my data backed up anywhere?**  
No cloud — all data lives in your browser's `localStorage`, with a local rotating backup. The only off-device copy is your manual export: Settings → **Sauvegarder mes données** (dated JSON, share sheet when available). The app reminds you if your last export is over 30 days old. Export before updating the app or changing phones.

**I reinstalled the app / cleared my browser data and lost my sessions. Can I recover them?**  
If you exported a JSON backup, re-import it via Settings → **Importer une sauvegarde** (preview, then replace or merge; current data is backed up locally first). Without an export, cleared browser data is gone. Note: Safari, the installed PWA and Chrome each have separate storage — always open BodyFlow from the same home-screen icon.

**Does it work without internet?**  
Yes — after the first load, the Service Worker caches the app shell (page, manifest, icons, fonts) and serves it offline, while always preferring the network when available so updates apply immediately.

**Can I use it on a desktop?**  
Yes, it works in any modern browser. The layout is optimized for mobile but perfectly functional on desktop.

**I updated the page and my data disappeared.**  
This shouldn't happen — data persists across updates. If it did, use Settings → **Recover lost data**, which tries to restore from previous app versions' keys.

**What resistance bands does this work with?**  
Any long-loop fabric resistance bands work. The app is calibrated for 3 resistance levels (light / medium / heavy). You don't need a specific brand.

**Can I add exercises or change the program?**  
Not from within the app — the program is intentionally fixed and curated. If you're comfortable with code, the program is defined in the `SESSIONS` object in `index.html`.

**Why is it a single HTML file?**  
Deliberate choice: zero build tools, zero dependencies, trivially hostable on GitHub Pages, easy to version and share. The entire app is ~165 KB.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Vanilla JS (no dependencies) |
| Storage | `localStorage` |
| Offline | Service Worker (sw.js) |
| Fonts | Fraunces + Plus Jakarta Sans (Google Fonts) |
| Hosting | GitHub Pages |
| Build | None — single HTML file |

---

## License

Personal project — not open for contributions. Feel free to fork and adapt for your own use.
