---
id: core2-1-11
title: Cloud-Based Productivity Tools
objective: "1.11"
order: 11
---

Many organizations use **cloud productivity suites** like **Microsoft 365** or **Google Workspace** instead of software and servers kept on-site. Technicians no longer repair the mail server. Instead, they set up users, sync, and licenses, and help when someone's files "disappeared."

## How it works

The provider runs the servers in its data centers. You pay a subscription for each user, and people reach their email and files from any device with their account.

| | **Traditional (on-site)** | **Cloud suite** |
|---|---|---|
| **Servers** | You buy, update, and repair them | The provider does |
| **Payment** | Large purchase up front | Monthly or yearly, per user |
| **Updates** | IT installs them | They arrive automatically |
| **Work from anywhere** | Often needs a VPN | Built in |
| **No internet?** | Local files keep working | Limited to offline copies |
| **Still your job** | Everything | Users, licenses, security settings, and your data |

IT manages all of this in an **admin portal**, a website where you add users, reset passwords, assign licenses, and check whether the service has a problem.

**Is it us or them?** If email fails for **everyone**, check the provider's **service status page** before changing any settings. It saves hours of looking for a fault that isn't yours.

## Email systems

Cloud email (like **Exchange Online** in Microsoft 365, or **Gmail** in Google Workspace) is hosted by the provider. Users reach it through a web browser, a desktop app like Outlook, or a mobile app. The provider handles servers, storage, and spam filtering; IT manages users and settings.

### Setting up email for a company's own domain

To use addresses like `maria@example.com`, the company proves it owns the domain and adds some **DNS records**:

| Record | Job |
|---|---|
| **MX** | Tells the world **where to deliver** mail for the domain |
| **SPF** | Lists which servers are **allowed to send** mail for the domain |
| **DKIM** | Adds a digital **signature** to each message, so changes and fakes can be noticed |
| **DMARC** | Tells receivers **what to do** with mail that fails those checks |

A quick way to remember: **MX is for receiving. The other three help prove that mail you send is real.**

> **On the job:** After moving to a new email provider, a company can **send** mail but receives nothing. The **MX record** still points to the old provider, so new messages are being delivered there. Update the MX record. DNS changes can take a while to reach everyone, so keep the old service running for a few days.

**One user's email problem?** Try the **web version** first. If the web works but the desktop app doesn't, the mailbox is healthy, and the problem is on that PC. If the web fails too, check the account, its license, and its password.

## Storage and sync

Cloud storage (like **OneDrive**, **SharePoint**, or **Google Drive**) keeps files online and **syncs** them to the user's devices. **OneDrive** is for one person's work files; **SharePoint** is for files that belong to a team.

**Sync** means the copies are kept **the same**. Change a file on your laptop, and the change goes to the cloud and then to your other devices.

**Sync/folder settings** to know:
- **Choose which folders sync** to each device, to save local space.
- **Files on demand:** files appear in File Explorer but download only when opened (OneDrive calls this **Files On-Demand**).
- **Known folder backup:** automatically sync the Desktop, Documents, and Pictures folders to the cloud.
- **Sync status icons** show whether a file is synced, syncing, or has a problem.

**OneDrive icons in File Explorer:**

| Icon | Meaning |
|---|---|
| **Blue cloud** | Online only. Needs internet to open, and takes almost no space. |
| **Green check in a white circle** | Downloaded because you opened it. Works offline. |
| **White check in a solid green circle** | **Always keep on this device** |
| **Two arrows in a circle** | Syncing now |

> **On the job:** A salesperson on a plane can't open a presentation that they can clearly see in their folder. It has a **blue cloud** icon, so only the name is on the laptop. Before the next trip, right-click the folder and choose **Always keep on this device**.

### Sync isn't a backup

If you **delete** a synced file or save over it, that change is copied to the cloud and every device. Ransomware that scrambles your files can be synced too. The safety nets are limited:
- **Recycle bin (online):** OneDrive keeps deleted files for **30 days** on personal accounts and normally **93 days** on work or school accounts.
- **Version history:** lets you open an earlier version of a file.

For important company data, many organizations add a **separate backup** of their cloud files.

### When sync stops

Check in this order: internet connection, whether the user is **signed in** to the right account, whether sync is **paused**, free space on the PC **and** in the cloud, and file names with characters that aren't allowed. A file that's **open** in another program may wait until it's closed.

## Collaboration tools

| Tool | Examples |
|---|---|
| **Word processing** | Word, Google Docs |
| **Spreadsheets** | Excel, Google Sheets |
| **Presentation tools** | PowerPoint, Google Slides |
| **Videoconferencing** | Microsoft Teams, Google Meet, Zoom |
| **Instant messaging** | Microsoft Teams chat, Google Chat, Slack |

