---
id: core2-2-07
title: Workstation Security and Hardening
objective: "2.7"
order: 7
---

**Hardening** means reducing a computer's weak points: tighter settings, fewer unnecessary features, and good habits. This lesson covers how to harden a workstation (desktop or laptop).

## Data-at-rest encryption

**Data at rest** is data stored on a drive (not moving across a network). Encrypt it so a **stolen laptop or drive** can't be read — e.g. **BitLocker** on Windows, **FileVault** on macOS.

## Password considerations

| Factor | Best practice |
|---|---|
| **Length** | **Longer is stronger** — length matters most. Many guides suggest at least 12–16 characters; a passphrase of several words works well. |
| **Character types** | Mix uppercase, lowercase, numbers, and symbols |
| **Uniqueness** | A **different password for every account**, so one breach doesn't unlock the others |
| **Complexity** | Avoid dictionary words, names, and obvious patterns like `Password1!` |
| **Expiration** | Some policies force changes every set number of days. Many current guidelines advise changing passwords mainly **when there's a sign of compromise**, because frequent forced changes lead to weaker, predictable passwords. Follow your organization's policy. |

## BIOS/UEFI passwords

Set a password in the firmware setup to stop others from **changing boot settings** (e.g. booting from a USB drive to bypass Windows). A **supervisor/administrator** password protects the settings; a **user** password can be required to boot at all.

## End-user best practices

- **Use screensaver locks** — the screen locks automatically after a few minutes idle.
- **Log off (or lock) when not in use** — **Windows key + L** locks the PC instantly.
- **Secure critical hardware** — cable-lock laptops; never leave them in cars.
- **Secure PII and passwords** — don't write passwords on sticky notes; protect **personally identifiable information** (names, addresses, ID numbers).
- **Use password managers** — they create and store strong, unique passwords, so users only remember one master password.

## Account management

| Practice | Purpose |
|---|---|
| **Restrict user permissions** | Standard accounts, least privilege |
| **Restrict log-in times** | Allow sign-in only during work hours |
| **Disable the guest account** | No anonymous access |
| **Failed attempts lockout** | **Lock the account** after several wrong passwords — stops **brute-force** guessing |
| **Timeout / screen lock** | Lock automatically when idle |
| **Account expiration dates** | Accounts for **contractors or temporary staff** turn off automatically on a set date |

## Other hardening steps

- **Change the default administrator account name and password.** Attackers know the defaults.
- **Disable AutoRun/AutoPlay**, so inserting a USB drive or disc can't **automatically run** a program (a way malware spreads).
- **Disable unused services.** Every running service is a possible way in; turn off ones you don't need.

## Key takeaways
- Encrypt data at rest (BitLocker, FileVault) to protect lost or stolen devices.
- Long, unique passwords; password managers help. Forced frequent expiration is now often discouraged — follow policy.
- Set BIOS/UEFI passwords to stop boot-setting changes.
- Lock screens, lock out after failed attempts, disable guest, expire temporary accounts, restrict login times.
- Change default admin credentials, disable AutoRun, and turn off unused services.
