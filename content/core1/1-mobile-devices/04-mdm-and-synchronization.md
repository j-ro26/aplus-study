---
id: core1-1-04
title: Mobile Device Management and Synchronization
objective: "1.3"
order: 4
---

When employees use phones and tablets for work, the company needs to keep its data safe and make sure email, calendars, and files show up on every device. That's what mobile device management and synchronization are for.

## Mobile device management (MDM)

**MDM** software lets an IT department **configure, secure, and manage** mobile devices from one central place.

### Device configurations: corporate vs. BYOD

| | **Corporate-owned** | **BYOD** (bring your own device) |
|---|---|---|
| Who owns the device | The company | The employee |
| How much IT controls | **Everything** — apps, settings, updates | Only the **work part** of the device |
| Typical setup | Fully managed; IT can wipe the whole device | Work apps and data kept **separate** from personal data (e.g. an Android **work profile**). IT can **wipe only the work data**, not the employee's photos. |

### Policy enforcement

MDM pushes rules to devices and checks they're followed, for example:
- **Require a passcode** (and a minimum length) or biometrics.
- **Require encryption** of the device's storage.
- **Remote lock and remote wipe** if a device is lost or stolen.
- Keep the **OS updated**; block devices that are too old or **jailbroken/rooted**.
- **Restrict apps or features** — such as blocking unapproved app installs or the camera in secure areas.

### Corporate applications

MDM can **install and update work apps automatically** (email, chat, internal apps), and remove them when an employee leaves. Users may see an error like "installation blocked by your organization" when policy forbids an app.

## Mobile device synchronization

**Synchronization (sync)** keeps the same data up to date on every device. A change on the phone appears on the laptop, and vice versa.

| What syncs | Notes |
|---|---|
| **Calendar** | Meetings and events, usually from the work email account (such as Microsoft Exchange) or a cloud account |
| **Contacts** | Address book entries |
| **Mail** | Business email accounts set up on the phone. Phones are often set up with a **work email profile** pushed by MDM. |
| **Cloud storage** | Files in services like **OneDrive, Google Drive, or iCloud** stay in sync across devices |

If a calendar or contacts aren't showing up on a phone, check that **sync is turned on for that account** and the account's password hasn't changed.

### Recognizing data caps

Many cellular plans have a **data cap** — a monthly limit, after which the carrier may slow the connection or charge extra. Syncing large files, photos, and videos over cellular can use it up fast.
- Set big syncs (photo backups, cloud storage) to happen **only on Wi-Fi**.
- Watch the phone's **data usage** settings to find which apps use the most.

## Key takeaways
- MDM lets IT configure and secure devices centrally: passcodes, encryption, remote wipe, updates, app control.
- Corporate devices are fully managed. BYOD keeps work data separate, and IT can wipe just the work data.
- Sync keeps calendar, contacts, mail, and cloud files the same on every device.
- Large syncs over cellular can hit a data cap — set them to Wi-Fi only.
