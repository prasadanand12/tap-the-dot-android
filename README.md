# Tap the Dot — Android (Play Store Edition)

Hardened offline Android WebView wrapper for **Tap the Dot — Complete Edition** (`com.prasadanand.tapthedot`), built to meet Google Play Store security and API level (`targetSdk 36`) requirements.

## Security & Play Store Hardening

- **Zero runtime permissions**: No `INTERNET`, location, camera, or microphone permissions requested in `AndroidManifest.xml`.
- **Single-origin asset loading**: Uses `WebViewAssetLoader` (`https://appassets.androidplatform.net/assets/www/`) with `WebViewSecurityPolicy` validation—blocks all external hosts, non-HTTPS schemes (`file://`, `content://`, `javascript:`, `intent://`, `data:`), and path traversal.
- **Strict Content Security Policy & Trusted Types**: Externalized `styles.css` and `game.js` with `default-src 'none'`, `script-src 'self'`, `style-src 'self'`, `connect-src 'none'`, and `require-trusted-types-for 'script'`, enforced both via HTTP response headers and `<meta>` CSP.
- **Zero DOM XSS sinks**: Replaced all `.innerHTML` concatenations with `document.createElement` / `textContent` / `replaceChildren()`, and removed deprecated `document.execCommand`.
- **Validated persistence**: Strict type/range validation on `localStorage` leaderboards, achievements, custom settings, and career stats.
- **Hardened WebView settings**: `allowFileAccess=false`, `allowContentAccess=false`, `allowFileAccessFromFileURLs=false`, `allowUniversalAccessFromFileURLs=false`, `mixedContentMode=MIXED_CONTENT_NEVER_ALLOW`, `safeBrowsingEnabled=true`, zero `@JavascriptInterface` bridges, debugging disabled in release builds, and backups disabled (`allowBackup="false"`).
- **Release optimization**: R8 code minification and resource shrinking enabled for release builds.

## Building & Signing `.aab`

Configure signing via `keystore.properties` (git-ignored) or environment variables (`ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`):

```properties
storeFile=keystore/tap-the-dot-upload.jks
storePassword=<store-password>
keyAlias=upload
keyPassword=<key-password>
```

Run tests, lint, and release bundle build:

```bash
./gradlew testDebugUnitTest lintRelease bundleRelease
```

The Play Store App Bundle is generated at `app/build/outputs/bundle/release/app-release.aab`.
