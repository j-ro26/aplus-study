---
id: core2-2-07
title: Workstation Security and Hardening
objective: "2.7"
order: 7
---

**Hardening** means reducing a computer's weak points: tighter settings, fewer unnecessary features, and good habits. This lesson covers how to harden a workstation (desktop or laptop).

## How it works: shrink the target

Everything an attacker could try to use is called the **attack surface**: every account, running service, open port, and installed program. A new computer is set up to be **convenient**, not to be as safe as possible. Hardening removes what you don't need and protects what's left.

Match each step to the attacker it stops:

| Attacker | Stopped by |
|---|---|
| A thief who steals the laptop | **Encryption** |
| A stranger guessing passwords | **Strong passwords, lockout, MFA** |
| Someone walking past an empty desk | **Screen lock** |
| Someone starting the PC from their own USB drive | **BIOS/UEFI password**, encryption |
| Malware using old or unneeded features | **Updates**, disabling services and AutoRun |

## Data-at-rest encryption

**Data at rest** is data stored on a drive (not moving across a network). Encrypt it so a **stolen laptop or drive** can't be read — e.g. **BitLocker** on Windows, **FileVault** on macOS.

**Isn't the Windows password enough?** No. A thief can take the drive out and connect it to another PC, which ignores your Windows password. With encryption, they see only scrambled data.

**What encryption doesn't do:** once you've signed in, your files are unlocked for you **and for any malware running as you**. Encryption protects against theft, not against infections.

## Password considerations

| Factor | Best practice |
|---|---|
| **Length** | **Longer is stronger** — length matters most. Many guides suggest at least 12–16 characters; a passphrase of several words works well. |
| **Character types** | Mix uppercase, lowercase, numbers, and symbols |
| **Uniqueness** | A **different password for every account**, so one breach doesn't unlock the others |
| **Complexity** | Avoid single dictionary words, names, and obvious patterns like `Password1!` |
| **Expiration** | Some policies force changes every set number of days. Many current guidelines advise changing passwords mainly **when there's a sign of compromise**, because frequent forced changes lead to weaker, predictable passwords. Follow your organization's policy. |

### Why length wins

Every extra character **multiplies** the work for someone trying every combination:

| Password (lowercase letters only) | Combinations |
|---|---|
| 8 characters | About 209 billion |
| 12 characters | About 95 **million billion** |

A computer can check billions of guesses per second if it has stolen a poorly protected password file, so 8 letters fall fast. A phrase of several **random** words, like `copper-window-jigsaw-tractor`, is long and still easy to remember. Don't use song lyrics or famous quotes.

### Why uniqueness matters so much

When a website is hacked, attackers try the stolen email and password on **other** sites. This is called **credential stuffing**. A perfect 20-character password doesn't help if you used it on the site that was hacked.

### The exam and current advice

You may see older rules in real companies and on the exam: mix character types, and change the password every 60 or 90 days. **NIST**, the US standards organization, changed its advice. Its current guideline says to require at least **15 characters** when a password is the only protection, **not** to force a mix of character types, and **not** to force regular changes unless there's evidence of a compromise.

**For the exam:** know all five factors in the table. **At work:** follow your company's policy.

> **On the job:** A company forces a new password every 30 days. Walking through the office, you see `Spring2026!` on a sticky note, and you can guess what the next one will be. The rule was meant to help, but people found a way around it. Suggest longer passphrases, a **password manager**, and **MFA** instead.

## BIOS/UEFI passwords

Set a password in the firmware setup to stop others from **changing boot settings** (e.g. booting from a USB drive to bypass Windows). A **supervisor/administrator** password protects the settings; a **user** password can be required to boot at all.

**Write it down somewhere safe**, such as the company password manager. If it's lost, you may need the manufacturer's help, or on some desktops a jumper on the motherboard.

**It doesn't replace encryption.** Someone can still take the drive out. Use both.

## End-user best practices

- **Use screensaver locks** — the screen locks automatically after a few minutes idle.
- **Log off (or lock) when not in use** — **Windows key + L** locks the PC instantly.
- **Secure critical hardware** — cable-lock laptops; never leave them in cars.
- **Secure PII and passwords** — don't write passwords on sticky notes; protect **personally identifiable information** (names, addresses, ID numbers).
- **Use password managers** — they create and store strong, unique passwords, so users only remember one master password.

