---
id: core2-2-02
title: Windows Security Settings
objective: "2.2"
order: 2
---

Windows has many built-in security features. A technician needs to configure accounts, permissions, encryption, and the built-in antivirus and firewall — and understand how businesses manage all of this with **Active Directory**.

## Microsoft Defender Antivirus

Built into Windows (in the **Windows Security** app).
- **Activate/deactivate:** real-time protection can be turned off briefly for troubleshooting; it turns back on automatically. Defender also switches itself off when another compatible antivirus product is installed.
- **Update definitions:** definitions (signatures) teach Defender about new malware. They update through Windows Update, or manually with **Check for updates** in Windows Security. Out-of-date definitions miss new threats.

**Can't turn real-time protection off?** **Tamper Protection** is doing its job. It stops malware (and people) from quietly changing Defender's settings. On a work PC, the company may control the setting.

**Only run one real-time antivirus.** Two of them can slow the PC and interfere with each other.

## Windows Defender Firewall

- **Activate/deactivate:** on or off for each network profile (domain, private, public). Leave it on.
- **Port security:** create rules that allow or block traffic on specific **ports** (e.g. allow inbound TCP 3389 for Remote Desktop).
- **Application security:** allow or block specific **programs** — e.g. "Allow an app through firewall."

**App rule or port rule?** An **app** rule is usually safer: the door opens only for that program. A **port** rule opens the door for anything that listens on that port.

## Users and groups

| Account type | Notes |
|---|---|
| **Local account** | Exists only on this one PC |
| **Microsoft account** | Signs in with an email address; syncs settings and connects to OneDrive and the Microsoft Store |
| **Standard account** | For everyday use: can run apps and change their own settings, but **can't install most software or change system settings** without admin approval |
| **Administrator** | Full control of the computer |
| **Guest** | Very limited, temporary access. The built-in Guest account is **disabled by default** and should stay that way. |
| **Power user** | A **legacy** group kept for compatibility with old apps; modern Windows gives it no special user rights by default |

**Why not use an administrator account every day?** Malware runs with the rights of the person who opened it. Opened by a standard user, it's limited to what that user can do. Opened by an administrator, it can ask for the whole computer.

## Sign-in options

**Username and password**, **PIN**, **fingerprint**, **facial recognition**, and **SSO** (single sign-on with a work account).

**Windows Hello** provides **passwordless** sign-in with a PIN, face, or fingerprint. A Windows Hello **PIN is tied to that one device**, so a stolen PIN is useless anywhere else — unlike a password, which works from any computer.

**Face or fingerprint stopped working?** Sign in with the PIN, then go to **Settings → Accounts → Sign-in options** and set it up again. The PIN is your backup when a camera or fingerprint reader fails.

## NTFS vs. share permissions

| | **NTFS permissions** | **Share permissions** |
|---|---|---|
| Apply to | Access **locally and over the network** | Access **over the network only** |
| Detail | Fine-grained (Full control, Modify, Read & execute, List folder contents, Read, Write) | Simple (Full control, Change, Read) |

When someone opens a shared folder **over the network**, both apply, and the **more restrictive** one wins.

### Working it out, step by step

1. **Add up the NTFS permissions** from all the user's groups.
2. **Add up the share permissions** from all the user's groups.
3. **Compare the two results.** The more restrictive one is what the user gets over the network.

| NTFS | Share | Over the network | Sitting at that PC |
|---|---|---|---|
| Read | Full control | **Read** | Read |
| Full control | Read | **Read** | **Full control** |
| Modify | Change | **Change** (about the same as Modify) | Modify |

**The classic clue:** "I can edit the file when I'm at the server, but not from my desk." The **share** permission is too strict, because share permissions don't apply locally.

**Common practice:** set generous share permissions, and control the real access with NTFS. Then there's only one place to check.

### Inheritance and conflicts

- **Inheritance:** files and subfolders **inherit** permissions from their parent folder by default. Set them once at the top.
- **Explicit deny** beats allow. If one group allows and another denies at the same level, the user is **denied**. Use deny rarely, because it causes confusing problems.
- A permission set **directly on** a file or folder beats one that's **inherited**.

### Moving vs. copying

| Action | Permissions afterwards |
|---|---|
| **Copy** (anywhere) | The **new folder's** |
| **Move** to a **different drive** | The **new folder's** |
| **Move** within the **same drive** | **Keeps its own** |

