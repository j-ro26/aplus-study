---
id: core2-1-08
title: macOS Features and Tools
objective: "1.8"
order: 8
---

**macOS** is Apple's desktop operating system. Many workplaces have a mix of Windows and Mac computers, so a technician needs to know where things are on a Mac. The good news: most ideas are the same as in Windows, with different names.

## Finding your way: Mac and Windows side by side

| On Windows | On a Mac |
|---|---|
| File Explorer | **Finder** |
| Taskbar | **Dock** |
| Settings / Control Panel | **System Settings** |
| Windows key + S (search) | **Spotlight** (Command + Space) |
| Task Manager | **Activity Monitor**, or **Force Quit** for a frozen app |
| Command Prompt | **Terminal** |
| BitLocker | **FileVault** |
| File History / backup | **Time Machine** |
| Credential Manager | **Keychain** |
| Ctrl+C, Ctrl+V | **Command**+C, **Command**+V |

**The menu bar is different:** on a Mac, the menus (File, Edit, View) sit at the **top of the screen**, not inside each window. They change to match the app you're using. Also, closing a window with the red button often **doesn't quit the app**; use **Command + Q** for that.

## Installing and uninstalling apps

| File type | What it is |
|---|---|
| **.dmg** | A **disk image**. Open it and it appears like a drive; usually you **drag the app into the Applications folder**. |
| **.pkg** | An **installer package** that runs a step-by-step installer (used when an app needs to put files in several places) |
| **.app** | The **application itself** (really a folder bundle that looks like one file) |

**After installing from a .dmg,** eject it and delete the file. A common mistake is running the app **from inside the disk image** without dragging it to Applications. Then the app seems to "disappear" after a restart.

- **App Store:** Apple's store installs and updates apps, and Apple reviews them first.
- **Uninstallation process:** check for the app's own **uninstaller** first. If there isn't one, **drag the .app from Applications to the Trash**, then empty the Trash. (On macOS 15 and earlier, App Store apps can also be deleted from **Launchpad**.) Some built-in apps can't be removed.

**Gatekeeper** is the macOS feature that checks whether a downloaded app comes from a known developer. If it blocks an app you're **certain** is safe, go to **System Settings → Privacy & Security** and choose **Open Anyway**. If you aren't certain, leave it blocked.

> **On the job:** A user says their new app "keeps uninstalling itself." They've been opening it from the .dmg window each time, and after a restart the disk image is gone. Open the .dmg once more, drag the app into **Applications**, and eject the image.

## System folders

