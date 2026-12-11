---
id: core2-1-10
title: Installing Applications
objective: "1.10"
order: 10
---

Before installing software, a technician checks that the computer can run it, chooses how to deliver it, and thinks about how it will affect the device, the network, and the business.

## System requirements for applications

Software makers list **minimum** (and often **recommended**) requirements. Check them before installing.

| Requirement | What to check |
|---|---|
| **32-bit vs. 64-bit** | A **64-bit** OS can run both 64-bit and most 32-bit apps (32-bit apps go in `Program Files (x86)` on Windows). A **32-bit** OS **can't run 64-bit apps** and can use only about **4 GB of RAM**. |
| **Dedicated vs. integrated graphics** | **Integrated** graphics are built into the CPU and share system RAM — fine for office work. **Dedicated** graphics cards have their own memory and power — needed by many games, 3D, CAD, and video editing apps. |
| **VRAM** | Video RAM on the graphics card. Graphics-heavy apps list a minimum amount. |
| **RAM** | Enough memory for the app plus everything else running |
| **CPU** | Speed, number of cores, and sometimes a specific **architecture** (x64 vs. ARM) |
| **Storage** | Free space for the install — and for the files the app will create |
| **External hardware tokens** | Some software requires a physical **USB key (dongle) or security token** to prove it's licensed, or to sign in |
| **Application to OS compatibility** | Is the app made for this OS and version? (A Windows app won't run on macOS; an old app may not support Windows 11.) |

## Distribution methods

| Method | Notes |
|---|---|
| **Physical media** | Install from a disc or USB drive |
| **Mountable ISO file** | An **ISO** is a disc image file. Windows can **mount** it (double-click), and it appears as a virtual DVD drive — no physical disc needed. |
| **Downloadable package** | Download the installer from the vendor (e.g. `.exe` or `.msi` on Windows, `.dmg`/`.pkg` on macOS). Only download from **trusted sources**. |
| **Image deployment** | Include the app in a prepared system image so every new computer already has it |

## Impact considerations for new applications

Before deploying a new app, think about its effects on:

| Area | Example questions |
|---|---|
| **Device** | Will it slow the computer, use lots of storage, or conflict with other software? Does it need admin rights? |
| **Network** | Will it use a lot of bandwidth (e.g. cloud sync, video)? Does the firewall need changes? |
| **Operation** | Will users need training? Does it change how work gets done? Who supports it? |
| **Business** | Licensing cost, security risks, and compliance — and what happens if it fails? |

Large changes like this usually go through **change management** (covered in Operational Procedures).

## Key takeaways
- A 32-bit OS can't run 64-bit apps and is limited to about 4 GB RAM. A 64-bit OS runs both.
- Graphics-heavy apps need dedicated graphics with enough VRAM.
- Check RAM, CPU, storage, OS compatibility, and any hardware tokens before installing.
- Install from physical media, a mounted ISO, a trusted download, or an image.
- Consider the impact on the device, network, operation, and business.
