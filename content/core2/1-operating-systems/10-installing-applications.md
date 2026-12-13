---
id: core2-1-10
title: Installing Applications
objective: "1.10"
order: 10
---

Installing one program on your own PC takes two minutes. Installing it for 200 people without breaking anything takes planning. Before installing software, a technician checks that the computer can run it, chooses how to deliver it, and thinks about how it will affect the device, the network, and the business.

## System requirements for applications

Software makers list **minimum** and often **recommended** requirements. **Minimum** means it will start. **Recommended** means it should be comfortable to use. For someone who uses the app all day, plan for the recommended numbers.

| Requirement | What to check |
|---|---|
| **32-bit vs. 64-bit** | A **64-bit** OS can run both 64-bit and most 32-bit apps. A **32-bit** OS **can't run 64-bit apps**. |
| **Dedicated vs. integrated graphics** | **Integrated** graphics share the PC's RAM — fine for office work. **Dedicated** graphics cards have their own memory — needed by many games, 3D, CAD, and video editing apps. |
| **VRAM** | Video RAM on the graphics card. Graphics-heavy apps list a minimum amount. |
| **RAM** | Enough memory for the app plus everything else running |
| **CPU** | Speed, number of cores, and sometimes a specific **architecture** (x64 vs. ARM) |
| **Storage** | Free space for the install — and for the files the app will create |
| **External hardware tokens** | Some software requires a physical **USB key (dongle)** to prove it's licensed, or a security token to sign in |
| **Application to OS compatibility** | Is the app made for this OS and version? |

### Where to find a PC's details

| You need | Look in |
|---|---|
| RAM, CPU, 32-bit or 64-bit | **Settings → System → About** |
| Graphics card and VRAM | **Task Manager → Performance → GPU** ("Dedicated GPU memory") |
| Free storage | **Settings → System → Storage** |
| Everything in one report | **System Information** (`msinfo32`) |

### 32-bit and 64-bit, explained

The number describes how the CPU and software handle data. What matters for you:

| | 32-bit Windows | 64-bit Windows |
|---|---|---|
| Runs 32-bit apps | Yes | **Yes** |
| Runs 64-bit apps | **No** | Yes |
| Maximum RAM | About **4 GB** | Far more (128 GB on Windows 11 Home) |
| Drivers | Needs 32-bit | **Needs 64-bit** |

On 64-bit Windows, 64-bit apps normally go in `C:\Program Files`, and 32-bit apps go in `C:\Program Files (x86)`. Here, **x86 means 32-bit** and **x64 means 64-bit**.

**Two details that catch people out:**
- **Drivers must match the OS.** A 32-bit **app** runs on 64-bit Windows, but a 32-bit **driver** doesn't. That's why an old scanner can fail on a new PC even when its program installs.
- Very old **16-bit** programs don't run on 64-bit Windows at all. A virtual machine is the usual workaround.

> **On the job:** An old PC has a 64-bit CPU and 8 GB of RAM, but Windows can use only about 4 GB, and a new program refuses to install. **About** says "32-bit operating system, x64-based processor." The hardware is fine, but the wrong Windows is installed. Moving from 32-bit to 64-bit needs a **clean install**, so back up first.

### x64 or ARM?

Most PCs use **x64** processors from Intel or AMD. Some newer laptops use **ARM** processors. Windows on ARM can run many x64 apps through **emulation** (translating as it runs). **Drivers can't be emulated**, so special hardware, some VPN programs, and some printers may not work without an ARM version. Check before buying ARM laptops for a whole department.

### Graphics needs

> **On the job:** An architect's 3D program is slow on a new laptop with 32 GB of RAM and a fast CPU. Task Manager shows only integrated graphics, and the program asks for a **dedicated card with 6 GB of VRAM**. More RAM won't help here. You usually can't add a graphics card to a laptop, so this user needs a different model. Checking the requirements before buying would have been cheaper.

### External hardware tokens

A **dongle** plugs into USB, and the software checks for it every time. If it's lost, the program stops, and a replacement can be expensive. Keep a list of who has each one. A **security token** is different: it proves **who you are** when you sign in.

**Common failure:** the dongle is plugged in, but the program doesn't see it. Try another port, connect it directly instead of through a USB hub, and install its **driver**.

## Distribution methods

