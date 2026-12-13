---
id: core2-1-06
title: Windows Settings and Control Panel
objective: "1.6"
order: 6
---

Windows has **two** places for settings: the older **Control Panel** and the newer **Settings** app. Microsoft is slowly moving things into Settings, so many options appear in both, and some Control Panel items now just open Settings. You don't need to memorize every page, but you should know where the common ones live and **which setting fixes which problem**.

**Quickest way to find anything:** press the **Windows key** and type what you want, such as "power plan" or "proxy."

## Control Panel

Open it by typing **Control Panel** in the Start menu search. If the exam's names don't appear, set **View by** to **Large icons** or **Small icons**.

| Applet | What it's for |
|---|---|
| **Internet Options** | Browser and internet settings: home page, **proxy** settings, security zones, clearing browsing data |
| **Devices and Printers** | See and manage printers and other connected devices; set the **default printer** |
| **Programs and Features** | **Uninstall or repair** programs; turn **Windows features** on or off (like Hyper-V) |
| **Network and Sharing Center** | View network connections, change adapter settings, set up new connections, sharing options |
| **System** | Computer name, Windows edition, RAM, and links to advanced settings (like **remote** settings and virtual memory) |
| **Windows Defender Firewall** | Turn the firewall on or off, and **allow apps through** it |
| **Mail** | Set up **Outlook email profiles** (appears when the classic Outlook app is installed) |
| **Sound** | Choose playback and recording devices; set the default speaker and microphone |
| **User Accounts** | Manage accounts, change account type (standard or administrator), and User Account Control |
| **Device Manager** | Hardware and drivers (also an MMC tool) |
| **Indexing Options** | Choose which folders Windows **indexes for fast searching**; rebuild the index if search is broken |
| **Administrative Tools** | A folder of admin tools (Event Viewer, Services, etc.) — called **Windows Tools** in Windows 11 |

### A closer look at the tricky ones

**Internet Options** still matters even though Internet Explorer is gone. The **Connections** tab holds **LAN settings** for the **proxy** (a middleman server that web traffic goes through). Some malware sets a fake proxy here, so if a cleaned PC can't open any website, check whether a proxy was left behind.

**Programs and Features: Repair or Uninstall?** If an app is damaged, try **Change/Repair** first when it's offered, because repairs usually keep the settings. Uninstall and reinstall comes next.

**Mail** manages **profiles**: the set of accounts and data files that classic Outlook opens. If Outlook won't start on one PC but the mailbox works on the web, a **damaged profile** is likely. Create a new profile rather than reinstalling Windows.

**User Accounts and UAC:** there are two account types.
- A **standard** user can run apps but can't change the system.
- An **administrator** can change everything.

**User Account Control (UAC)** is the pop-up asking for permission before a system change. It stops programs from making changes silently. Daily work should be done with a **standard** account, and UAC shouldn't be switched off just because it's annoying.

**Indexing** works like the index at the back of a book. Windows reads file names and contents in advance, so searches are quick. If the index is damaged, files seem "lost" in search although they're still in their folder.

> **On the job:** Outlook crashes every time a user opens it, but their email works fine in a web browser. So the account and server are healthy, and the problem is on this PC. In **Control Panel → Mail**, create a new profile and set it as the default. Outlook opens and downloads the mail again.

### File Explorer Options

- **View hidden files:** show files and folders that are normally hidden (like `AppData`).
- **Hide extensions for known file types:** on by default. **Turn it off** to see real file names — this helps spot fakes like `invoice.pdf.exe`.
- **General options:** what File Explorer opens to, single- vs. double-click, privacy (recent files).
- **View options:** how files are shown, including the two settings above.

**What's a file extension?** It's the ending that tells Windows what kind of file it is: `.docx` is a Word document, and `.exe` is a **program**. With extensions hidden, `invoice.pdf.exe` appears as `invoice.pdf`, and a program looks like a harmless document.

**What's `AppData`?** A hidden folder in each user's profile where apps keep their settings. Windows hides it so people don't delete things by accident.

### Power Options

