---
id: core2-3-04
title: Troubleshooting PC Security Issues
objective: "3.4"
order: 4
---

Many computer problems that look like normal glitches are actually signs of **malware** or an attack. Recognizing them early lets you start the **malware removal procedure** (Security domain) before damage spreads.

## How it works: what malware changes

Malware wants to do three things, and each leaves traces you can see:

| Goal | What it changes | What the user notices |
|---|---|---|
| **Make money** | Shows ads, sells fake software, encrypts files | Pop-ups, fake alerts, ransom notes |
| **Stay hidden and stay put** | Turns off updates and antivirus, blocks security sites | Update failures, antivirus "off," can't reach security websites |
| **Control the traffic** | Changes DNS, proxy, hosts file, browser settings, certificates | Redirects, certificate warnings, no internet |

**One symptom is a clue. Several together are a pattern.** A single failed update is common. A failed update **plus** pop-ups **plus** a disabled antivirus is a strong reason to start the malware removal procedure.

## Common symptoms

| Symptom | What it may mean / what to check |
|---|---|
| **Unable to access the network** | Malware may change **network or proxy settings**, edit the **hosts file**, or change **DNS** settings to block access or redirect traffic. Some malware blocks access to security websites. |
| **Desktop alerts** | Unexpected pop-up messages on the desktop, often from malware or a rogue program |
| **False alerts about antivirus protection** | Fake "your PC is infected" messages from **rogue antivirus** (scareware) that wants payment or an install. Know what your **real** antivirus looks like. |
| **Altered system or personal files** | Files **missing or renamed**, or **can't be opened** — a classic sign of **ransomware** (files encrypted) or other malware |
| **Unwanted notifications within the OS** | Constant notifications, often from a malicious site the user allowed to **send browser notifications**, or from adware |
| **OS update failures** | Malware often **blocks Windows Update** so its security holes stay open. Repeated update failures with other symptoms are suspicious. |

### Where malware hides its changes

When traffic goes to the wrong place, check these four spots:

| Place | How to check | Normal state |
|---|---|---|
| **Hosts file** | Open `C:\Windows\System32\drivers\etc\hosts` in Notepad | Only comment lines (starting with `#`), and perhaps `localhost` |
| **DNS settings** | `ipconfig /all`, or the adapter's properties | Usually automatic, from your router or company |
| **Proxy settings** | **Settings → Network & internet → Proxy** | Off at home. At work, whatever IT set. |
| **Browser** | Extensions, home page, search engine, notifications | What the user chose |

**Why the hosts file?** Windows checks it **before** asking DNS. One line like `203.0.113.5 www.mybank.example` sends the user to a fake bank, even when DNS is perfect.

### Is that antivirus alert real?

| A **real** alert | A **fake** alert |
|---|---|
| Comes from the antivirus you have installed (often **Windows Security**) | Has a name you don't know, or copies Microsoft's name and logo badly |
| Offers to quarantine or remove the threat | Asks for **payment** or wants you to **download** a "cleaner" |
| Never asks you to call a phone number | Shows a **phone number** to call |
| Doesn't use countdown timers or alarms | Uses urgency: sirens, timers, "act now" |

**What to do with a fake alert:** don't click inside it, not even on its "Close" button. Close the browser with **Task Manager** if needed. If a program is showing it, start the malware removal procedure.

> **On the job:** A user calls, upset: a page says their PC is "locked by Microsoft" and to call a number. They **did** call, and they let the "technician" connect remotely. Disconnect the PC from the network right away. Check for **remote access programs** that were installed, and remove them. Then follow the malware removal procedure, and have the user change their passwords from another device. If they paid by card, they should call their bank.

### Altered or missing files

**Missing files aren't always malware.** Check the simple explanations first: the **Recycle Bin**, files moved by **OneDrive** sync, a file saved in another folder, or a **different user profile**.

**Ransomware looks different:**
- Many files **at once**, with a strange new **extension**, like `report.docx.locked`.
- Files that won't open in any program.
- A **ransom note** in the folders or on the desktop.

