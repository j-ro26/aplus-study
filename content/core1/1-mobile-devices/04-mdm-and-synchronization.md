---
id: core1-1-04
title: Mobile Device Management and Synchronization
objective: "1.3"
order: 4
---

When employees read work email on phones and tablets, the company's data leaves the building in their pockets. A lost phone with no passcode could expose customer records. At the same time, employees expect their email, calendar, and files to appear on every device they use. **Mobile device management** keeps that data secure, and **synchronization** keeps it consistent. This lesson covers both, plus how to keep syncing from eating a user's data plan.

## Mobile device management (MDM)

### How it works

**MDM** is software that lets an IT department **configure, secure, monitor, and manage** mobile devices from one central console. Microsoft Intune, Jamf (for Apple devices), and Omnissa Workspace ONE (formerly VMware) are common examples.

1. A device is **enrolled**: the user signs in with their work account or installs a management profile, or a company device enrolls itself automatically the first time it's turned on.
2. The MDM server then **pushes settings, apps, and policies** to the device.
3. The device **reports back** its status: OS version, encryption, whether it's compliant.
4. If a device breaks the rules, MDM can **block its access** to company resources (like email) until it's fixed.

That last step is the key idea: a phone can't just download company email — it has to **prove it meets the company's rules** first.

### Device configurations: corporate vs. BYOD

| | **Corporate-owned** | **BYOD** (bring your own device) |
|---|---|---|
| Who owns it | The company | The employee |
| How much IT controls | **Everything**: apps, settings, updates, restrictions | Only the **work data and work apps** |
| Separation | The whole device is a work device | Work apps and data live in a **separate container**: an Android **work profile**, or Apple **User Enrollment** on iPhone |
| What IT can see | Device details and installed apps | Only the work side — **not** personal photos, messages, or browsing |
| Remote wipe | Can **erase the entire device** | Can only do a **selective wipe** (remove work data and apps); personal data stays |
| Pros | Maximum security and control | Saves the company money; employees use a phone they like |
| Cons | Costs more; employees carry two phones | Less control; privacy concerns; many different device models to support |

Some companies use a middle option, **COPE** (corporate-owned, personally enabled): the company owns the device but allows personal use.

> **On the job:** An employee who uses their own phone for work quits. IT runs a **selective (enterprise) wipe** from the MDM console: the work email, files, and apps disappear from the phone, but the person's own photos and apps are untouched. A full wipe of a personal phone would destroy the employee's personal data — never do that on a BYOD device.

### Policy enforcement

MDM **policies** are the rules a device must follow. Common ones:

| Policy | Why |
|---|---|
| **Require a screen lock** (passcode of a minimum length, or biometrics) | A lost phone without a lock is an open door to company email |
| **Require device encryption** | Data on a stolen phone can't be read without unlocking it |
| **Remote lock and remote wipe** | If a device is lost or stolen, IT can lock it or erase company data |
| **Minimum OS version and updates** | Old OS versions have known security holes |
| **Block jailbroken or rooted devices** | **Jailbreaking** (iPhone) or **rooting** (Android) removes the phone's built-in security protections, so company data isn't safe there |
| **Restrict features and apps** | Block app installs from unofficial sources, disable the camera in secure areas, or stop copy-and-paste from work apps into personal apps |
| **Configure settings** | Push Wi-Fi networks, VPN settings, email accounts, and certificates so users don't have to type them |

A device that breaks a policy is marked **non-compliant**, and MDM can **block it from company email and files** until the user fixes the problem (for example, by setting a passcode or updating the OS).

### Corporate applications

MDM can **install, configure, and update work apps** automatically — email, chat, line-of-business apps the company built itself — and **remove them** when the employee leaves. Many companies offer a **company app store** (portal) where employees pick approved apps.

Users may see messages like "**This app is blocked by your organization**" or "**Your device doesn't meet your organization's requirements**." Those come from MDM policy — the fix is usually to meet the requirement (update, add a passcode), not to work around it.

## Mobile device synchronization

### How it works

