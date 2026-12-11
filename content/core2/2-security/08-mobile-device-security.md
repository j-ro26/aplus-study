---
id: core2-2-08
title: Securing Mobile Devices
objective: "2.8"
order: 8
---

Phones and tablets hold email, company files, and saved passwords — and they're easy to lose. Securing them combines device settings, software, and company policy.

## Hardening techniques

- **Device encryption:** protects data if the device is lost. Modern iPhones and Android phones **encrypt storage when a screen lock is set**.
- **Screen locks** (strongest to weakest, roughly):

| Lock | Notes |
|---|---|
| **Facial recognition** | Biometric; quick. Security varies by device (3D face scanning is stronger than a simple camera match). |
| **Fingerprint** | Biometric; quick and fairly strong |
| **PIN code** | Longer PINs are stronger (6+ digits) |
| **Pattern** | Connect dots in a shape. Weaker: patterns are easy to watch over a shoulder, and finger smudges can reveal them. |
| **Swipe** | **No security at all** — anyone can open the device |

- **Configuration profiles:** settings packages (Wi-Fi, email, VPN, restrictions) that IT installs on devices, usually through **MDM**.

## Patch management

- **OS updates** fix security flaws — install them promptly.
- **Application updates** matter too; apps have vulnerabilities as well.

## Endpoint security software

- **Antivirus / anti-malware:** scans apps and files (especially important on Android, which allows apps from outside the store).
- **Content filtering:** blocks access to dangerous or inappropriate websites.

## When a device is lost or stolen

| Feature | What it does |
|---|---|
| **Locator applications** | Show the device on a **map**, play a sound, or lock it (e.g. **Find My** on Apple, **Find Hub** on Android, formerly "Find My Device") |
| **Remote wipe** | **Erase all data** remotely so a thief can't get it |
| **Remote backup applications** | Back up data to the cloud (e.g. iCloud, Google One), so it can be **restored** to a new device after a wipe |
| **Failed login attempt restrictions** | After too many wrong unlock attempts, the device **adds delays**, locks, or (if set) **wipes itself** |

## Policies and procedures

- **MDM** (mobile device management): IT **enforces** security (passcode rules, encryption), installs apps, and can remotely lock or wipe devices.
- **BYOD vs. corporate-owned:**
  - **Corporate-owned:** the company owns it and can control it fully.
  - **BYOD** (bring your own device): the employee owns it. Companies often keep work data in a **separate, managed work profile/container** and can wipe **just the work data**, leaving personal photos and apps alone.
- **Profile security requirements:** rules a device must meet before getting company access — e.g. a passcode, encryption, an up-to-date OS, and not being **jailbroken/rooted**.

## Key takeaways
- Use a strong screen lock (biometric or long PIN); swipe gives no security.
- Keep the OS and apps updated; use anti-malware and content filtering.
- Lost device: locate it, then remote wipe if needed; restore from a remote backup.
- MDM enforces policies. For BYOD, separate and wipe only the work data.
