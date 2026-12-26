# Desktop updates and releases

PC Control Center uses the official Tauri 2 updater with signed artifacts hosted on GitHub Releases.

## Update flow

1. A maintainer merges tested changes into `main`.
2. The app version is incremented in both `package.json` and `src-tauri/tauri.conf.json` (keep them identical).
3. A maintainer pushes a matching version tag, for example `v0.2.0`.
4. GitHub Actions builds the Windows NSIS/MSI packages, signs updater artifacts and publishes the release plus `latest.json`.
5. Installed desktop clients check on startup and every six hours. The Settings > Updates panel also supports a manual check.
6. The user can review the version and release notes, then choose **Download and install**. Tauri verifies the signature before installing. Windows may close the app while the installer applies the update.

A normal website deployment or GitHub Pages refresh does not replace the installed desktop executable. Web content and native desktop releases are separate delivery channels: website changes appear on the website; native code changes require a new signed desktop release. Do not make the desktop app load arbitrary remote JavaScript as a substitute for signed releases.

## One-time signing setup

Tauri refuses unsigned updates. Generate a key pair locally using the Tauri CLI:

```powershell
npm install
npm run tauri signer generate -- -w "$HOME\.tauri\pc-control-center.key"
```

The command prints a public key and creates a private key file. Keep the private key and its password private and backed up. Never commit the private key, paste it into source code, or send it in chat.

1. Copy the generated **public key only** into `plugins.updater.pubkey` in `src-tauri/tauri.conf.json`, replacing `REPLACE_WITH_TAURI_UPDATER_PUBLIC_KEY`.
2. In GitHub repository Settings > Secrets and variables > Actions, add:
   - `TAURI_SIGNING_PRIVATE_KEY`: the full private key file contents.
   - `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`: the password used when generating the key (empty only if you deliberately generated an unencrypted key).
3. Keep the public key fixed for all future releases. Losing the private key means existing installations cannot accept future signed updates.

## Release checklist

- [ ] All changes are merged and CI is green.
- [ ] Update `package.json` and `src-tauri/tauri.conf.json` to the same new SemVer version.
- [ ] Confirm the updater public key is the one paired with the protected GitHub secret.
- [ ] Push the matching tag, such as `v0.2.0`.
- [ ] Confirm the release contains NSIS/MSI installers, signatures and `latest.json`.
- [ ] Test update detection and installation from the previous published version on a Windows machine.

## Current setup status

The updater plugin, startup polling, Settings update panel, release workflow and documentation are committed on the feature branch. Automatic updates are **not production-ready** until the real public key is installed, both GitHub Actions secrets are configured, the Windows release workflow succeeds, and an upgrade from an older installed build is tested.

The updater currently checks automatically but does not force-install an update. The user confirms installation from Settings. This avoids interrupting work unexpectedly. The update signature is mandatory and must never be disabled.