| Method | Notes |
|---|---|
| **Physical media** | Install from a disc or USB drive. Useful without internet, but slow for many PCs. |
| **Mountable ISO file** | An **ISO** is a disc image file. Windows can **mount** it (double-click), and it appears as a virtual DVD drive — no physical disc needed. |
| **Downloadable package** | Download the installer from the vendor (e.g. `.exe` or `.msi` on Windows, `.dmg`/`.pkg` on macOS) |
| **Image deployment** | Include the app in a prepared system image so every new computer already has it |

**How to choose:**

| Situation | Good choice |
|---|---|
| One user needs one small program | **Downloadable package** |
| The PC has no internet connection | **Physical media** |
| The vendor offers a disc image, and the PC has no DVD drive | **Mount the ISO** |
| 100 new PCs that all need the same apps | **Image deployment** |
| 100 PCs **already in use** | **Not** an image, because it would erase them. Use deployment tools or Group Policy to push out the package. |

**`.exe` or `.msi`?** An `.msi` is a Windows Installer package with a standard format. Administrators like it because it can be installed **silently** on many PCs at once, without anyone clicking Next.

### Download safely

1. Go to the **vendor's own website** or an official store. Type the address yourself; search ads sometimes lead to fake copies.
2. Watch for **bundled extras**. Choose "Custom" installation and untick toolbars you don't want.
3. Check the **digital signature**: right-click the file, open **Properties → Digital Signatures**, and see who signed it.
4. If the vendor lists a **hash** (a long code calculated from the file), compare it. In PowerShell: `Get-FileHash .\setup.exe`. A different hash means the file was damaged or changed. **Don't run it.**

## Installing with the right permissions

Programs that install for all users, or add drivers or services, need **administrator** rights. At work, ordinary users shouldn't have those rights: it would let malware install itself just as easily. IT installs the app for them, or offers approved apps in a company app store.

**If an installation fails**, check in this order: the requirements, free space, administrator rights, a pending **restart**, an older version that must be removed first, and security software blocking it. Read the exact error message before trying random fixes.

## Impact considerations for new applications

Before deploying a new app, think about its effects on four areas:

| Area | Example questions |
|---|---|
| **Device** | Will it slow the computer, use lots of storage, or conflict with other software? Does it need admin rights? |
| **Network** | Will it use a lot of bandwidth (e.g. cloud sync, video)? Does the firewall need changes? |
| **Operation** | Will users need training? Does it change how work gets done? Who supports it? |
| **Business** | Licensing cost, security risks, and compliance — and what happens if it fails? |

**The areas are easy to tell apart:** one PC gets slower → **device**. Everyone's internet gets slower → **network**. People don't know how to do their jobs → **operation**. Money, law, or reputation → **business**.

### A safe rollout

1. **Test** on one or two PCs that match what users have.
2. **Pilot** with a small group of real users.
3. **Tell people** what will change and when.
4. **Roll out** in stages, not all at once.
5. Have a **way back** if it goes wrong.

Large changes like this usually go through **change management** (covered in Operational Procedures).

> **On the job:** A company installs a cloud backup app on all 80 PCs on Monday morning. Every PC starts uploading its whole drive at once, and calls and websites stop working. The app is fine, but nobody considered the **network** impact. A staged rollout, with uploads at night, would have avoided it.

## Exam tips and traps

- **64-bit app on a 32-bit OS** → won't run. **32-bit app on a 64-bit OS** → normally runs.
- **Only about 4 GB of RAM usable** → 32-bit OS.
- **CAD, 3D, or video editing is slow** → **dedicated graphics and VRAM**, not more storage.
- **USB key required to start the program** → **external hardware token**.
- **No DVD drive** → **mount the ISO**.
- **Many new identical PCs** → **image deployment**. It's the wrong answer for PCs that already hold users' data.
- **Training and support** → **operation**. **License cost and compliance** → **business**. **Bandwidth** → **network**.
- **Minimum vs. recommended** → for daily use, choose recommended.

## Key takeaways
- A 32-bit OS can't run 64-bit apps and is limited to about 4 GB RAM. A 64-bit OS runs both, but needs 64-bit drivers.
- Graphics-heavy apps need dedicated graphics with enough VRAM.
- Check RAM, CPU type, storage, OS compatibility, and any hardware tokens before installing.
- Install from physical media, a mounted ISO, a trusted download, or an image. Check signatures and hashes.
- Consider the impact on the device, network, operation, and business. Test, pilot, then roll out in stages.
