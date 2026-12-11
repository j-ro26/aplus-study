---
id: core2-1-03
title: Windows Editions
objective: "1.3"
order: 3
---

Windows comes in several **editions**. They look similar, but business features differ a lot — so a technician must know which edition can do what.

## The editions

| Windows 10 | Windows 11 | Meant for |
|---|---|---|
| **Home** | **Home** | Home users |
| **Pro** | **Pro** | Small businesses and power users |
| **Pro for Workstations** | — | High-end workstations (very large RAM, server-grade hardware) |
| **Enterprise** | **Enterprise** | Large organizations, through volume licensing; extra security and management features |

**N versions** (e.g. "Windows 11 Pro N") are sold in Europe **without the built-in media apps** (like Windows Media Player). Users can add them back by installing the free **Media Feature Pack**.

## Feature differences

| Feature | Home | Pro / Pro for Workstations / Enterprise |
|---|---|---|
| **Join a domain** (company network managed by Active Directory) | **No** — workgroup only | **Yes** |
| **Remote Desktop (RDP)** | Can **connect out** to other PCs, but **can't be connected to** | Can be the **host** that others connect to |
| **BitLocker** drive encryption | **No** (some devices get a simpler "Device Encryption") | **Yes** |
| **Group Policy Editor** (`gpedit.msc`) | **No** | **Yes** |

**Memory tip:** Home can't **D**omain, **R**DP-host, **B**itLocker, or **G**roup Policy — "**D**on't **R**eally **B**uy **G**ear for business on Home."

### RAM support limits (Windows 11, 64-bit)

| Edition | Max RAM |
|---|---|
| Home | **128 GB** |
| Pro | **2 TB** |
| Pro for Workstations / Enterprise | **6 TB** |

### Desktop styles / user interface

Windows 11 has a **centered taskbar** and a simpler Start menu (both can be adjusted). The editions share the same basic look; the differences are in features, not appearance.

## Domain vs. workgroup

- **Workgroup:** each computer manages its **own** user accounts. Fine for a few home or small-office PCs.
- **Domain:** a central server (**Active Directory**) manages users, computers, and policies for the whole organization. Users log in with one account on any domain computer. Requires Pro or higher.

## Upgrade paths

- **In-place upgrade:** install over the current Windows, **keeping files, settings, and apps** (e.g. Windows 10 → Windows 11, or Home → Pro by entering a Pro product key).
- **Clean install:** erase and start fresh. Needed when there's no supported upgrade path, or to remove old problems. **Back up first.**

## Windows 11 hardware requirements

Windows 11 has stricter requirements than Windows 10, including:
- **TPM 2.0** (Trusted Platform Module, a security chip).
- **UEFI** firmware with **Secure Boot** capability.
- A compatible 64-bit CPU with at least **2 cores at 1 GHz**, **4 GB RAM**, and **64 GB storage**.

Many older PCs can't officially upgrade because they lack TPM 2.0 or a supported CPU. Check with Microsoft's **PC Health Check** app.

## Key takeaways
- Home can't join a domain, host RDP, use BitLocker, or run gpedit.msc. Pro and up can.
- RAM limits: Home 128 GB, Pro 2 TB, Pro for Workstations/Enterprise 6 TB.
- N versions leave out media apps (add the Media Feature Pack).
- In-place upgrade keeps everything; clean install starts fresh.
- Windows 11 needs TPM 2.0 and UEFI with Secure Boot.