**Why?** Copying creates a **new** file, and new files inherit from their folder. Moving on the same drive doesn't create anything: Windows only changes where the file is listed.

> **On the job:** A manager **moves** a payroll file from a private folder to a shared one on the same drive, and the team can't open it. The file kept its old, private permissions. Open **Properties → Security → Advanced** and turn inheritance on, so it gets the shared folder's permissions.

- **File and folder attributes:** settings such as **Read-only**, **Hidden**, and **Archive** (ready for backup). Attributes aren't permissions. **Hidden** only keeps a file out of view; anyone can show hidden files.

## Run as administrator and User Account Control (UAC)

- Even administrators run apps with **standard rights** by default. **Run as administrator** (right-click) gives an app full rights for that one run.
- **UAC** shows a prompt before changes that need admin rights. Standard users must enter an **admin password**; admins click **Yes**. UAC stops malware from silently making system changes — **don't turn it off**.

**Teach users to read the prompt.** It names the program and its publisher. If it appears when you **didn't** just start something, click **No**.

> **On the job:** `sfc /scannow` says you must be an administrator, but your account **is** one. The Command Prompt was opened normally, so it has standard rights. Close it, right-click, and choose **Run as administrator**.

## Encryption

| Feature | What it encrypts | Notes |
|---|---|---|
| **BitLocker** | **Whole drives** (including the Windows drive) | Uses the **TPM** chip; keep the **recovery key** somewhere safe. Pro and higher. |
| **BitLocker To Go** | **Removable drives** (USB flash drives) | Unlock with a password on other PCs |
| **EFS** (Encrypting File System) | **Individual files and folders** on NTFS | Tied to the **user's account** — other users can't open them. Pro and higher. |

### The BitLocker recovery key

The recovery key is a **48-digit number**. Windows asks for it when something about the startup process looks different, for example after a **motherboard replacement**, a **BIOS/UEFI update**, or a change in BIOS settings. BitLocker can't tell a repair from an attack, so it plays safe.

- **Before** planned hardware or firmware work, **suspend** BitLocker, then **resume** it afterwards.
- **Find the key** where it was saved during setup: often the user's **Microsoft account**, or Active Directory or Entra ID for a work PC. It could also be a printout or a file.
- **No key means no data.** There's no back door.

### EFS has its own trap

EFS uses a **certificate** in the user's Windows profile. If Windows is reinstalled, or the account is deleted, the files stay encrypted and the certificate is gone. **Back up the certificate** when you start using EFS. Resetting a local user's password by force can also lock them out of their EFS files.

> **On the job:** You replace a laptop's motherboard, and it now asks for a BitLocker recovery key that the user has never heard of. Ask them to sign in to their Microsoft account from another device, or check with IT for a work PC. Next time, **suspend BitLocker and confirm the key before** you open the case.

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

**OU or security group?** An **OU** decides which **policies** apply. A **security group** decides which **files and printers** someone can use. A user sits in **one** OU but can belong to **many** groups.

> **On the job:** You add a user to the "Design" group, but they still can't open the Design folder. Windows reads group membership **at sign-in**. Ask them to sign out and back in. For a changed policy, `gpupdate /force` refreshes Group Policy.

## Exam tips and traps

- **Network access** = the **more restrictive** of NTFS and share. **Local access** = NTFS only.
- **Move on the same drive** keeps permissions. Everything else takes the new folder's.
- **Whole drive** → BitLocker. **USB drive** → BitLocker To Go. **A few files** → EFS. None of them can be turned on in Windows **Home** (some Home PCs offer a simpler "device encryption" instead).
- **Permissions for many people** → security group, not one by one.
- **Different settings for a department** → OU with Group Policy.
- **Documents stored on a server automatically** → folder redirection. **A personal network folder** → home folder.
- **UAC annoys a user** → don't disable it.
- **Blocked app** → firewall rule, not firewall off.

## Key takeaways
- Keep Defender definitions updated; keep the firewall on; allow apps or ports with rules.
- Standard accounts for daily work; administrator for admin tasks; keep Guest disabled.
- Windows Hello PIN is tied to the device. UAC prompts before admin changes.
- Network access: the more restrictive of NTFS and share permissions wins. Copying takes new permissions; moving on the same drive keeps them.
- BitLocker = whole drive; BitLocker To Go = USB drives; EFS = individual files. Save the recovery key, and suspend BitLocker before hardware work.
- AD: OUs, Group Policy, security groups, home folders, folder redirection, login scripts.
