# 75 for Windows 11

A new taskbar, Start menu, music player, browser and offline voice assistant in one app. Free.

**[Website and download](https://75md.github.io/75/)** · [Releases](https://github.com/75md/75-windows/releases) · [Report a problem](https://github.com/75md/75/issues)

![75 running on Windows 11](obrazy/desktop.jpg)

## What it does

- **Bars:** clock, calendar, music, PC load and quick settings at the top, your apps on the left. The Windows taskbar comes back whenever you want.
- **Start:** finds apps, files, settings and websites, and understands commands like `shut down in 30`.
- **Music:** controls whatever is playing, with a sleep timer and colors from the album cover.
- **Browser:** ad and tracker blocking, private tabs, two pages side by side.
- **Jarvis:** a voice assistant that recognizes speech on your PC. Off by default.

## Requirements

Windows 11, 64-bit (x64). The browser uses Microsoft WebView2, which most Windows 11 PCs already have. Windows 10 and ARM haven't been tested.

## Install

1. Download `75-Setup-English-User.exe` from [Releases](https://github.com/75md/75-windows/releases/latest). It needs no admin rights.
2. Compare `Get-FileHash .\75-Setup-English-User.exe` with `SHA256SUMS.txt`.
3. Run it. The installer isn't digitally signed yet, so Windows may show “Unknown publisher”. If the checksum doesn't match, don't run the file.

To update, run the newer installer over the old version. To uninstall, use Settings → Apps → Installed apps.

## License

© 2026 75md. Freeware: free to use, not to be redistributed, sold or modified. Full text: [LICENSE](LICENSE). This repository holds the website and releases, not the source code.
