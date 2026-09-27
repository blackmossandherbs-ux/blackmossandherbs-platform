# One-command TestFlight push

Run `./scripts/testflight-push.sh` from `ios/` to build, archive, and upload
to TestFlight in one shot — no Xcode clicking, no fastlane/Ruby needed.
Uses your own Mac's Xcode, so it costs nothing and doesn't touch any CI
minutes.

Apple requires *something* to authenticate the upload — that's a hard
requirement from Apple, not a tooling limitation. Pick ONE one-time setup
below; after that, every future push is just running the script.

## Option A — App Store Connect API key (recommended: never prompts again)

1. Go to [App Store Connect → Users and Access → Integrations → App Store
   Connect API](https://appstoreconnect.apple.com/access/integrations/api)
2. Click **+** to generate a new key. Role: **App Manager** is enough.
3. Download the `.p8` file **immediately** — Apple only lets you download it once.
4. Note the **Key ID** and **Issuer ID** shown on that page.
5. Export these before running the script (e.g. add to your shell profile):
   ```bash
   export ASC_KEY_PATH="/path/to/AuthKey_XXXXXXXXXX.p8"
   export ASC_KEY_ID="XXXXXXXXXX"
   export ASC_KEY_ISSUER_ID="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
   ```
6. Run `./scripts/testflight-push.sh` — fully non-interactive from here on.

## Option B — Sign into Xcode once

1. Open Xcode → Settings (⌘,) → Accounts → **+** → add your Apple ID.
2. Run `./scripts/testflight-push.sh` — it reuses that signed-in session.
   You may get an occasional 2FA prompt from Xcode when the session expires.

## What happens after the script finishes

Apple processes the build (usually 5-30 min, sometimes longer for the
first build with new capabilities/entitlements). Once processing
completes, App Store Connect automatically emails every tester in your
TestFlight group — no separate step needed, nothing for you or me to
trigger. You'll see the build appear in App Store Connect → TestFlight
before the email goes out if you want to check progress.
