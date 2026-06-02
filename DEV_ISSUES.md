# Dev Issues Log

A running log of setup and build issues encountered during development.

---

## 1. Expo Go Version Mismatch
Project was on SDK 56 but Expo Go on the phone was SDK 54. The App Store update was stuck awaiting Apple approval.

**Fix:** Switched to building a development build directly instead of using Expo Go.

---

## 2. No Apple Developer Certificate
Needed a certificate to install on a real device.

**Fix:** Signed into Xcode with Apple ID and let it auto-generate an Apple Development certificate.

---

## 3. Developer Mode Not Enabled
Phone needed Developer Mode on to accept builds from Xcode.

**Fix:** Enabled it in Settings → Privacy & Security.

---

## 4. Xcode Sandbox Blocking File Writes
Newer Xcode versions sandbox build scripts, blocking writes to `ip.txt` and other files.

**Fix:** Set **User Script Sandboxing** to `No` in Build Settings.

---

## 5. ip.txt Deleted Accidentally
While fixing the sandbox issue, the line that writes `ip.txt` was removed — the file that tells the app where Metro is running. This caused the "No script URL provided" error.

**Fix:** Restored the line in `react-native-xcode.sh`.

---

## 6. Untrusted Developer
iOS blocked the app from opening after install.

**Fix:** Trusted the Apple ID in Settings → General → VPN & Device Management.

---

## 7. Metro Not Connecting
App couldn't reach the bundler.

**Fix:** Ran `npx expo run:ios --device` while Metro was already running in a separate terminal tab.
