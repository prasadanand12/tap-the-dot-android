# Google Play Store Listing Copy & Questionnaire Guide

Use the copy below when filling out **Google Play Console** for **Tap the Dot — Complete Edition** (`com.prasadanand.tapthedot`).

---

## 1. Main Store Listing

- **App name** *(30 / 30 characters max)*:
  ```
  Tap the Dot — Complete Edition
  ```
- **Short description** *(79 / 80 characters max)*:
  ```
  Fast offline arcade reflex game with 5 modes, 2P Pass & Play, and achievements.
  ```
- **Full description** *(1,465 / 4,000 characters max)*:
  ```
  Test your reflexes and precision in Tap the Dot — Complete Edition, a sleek, 100% offline arcade reaction game crafted in Material You style.

  HOW TO PLAY
  • Target Dot (+1 pt): Tap as quickly as you can—it shrinks as your hits climb!
  • Golden Bonus (+3 pts): Worth triple base points—up to +6 pts with a 2x streak!
  • Decoy Trap (-2 pts): Watch out for dashed red ✕ decoys that break your streak.
  • Time Boost (+3s): Catch icy bonus orbs mid-round to add 3 seconds to the clock.
  • Streak Multiplier: Hit 5 dots in a row without missing to activate 2x POINTS.

  5 GAME MODES
  • Easy (40s): Larger targets and relaxed pacing to warm up.
  • Normal (30s): Balanced speed, shrinking dots, and decoy traps.
  • Hard (20s): Smaller auto-moving targets for sharp reflexes.
  • Daily Challenge: A date-seeded pattern—same dot sequence every run today.
  • Custom Mode: Dial in round timer (10–60s), dot size (32–76px), and decoy rate (0–80%).

  FEATURES
  • 2P Pass & Play: Challenge a friend head-to-head on one device.
  • Top 5 Leaderboards & Career Stats: Track accuracy, fastest tap (ms), average speed, and streaks per mode.
  • 8 Unlockable Achievements: From First Steps and Gold Rush to Speed Demon (<350ms).
  • Built-in Web Audio SFX: Dynamic combo tones with mute toggle and volume slider.
  • 3 Tonal Themes: Pixel Blue, Amethyst, and Sage.
  • Zero Ads & 100% Offline: No internet permission, no accounts, and no tracking.
  ```

- **App / Game Categorization**:
  - **App or game**: `Game`
  - **Category**: `Arcade` (or `Casual`)
  - **Tags**: `Arcade`, `Offline`, `Single player`, `Local multiplayer`

- **Store Listing Contact Details**:
  - **Email address**: *(Enter your active developer support email — required by Google Play)*
  - **Website (optional)**: `https://prasadanand12.github.io/tap-the-dot-android/`

---

## 2. Release Notes (`v1.0.0`, `versionCode 1`)

```
Initial Play Store release of Tap the Dot — Complete Edition:
• 5 game modes: Easy, Normal, Hard, Daily Seeded Challenge, and Custom
• Solo and 2P Pass & Play modes
• Top 5 mode leaderboards, 8 achievements, and career reaction stats
• 3 Material You themes and built-in synthesized sound effects
• 100% offline with zero ads or data collection
```

---

## 3. Store Graphics Checklist

| Asset | File | Spec |
| --- | --- | --- |
| App icon | `play-store-assets/icon-512x512.png` | `512 × 512 px`, 32-bit PNG |
| Feature graphic | `play-store-assets/feature-graphic-1024x500.png` | `1024 × 500 px`, PNG |
| Phone screenshots (5 included) | `play-store-assets/screenshots/01..05.png` | `1080 × 1920 px` (9:16), PNG |

---

## 4. App Content Questionnaire Answers

1. **Privacy policy URL**: `https://prasadanand12.github.io/tap-the-dot-android/privacy-policy.html` *(after enabling GitHub Pages from `main` `/docs`)*
2. **App access**: `All functionality is available without special access` (no login required).
3. **Ads**: `No, my app does not contain ads`.
4. **Data safety**:
   - Does your app collect or share any of the required user data types? → **No**
   - *(Note: On-device `localStorage` data never leaves the device and the APK/AAB declares no `INTERNET` permission.)*
5. **Content rating (IARC)**:
   - Category: **Game**
   - Violence, Sexual Content, Language, Controlled Substances, Gambling, User-Generated Content, Social/Chat, Location Sharing, Digital Purchases: **No** to all → Expected rating: **Everyone / PEGI 3**.
6. **Target audience & content**:
   - Recommended age bands: **13–15, 16–17, 18 and over** (avoids Google Play Families Policy / Teacher Approved extra review unless you explicitly target children under 13).
7. **News app / COVID-19 / Financial features / Health / Government apps**: **No** to all.
8. **Advertising ID**: **No** (no `AD_ID` permission or ad SDKs).
