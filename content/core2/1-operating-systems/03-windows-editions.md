---
id: core2-1-03
title: Windows Editions
objective: "1.3"
order: 3
---

Windows comes in several **editions**. They look almost the same on screen, but business features differ a lot. Buying the wrong edition is an expensive mistake when you find out only after 20 laptops arrive. This lesson shows which edition can do what, and how to move between them.

## Version or edition?

These words sound alike but mean different things:

| Word | Meaning | Example |
|---|---|---|
| **Version** | Which **release** of Windows | Windows 11, or 25H2 |
| **Edition** | Which **set of features** you paid for | Home, Pro, Enterprise |

To see both, open **Settings → System → About**, or run `winver`.

**How it works:** the **license** decides which features are switched on. That's why entering a Pro key can turn Home into Pro without reinstalling Windows.

## The editions

| Windows 10 | Windows 11 | Meant for |
|---|---|---|
| **Home** | **Home** | Home users |
| **Pro** | **Pro** | Small businesses and power users |
| **Pro for Workstations** | **Pro for Workstations** (the exam lists it only under Windows 10) | High-end workstations: very large RAM, more processors, server-grade storage |
| **Enterprise** | **Enterprise** | Large organizations, through volume licensing; extra security and management features |

**Volume licensing** means one agreement that covers many computers, instead of buying a copy for each. There's also an **Education** edition for schools, which isn't on the exam list.

**N versions** (e.g. "Windows 11 Pro N") are made for **Europe** and come **without the built-in media apps** (like the media player). Users can add the missing parts by installing the free **Media Feature Pack**.

> **On the job:** A user's new PC can't play videos, and another app complains about missing media features. The edition is **Pro N**. Those apps rely on the media parts that are missing. Installing the Media Feature Pack adds them, with no reinstall.

## Feature differences

| Feature | Home | Pro / Pro for Workstations / Enterprise |
|---|---|---|
| **Join a domain** (company network managed by Active Directory) | **No** — workgroup only | **Yes** |
| **Remote Desktop (RDP)** | Can **connect out** to other PCs, but **can't be connected to** | Can be the **host** that others connect to |
| **BitLocker** drive encryption | **No** (many devices get a simpler "Device Encryption") | **Yes** |
| **Group Policy Editor** (`gpedit.msc`) | **No** | **Yes** |

**Memory tip:** Home can't **D**omain, **R**DP-host, **B**itLocker, or **G**roup Policy — "**D**on't **R**eally **B**uy **G**ear for business on Home."

### What each feature is for

**Remote Desktop** lets you see and control another PC over the network. There are two sides, and questions often mix them up:
- The **host** is the PC being controlled. It needs **Pro or higher**.
- The **client** is the PC you're sitting at. **Any edition** works.

On the host, turn on **Settings → System → Remote Desktop**. Administrators can connect; other people must be added to the allowed list. RDP uses **port 3389**. Don't open that port to the internet: connect through a **VPN** first.

**BitLocker** encrypts a whole drive, so a thief who removes it can't read the files. **Device Encryption** is the simpler version available on Home. It can turn on **automatically** when you first sign in with a Microsoft account, and it saves the **recovery key** to that account. Some users don't know their drive is encrypted until the PC asks for the key, for example after a firmware or TPM change. Find the key **before** you start that kind of work.

**Group Policy** lets an administrator control a huge number of Windows settings. `gpedit.msc` edits the policies of **one PC**. In a domain, administrators set policies on a server for **all** PCs at once.

> **On the job:** A manager on a trip wants to control their office PC from their personal laptop, which runs Windows 11 Home. The office PC runs Pro. This works, because only the **host** needs Pro. If it were the other way around, it wouldn't.

### RAM support limits (Windows 11, 64-bit)

| Edition | Max RAM |
|---|---|
| Home | **128 GB** |
| Pro | **2 TB** |
| Pro for Workstations / Enterprise | **6 TB** |

This is a limit in **Windows**, not the hardware. If a Home PC has more RAM, Windows can't use the rest. Remember that the **motherboard** has its own maximum, often lower.

### Desktop styles / user interface

Windows 11 has a **centered taskbar**, a simpler Start menu, and rounded windows (the taskbar icons can be moved back to the left). Windows 10 has a left-aligned Start menu with tiles. The **editions** of one version share the same basic look, so you can't tell Home from Pro by looking at the desktop.

## Domain vs. workgroup

