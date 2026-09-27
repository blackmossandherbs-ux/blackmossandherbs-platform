#!/bin/bash
# One-command TestFlight push: regenerate project, archive, upload.
# Uses your own Mac's Xcode (no CI minutes, no cost) — the only manual
# step ever required is the one-time auth setup described in
# ios/scripts/README-testflight.md.
set -euo pipefail

cd "$(dirname "$0")/.."

# Local, gitignored API key config (see README-testflight.md for setup)
[[ -f "scripts/.env.testflight" ]] && source "scripts/.env.testflight"

PROJECT="BlackMossHerbs.xcodeproj"
SCHEME="BlackMossHerbs"
ARCHIVE_PATH="build/BlackMossHerbs.xcarchive"
EXPORT_PATH="build/export"
EXPORT_OPTIONS="scripts/ExportOptions.plist"

echo "==> Regenerating Xcode project from project.yml"
xcodegen generate

echo "==> Archiving (Release, generic iOS device)"
rm -rf build
xcodebuild archive \
  -project "$PROJECT" \
  -scheme "$SCHEME" \
  -configuration Release \
  -destination "generic/platform=iOS" \
  -archivePath "$ARCHIVE_PATH" \
  -allowProvisioningUpdates

echo "==> Exporting + uploading to App Store Connect (TestFlight)"
AUTH_ARGS=()
if [[ -n "${ASC_KEY_PATH:-}" ]]; then
  # App Store Connect API key auth — fully non-interactive, no Xcode
  # sign-in needed. Set ASC_KEY_PATH / ASC_KEY_ID / ASC_KEY_ISSUER_ID
  # (see scripts/README-testflight.md) to use this path.
  AUTH_ARGS=(-authenticationKeyPath "$ASC_KEY_PATH" -authenticationKeyID "$ASC_KEY_ID" -authenticationKeyIssuerID "$ASC_KEY_ISSUER_ID")
fi

xcodebuild -exportArchive \
  -archivePath "$ARCHIVE_PATH" \
  -exportPath "$EXPORT_PATH" \
  -exportOptionsPlist "$EXPORT_OPTIONS" \
  -allowProvisioningUpdates \
  "${AUTH_ARGS[@]}"

echo "==> Done. Apple processes the build (~5-30 min) then emails testers automatically."
