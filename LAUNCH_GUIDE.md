# Complete Launch Guide — Tap the Dot (`com.prasadanand.tapthedot`)

This guide walks through every step to take your launch package from this repository/ZIP to a live **Google Play Store** release.

---

## What Is Inside Your Launch Package

```text
tap-the-dot-playstore-launch-package/
├── LAUNCH_GUIDE.md                       # This step-by-step guide
├── tap-the-dot-v1.0.0-release.aab        # Signed Android App Bundle (ready for Play Console)
├── mapping.txt                           # R8 symbol mapping for Play Console crash reports
├── keystore/
│   ├── tap-the-dot-upload.jks            # Upload signing keystore (KEEP PRIVATE & BACKED UP!)
│   └── keystore.properties               # Signing passwords/alias (NEVER commit to Git!)
├── store-listing/
│   ├── STORE_LISTING_COPY.md             # Title, descriptions, release notes, questionnaire answers
│   ├── icon-512x512.png                  # 512x512 Play Store high-res app icon
│   ├── feature-graphic-1024x500.png      # 1024x500 Play Store feature graphic
│   └── screenshots/
│       ├── 01-splash-intro.png           # 1080x1920 phone screenshot
│       ├── 02-main-menu.png              # 1080x1920 phone screenshot
│       ├── 03-gameplay.png               # 1080x1920 phone screenshot
│       ├── 04-leaderboard-achievements.png
│       └── 05-options-themes.png
└── privacy-policy/
    ├── privacy-policy.html               # Self-contained hosted HTML page
    ├── styles.css                        # Stylesheet for privacy-policy.html
    ├── index.html                        # GitHub Pages root landing page
    └── PRIVACY_POLICY.md                 # Plain Markdown copy
```

---

## Step 1: Back Up Your Signing Keystore (Mandatory)

Google Play uses your keystore certificate (`upload` alias in `keystore/tap-the-dot-upload.jks`) as your **upload key**. If you lose this file or its passwords, you cannot publish app updates without requesting an upload key reset in Play Console.

1. Copy `keystore/tap-the-dot-upload.jks` and `keystore/keystore.properties` to an encrypted password manager or secure offline backup.
2. Never commit `.jks` or `keystore.properties` to GitHub (both are already listed in `.gitignore`).

---

## Step 2: Optional — Finish CodeRabbit Review on GitHub PR #1

1. Install the CodeRabbit GitHub App on `prasadanand12/tap-the-dot-android` at https://github.com/apps/coderabbitai.
2. Visit PR #1 (`https://github.com/prasadanand12/tap-the-dot-android/pull/1`) and wait for CodeRabbit's review (or comment `@coderabbitai review`).
3. Merge PR #1 into `main` once satisfied. *(If you make code edits after review, re-run `./gradlew testDebugUnitTest lintRelease bundleRelease` to regenerate `app-release.aab`.)*

---

## Step 3: Publish Your Privacy Policy URL (GitHub Pages)

Google Play Console requires a publicly accessible `https://` Privacy Policy URL. The repo already includes the styled `docs/privacy-policy.html` page.

1. Make sure PR #1 is merged into `main` on `prasadanand12/tap-the-dot-android`.
2. Open **GitHub → `prasadanand12/tap-the-dot-android` → Settings → Pages**.
3. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`, folder: `/docs`
   - Click **Save**.
4. After ~1–2 minutes, verify your live Privacy Policy URL opens in a browser:
   `https://prasadanand12.github.io/tap-the-dot-android/privacy-policy.html`

*(Alternative: host `privacy-policy/privacy-policy.html` + `styles.css` on Netlify, Cloudflare Pages, or your own domain.)*

---

## Step 4: Create the App in Google Play Console

1. Register/sign in at https://play.google.com/console (\$25 one-time registration fee + identity verification).
2. Click **Create app**:
   - **App name**: `Tap the Dot — Complete Edition`
   - **Default language**: `English (United States)`
   - **App or game**: `Game`
   - **Free or paid**: `Free`
