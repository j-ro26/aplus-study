---
id: core2-2-08
title: Securing Mobile Devices
objective: "2.8"
order: 8
---

Phones and tablets hold email, company files, and saved passwords — and they're easy to lose. Securing them combines device settings, software, and company policy.

## How it works: before, during, after

Most mobile security only works if it was set up **before** something goes wrong. You can't turn on location tracking on a phone that's already in a taxi.

| When | What protects you |
|---|---|
| **Before** it's lost | Screen lock, encryption, updates, backup, locator app turned on |
| **Right after** | Locate, lock, mark as lost |
| **If it's gone** | Remote wipe, change passwords, restore to a new phone |

**Why a phone matters so much:** it's often the **second factor** for other accounts. Someone with an unlocked phone can read your email, receive your codes, and reset your passwords.

## Hardening techniques

- **Device encryption:** protects data if the device is lost. Modern iPhones and Android phones **encrypt storage**, and the **screen lock** is what keeps that protection meaningful. Without a passcode, anyone can simply open the phone.
- **Screen locks** (strongest to weakest, roughly):

| Lock | Notes |
|---|---|
| **Facial recognition** | Biometric; quick. Security varies by device (3D face scanning is stronger than a simple camera match). |
| **Fingerprint** | Biometric; quick and fairly strong |
| **PIN code** | Longer PINs are stronger (6+ digits) |
| **Pattern** | Connect dots in a shape. Weaker: patterns are easy to watch over a shoulder, and finger smudges can reveal them. |
| **Swipe** | **No security at all** — anyone can open the device |

- **Configuration profiles:** settings packages (Wi-Fi, email, VPN, restrictions) that IT installs on devices, usually through **MDM**.

### Biometrics still need a good PIN

The PIN is always there **behind** the fingerprint or face. Phones ask for it after a restart and after several failed scans. So a phone with a fingerprint lock and the PIN `1234` is only as strong as `1234`.

| Digits | Possible PINs |
|---|---|
| 4 | 10,000 |
| 6 | 1,000,000 |

Letters make it stronger still. Avoid birthdays and simple patterns like `112233`.

**Hide what the locked screen shows.** A phone can be locked and still display "Your code is 483920" in a notification. Set notifications to hide their content until the phone is unlocked.

### Beware of unexpected profiles

A configuration profile can change a phone's **network settings** and what it **trusts**, which is why IT uses them. A website that asks you to "install a profile" to watch a video is a trap. On an iPhone, check **Settings → General → VPN & Device Management**, and remove anything you don't recognize. (On a company phone, ask IT first.)

## Patch management

- **OS updates** fix security flaws — install them promptly.
- **Application updates** matter too; apps have vulnerabilities as well.

**Phones get old in a special way.** They can work perfectly and still stop receiving security updates. Check how long the manufacturer supports a model **before** buying it, especially for a whole company.

> **On the job:** An employee's older Android phone suddenly can't open company email. The phone itself works fine. The company now requires a recent OS version, and this model no longer gets updates. There's nothing to repair. The phone doesn't meet the security requirements, so it needs replacing.

## Endpoint security software

- **Antivirus / anti-malware:** scans apps and files (especially important on Android, which allows apps from outside the store).
- **Content filtering:** blocks access to dangerous or inappropriate websites.

**The store is the first line of defense.** Official stores check apps before and after they're published, though bad ones sometimes get through. Look at what an app **asks for**: a flashlight app doesn't need your contacts, microphone, and location.

**Jailbreaking** (iPhone) or **rooting** (Android) removes the limits that the manufacturer built in. It also removes much of the protection that keeps apps away from each other's data. That's why companies block such devices.

## When a device is lost or stolen

| Feature | What it does |
|---|---|
| **Locator applications** | Show the device on a **map**, play a sound, or lock it (e.g. **Find My** on Apple, **Find Hub** on Android, formerly "Find My Device") |
| **Remote wipe** | **Erase all data** remotely so a thief can't get it |
| **Remote backup applications** | Back up data to the cloud (e.g. iCloud, Google One), so it can be **restored** to a new device after a wipe |
| **Failed login attempt restrictions** | After too many wrong unlock attempts, the device **adds delays**, locks, or (if set) **wipes itself** |