### What counts as PII?

Anything that can identify a person, alone or combined: full name with address, date of birth, ID or passport number, bank details, or medical information. **Simple habits** protect it: don't leave printouts on the printer, lock the screen, and send files only through approved tools.

### "Isn't one password for everything dangerous?"

Users often ask this about password managers. It's a fair question. The answer: the alternative is usually the **same weak password everywhere**. A password manager encrypts the list, and you protect it with one long master password **and MFA**. There's another benefit: it fills in a password only on the **real** website's address. If it refuses to fill, look carefully, because the site may be fake.

## Account management

| Practice | Purpose |
|---|---|
| **Restrict user permissions** | Standard accounts, least privilege |
| **Restrict log-in times** | Allow sign-in only during work hours |
| **Disable the guest account** | No anonymous access |
| **Failed attempts lockout** | **Lock the account** after several wrong passwords — stops **brute-force** guessing |
| **Timeout / screen lock** | Lock automatically when idle |
| **Account expiration dates** | Accounts for **contractors or temporary staff** turn off automatically on a set date |

### Getting lockout right

Three settings work together: **how many** wrong tries, **how long** the lock lasts, and **when** the counter resets. If the limit is too low (3 tries), tired users lock themselves out every Monday. If it's too high, it doesn't stop guessing. New Windows 11 installations turn lockout on by default, reportedly at **10** wrong tries and a 10-minute lock.

> **On the job:** A user's account gets locked **every hour**, even when they aren't typing anything. They changed their password yesterday, and some device still has the **old one saved**: a phone checking email, a mapped drive, or a second PC that's still signed in. Unlocking the account only helps until that device tries again. Find it and update the password there.

### Account expiration vs. password expiration

- **Password** expires → the user picks a new one and carries on.
- **Account** expires → nobody can sign in to it at all.

For a contractor leaving on June 30, you want the **account** to expire.

## Other hardening steps

- **Change the default administrator account name and password.** Attackers know the defaults.
- **Disable AutoRun/AutoPlay**, so inserting a USB drive or disc can't **automatically run** a program (a way malware spreads).
- **Disable unused services.** Every running service is a possible way in; turn off ones you don't need.

### AutoRun and AutoPlay

They sound the same but aren't:
- **AutoRun** starts a program **by itself** from a disc or drive. Modern Windows no longer does this for USB drives.
- **AutoPlay** asks **what you'd like to do** when you connect something.

Turn AutoPlay off in **Settings → Bluetooth & devices → AutoPlay**. This doesn't make unknown USB drives safe. Someone can still double-click a bad file, and some fake "USB drives" pretend to be a **keyboard** and type commands.

### Disabling services safely

1. Open `services.msc`, and look up what the service does **before** you touch it.
2. Check its **Dependencies** tab. Other services might need it.
3. Change **one** at a time, and write down the old setting.
4. Restart and test.

Good candidates are things like Remote Desktop on a PC nobody connects to. If you aren't sure, leave it alone.

> **On the job:** You're setting up a reception PC that visitors can see and reach. A sensible list: encrypt the drive, use a **standard** account, lock the screen after 2–3 minutes, set a UEFI password, turn off booting from USB, turn off AutoPlay, add a **privacy screen**, and attach a cable lock. Each step takes a few minutes.

## Exam tips and traps

- **Stolen laptop, protect the data** → encryption. A Windows or BIOS password isn't enough.
- **Stop booting from USB** → BIOS/UEFI password and boot order.
- **Password guessing** → failed-attempts **lockout**.
- **Temporary worker** → **account expiration date**.
- **Only during office hours** → **log-in time restrictions**.
- **Walked away from the desk** → screen lock (Windows key + L).
- **Best single way to strengthen a password** → make it **longer**.
- **Remembering many passwords** → password manager.
- **New device or PC** → change the **default** admin account and password.

## Key takeaways
- Hardening shrinks the attack surface: remove what isn't needed and protect the rest.
- Encrypt data at rest (BitLocker, FileVault) to protect lost or stolen devices.
- Long, unique passwords; password managers help. Forced frequent expiration is now often discouraged — follow policy.
- Set BIOS/UEFI passwords to stop boot-setting changes.
- Lock screens, lock out after failed attempts, disable guest, expire temporary accounts, restrict login times.
- Change default admin credentials, disable AutoRun, and turn off unused services.
