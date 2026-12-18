# LifeDesk AI

LifeDesk is a local assistant for Windows and Android. [Download the latest preview](https://github.com/InakolluPrashanth/LifeDesk-AI-Releases/releases/latest) and review its limitations before installing. This repository distributes binaries, release metadata and verification information. It contains no personal data, accounts or conversation logs.

## Choose an installer

- **Windows x64** — Choose the EXE for a guided installation or the MSI for Windows Installer. Use one format. Both install the same application for your account. Windows 10 or 11, Edge WebView2 and .NET Framework 4.8 are required. The files do not have an Authenticode signature.
- **Android 10+** — Download the APK directly. It needs a current Android System WebView supporting WebAssembly SIMD. Follow Android’s installation prompts. Allow notifications for local reminders. This is a preview without physical device validation.

## Verify and start

Compare the installer’s SHA-256 with the matching line of SHA256SUMS.txt in Releases. On Windows use `Get-FileHash .\LifeDesk-AI-0.1.0.exe -Algorithm SHA256` for the EXE. The application and website also verify the signed manifest against a pinned P-256 key. The public key is provided in public.json. Never install a file that fails verification.

Open Models and choose a model that fits your device. A one-time download from the model publisher or a verified local GGUF file is required. No account is needed for Qwen or SmolLM. Gemma import requires accepting its publisher terms separately. Each model has its own license. After setup, chat works offline. Model replies can be wrong. Review original sources for important information.

News refreshes, update checks and model downloads use the network. Prompts and document processing stay local. Windows reminders run while the application is open or in the tray. Android may delay notifications for battery management.

## Release metadata

The stable feed is [release.json](https://raw.githubusercontent.com/InakolluPrashanth/LifeDesk-AI-Releases/main/release.json). It contains a base64-encoded JSON payload and a base64 ECDSA P-256 signature over the decoded bytes, using SHA-256 and the IEEE P1363 format. Clients enforce version ordering, expiry and asset location. The Android package also uses a persistent Android signing identity.