### What to do, in order

1. **Call it, or play a sound.** Many "stolen" phones are under a sofa cushion.
2. **Locate it** with the locator app.
3. **Mark it as lost.** This locks it and can show a message with a number to call.
4. **Report it** to IT right away if it has any work data, and to the mobile carrier, so they can block the SIM.
5. **Wipe it** if you can't get it back. On Android, an erased phone **no longer appears** in Find Hub, so locate it first.
6. **Change important passwords**, starting with email, and sign the phone out of your accounts.

**Never chase a thief.** If the map shows the phone at a stranger's house, give the information to the police.

**Remote commands need a connection.** If the phone is switched off or offline, the wipe waits until it's back online. That's why encryption and a strong PIN matter: they protect the data in the meantime.

**A wiped phone is still useless to a thief.** It asks for the owner's account before it can be set up again. Apple calls this **Activation Lock**. Android calls it **Factory Reset Protection**. The other side of this: before you **sell** a phone, sign out of your account, or the buyer will be locked out.

### The "erase after 10 tries" setting

On iPhones, an option called **Erase Data** wipes the phone after **10** wrong passcodes in a row. It's great against thieves, but risky with small children. Make sure there's a **backup** before turning it on.

> **On the job:** A manager loses their phone at the airport and wants it wiped **immediately**. Ask two quick questions first: When was the last **backup**, and has anyone tried to **locate** it? It turns out to be at the lost-property desk. Mark it as lost right away, because that protects the data while you check. Wiping can't be undone.

## Policies and procedures

- **MDM** (mobile device management): IT **enforces** security (passcode rules, encryption), installs apps, and can remotely lock or wipe devices.
- **BYOD vs. corporate-owned:**
  - **Corporate-owned:** the company owns it and can control it fully.
  - **BYOD** (bring your own device): the employee owns it. Companies often keep work data in a **separate, managed work profile/container** and can wipe **just the work data**, leaving personal photos and apps alone.
- **Profile security requirements:** rules a device must meet before getting company access — e.g. a passcode, encryption, an up-to-date OS, and not being **jailbroken/rooted**.

| | **Corporate-owned** | **BYOD** |
|---|---|---|
| **Who pays?** | Company | Employee |
| **How much control?** | Full | Only the work part |
| **When someone leaves** | Return it, and wipe it completely | Remove **only** the work data |
| **Main worry** | Cost | Privacy, and many different models |

**Policies prevent arguments.** Before an employee connects a personal phone, they should agree **in writing** to what IT can see, what IT can erase, and what happens when they leave.

> **On the job:** An employee refuses to enroll their own phone: "I don't want IT reading my messages." Don't push. Explain that with a **work profile**, work apps live in a separate area, and IT manages **that area**, not their private photos and messages. Show them the policy. If they still say no, the company can offer a work phone.

## Exam tips and traps

- **Swipe** = no security. **Pattern** is weaker than a PIN.
- **Lost, might be nearby** → locator app. **Stolen, can't get it back** → remote wipe.
- **Personal phone, employee leaves** → wipe only the **work** data.
- **New phone needs the old data** → restore from the **remote backup**.
- **Someone guesses the passcode** → failed-attempt restrictions.
- **Same settings on many devices** → configuration profiles through MDM.
- **Jailbroken or rooted** → fails the security requirements and gets blocked.
- **Block bad websites on phones** → content filtering.

## Key takeaways
- Use a strong screen lock (biometric plus a long PIN); swipe gives no security.
- Keep the OS and apps updated; use anti-malware and content filtering.
- Lost device: locate it, mark it as lost, then remote wipe if needed; restore from a remote backup.
- Locator apps, backups, and encryption must be set up before the device is lost.
- MDM enforces policies. For BYOD, separate and wipe only the work data.
- Sign out of your account before selling or returning a phone.
