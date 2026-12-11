---
id: core2-1-02
title: Installing and Upgrading Operating Systems
objective: "1.2"
order: 2
---

Installing an operating system is a core technician task — on one PC, or on hundreds at once. This lesson covers how to start an installation, the different kinds of installs, and how to prepare drives.

## Boot methods (where the installer starts from)

| Method | Notes |
|---|---|
| **USB** | The most common: a bootable USB flash drive made from the OS installer |
| **Solid-state/flash drives** | Any bootable flash storage, including USB drives and memory cards |
| **External/hot-swappable drive** | A bootable external drive that can be connected without shutting down |
| **Internal hard drive (partition)** | Installer files kept on a separate partition of the internal drive |
| **Network** | Boot from the network using **PXE** (Preboot Execution Environment): the network card loads the installer from a server — no media needed |
| **Internet-based** | Download and install over the internet (e.g. macOS Recovery can reinstall macOS online) |
| **Multiboot** | Several operating systems installed on **separate partitions**; you choose one at startup |

To boot from USB or the network, you may need to change the **boot order** in BIOS/UEFI or use the one-time boot menu.

## Types of installations

| Type | What it is |
|---|---|
| **Clean install** | Erase the drive and install fresh. Removes all old problems — and all files and apps (**back up first**). |
| **Upgrade** (in-place) | Install the new version **over** the old one, **keeping files, settings, and apps**. |
| **Image deployment** | Copy a prepared **image** (an OS with apps and settings already set up) onto many computers. Fast and consistent. |
| **Remote network installation** | Install over the network from a deployment server (often with PXE boot) |
| **Zero-touch deployment** | The device is **shipped straight to the user** and sets itself up automatically with the company's apps and settings the first time it connects (e.g. Windows Autopilot). IT never touches it. |
| **Recovery partition** | A hidden partition from the manufacturer that can **restore the computer to factory settings** |
| **Repair installation** | Reinstall the OS files to fix a damaged system while **keeping the user's files and apps** |
| **Third-party drivers** | Some storage controllers (e.g. RAID) need a driver **loaded during setup** — otherwise the installer can't see the drive |

## Partitioning: MBR vs. GPT

A **partition** is a section of a drive treated as its own volume.

| | **MBR** (master boot record) | **GPT** (GUID partition table) |
|---|---|---|
| Age | Older | Modern |
| Max disk size | **2 TB** | Far beyond any real drive |
| Partitions | **4 primary** (or 3 primary + 1 extended with logical drives) | Up to **128** in Windows |
| Boot firmware | Legacy BIOS | **UEFI** (required by Windows 11) |
| Reliability | One copy of partition data | **Keeps a backup copy** of the partition table |

## Drive format

**Formatting** puts a file system (like NTFS) on a partition. A **quick format** just creates a fresh, empty file system. A **full format** also **scans the drive for bad sectors**, so it takes much longer.

## Upgrade considerations

Before upgrading:
- **Back up files and user preferences.** Upgrades usually keep them, but not always.
- Check **application and driver support / backward compatibility**: will the user's apps and devices work on the new version?
- Check **hardware compatibility**: does the computer meet the new OS's requirements (e.g. Windows 11 needs TPM 2.0)?

## Feature updates and product life cycle

- **Feature updates** add new features (Windows 11 gets one each year). Smaller monthly updates fix bugs and security issues.
- Each OS version has a **product life cycle**: a date after which it stops getting updates. Plan upgrades before support ends.

## Key takeaways
- Boot installers from USB, network (PXE), internal partitions, or the internet. Change the boot order if needed.
- Clean install erases everything; upgrade keeps files and apps; image deployment copies a prepared setup to many PCs; zero-touch sets itself up for the user.
- Repair installation fixes the OS but keeps data. Load third-party storage drivers if setup can't see the drive.
- MBR: 2 TB, 4 primary partitions, BIOS. GPT: huge disks, 128 partitions, UEFI.
- Before upgrading: back up, and check app, driver, and hardware compatibility.
