---
id: core2-2-02
title: Windows Security Settings
objective: "2.2"
order: 2
---

Windows has many built-in security features. A technician needs to configure accounts, permissions, encryption, and the built-in antivirus and firewall — and understand how businesses manage all of this with **Active Directory**.

## Microsoft Defender Antivirus

Built into Windows (in the **Windows Security** app).
- **Activate/deactivate:** real-time protection can be turned off briefly for troubleshooting; it turns back on automatically. Defender also switches itself off when another antivirus product is installed.
- **Update definitions:** definitions (signatures) teach Defender about new malware. They update through Windows Update, or manually with **Check for updates** in Windows Security. Out-of-date definitions miss new threats.

## Windows Defender Firewall

- **Activate/deactivate:** on or off for each network profile (domain, private, public). Leave it on.
- **Port security:** create rules that allow or block traffic on specific **ports** (e.g. allow inbound TCP 3389 for Remote Desktop).
- **Application security:** allow or block specific **programs** — e.g. "Allow an app through firewall."

## Users and groups

| Account type | Notes |
|---|---|
| **Local account** | Exists only on this one PC |
| **Microsoft account** | Signs in with an email address; syncs settings and connects to OneDrive and the Microsoft Store |
| **Standard account** | For everyday use: can run apps and change their own settings, but **can't install most software or change system settings** without admin approval |
| **Administrator** | Full control of the computer |
| **Guest** | Very limited, temporary access. The built-in Guest account is **disabled by default** and should stay that way. |
| **Power user** | A **legacy** group kept for compatibility with old apps; on modern Windows it has about the same rights as standard users |

## Sign-in options

**Username and password**, **PIN**, **fingerprint**, **facial recognition**, and **SSO** (single sign-on with a work account).

**Windows Hello** provides **passwordless** sign-in with a PIN, face, or fingerprint. A Windows Hello **PIN is tied to that one device**, so a stolen PIN is useless anywhere else — unlike a password, which works from any computer.

## NTFS vs. share permissions

| | **NTFS permissions** | **Share permissions** |
|---|---|---|
| Apply to | Access **locally and over the network** | Access **over the network only** |
| Detail | Fine-grained (Full control, Modify, Read & execute, List folder contents, Read, Write) | Simple (Full control, Change, Read) |

When someone opens a shared folder **over the network**, both apply, and the **more restrictive** one wins. Example: Share = Full control, NTFS = Read → the user gets **Read**.

- **Inheritance:** files and subfolders **inherit** permissions from their parent folder by default.
- **Moving vs. copying:** **copying** a file, or moving it to a **different drive**, gives it the new folder's permissions. **Moving** it within the **same drive** keeps its permissions.
- **Explicit deny** beats allow.
- **File and folder attributes:** settings such as **Read-only**, **Hidden**, and **Archive** (ready for backup).

## Run as administrator and User Account Control (UAC)

- Even administrators run apps with **standard rights** by default. **Run as administrator** (right-click) gives an app full rights for that one run.
- **UAC** shows a prompt before changes that need admin rights. Standard users must enter an **admin password**; admins click **Yes**. UAC stops malware from silently making system changes — **don't turn it off**.

## Encryption

| Feature | What it encrypts | Notes |
|---|---|---|
| **BitLocker** | **Whole drives** (including the Windows drive) | Uses the **TPM** chip; keep the **recovery key** somewhere safe. Pro and higher. |
| **BitLocker To Go** | **Removable drives** (USB flash drives) | Unlock with a password on other PCs |
| **EFS** (Encrypting File System) | **Individual files and folders** on NTFS | Tied to the **user's account** — other users can't open them. Pro and higher. |

## Active Directory (AD)

In a business, **Active Directory** (on a **domain controller** server) manages users and computers centrally.

| Task | What it means |
|---|---|
| **Joining a domain** | Add a PC to the domain (Settings → Accounts → Access work or school, or System Properties) — needs Pro or higher |
| **Assigning a log-in script** | A script that runs at each sign-in (e.g. to map drives) |
| **Organizational units (OUs)** | **Folders** inside AD that group users and computers (e.g. by department). **Moving** an object to another OU changes which policies apply to it. |
| **Assigning home folders** | Give each user a **personal folder on a server**, often mapped to a drive letter |
| **Applying Group Policy** | Push settings (password rules, desktop restrictions) to users and computers in an OU |
| **Security groups** | Put users into **groups**, then give permissions to the group — much easier than per person |
| **Folder redirection** | Store a user's folders (like **Documents** or **Desktop**) **on a server** instead of the local PC, so they're backed up and follow the user |

## Key takeaways
- Keep Defender definitions updated; keep the firewall on; allow apps or ports with rules.
- Standard accounts for daily work; administrator for admin tasks; keep Guest disabled.
- Windows Hello PIN is tied to the device. UAC prompts before admin changes.
- Network access: the more restrictive of NTFS and share permissions wins. Copying takes new permissions; moving on the same drive keeps them.
- BitLocker = whole drive; BitLocker To Go = USB drives; EFS = individual files.
- AD: OUs, Group Policy, security groups, home folders, folder redirection, login scripts.