If you see this, **disconnect the PC from the network immediately**. Don't restart it or try to open more files. Report it, and restore from **backups** after the PC is cleaned.

### Update failures: malware or not?

Plenty of updates fail for ordinary reasons: **low disk space**, a pending restart, or a damaged update cache. Try the built-in **Windows Update troubleshooter**, and check for space. **Suspect malware** when updates fail **together** with other symptoms, or when the **Windows Update service** has been disabled and keeps getting disabled again after you turn it back on.

## Browser-related symptoms

| Symptom | What it may mean / what to check |
|---|---|
| **Random or frequent pop-ups** | **Adware** or a malicious **browser extension**; also sites with permission to send notifications |
| **Certificate warnings** | The site's certificate isn't trusted. It may be a fake site, an **on-path attack**, or malware that installed a **rogue certificate**. (Also check the PC's **date and time** — a wrong clock can cause certificate errors.) |
| **Redirection** | Searches or websites go to **different sites** than expected — a **browser hijacker**, a malicious extension, a changed hosts file, or changed DNS settings |
| **Degraded browser performance** | Slow, crashing browser — too many or malicious **extensions**, cryptomining scripts, or adware |

### Narrowing down redirection

| Where does it happen? | Look at |
|---|---|
| **One browser** only | That browser's **extensions** and settings |
| **Every browser** on this PC | The **hosts file**, **DNS** and **proxy** settings, or a program installed on Windows |
| **Every device** on the network | The **router's DNS** settings |

### A rogue certificate

Malware (and some adware) can install its own **root certificate**, which tells the PC to trust anything the attacker signs. The attacker can then read even encrypted traffic, and the browser may show **no warning** at all. Trusted certificates can be viewed in **Certificate Manager** (`certmgr.msc`). An unfamiliar entry added recently is suspicious. On company PCs, IT often installs its own certificates on purpose, so ask before you remove anything.

**"Managed by your organization"** in the browser of a **home** PC is another warning sign: some malware uses browser policies to lock its own settings in place.

## Fixing browser problems

1. **Remove unknown extensions** and reset the browser's settings (home page, search engine).
2. Remove sites' **notification permissions**.
3. **Clear** browsing data and cache.
4. Check **proxy settings**, **DNS**, and the **hosts file**.
5. Run an **anti-malware** scan, and follow the malware removal procedure if malware is found.

**Why it comes back:** if the problem returns after a reset, something else is restoring it. Look for a **program** in Settings → Apps that was installed on the same day, a **scheduled task**, or a browser **policy**.

> **On the job:** A user's searches go to an unknown search engine in Chrome **and** Edge. Since both browsers are affected, the browser extensions are less likely. In Settings → Apps you find "PDF Converter Free," installed the day it started. Uninstall it, reset both browsers, check the proxy and the hosts file, and run a full scan. Then show the user where to download software safely.

## Exam tips and traps

- **Payment or a phone number in a virus alert** → fake antivirus (scareware).
- **Files renamed with a new extension, plus a payment note** → ransomware. Disconnect first.
- **Notifications from a website, even with the browser closed** → remove the site's notification permission.
- **Updates fail and security websites won't open** → malware.
- **Certificate warnings on every site, on one PC** → check the **date and time** first.
- **Redirects in every browser** → hosts file, DNS, proxy.
- **Redirects in one browser** → extensions.
- **Slow browser, loud fans, one website** → cryptomining script.
- **Malware found** → follow the seven-step malware removal procedure.

## Key takeaways
- Fake antivirus alerts are scareware — don't pay, call, or install anything.
- Missing, renamed, or unopenable files suggest ransomware; rule out the Recycle Bin and sync first.
- Blocked updates and network changes are common malware tactics.
- Browser redirection = hijacker, bad extension, hosts file, proxy, or DNS changes. Check whether one browser or all are affected.
- Certificate warnings can mean an attack — or simply a wrong system clock.
- Several symptoms together are a strong sign of malware.
