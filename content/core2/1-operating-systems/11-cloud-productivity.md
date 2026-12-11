---
id: core2-1-11
title: Cloud-Based Productivity Tools
objective: "1.11"
order: 11
---

Many organizations use **cloud productivity suites** like **Microsoft 365** or **Google Workspace** instead of software and servers kept on-site. Technicians set up users, sync, and licenses for these services.

## Email systems

Cloud email (like **Exchange Online** in Microsoft 365, or **Gmail** in Google Workspace) is hosted by the provider. Users reach it through a web browser, a desktop app like Outlook, or a mobile app. The provider handles servers, storage, and spam filtering; IT manages users and settings through an **admin portal**.

## Storage and sync

Cloud storage (like **OneDrive**, **SharePoint**, or **Google Drive**) keeps files online and **syncs** them to the user's devices.

**Sync/folder settings** to know:
- **Choose which folders sync** to each device, to save local space.
- **Files on demand:** files appear in File Explorer but download only when opened (OneDrive calls this **Files On-Demand**).
- **Known folder backup:** automatically sync the Desktop, Documents, and Pictures folders to the cloud, so they're backed up.
- **Sync status icons** show whether a file is synced, syncing, or has a problem.

## Collaboration tools

| Tool | Examples |
|---|---|
| **Word processing** | Word, Google Docs |
| **Spreadsheets** | Excel, Google Sheets |
| **Presentation tools** | PowerPoint, Google Slides |
| **Videoconferencing** | Microsoft Teams, Google Meet, Zoom |
| **Instant messaging** | Microsoft Teams chat, Google Chat, Slack |

The big advantage: **several people can edit the same file at the same time**, and everyone always sees the latest version.

## Identity synchronization

Many companies still keep user accounts in an **on-premises Active Directory**. **Identity synchronization** copies those accounts (and usually password hashes) to the cloud directory — for Microsoft, **Microsoft Entra ID** (formerly Azure AD) using **Entra Connect**. Users then sign in to cloud apps with the **same username and password** they use at work, and IT manages each account in one place.

## Licensing assignment

Cloud suites are paid **per user**. In the admin portal, IT **assigns a license** to each user (for example, a Microsoft 365 license) to give them apps, email, and storage.
- **New employee:** assign a license, or they can't use the apps.
- **Employee leaves:** **remove the license** so the company stops paying for it (after handling their data according to policy).
- Different license levels include different features.

## Key takeaways
- Cloud suites (Microsoft 365, Google Workspace) host email, storage, and collaboration apps.
- Sync settings: choose folders, files on demand, back up known folders.
- Collaboration tools let many people edit the same file at once.
- Identity synchronization lets users sign in to the cloud with their existing company account.
- Licenses are assigned per user — add them for new staff, remove them when staff leave.
