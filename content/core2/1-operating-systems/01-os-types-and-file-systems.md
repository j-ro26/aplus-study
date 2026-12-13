---
id: core2-1-01
title: Operating System Types and File Systems
objective: "1.1"
order: 1
---

An **operating system (OS)** manages a device's hardware and runs its apps. A technician supports many different ones, so you need to know what each is for, which **file systems** they use, and what goes wrong when they have to share files.

## How it works: what an OS does

Apps don't talk to the hardware directly. They ask the operating system, and it handles the details:

| Job | What it means |
|---|---|
| **Runs apps** | Shares the CPU and memory between everything that's open |
| **Controls hardware** | Uses **drivers** (small translator programs) to talk to printers, graphics cards, and more |
| **Manages files** | Uses a **file system** to keep track of what is stored where |
| **Protects the system** | Manages users, passwords, and permissions |
| **Provides the interface** | The desktop, windows, and menus you click on |

This is why an app is made for a **particular** OS. It asks for things in the way that OS understands, and another OS doesn't speak that language.

## Workstation operating systems

| OS | Made by | Notes |
|---|---|---|
| **Windows** | Microsoft | The most common business and home desktop OS. Huge range of software and hardware support. |
| **macOS** | Apple | Officially runs only on Apple's Mac computers. Popular with creative professionals. |
| **Linux** | Open source (many "distributions," like Ubuntu and Fedora) | Usually free. Very common on **servers**; also used on desktops by developers. |
| **ChromeOS** | Google | Runs on **Chromebooks**. Built around the Chrome browser and cloud apps; simple, secure, and low-cost. Popular in schools. |

**Open source** means anyone can read and change the code. A **distribution** ("distro") is a ready-to-use package of Linux: the same kind of core, but with a different choice of apps, tools, and look.

### Choosing the right one

| The user needs... | Good fit |
|---|---|
| A wide choice of business software, or to join a company domain | **Windows** |
| A video editing app that's made only for Mac | **macOS** |
| A web server with no license cost | **Linux** |
| Many cheap, easy-to-manage laptops for web-based work | **ChromeOS** |

> **On the job:** A small charity asks for ten cheap Chromebooks. Before ordering, you ask which programs they use, and one is a Windows accounting program that must be installed. It won't run on ChromeOS, so that person needs a Windows PC. **Always start with the apps, not the device.**

## Mobile operating systems

| OS | Runs on |
|---|---|
| **iOS** | Apple iPhones |
| **iPadOS** | Apple iPads (based on iOS, with extra multitasking features) |
| **Android** | Phones and tablets from many makers (Samsung, Google, and others). Built on a Linux kernel (core). |

Apple makes both the device and its OS, so supported iPhones can get an update at the same time. Android makers adapt Android for their own devices, so **updates arrive at different times** and stop after different numbers of years.

## File systems

A **file system** is how an OS organizes files on a drive. Think of a drive as a huge library: the file system is the **catalog** that records where each book is, who may read it, and which shelves are free. **Formatting** a drive puts a new, empty catalog on it. That's why the files seem to vanish.

| File system | Used by | Key facts |
|---|---|---|
| **NTFS** (New Technology File System) | **Windows** (the default) | File **permissions**, encryption, compression, very large files and drives |
| **ReFS** (Resilient File System) | Windows (mainly **servers**) | Built to **detect and repair data corruption**; used for large storage pools |
| **FAT32** (File Allocation Table 32) | Almost everything — older and very **compatible** | **No file can be 4 GB or larger.** No permissions. |
| **exFAT** (Extensible FAT) | **Flash drives and memory cards** | Like FAT32 but **without the 4 GB file limit**; works on Windows **and** macOS |
| **ext4** (fourth extended file system) | **Linux** (a common default) | Reliable, general-purpose Linux file system |
| **XFS** | **Linux** | High-performance, good with very large files; the default on some Linux distributions (e.g. Red Hat Enterprise Linux) |
| **APFS** (Apple File System) | **macOS, iOS, iPadOS** (the default) | Built for SSDs; supports encryption and snapshots |

### Why the features matter

- **Permissions** (NTFS, APFS, ext4, XFS) decide **who** can open or change each file. FAT32 and exFAT don't have them, so anyone holding the USB drive can read everything on it, unless it's encrypted.
- **Journaling** (NTFS, ext4, XFS) keeps a short diary of changes **before** making them. If the power fails halfway, the OS reads the diary and repairs the catalog. FAT32 and exFAT have no journal, so unplugging them **while they're writing** is more likely to cause damage. That's one reason to eject a USB drive safely.
- **Snapshots** (APFS) record how the drive looked at one moment, so you can go back to it.

