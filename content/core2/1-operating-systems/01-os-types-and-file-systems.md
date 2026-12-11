---
id: core2-1-01
title: Operating System Types and File Systems
objective: "1.1"
order: 1
---

An **operating system (OS)** manages a device's hardware and runs its apps. A technician supports many different ones, so you need to know what each is for and which **file systems** they use.

## Workstation operating systems

| OS | Made by | Notes |
|---|---|---|
| **Windows** | Microsoft | The most common business and home desktop OS. Huge range of software and hardware support. |
| **macOS** | Apple | Runs only on Apple's Mac computers. Popular with creative professionals. |
| **Linux** | Open source (many "distributions," like Ubuntu and Fedora) | Free. Very common on **servers**; also used on desktops by developers. |
| **ChromeOS** | Google | Runs on **Chromebooks**. Built around the Chrome browser and cloud apps; simple, secure, and low-cost. Popular in schools. |

## Mobile operating systems

| OS | Runs on |
|---|---|
| **iOS** | Apple iPhones |
| **iPadOS** | Apple iPads (based on iOS, with extra multitasking features) |
| **Android** | Phones and tablets from many makers (Samsung, Google, and others). Built on a Linux kernel. |

## File systems

A **file system** is how an OS organizes files on a drive. Formatting a drive puts a file system on it.

| File system | Used by | Key facts |
|---|---|---|
| **NTFS** (New Technology File System) | **Windows** (the default) | File **permissions**, encryption, compression, very large files and drives |
| **ReFS** (Resilient File System) | Windows (mainly **servers**) | Built to **detect and repair data corruption**; used for large storage pools |
| **FAT32** (File Allocation Table 32) | Almost everything — older and very **compatible** | **No file can be larger than 4 GB.** No permissions. |
| **exFAT** (Extensible FAT) | **Flash drives and memory cards** | Like FAT32 but **without the 4 GB file limit**; works on Windows **and** macOS |
| **ext4** (fourth extended file system) | **Linux** (a common default) | Reliable, general-purpose Linux file system |
| **XFS** | **Linux** | High-performance, good with very large files; the default on some Linux distributions (e.g. Red Hat Enterprise Linux) |
| **APFS** (Apple File System) | **macOS, iOS, iPadOS** (the default) | Built for SSDs; supports encryption and snapshots |

**Common question:** "A user can't copy a 6 GB video to a USB drive." → The drive is **FAT32** (4 GB file limit). Reformat it as **exFAT** (back up its contents first — formatting erases them).

## Vendor life-cycle limitations

- **End-of-life (EOL):** after a set date the vendor **stops releasing updates, including security patches**. Using an EOL OS is a security risk. For example, **Windows 10 reached end of support on October 14, 2025**.
- **Update limitations:** older hardware may not be able to run newer OS versions. Phones and tablets get OS updates for a limited number of years.

## Compatibility between operating systems

- **Apps** are made for a specific OS: a Windows program won't run on macOS (without virtualization or another workaround).
- **File systems:** Windows can't read APFS or ext4 without extra software. macOS can read NTFS but can't write to it by default. For a drive shared between Windows and Mac, use **exFAT**.
- Document formats (PDF, Office files) usually work everywhere — but check before assuming.

## Key takeaways
- Desktops: Windows, macOS, Linux, ChromeOS. Mobile: iOS, iPadOS, Android.
- NTFS = Windows (permissions). ReFS = resilient, servers. FAT32 = 4 GB file limit. exFAT = flash drives, no 4 GB limit, cross-platform.
- ext4 and XFS = Linux. APFS = Apple.
- EOL means no more security updates — plan upgrades before it.
