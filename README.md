# LifeDesk AI

[About LifeDesk AI](https://inakolluprashanth.github.io/LifeDesk-AI-Releases/about/) · [Open LifeDesk](https://inakolluprashanth.github.io/LifeDesk-AI-Releases/app/) · [Website and supported downloads](https://inakolluprashanth.github.io/LifeDesk-AI-Releases/#downloads)

LifeDesk is a local assistant for Windows, Android and compatible browsers. [Download the latest preview](https://github.com/InakolluPrashanth/LifeDesk-AI-Releases/releases/latest) and review its limitations before installing. This repository hosts the production site and distributes binaries, release metadata and verification information. It contains no personal data, accounts or conversation logs.

## Get LifeDesk AI 3.0.9 for free

Chat offline and turn a response into a document. Select **Save PDF** under a reply, or open **Artifacts** to edit a draft before saving.

| Device | Edition | Size | Free download |
| --- | --- | --- | --- |
| Windows x64 | Guided setup | 835.8 MB | [Download EXE](https://github.com/InakolluPrashanth/LifeDesk-AI-Releases/releases/download/v3.0.9/LifeDesk-AI-3.0.9.exe) |
| Windows x64 | Windows Installer | 835.8 MB | [Download MSI](https://github.com/InakolluPrashanth/LifeDesk-AI-Releases/releases/download/v3.0.9/LifeDesk-AI-3.0.9.msi) |
| Android 10+ | Preview | 776.1 MB | [Download APK](https://github.com/InakolluPrashanth/LifeDesk-AI-Releases/releases/download/v3.0.9/LifeDesk-AI-3.0.9.apk) |
| Compatible browsers | Web app | 491 MB starter model | [Open LifeDesk](https://inakolluprashanth.github.io/LifeDesk-AI-Releases/app/) |

Choose one Windows format. Windows installers have no publisher signature. Keep system protections enabled and use the web app if Windows warns you. [Check your download and system requirements](https://inakolluprashanth.github.io/LifeDesk-AI-Releases/#downloads).

## Start in a browser

On first open the web app automatically downloads Qwen 2.5 0.5B (491 MB) on compatible devices. You can cancel and retry from Install. Delete saved models in Models before removing the web app to free storage without deleting chats. Keep this tab open until the interface and model are both ready for offline use. This requires a recent browser with WebAssembly SIMD and sufficient private storage. Clearing site data removes locally saved work. You can use this option on supported Macs, Linux PCs, phones and Windows devices. Native macOS, Linux, iOS and Windows ARM64 installers are unavailable.

## Version 3.0.9

LifeDesk AI 3.0.9 adds Save PDF under chat replies. Ask for a Word document or Excel spreadsheet to get a matching save button. Artifacts can export PDF, DOCX, XLSX, TXT, Markdown, HTML, JSON and CSV. Native exports are limited to 5 MB per file. Windows and Android include Qwen 2.5 0.5B for offline chat. On Windows, a full uninstall removes LifeDesk-managed model files. Upgrades keep them. Back up models before uninstalling if needed. Windows x64 requires WebView2, .NET Framework 4.8 and the Visual C++ v14 x64 runtime. Windows packages have no Authenticode publisher signature. If Windows warns you, keep protections enabled and use the web app. Android 10+ is a preview without physical device validation. Telugu voice support is experimental.

## Choose an installer

- **Windows x64** — Choose the EXE for a guided installation or the MSI for Windows Installer. Use one format. Both install the same application for your account. Windows 10 or 11, Edge WebView2, .NET Framework 4.8 and the Visual C++ v14 x64 runtime are required. These packages lack a Windows publisher signature. If Windows shows Unknown publisher or Windows protected your PC, stop and use the web app. Leave SmartScreen enabled.
- **Android 10+** — Download the APK directly. It needs a current Android System WebView supporting WebAssembly SIMD. Follow Android’s installation prompts. Allow notifications for local reminders. This is a preview without physical device validation.

## Verify and start

Compare the installer’s SHA-256 with the matching line of SHA256SUMS.txt in Releases. The website can verify the saved file locally in the Downloads section. The application and website also verify the signed manifest against a pinned P-256 key. The public key is provided in public.json. Never install a file that fails verification.

Windows and Android installers starting with v0.2 include Qwen 2.5 0.5B for basic use. For earlier versions or a larger model, use Models to download from the publisher or import a matching GGUF. No account is needed for Qwen or SmolLM. Gemma import requires accepting its publisher terms separately. Each model has its own license. After setup, chat works offline. Model replies can be wrong. Review original sources for important information.

News refreshes, update checks and model downloads use the network. Prompts and document processing stay local. Windows reminders run while the application is open or in the tray. Android may delay notifications for battery management.

## Release metadata

The stable feed is [release.json](https://raw.githubusercontent.com/InakolluPrashanth/LifeDesk-AI-Releases/main/release.json). It contains a base64-encoded JSON payload and a base64 ECDSA P-256 signature over the decoded bytes, using SHA-256 and the IEEE P1363 format. Clients enforce version ordering, expiry and asset location. The Android package also uses a persistent Android signing identity.