### Choosing a format for a drive

| Situation | Choose |
|---|---|
| Internal drive in a Windows PC | **NTFS** |
| USB drive for Windows **and** Mac, with big files | **exFAT** |
| Old TV, printer, or car stereo that reads little else | **FAT32** |
| External drive used only with modern Macs | **APFS** |
| Linux system drive | **ext4** or **XFS** |

> **On the job:** A user can't copy a 6 GB video to a USB drive that has 50 GB free. Windows says the file is too large. The drive is **FAT32**. Copy its files somewhere safe, reformat it as **exFAT**, and copy them back. The clue is that **small files copy fine** and only the big one fails, so it isn't a full or broken drive.

## Compatibility between operating systems

- **Apps** are made for a specific OS: a Windows program won't run on macOS without **virtualization** (running Windows inside a virtual machine) or another workaround. Ask whether there's a **web version** or a Mac version first.
- **Document formats** (PDF, Office files) usually work everywhere. Fonts and advanced features, such as macros, can still behave differently.
- **File systems** are the biggest trap:

| Drive format | Windows | macOS |
|---|---|---|
| **NTFS** | Read and write | **Read only** by default |
| **exFAT** | Read and write | Read and write |
| **FAT32** | Read and write | Read and write |
| **APFS** | **Can't read** without extra software | Read and write |
| **ext4** | **Can't read** without extra software or tools | **Can't read** without extra software |

**Important:** when Windows can't read a drive, it may offer to **format** it. That doesn't mean the drive is empty or broken. Choose **Cancel**, and try the drive on the kind of computer it came from.

**Network sharing is different.** When a Mac opens files on a Windows **file server**, the server reads its own drive and sends the files over the network. The Mac never touches the NTFS drive, so this works normally.

> **On the job:** A Mac user can open the files on a colleague's external drive but can't save changes. Nothing is broken: the drive is **NTFS**, which a Mac can only read. Share the files through the network or cloud, or back up the drive and reformat it as exFAT.

## Vendor life-cycle limitations

Every OS version has a planned life. While it's **supported**, the maker fixes problems and security holes. Later it reaches **end-of-life (EOL)**, also called end of support, and the regular fixes stop.

**Why EOL matters:** the computer doesn't stop working, which is exactly the danger. Everything looks normal, but newly discovered security holes **stay open**. New apps and hardware may also stop supporting it.

**Example:** **Windows 10 reached end of support on October 14, 2025.** Microsoft offers **Extended Security Updates (ESU)** for a limited time to devices that enroll. ESU covers security fixes only, with no new features. It buys time; it isn't a long-term plan.

**Update limitations** mean a device can't move to a newer version:
- **Hardware:** the new version needs something the device doesn't have (Windows 11 needs TPM 2.0).
- **Vendor cut-off:** the maker stops sending updates to a model. Chromebooks have an **automatic update expiration** date. Phones get updates for a set number of years, which varies by maker and model.

**What to do about an EOL system:**
1. **Upgrade** the OS if the hardware allows it.
2. **Replace** the device if it doesn't.
3. If one machine must keep running it, **isolate** it: keep it off the internet and away from the main network.

> **On the job:** A factory machine is controlled by an old PC with an unsupported Windows version, and the control software works on nothing newer. Replacing it costs a fortune. The realistic answer is to disconnect it from the internet, put it on a separate network, and keep a backup image of its drive.

## Exam tips and traps

- **"File too large," but plenty of free space** → FAT32's 4 GB limit.
- **Shared between Windows and Mac** → **exFAT**. NTFS is a trap, because Macs can't write to it by default.
- **Needs file permissions on Windows** → **NTFS**.
- **Resilient, servers, repairs corruption** → **ReFS**. **Linux** → ext4 or XFS. **Apple** → APFS.
- **iPadOS and iOS are listed as separate systems.** iPads run iPadOS.
- **EOL's biggest risk** is missing **security updates**, not slow speed.
- **Windows asks to format a drive from another system** → don't. The data may be fine.

## Key takeaways
- Desktops: Windows, macOS, Linux, ChromeOS. Mobile: iOS, iPadOS, Android.
- NTFS = Windows (permissions). ReFS = resilient, servers. FAT32 = 4 GB file limit. exFAT = flash drives, no 4 GB limit, cross-platform.
- ext4 and XFS = Linux. APFS = Apple.
- Macs can read NTFS but not write to it by default; Windows can't read APFS or ext4 without extra help.
- EOL means no more regular security updates — upgrade, replace, or isolate the device.