| Folder | Holds |
|---|---|
| **/Applications** | Installed apps, for all users |
| **/Users** | Each user's home folder (Documents, Desktop, Downloads…) |
| **/Library** | Shared support files and settings for **all users** |
| **/System** | The core macOS files (protected — don't change) |
| **/Users/*username*/Library** | That **one user's** app settings, caches, and support files (hidden by default) |

**Two Library folders, one useful clue:** if an app misbehaves for **one user only**, look in that user's Library. If it misbehaves for **everyone**, look at /Library or the app itself. To test this, sign in with another account.

**Opening the hidden user Library:** in Finder, hold **Option** while opening the **Go** menu, and Library appears. The `~` symbol is short for "this user's home folder," so `~/Library` means the same place.

## Apple ID and corporate restrictions

An **Apple ID** (now called an **Apple Account**) signs the user in to the App Store, iCloud, and other Apple services.

Companies often **restrict** what users can do on work Macs: blocking iCloud sync of company files, limiting which apps can be installed, or requiring FileVault. They enforce this through **MDM** (mobile device management), software that controls many devices from one place. A company can also give staff **Managed Apple Accounts**, which the company owns and controls.

**Why companies care:** if an employee signs in with a personal account and turns on iCloud Drive, work documents can end up in their **private** cloud. If they leave without signing out, the Mac may also stay **locked to their account**.

> **On the job:** A returned work Mac asks for the former employee's Apple Account during setup. This is **Activation Lock**, an anti-theft feature. The employee must remove the Mac from their account, or the company may be able to clear the lock if it owns the Mac and set it up through Apple's business tools. Add "sign out of your Apple Account" to the leaving checklist.

## Best practices

- **Backups:** use **Time Machine** (see below).
- **Antivirus:** macOS has built-in protection (XProtect), but Macs can still get malware, and many companies install extra anti-malware.
- **Updates/patches:** install macOS updates promptly (**System Settings → General → Software Update**).
- **Rapid Security Response (RSR):** small, urgent **security fixes** Apple can send **between** normal macOS updates, so they install quickly. From macOS 26.1, Apple uses a newer version of this idea, called **Background Security Improvements**. The exam uses the name RSR.

## System Preferences (System Settings)

Since macOS Ventura (13), **System Preferences** is named **System Settings**. Key panes:

| Pane | Used for |
|---|---|
| **Displays** | Resolution, arrangement of multiple monitors, Night Shift |
| **Network** | Wi-Fi, Ethernet, VPN, DNS, proxy settings |
| **Printers & Scanners** | Add printers and scanners |
| **Privacy** (Privacy & Security) | Which apps can use the camera, microphone, location, files, and screen recording |
| **Accessibility** | VoiceOver (screen reader), zoom, display and hearing options |
| **Time Machine** | Choose a backup disk and see when the last backup ran |

**Privacy permissions cause many "broken app" calls.** A meeting app that shares a blank screen usually needs permission under **Screen Recording**. After you allow it, the app may need to be restarted.

### Time Machine

**How it works:** connect an external drive (or choose network storage) and select it in Time Machine settings. It then backs up **automatically**, keeping hourly backups for the past day, daily ones for the past month, and weekly ones before that. When the disk fills up, it deletes the **oldest** backups.

To get a file back, open the folder where it used to be, enter Time Machine, and go back in time to a version you want.

**It only protects you while the disk is connected.** A laptop whose backup disk has been in a drawer since spring has a backup from spring.

## Features

| Feature | What it does |
|---|---|
| **Multiple desktops** (Spaces) | Separate desktops to organize open windows |
| **Mission Control** | Shows all open windows and desktops at once |
| **Keychain** | Securely stores **passwords**, certificates, and keys |
| **Spotlight** | **Search** for files, apps, and more (**Command + Space**) |
| **iCloud** | Apple's cloud: **iCloud Drive** file storage, plus **iMessage** (texting) and **FaceTime** (video calls) across devices |
| **Gestures** | Multi-finger trackpad actions (swipe between desktops, pinch to zoom) |
| **Finder** | The **file manager** (like Windows File Explorer) |
| **Dock** | The bar of app icons at the bottom of the screen (like the Windows taskbar) |
| **Continuity** | Lets Apple devices **work together**: start something on an iPhone and continue on the Mac (Handoff), share a clipboard, answer calls on the Mac |

**iCloud Drive isn't the same as a backup.** It **syncs**: the same files appear on all your devices, so a change or deletion is copied too. Deleted files can normally be recovered for **30 days**. Time Machine keeps older versions as well, so use both.

**Continuity isn't working?** Check that both devices use the **same Apple Account**, have **Wi-Fi and Bluetooth** turned on, and are close together.

**A window "disappeared"?** It's probably on another desktop or hidden behind others. Open **Mission Control** to see everything at once.

## Tools

| Tool | Like Windows… | What it does |
|---|---|---|
| **Disk Utility** | Disk Management + chkdsk | Format, partition, and **repair (First Aid)** disks |
| **FileVault** | BitLocker | **Full-disk encryption** |
| **Terminal** | Command Prompt | The command line |
| **Force Quit** | Task Manager → End task | Close a frozen app (**Command + Option + Esc**) |

### Disk Utility and First Aid

**First Aid** checks a disk's file system and repairs errors. If the problem is on the **startup disk**, or the Mac won't start fully, start from **macOS Recovery**, a small repair system built into every Mac, and run Disk Utility there. Recovery can also **reinstall macOS**.

**Erase** is in the same toolbar as First Aid. It **deletes everything**, so check which disk is selected.

### FileVault

FileVault encrypts the startup disk, so nobody can read it without signing in. When you turn it on, you choose how to get in if you forget the password: your **Apple Account** or a **recovery key**. If you lose the password **and** the recovery method, **the data can't be recovered** — not even by Apple. Companies store these keys centrally using MDM.

### Terminal

macOS is related to Unix, so many **Linux commands** from the next lesson work here too: `ls`, `cd`, `pwd`, `cp`, `grep`, `ping`, and `sudo`.

> **On the job:** A designer's app freezes and shows the spinning pinwheel. Other apps still work, so there's no reason to restart the Mac. Press **Command + Option + Esc**, choose the frozen app, and click **Force Quit**. Warn the user first: unsaved changes in that app may be lost.

## Exam tips and traps

- **.dmg** → open and drag to Applications. **.pkg** → runs an installer. **.app** → the program itself.
- **/Library** = all users. **/Users/name/Library** = one user.
- **Forgotten or stolen laptop** → **FileVault**. **Accidentally deleted file** → **Time Machine**. **Saved passwords** → **Keychain**.
- **Spotlight** searches. **Finder** browses files. **Mission Control** shows all windows. Don't mix them up.
- **Frozen app** → Force Quit, before restarting the Mac.
- **Disk errors** → Disk Utility → First Aid.
- **Can't install apps on a work Mac** → company restrictions through **MDM**.
- **RSR** = urgent **security** fixes between normal updates, not new features.

## Key takeaways
- .dmg = disk image (drag to Applications); .pkg = installer; .app = the app. Use the app's uninstaller, or drag it to the Trash.
- /Library is for all users; ~/Library is for one user.
- Time Machine = backups. FileVault = disk encryption. Keychain = passwords. Spotlight = search.
- iCloud syncs files; it doesn't replace a backup.
- Disk Utility's First Aid repairs disks, from Recovery if it's the startup disk. Force Quit closes frozen apps.
- Companies control work Macs with MDM. RSR delivers urgent security fixes between updates.
