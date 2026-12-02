# Face SDK Ionic Cordova demo (Android + iOS only)

Cordova + Ionic React UI. Uses the published Cordova plugin (no Capacitor, no desktop targets).

```json
"identixia-facesdk-cordova": "github:identixia-IDV/facesdk-ionic-cordova#v1.3.0-beta.4"
```

`config.xml` installs the same git tag. Platforms are generated locally under `platforms/` (gitignored).

## Prerequisites

| Platform | Requirements |
| --- | --- |
| Both | Node 18+, Cordova CLI (`npx cordova` via devDependency) |
| Android | Android SDK, `minSdk 24`, `gpr.user` / `gpr.key` for Maven |
| iOS | macOS + Xcode 15+, **physical arm64**, iOS 15+ |

### GitHub Packages (Android)

```properties
# ~/.gradle/gradle.properties
gpr.user=YOUR_GITHUB_USER
gpr.key=ghp_…   # read:packages
```

### License

Paste a key in **Settings** (stored in `localStorage`), or email the machine code to [contact@identixia.com](mailto:contact@identixia.com).

## Install

```bash
cd face-recognition-liveness-sdk-ionic-cordova
npm install
npm run prepare:www          # Vite → www/
npx cordova platform add android
npx cordova platform add ios
# Plugin from config.xml / package.json:
npx cordova prepare
```

## Run — Android

```bash
npm run prepare:www
npx cordova run android
# or open the generated project:
#   platforms/android  → Android Studio
```

## Run — iOS

On a Mac:

```bash
npm run prepare:www
npx cordova prepare ios
# Plugin hook / manual step: SPM facesdk-ios @ 1.3.0 → IdentixiaFaceEngine
open platforms/ios/*.xcworkspace
```

Select a **physical arm64** device and Run. Or:

```bash
npx cordova run ios --device
```

## Notes

- `npm run dev` is browser UI only — Cordova plugins need `deviceready` on a device.
- Android pulls `facesdk-bom:1.3.0` via the plugin `build-extras.gradle`.
- iOS Face SDK is SPM-only; the plugin’s `add_facesdk_ios_spm` hook runs on platform add / build.