| | **Workgroup** | **Domain** |
|---|---|---|
| **Accounts** | Stored on **each PC separately** | Stored **centrally** in **Active Directory** |
| **New employee** | Create an account on every PC they use | Create **one** account; it works on any domain PC they're allowed to use |
| **Rules and settings** | Set on each PC by hand | Sent to all PCs with **Group Policy** |
| **Needs a server?** | No | **Yes**, a domain controller |
| **Edition** | Any | **Pro or higher** |
| **Good for** | Homes and very small offices | Organizations that need central control |

**Why it matters:** in a 5-person workgroup, changing a person's password on every PC is annoying. With 200 people, it's hopeless. A domain changes it once.

> **On the job:** A company grew from 4 to 25 people and bought whatever laptops were on sale, all with **Home**. Now they want one login per person and a shared security policy. The laptops are fine. They need a **Pro license** for each one, and then they can join a domain.

## Upgrade paths

There are two kinds of upgrade:

**1. Edition upgrade (Home → Pro).** Go to **Settings → System → Activation**, then enter a Pro key or buy the upgrade in the Microsoft Store. The PC restarts, and **files, apps, and settings stay**.

**2. Version upgrade (Windows 10 → Windows 11).**
- **In-place upgrade:** install over the current Windows, **keeping files, settings, and apps**.
- **Clean install:** erase and start fresh. Needed when there's no supported upgrade path, or to remove old problems. **Back up first.**

| From → to | Path |
|---|---|
| Home → Pro | **In-place**: change the key |
| Windows 10 Pro → Windows 11 Pro | **In-place**, if the hardware qualifies |
| **Pro → Home** | Not possible by changing the key. Plan on a **clean install**. |
| **32-bit** Windows 10 → Windows 11 | **Clean install**. Windows 11 is 64-bit only, and the CPU must be 64-bit. |

**Simple rule:** moving **up** in edition is usually in-place. Moving **down** usually means starting over.

## Windows 11 hardware requirements

| Part | Minimum |
|---|---|
| **CPU** | Supported **64-bit** processor, **1 GHz** or faster, **2 or more cores** |
| **RAM** | **4 GB** |
| **Storage** | **64 GB** |
| **Firmware** | **UEFI**, capable of **Secure Boot** |
| **Security chip** | **TPM 2.0** |
| **Graphics** | Compatible with DirectX 12 |

These are minimums for running Windows at all. Most people will want more than 4 GB of RAM for comfortable use.

**Why TPM and Secure Boot?** The **TPM** (Trusted Platform Module) is a security chip, or a feature built into the processor, that stores encryption keys safely. **Secure Boot** checks that the startup software is trusted before running it, which helps block malware that loads before Windows.

**"No TPM" doesn't always mean "no TPM":** many PCs have one that is **switched off in BIOS/UEFI**. Intel calls its version **PTT**, and AMD calls its version **fTPM**. Check there before telling a user to buy a new PC. Microsoft's free **PC Health Check** app shows which requirement fails. You can also run `tpm.msc` to see whether a TPM is ready and which version it is.

> **On the job:** PC Health Check says a fairly new PC can't run Windows 11 because of TPM 2.0. In the firmware settings, "AMD fTPM" is set to Disabled. Turning it on and running the check again gives a pass. The customer keeps their PC, and the fix cost nothing.

## Exam tips and traps

- **Can't join a domain, no gpedit.msc, no BitLocker, can't be reached by RDP** → it's **Home**. Upgrade to **Pro**.
- **RDP:** the **host** needs Pro. The **client** can be Home.
- **Cheapest edition that does the job** → usually **Pro**, not Enterprise.
- **128 GB limit** → Home. **2 TB** → Pro. **6 TB** → Pro for Workstations or Enterprise.
- **Media features missing** → an **N** version → **Media Feature Pack**.
- **Home → Pro** keeps files and apps; don't pick "clean install."
- **Windows 11 upgrade blocked** → check **TPM 2.0**, **UEFI and Secure Boot**, and the CPU.
- **Central accounts for many PCs** → **domain**. **A few PCs, each managed by itself** → **workgroup**.

## Key takeaways
- Version = the release (10, 11). Edition = the feature set (Home, Pro, Enterprise).
- Home can't join a domain, host RDP, use BitLocker, or run gpedit.msc. Pro and up can.
- RAM limits: Home 128 GB, Pro 2 TB, Pro for Workstations/Enterprise 6 TB.
- N versions leave out media apps (add the Media Feature Pack).
- In-place upgrade keeps everything; clean install starts fresh. Home → Pro is a simple key change.
- Windows 11 needs TPM 2.0 and UEFI with Secure Boot. Check whether the TPM is just switched off.