| Setting | What it means |
|---|---|
| **Sleep / suspend / standby** | Low-power state. Your work stays in **RAM** (which keeps a little power). Wakes up **fast**. |
| **Hibernate** | Saves your work from RAM **to the drive**, then **powers off completely**. Uses little or no power; wakes slower than sleep. |
| **Power plans** | Preset groups of settings: e.g. **Balanced** or **Power saver** (more options under advanced settings) |
| **Choose what closing the lid does** | Sleep, hibernate, shut down, or do nothing (laptops) |
| **Turn on fast startup** | Saves part of Windows to the drive at shutdown so the next startup is quicker. Can cause problems (e.g. with dual-booting); turn it off when troubleshooting. |
| **USB selective suspend** | Lets Windows **power down idle USB devices** to save energy. If a USB device keeps disconnecting, try turning this off. |

**Sleep or hibernate?** If the battery runs out during **sleep**, unsaved work in RAM can be lost. In **hibernation** it's safe on the drive. For lunch, use sleep. For a week in a bag, use hibernate.

**Hibernate missing from the Start menu?** It's often hidden. Go to **Power Options → Choose what the power buttons do → Change settings that are currently unavailable**, then tick **Hibernate**.

**Why "Restart" fixes things that "Shut down" doesn't.** With **fast startup** on, **Shut down** saves the core of Windows to the drive, and the next start **loads it back**, along with any problem it had. **Restart** always does a fresh, full start. So when you ask a user to "turn it off and on again," ask for a **Restart**.

> **On the job:** A user says they've shut down their PC every night for a week and the odd printer problem is still there. Task Manager shows the PC has been "up" for nine days. That's fast startup at work. One **Restart** clears the problem.

**Closing the lid:** users who connect a laptop to a monitor often want to close the lid and keep working. Set **When I close the lid** to **Do nothing** for **Plugged in**. Leave **On battery** set to sleep, so the laptop doesn't run hot inside a bag.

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
| **Update and Security** (Windows 10) | **Windows Update**, backup, recovery, Windows Security. In Windows 11, these are split up, mainly between **Windows Update**, **Privacy & security**, and **System**. |

**The exam uses Windows 10 names** such as "Ease of Access" and "Update and Security." Learn both names.

### Settings that solve common complaints

| Complaint | Where to look |
|---|---|
| "PDFs open in the wrong program." | **Apps → Default apps** |
| "My `@` and `"` keys are swapped." | **Time and Language**: the wrong **keyboard layout** is active |
| "My meetings are an hour off." | **Time and Language**: check the **time zone** before changing the clock |
| "A video app can't use the webcam, but other apps can." | **Privacy → Camera**: that app has no **permission** |
| "I don't hear anything." | **System → Sound**: the wrong **output** device |
| "The text is too small for me." | **Ease of Access** (text size), or **System → Display → Scale** |
| "The C: drive is full." | **System → Storage** |
| "I forgot my PIN." | **Accounts → Sign-in options** |

**Windows Hello** means signing in with your face, fingerprint, or a PIN. The PIN works **only on that device**, so a stolen PIN is useless on another computer.

> **On the job:** A user says their keyboard is broken because some keys type the wrong symbols. The letters are fine, and only the symbols are wrong. Someone pressed **Windows key + Space**, which switches the keyboard layout. Switch it back, and remove the extra layout so it doesn't happen again. No new keyboard needed.

## Exam tips and traps

- **Uninstall a program or turn on a Windows feature** → **Programs and Features**.
- **Proxy** → **Internet Options → Connections** (or Settings → Network and Internet).
- **Outlook profile problem** → **Mail** applet.
- **Change adapter settings** → **Network and Sharing Center**.
- **Sleep** = RAM, fast. **Hibernate** = drive, no power needed. The exam loves this difference.
- **USB device drops when idle** → **USB selective suspend**.
- **Laptop must keep running with the lid closed** → **Choose what closing the lid does**.
- **Camera or microphone blocked in one app** → **Privacy**, not the driver.
- **Screen reader, magnifier, high contrast** → **Ease of Access**.

## Key takeaways
- Control Panel and Settings overlap; Settings is newer. Search from the Start menu to find anything.
- Programs and Features: uninstall programs and turn Windows features on. Internet Options: proxy and browser settings. Mail: Outlook profiles.
- Show file extensions to spot disguised malware; show hidden files to find `AppData`.
- Sleep keeps work in RAM (fast, uses a little power); hibernate saves it to disk and powers off.
- With fast startup on, Restart is a fuller fresh start than Shut down.
- Privacy settings control which apps can use the camera, microphone, and location.
