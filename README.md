# A ScrollView stops short of the overflow its scrollHeight counts

React Native 0.90.0-nightly-20261128-32260ddbe, from the [React Native reproducer template](https://github.com/react-native-community/reproducer-react-native). `App.tsx` renders a 400-point-high ScrollView whose 400-point-high content container holds an absolutely positioned View at `top: 400`, 300 points high. css-overflow-3 counts that View in the scroll container's scrollable overflow (https://drafts.csswg.org/css-overflow-3/#scrollable), and the ScrollView's own `scrollHeight` reads 700. The app calls `scrollToEnd()` half a second after it mounts, and a second later shows `scrollHeight`, `clientHeight` and the offset the ScrollView reached.

## Steps

By hand, on an Android device:

1. Build and install the release APK: `cd ReproducerApp && yarn install && cd android && ./gradlew assembleRelease && adb install -r app/build/outputs/apk/release/app-release.apk`.
2. Open the app and try to scroll down to the red View below the gray one: the ScrollView does not move.

Scripted: `./reproduce.sh`, with one Android device attached (`ANDROID_SERIAL` picks one of several) and node, yarn and a JDK installed, builds and installs the app and reads the line the app shows. It exits 1 while the offset reached stays short of `scrollHeight - clientHeight`, 0 once it reaches it, and 2 when a step fails.
