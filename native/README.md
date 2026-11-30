# Hash Brown Catch mobile builds

The mobile projects bundle the game and its assets for offline play. The platform templates are generated from the existing App Edition by Capacitor. Current build identifier: `io.github.sd5913.hashbrowncatch`. Confirm the final publisher identifier before the first store submission.

## Build

Run `npm ci` from `native/`. Android requires JDK 21, Android SDK 36 and ImageMagick. On macOS, use Xcode 26 or later for iOS.

- Android: `node prepare.mjs android`, then `cd android && ./gradlew :app:assembleDebug :app:bundleRelease`. The debug APK is for testing. The release AAB needs the publisher's upload key before Play Console submission.
- iOS: `node prepare.mjs ios`, then open `ios/App/App.xcodeproj`. Select the team's Apple developer account in Signing & Capabilities and choose a generic iOS device to archive. Distribute the archive to App Store Connect, supply the required listing information, and submit for review.
- The [Mobile builds workflow](../.github/workflows/mobile-build.yml) packages the test APK and unsigned AAB and builds the iOS project for the simulator. The workflow does not sign store builds or submit releases.

## Store release

Keep Android signing keys and Apple credentials outside the repository. Verify the game on physical devices, especially touch controls, camera permissions, safe areas, audio, and offline launch. Confirm the store name, artwork rights and privacy disclosures. Store approval and publication are separate from producing build files.