The big advantage: **several people can edit the same file at the same time**, and everyone sees the latest version. It replaces emailing `Budget_final_v3_NEW.xlsx` back and forth.

### Sharing: link, don't attach

**Share a link** to the cloud file, so there's only one copy. Then choose who can use it:

| Setting | Risk |
|---|---|
| **Specific people** | Lowest. They must sign in. |
| **People in your organization** | Medium |
| **Anyone with the link** | **Highest.** The link can be forwarded to anybody. |

Also choose **View** or **Edit**. Give the lowest access that lets people do their job.

> **On the job:** An external partner opens a shared link and sees "You don't have access." The file was shared with **People in your organization**, and the partner isn't one of them. Share it with that **specific person**. Don't switch it to "Anyone with the link," because it contains prices.

### Videoconferencing problems

| Symptom | Check |
|---|---|
| No camera or microphone | The app's **device settings**, then the OS **privacy permissions**; close other apps using the camera |
| Others hear an echo | Someone is using speakers. Use a **headset**. |
| Frozen or choppy video | Network: move closer to Wi-Fi, use a cable, or turn the camera off |
| Works in the browser, not in the app | Update or reinstall the app |

## Identity synchronization

Many companies still keep user accounts in an **on-premises Active Directory**. **Identity synchronization** copies those accounts (and usually password hashes) to the cloud directory — for Microsoft, **Microsoft Entra ID** (formerly Azure AD) using **Entra Connect**. A **hash** is a scrambled version of the password, so the password itself isn't sent.

**What users get:** the **same username and password** for their PC and cloud apps.
**What IT gets:** one place to manage each account. Disable someone in Active Directory, and the change reaches the cloud too.

**It isn't instant.** Microsoft's Entra Connect Sync copies account changes about every **30 minutes** by default, and password changes about every **2 minutes**. So a brand-new user may not appear in the cloud right away.

**The main copy wins.** When accounts are synced from Active Directory, most changes must be made **there**. Editing a user's details only in the cloud portal is blocked or doesn't last.

> **On the job:** You create a new employee in Active Directory at 9:00. At 9:05 you can't find them in the cloud portal to give them a license. Nothing is wrong, because the next sync hasn't run yet. Wait, or start a sync by hand. **Don't create a second account in the cloud**: duplicates cause conflicts later.

## Licensing assignment

Cloud suites are paid **per user**. In the admin portal, IT **assigns a license** to each user to give them apps, email, and storage. The **account** lets someone sign in; the **license** decides what they can use.

- **Different license levels** include different features. For example, some Microsoft 365 plans include only **web and mobile** versions of Word and Excel, not the desktop apps.
- **Assign by group:** give a license to a group such as "Sales," and everyone added to it gets one automatically.

**New employee checklist:**
1. Create the account (or wait for the sync).
2. Assign the right license.
3. Add them to their groups and shared folders.
4. Turn on **multifactor authentication**.

**Leaving employee checklist — the order matters:**
1. **Block sign-in** right away, and sign them out of all devices.
2. **Save their data:** give their manager access, or move the files. Their mailbox can be turned into a **shared mailbox** so the team can still read it.
3. **Then** remove the license, so the company stops paying for it.

**Why not remove the license first?** The mailbox is normally kept for only **30 days** after the license is removed, and then deleted.

## Exam tips and traps

- **Signs in fine, but has no apps or email** → no **license** assigned.
- **Same username and password for PC and cloud** → **identity synchronization**.
- **Laptop drive filling up from the cloud** → **Files On-Demand**, or sync fewer folders.
- **Desktop and Documents protected automatically** → **known folder backup**.
- **Several people editing one document** → a cloud collaboration tool, not email attachments.
- **Mail isn't arriving after changing provider** → **MX** record.
- **Employee leaves** → block sign-in, keep the data, then remove the license.
- **Sync ≠ backup.** Deletions are synced too.

## Key takeaways
- Cloud suites (Microsoft 365, Google Workspace) host email, storage, and collaboration apps; IT manages users in an admin portal.
- MX records direct incoming mail; SPF, DKIM, and DMARC help prove that outgoing mail is real.
- Sync settings: choose folders, files on demand, back up known folders. Sync isn't a full backup.
- Share links with specific people, and give only the access they need.
- Identity synchronization lets users sign in to the cloud with their existing company account.
- Licenses are assigned per user — add them for new staff; save the data, then remove them when staff leave.
