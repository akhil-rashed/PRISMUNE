# Formatv
**Open. Preview. Understand.** An offline-first Android previewer for files, code, markup and URLs. UI in plain HTML/CSS/JS inside a hardened WebView. No accounts, ads, analytics or uploads.

## Supported formats (v1.0.0)
HTML, CSS, JS/TS, SVG, XML, JSON, Markdown (GitHub-style), CSV/TSV, YAML, TOML, INI, TXT, Python, Java, Kotlin, Swift, C, C++, C#, PHP, SQL, Shell, raster images (PNG/JPG/WebP/GIF/BMP/AVIF/ICO), ZIP/TAR/GZ/TGZ (browse and open inner files), remote image/video/audio URLs, GitHub `blob` URLs, and **Group** (HTML + CSS + JS + assets in a sandboxed iframe).
Recognised but **not yet rendered**: PDF, EPUB, EPS, AI, PSD, XCF, CDR, DXF, DWG, DOC(X), XLS(X), PPT(X), RTF, 7Z. Formatv says so instead of faking a preview. Remote *webpages* are not embedded (most sites forbid framing).

## Build
Local: Android Studio (JDK 17) or `gradle assembleRelease` with Gradle 8.9. Optional: run `gradle wrapper` once to generate the wrapper.
GitHub: upload the repo → **Actions → Android Release → Run workflow** → download the `Formatv-apk` artifact. The workflow is manual-only; tick "create_release" when running it to also publish a GitHub Release. The release APK is signed with the debug key so it installs directly; add your own signing config for Play Store.
Install: enable "install unknown apps" and open the APK.

## Structure
`app/src/main/java/app/formatv/MainActivity.java` – WebView, file chooser, open-with/share intents, back handling.
`app/src/main/assets/www/` – `index.html`, `app.css`, `app.js` (detection, renderers `R.*`, settings, pages).
Add a renderer: put a function in `R`, register extensions in `F`, and `draw()` will route to it.

## Privacy & security
Local files never leave the device. Shared files are streamed to the page through a read-only `/shared/` handler; **no JavaScript bridge** is exposed. HTML/Group previews run in `sandbox` iframes with an opaque origin. Markdown is escaped and links limited to http(s)/mailto.

## Licenses
No third-party JS is bundled; all renderers are original code. Dependency: `androidx.webkit` (Apache-2.0). Developer: Akhil Rashed (github.com/akhil-rashed).
