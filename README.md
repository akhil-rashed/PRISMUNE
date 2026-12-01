# Prismune
**Open. Preview. Understand.** A responsive file and code previewer with an Android WebView shell. No account or sign-in is required for local files and public GitHub repositories.

## What is included
- Four pages: Home (automatic detection), Categories (dedicated format viewers), Group (combine HTML/CSS/JavaScript and local assets), and Settings.
- 1.5-second branded preloader, adaptive app icon, liquid-glass floating navigation/header, responsive layout, animated two-colour hover treatment and the supplied Prismune palette.
- Paste content or URLs; double-tap the input area on touch devices (double-click on desktop) to open the system file picker, including image/gallery sources where the picker provides them.
- Android Open with / Share intents for files from other apps.
- Preview: HTML in a sandboxed frame, SVG and raster images, Markdown, XML, JSON, CSV/TSV, source/config text, ZIP/TAR/GZ archives, PDF (PDF.js), and a basic DXF renderer for LINE/CIRCLE/LWPOLYLINE entities.
- Public GitHub `blob` links and public repository root links (the latter open the default-branch README without signing in).
- Settings: 13 colour themes, system/light/dark mode, preview font, shared box sizing, category sizing, auto-preview, line wrapping, line numbers and syntax highlighting.

## Format support notes
The built-in viewers support HTML/HTM, CSS, JS/TS source, SVG, XML, JSON/GeoJSON, Markdown/MDX, raster images, CSV/TSV, YAML, TOML, INI/config files, plain text/logs, Java/Kotlin/Swift/C/C++/C#/PHP/SQL/Shell source, ZIP/TAR/GZ, PDF and DXF.
Python execution, EPS/PS rendering, and proprietary desktop project formats such as AI, PSD, XCF, CDR, DWG, DOCX, XLSX and PPTX are not included as preview categories because this build does not provide reliable on-device renderers for them. DXF preview supports basic LINE, CIRCLE and LWPOLYLINE entities, not every CAD entity.
Remote image URLs are previewed directly when the host permits them. Non-image media links show a “No image in this link” message. Other remote formats may require the server to allow cross-origin fetches; websites that block embedding or cross-origin access cannot be forced open by a client-only app. PDF rendering downloads PDF.js from a CDN, so PDF preview requires an internet connection the first time.

## Build
Use Android Studio with JDK 17, or `gradle assembleRelease` with Gradle 8.9. The repository does not include the Gradle wrapper. GitHub Actions can build the Android APK using the workflow in `.github/workflows/android-release.yml`.
The app version in this update is **1.2.x** (version code 3).

## Structure
- `app/src/main/java/app/prismune/MainActivity.java` – WebView, Android file chooser, open-with/share intents and back handling.
- `app/src/main/assets/www/index.html` – app shell and navigation.
- `app/src/main/assets/www/app.css` – responsive visual system and themes.
- `app/src/main/assets/www/app.js` – detection, renderers, pages and settings.

## Privacy & security
Local files are processed on-device and are not uploaded. Public remote URLs you enter are fetched from their host. HTML and Group previews run in sandboxed iframes; no JavaScript-to-native bridge is exposed.

## Developer
Akhil Rashed · [github.com/akhil-rashed](https://github.com/akhil-rashed)
