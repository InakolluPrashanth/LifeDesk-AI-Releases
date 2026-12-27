# LifeDesk AI

[Open LifeDesk](https://inakolluprashanth.github.io/LifeDesk-AI-Releases/app/) · [Website and supported downloads](https://inakolluprashanth.github.io/LifeDesk-AI-Releases/#downloads)

LifeDesk is a local assistant for Windows, Android and compatible browsers. [Download the latest preview](https://github.com/InakolluPrashanth/LifeDesk-AI-Releases/releases/latest) and review its limitations before installing. This repository hosts the production site and distributes binaries, release metadata and verification information. It contains no personal data, accounts or conversation logs.

## Start in a browser

Choose Install inside the web app, then Save model for a one-time 491 MB download. Keep this tab open until the interface and model are both ready for offline use. This requires a recent browser with WebAssembly SIMD and sufficient private storage. Clearing site data removes locally saved work. You can use this option on supported Macs, Linux PCs, phones and Windows devices. Native macOS, Linux, iOS and Windows ARM64 installers are unavailable.

## Version 3.0.6

LifeDesk AI 3.0.6 answers questions about the founder and inventor in chat and voice without waiting for the language model. The offline speech dictionary includes the founder’s name. Windows adds a two-question microphone check and rollback support during upgrades. AI runs on your device. The Windows and Android installers include Qwen 2.5 0.5B. Qwen 3 4B is an optional download for compatible Windows PCs. Windows x64 requires WebView2 and .NET Framework 4.8. Windows packages have no Authenticode publisher signature. If Windows warns you, stop and use the web app. Keep security protections enabled. Android 10+ is a preview without physical device validation. Telugu voice support is experimental.

## Choose an installer

- **Windows x64** — Choose the EXE for a guided installation or the MSI for Windows Installer. Use one format. Both install the same application for your account. Windows 10 or 11, Edge WebView2 and .NET Framework 4.8 are required. These packages lack a Windows publisher signature. If Windows shows Unknown publisher or Windows protected your PC, stop and use the web app. Leave SmartScreen enabled.
- **Android 10+** — Download the APK directly. It needs a current Android System WebView supporting WebAssembly SIMD. Follow Android’s installation prompts. Allow notifications for local reminders. This is a preview without physical device validation.

## Verify and start

Compare the installer’s SHA-256 with the matching line of SHA256SUMS.txt in Releases. The website can verify the saved file locally in the Downloads section. The application and website also verify the signed manifest against a pinned P-256 key. The public key is provided in public.json. Never install a file that fails verification.

Windows and Android installers starting with v0.2 include Qwen 2.5 0.5B for basic use. For earlier versions or a larger model, use Models to download from the publisher or import a matching GGUF. No account is needed for Qwen or SmolLM. Gemma import requires accepting its publisher terms separately. Each model has its own license. After setup, chat works offline. Model replies can be wrong. Review original sources for important information.

News refreshes, update checks and model downloads use the network. Prompts and document processing stay local. Windows reminders run while the application is open or in the tray. Android may delay notifications for battery management.

## Release metadata

The stable feed is [release.json](https://raw.githubusercontent.com/InakolluPrashanth/LifeDesk-AI-Releases/main/release.json). It contains a base64-encoded JSON payload and a base64 ECDSA P-256 signature over the decoded bytes, using SHA-256 and the IEEE P1363 format. Clients enforce version ordering, expiry and asset location. The Android package also uses a persistent Android signing identity.