3. Check the **Developer Program Policies** and **US export laws** boxes and click **Create app**.

---

## Step 5: Complete All "App content" Policy Declarations

In the left sidebar, open **Policy and programs → App content** and complete each item using the exact answers in `store-listing/STORE_LISTING_COPY.md`:

1. **Privacy policy**: Paste `https://prasadanand12.github.io/tap-the-dot-android/privacy-policy.html`.
2. **App access**: `All functionality is available without special access`.
3. **Ads**: `No, my app does not contain ads`.
4. **Content ratings (IARC)**: Start questionnaire → **Game** → select **No** to violence, gambling, UGC, social/chat, location sharing, and purchases → Submit rating (**Everyone / PEGI 3**).
5. **Target audience and content**: Select **13–15**, **16–17**, and **18 and over**.
6. **Data safety**: Select **No** for collecting or sharing user data.
7. **Advertising ID**: Select **No**.
8. **Government apps / Financial features / Health**: Select **No**.

---

## Step 6: Fill Out the Main Store Listing

Open **Grow users → Store presence → Main store listing**:

1. **App name**, **Short description**, and **Full description**: Copy from `store-listing/STORE_LISTING_COPY.md`.
2. **App icon**: Upload `store-listing/icon-512x512.png`.
3. **Feature graphic**: Upload `store-listing/feature-graphic-1024x500.png`.
4. **Phone screenshots**: Upload all 5 PNGs from `store-listing/screenshots/`.
5. Open **Store settings** → set Category to **Arcade** (or **Casual**) and enter your developer support email address.
6. Click **Save**.

---

## Step 7: Test & Submit the `.aab`

### A. Internal Testing (Recommended First Sanity Check)
1. Go to **Test and release → Testing → Internal testing → Create new release**.
2. Under **App integrity / Play App Signing**, accept **Google Play App Signing** (Google registers your `.aab`'s upload key certificate and manages the final Play distribution key).
3. Upload **`tap-the-dot-v1.0.0-release.aab`**.
4. Click the `⋮` icon next to the uploaded bundle → **Upload deobfuscation file** → upload **`mapping.txt`**.
5. Paste the `v1.0.0` release notes from `store-listing/STORE_LISTING_COPY.md`, click **Next → Save**, and publish to **Internal testing**.
6. Add your own Gmail address under **Testers** and install via the opt-in link on an Android phone to verify gameplay, Web Audio SFX, back navigation, and offline persistence.

### B. Personal Account Requirement vs Organization Account
- **Personal Play Console accounts (created after Nov 2023)**: Google requires running a **Closed testing** track with **at least 12 testers opted in for 14 continuous days** before **Apply for production access** unlocks. Upload the same `.aab` to **Closed testing**, invite 12+ testers, keep them opted in for 14 days, then apply for Production access.
- **Organization Play Console accounts**: You can submit straight to **Test and release → Production → Create new release** immediately.

### C. Submit for Review
1. Once Production is ready, create a Production release (or promote your tested Internal/Closed release to Production).
2. Go to **Publishing overview → Send changes for review**.
3. Google Play review typically takes **1–7 days**.

---

## Step 8: Publishing Future Updates (`v1.0.1+`)

Whenever you update the game in `tap-the-dot-android`:
1. Increment `versionCode` (e.g., `1` → `2`) and update `versionName` (e.g., `"1.0.1"`) in `app/build.gradle.kts`.
2. Place your backed-up `tap-the-dot-upload.jks` at `keystore/tap-the-dot-upload.jks` and `keystore.properties` at the repo root.
3. Run:
   ```bash
   ./gradlew testDebugUnitTest lintRelease bundleRelease
   ```
4. Upload the newly signed `app/build/outputs/bundle/release/app-release.aab` and `app/build/outputs/mapping/release/mapping.txt` as a new Play Console release.
