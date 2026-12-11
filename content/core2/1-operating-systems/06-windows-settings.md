---
id: core2-1-06
title: Windows Settings and Control Panel
objective: "1.6"
order: 6
---

Windows has **two** places for settings: the older **Control Panel** and the newer **Settings** app. Microsoft is slowly moving things into Settings, so many options appear in both. You need to know where to find the common ones.

## Control Panel

Open it by typing **Control Panel** in the Start menu search.

| Applet | What it's for |
|---|---|
| **Internet Options** | Browser and internet settings: home page, **proxy** settings, security zones, clearing browsing data |
| **Devices and Printers** | See and manage printers and other connected devices; set the **default printer** |
| **Programs and Features** | **Uninstall or repair** programs; turn **Windows features** on or off (like Hyper-V) |
| **Network and Sharing Center** | View network connections, change adapter settings, set up new connections, sharing options |
| **System** | Computer name, Windows edition, RAM, and links to advanced settings (like **remote** settings and virtual memory) |
| **Windows Defender Firewall** | Turn the firewall on or off, and **allow apps through** it |
| **Mail** | Set up **Outlook email profiles** (appears when Outlook is installed) |
| **Sound** | Choose playback and recording devices; set the default speaker and microphone |
| **User Accounts** | Manage accounts, change account type (standard or administrator), and User Account Control |
| **Device Manager** | Hardware and drivers (also an MMC tool) |
| **Indexing Options** | Choose which folders Windows **indexes for fast searching**; rebuild the index if search is broken |
| **Administrative Tools** | A folder of admin tools (Event Viewer, Services, etc.) — called **Windows Tools** in Windows 11 |

### File Explorer Options

- **View hidden files:** show files and folders that are normally hidden (like `AppData`).
- **Hide extensions for known file types:** on by default. **Turn it off** to see real file names — this helps spot fakes like `invoice.pdf.exe`.
- **General options:** what File Explorer opens to, single- vs. double-click, privacy (recent files).
- **View options:** how files are shown, including the two settings above.

### Power Options

| Setting | What it means |
|---|---|
| **Sleep / suspend / standby** | Low-power state. Your work stays in **RAM** (which keeps a little power). Wakes up **fast**. |
| **Hibernate** | Saves your work from RAM **to the drive**, then **powers off completely**. Uses no power; wakes slower than sleep. |
| **Power plans** | Preset groups of settings: e.g. **Balanced** or **Power saver** (more options under advanced settings) |
| **Choose what closing the lid does** | Sleep, hibernate, shut down, or do nothing (laptops) |
| **Turn on fast startup** | Saves part of Windows to the drive at shutdown so the next startup is quicker. Can cause problems (e.g. with dual-booting or some updates); turn it off when troubleshooting. |
| **USB selective suspend** | Lets Windows **power down idle USB devices** to save energy. If a USB device keeps disconnecting, try turning this off. |

## The Settings app

Open with **Windows key + I**.

| Category | What it's for |
|---|---|
| **System** | Display, sound, notifications, power, storage, about this PC |
| **Devices** (Bluetooth & devices in Windows 11) | Bluetooth, printers, mouse, and other connected devices |
| **Network and Internet** | Wi-Fi, Ethernet, VPN, proxy, data usage, **metered** connections |
| **Personalization** | Background, colors, lock screen, themes, Start menu, taskbar |
| **Apps** | Installed apps (uninstall), **default apps**, startup apps |
| **Accounts** | Your account, sign-in options (PIN, **Windows Hello**), family, work or school access |
| **Time and Language** | Date, time, **time zone**, region, language, keyboard |
| **Gaming** | Game Mode, Xbox Game Bar, captures |
| **Ease of Access** (Accessibility in Windows 11) | Narrator, magnifier, text size, high-contrast themes, captions |
| **Privacy** (Privacy & security in Windows 11) | App permissions for **camera, microphone, and location** |
| **Update and Security** (Windows 10) | **Windows Update**, backup, recovery, Windows Security. In Windows 11, these are under **Windows Update** and **Privacy & security**. |

**Common question:** "A video app can't use the webcam, but the camera works in other apps." → Check **Privacy** settings: the app may not have **camera permission**.

## Key takeaways
- Control Panel and Settings overlap; Settings is newer.
- Programs and Features: uninstall programs and turn Windows features on. Internet Options: proxy and browser settings.
- Show file extensions to spot disguised malware; show hidden files to find `AppData`.
- Sleep keeps work in RAM (fast, uses a little power); hibernate saves it to disk and powers off.
- Turn off fast startup or USB selective suspend when troubleshooting startup or USB problems.
- Privacy settings control which apps can use the camera, microphone, and location.