**Synchronization (sync)** keeps the same data up to date on every device. The data's "true copy" lives on a **server** (in the cloud or the company's mail server). Each device downloads changes from the server and sends its own changes up. Edit a contact on the phone, and the laptop gets the change from the server a few moments later.

Because the server holds the master copy, sync also works as a kind of backup: a new phone that signs in to the same account gets all the mail, contacts, and calendar back.

### What syncs

| Data | How it usually syncs |
|---|---|
| **Mail** | Business email accounts (e.g. **Microsoft Exchange / Microsoft 365** or Google Workspace) sync mail, contacts, and calendar together. For other accounts, **IMAP** keeps mail in sync across devices, while **POP3** usually downloads mail to one device, so other devices don't see the same mailbox. MDM often pushes the work email profile automatically. |
| **Calendar** | Meetings and events, usually from the work email account or a cloud account (Google, iCloud, Outlook). |
| **Contacts** | Address book entries, from the same accounts. |
| **Cloud storage** | Files in services like **OneDrive, Google Drive, Dropbox, or iCloud Drive** stay in sync across devices. Many phones can also **back up photos** to the cloud automatically. |
| **Business applications** | Many work apps (CRM, note-taking, ticketing) store data in the cloud and sync it to every device the user signs in on. |

### Troubleshooting sync

| Symptom | Check |
|---|---|
| Calendar or contacts stopped updating | Is **sync turned on** for that account (calendar/contacts toggles)? Did the user **change their password** recently — the phone needs the new one. |
| New mail doesn't arrive on the phone but does on the laptop | Is the account set to **push** or to fetch on a schedule? Is the phone in **low-power or low-data mode**, which pauses background sync? |
| Mail on the phone disappears from the laptop | The account may be set up with **POP3**, which downloads and can remove mail from the server. Switch to IMAP or Exchange. |
| Files won't sync | Is the device online, signed in to the cloud app, and is the cloud storage **full**? |

> **On the job:** A manager changed their work password on their laptop on Monday. By Tuesday, their phone's calendar is two days out of date and they missed a meeting. The phone is still trying the old password. Update the password in the phone's account settings, and the calendar catches up within minutes.

## Recognizing data caps

Many cellular plans have a **data cap**: a monthly limit. After it's reached, the carrier may **slow the connection (throttle)**, **charge extra**, or cut off data. Even "unlimited" plans often slow down after a certain amount.

Syncing can use a surprising amount of data — especially **photo and video backups**, large **cloud storage** files, and **app updates**. To keep sync under control:
- Set photo backup, cloud storage sync, and app updates to **Wi-Fi only**.
- Use the phone's **data usage** settings to see which apps use the most data, and turn off cellular data for heavy apps.
- Turn on **Low Data Mode** (iPhone) or **Data Saver** (Android) to reduce background data use.
- Set a **data warning or limit** in settings to get an alert before reaching the cap.

## Exam tips and traps

- **BYOD + employee leaves** → **selective wipe** of work data only — not a full device wipe.
- **"Enforce passcodes and encryption on every phone that reads company email"** → MDM policy.
- **Lost or stolen company phone** → MDM **remote lock or remote wipe**.
- **Corporate-owned = full control. BYOD = control of the work container only.**
- **Jailbroken/rooted** devices are usually **blocked** by MDM because their built-in security is bypassed.
- **Calendar or email stopped syncing after a password change** → update the password on the phone.
- **Data plan used up by syncing** → set backups and sync to **Wi-Fi only**.

## Key takeaways
- MDM enrolls devices, pushes settings and apps, enforces policies, and blocks non-compliant devices from company data.
- Corporate devices are fully managed. BYOD separates work data (work profile, User Enrollment), and IT can only selectively wipe the work side.
- Common policies: screen lock, encryption, remote lock/wipe, OS updates, no jailbroken/rooted devices, app and feature restrictions.
- Sync keeps mail, calendar, contacts, cloud files, and business app data the same everywhere, with the server holding the master copy. IMAP and Exchange sync mail; POP3 doesn't.
- Large syncs over cellular can hit a data cap — use Wi-Fi-only settings, data usage monitoring, and data saver modes.
