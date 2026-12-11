---
id: core2-1-08
title: macOS Features and Tools
objective: "1.8"
order: 8
---

**macOS** is Apple's desktop operating system. Many workplaces have a mix of Windows and Mac computers, so a technician needs to know where things are on a Mac.

## Installing and uninstalling apps

| File type | What it is |
|---|---|
| **.dmg** | A **disk image**. Open it and it appears like a drive; usually you **drag the app into the Applications folder**. |
| **.pkg** | An **installer package** that runs a step-by-step installer (used when an app needs to put files in several places) |
| **.app** | The **application itself** (really a folder bundle that looks like one file) |

- **App Store:** Apple's store installs and updates apps automatically.
- **Uninstallation:** for most apps, **drag the .app from Applications to the Trash**. Some apps include their own uninstaller. Apps from the App Store can also be deleted from **Launchpad**.

## System folders

| Folder | Holds |
|---|---|
| **/Applications** | Installed apps, for all users |
| **/Users** | Each user's home folder (Documents, Desktop, Downloads…) |
| **/Library** | Shared support files and settings for **all users** |
| **/System** | The core macOS files (protected — don't change) |
| **/Users/*username*/Library** | That **one user's** app settings, caches, and support files (hidden by default) |

## Apple ID and corporate restrictions

An **Apple ID** (now called an **Apple Account**) signs the user in to the App Store, iCloud, and other Apple services. Companies often **restrict** what users can do with personal Apple IDs on work Macs (e.g. blocking iCloud sync of company files), usually enforced through **MDM** (mobile device management).

## Best practices

- **Backups:** use **Time Machine** (see below).
- **Antivirus:** macOS has built-in protection (XProtect), but many companies also install third-party anti-malware.
- **Updates/patches:** install macOS updates promptly (System Settings → General → Software Update).
- **Rapid Security Response (RSR):** small, urgent **security fixes** Apple can send **between** normal macOS updates, so they install quickly.

## System Preferences (System Settings)

Since macOS Ventura (13), **System Preferences** is named **System Settings**. Key panes:

| Pane | Used for |
|---|---|
| **Displays** | Resolution, arrangement of multiple monitors, Night Shift |
| **Network** | Wi-Fi, Ethernet, VPN, DNS, proxy settings |
| **Printers & Scanners** | Add printers and scanners |
| **Privacy** (Privacy & Security) | Which apps can use the camera, microphone, location, files, and screen recording |
| **Accessibility** | VoiceOver (screen reader), zoom, display and hearing options |
| **Time Machine** | Built-in **backup**: automatically backs up to an external drive or network storage and lets you restore older versions of files |

## Features

| Feature | What it does |
|---|---|
| **Multiple desktops** (Spaces) | Separate desktops to organize open windows |
| **Mission Control** | Shows all open windows and desktops at once |
| **Keychain** | Securely stores **passwords**, certificates, and keys (**Keychain Access** app) |
| **Spotlight** | **Search** for files, apps, and more (**Command + Space**) |
| **iCloud** | Apple's cloud: **iCloud Drive** file storage, plus **iMessage** (texting) and **FaceTime** (video calls) synced across devices |
| **Gestures** | Multi-finger trackpad actions (swipe between desktops, pinch to zoom) |
| **Finder** | The **file manager** (like Windows File Explorer) |
| **Dock** | The bar of app icons at the bottom of the screen (like the Windows taskbar) |
| **Continuity** | Lets Apple devices **work together**: start something on an iPhone and continue on the Mac (Handoff), share a clipboard, answer calls on the Mac |

## Tools

| Tool | Like Windows… | What it does |
|---|---|---|
| **Disk Utility** | Disk Management + chkdsk | Format, partition, and **repair (First Aid)** disks |
| **FileVault** | BitLocker | **Full-disk encryption** |
| **Terminal** | Command Prompt | The command line |
| **Force Quit** | Task Manager → End task | Close a frozen app (**Command + Option + Esc**) |

## Key takeaways
- .dmg = disk image (drag to Applications); .pkg = installer; .app = the app. Uninstall by dragging to Trash.
- /Library is for all users; ~/Library is for one user.
- Time Machine = backups. FileVault = disk encryption. Keychain = passwords. Spotlight = search.
- Disk Utility repairs disks; Force Quit closes frozen apps.
- RSR delivers urgent security fixes between updates.
