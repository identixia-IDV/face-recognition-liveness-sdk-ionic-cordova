# Face SDK Ionic Cordova demo (Android + iOS only)

Published Cordova plugin:

```json
"identixia-facesdk-cordova": "github:identixia-IDV/facesdk-ionic-cordova#v1.3.0-beta.7"
```

`platforms/` is generated locally (gitignored).

## Prerequisites

| Platform | Requirements |
| --- | --- |
| Both | Node 18+, Cordova (devDependency) |
| Android | Android SDK, **Gradle 8.4+** (wrapper or Android Studio), `minSdk 24`, `gpr.user` / `gpr.key` |
| iOS | **macOS** + Xcode 15+, **physical arm64**, iOS 15+ |

### GitHub Packages (Android)

```properties
# ~/.gradle/gradle.properties
gpr.user=YOUR_GITHUB_USER
gpr.key=ghp_…   # read:packages
```

### License

Uses the same ids and evaluation keys as the native demos:

- Android package: `com.identixia.facefullsdk`
- iOS bundle id: `com.identixia.facefullsdk.app`

Keys are in `src/data/demoLicense.ts` (override in **Settings** if needed).

## Install

```bash
cd face-recognition-liveness-sdk-ionic-cordova
npm install
npm run prepare:www
npx cordova platform add android
npx cordova platform add ios   # Mac
npx cordova prepare
```

If `cordova run android` complains that Gradle is missing, open `platforms/android` in Android Studio once (generates the wrapper), or copy a Gradle 8.10+ wrapper into `platforms/android`, then:

```bash
cd platforms/android
./gradlew :app:installDebug
```

## Run — Android

```bash
adb uninstall com.identixia.facefullsdk   # if Cap/RN/MAUI demo still installed
npm run android
# or gradlew as above
```

## Run — iOS (Mac only)

```bash
npm run ios
open platforms/ios/*.xcworkspace
```

Ensure SPM `facesdk-ios` **1.3.0** → **IdentixiaFaceEngine**.
