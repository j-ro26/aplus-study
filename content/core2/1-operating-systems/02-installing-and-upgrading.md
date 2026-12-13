---
id: core2-1-02
title: Installing and Upgrading Operating Systems
objective: "1.2"
order: 2
---

Installing an operating system is a core technician task — on one PC, or on hundreds at once. The clicks are easy. The skill is in choosing the **right kind** of installation and making sure nobody loses their files. This lesson covers how to start an installation, the different types, and how to prepare drives.

## Before you start: the safe order

1. **Back up** the user's files and settings, and **check that the backup opens**.
2. **Check requirements:** hardware, apps, and drivers.
3. **Collect** what you'll need: license or product key, account sign-ins, Wi-Fi password, and app installers.
4. If the drive is encrypted with **BitLocker**, make sure you have the **recovery key**.
5. Plug in the laptop's **charger**. Losing power in the middle can leave it unable to start.

## Boot methods (where the installer starts from)

To install an OS, the computer must usually start from something **other** than its normal system.

| Method | Notes |
|---|---|
| **USB** | The most common: a bootable USB flash drive made from the OS installer |
| **Solid-state/flash drives** | Any bootable flash storage, including USB drives and memory cards |
| **External/hot-swappable drive** | A bootable external drive that can be connected without shutting down |
| **Internal hard drive (partition)** | Installer files kept on a separate partition of the internal drive |
| **Network** | Boot from the network using **PXE** (Preboot Execution Environment): the network card loads the installer from a server — no media needed |
| **Internet-based** | Download and install over the internet (e.g. macOS Recovery can reinstall macOS online) |
| **Multiboot** | Several operating systems installed on **separate partitions**; you choose one at startup |

**Making a Windows USB installer:** download Microsoft's **Media Creation Tool**, and use a USB drive with at least **8 GB**. Everything on that USB drive is **erased**.

**If the PC ignores the USB drive** and starts normally, the **boot order** is the usual reason. Open the **one-time boot menu** (a key such as F12 or Esc, depending on the maker) and pick the USB drive, or change the order in BIOS/UEFI.

**A classic mistake:** setup restarts partway through, and the PC starts from the USB drive **again**, back at the beginning. Remove the USB drive, or put the internal drive first.

**Multiboot tip:** install **Windows first, then Linux**. Linux adds a startup menu where you choose between them. (On some newer versions, you must turn on the setting that makes the menu look for Windows.)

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

### What happens to your stuff?

This is what users care about, and what exam questions test:

| Method | Files | Apps |
|---|---|---|
| **Clean install** | **Erased** | **Erased** |
| **In-place upgrade** | Kept | Kept |
| **Repair installation** | Kept | Kept |
| **Windows "Reset this PC" → Keep my files** | Kept | **Removed** |
| **Windows "Reset this PC" → Remove everything** | **Erased** | **Removed** |
| **Factory recovery partition** | Usually **erased** | Back to what came with the PC |

### How image deployment works

1. Set up **one** reference computer with the OS, updates, and standard apps.
2. **Generalize** it. Windows' tool for this is **Sysprep**: it removes details that must be unique to each PC, such as its security ID.
3. **Capture** the drive as an image file.
4. **Deploy** that image to all the other computers, often over the network.

**Skipping step 2** creates many PCs with the same identity. Microsoft doesn't support copying Windows to other computers without it.

**Image or zero-touch?** With imaging, **IT usually handles the computers** before users get them. With zero-touch, the computer goes **straight to the user** and gets its settings online.

> **On the job:** A school has 60 identical lab PCs, and students keep changing things. The technician keeps one good image and puts it back on every PC each summer. One prepared image replaces 60 separate setups, and every PC ends up the same.

## Partitioning: MBR vs. GPT

A **partition** is a section of a drive treated as its own volume. Windows can show one drive with two partitions as two drive letters, such as C: and D:. The **partition table** is the map that says where each section begins and ends. There are two styles:

| | **MBR** (master boot record) | **GPT** (GUID partition table) |
|---|---|---|
| Age | Older | Modern |
| Max disk size | **2 TB** | Far beyond any real drive |
| Partitions | **4 primary** (or 3 primary + 1 extended with logical drives) | Up to **128** in Windows |
| Boot firmware | Legacy BIOS | **UEFI** (required by Windows 11) |
| Reliability | One copy of partition data | **Keeps a backup copy** of the partition table |

**For the drive Windows starts from, the partition style and firmware must match.** If the PC starts the installer in **UEFI** mode but the drive is **MBR**, Windows setup refuses with a message that Windows can only be installed to **GPT** disks. The fix depends on the data:
- **Nothing worth keeping** → delete all the partitions in setup and let Windows create new ones as GPT.
- **Windows and files must stay** → Microsoft's **MBR2GPT** tool converts the system disk without erasing it. Back up first, and switch the firmware to UEFI afterward.

> **On the job:** A technician installs a 4 TB drive, but Windows can only use 2 TB. The rest shows as unallocated and can't be used. The drive isn't faulty; it was set up as **MBR**. It's new and empty, so convert it to **GPT**.

## Drive format

**Formatting** puts a file system (like NTFS) on a partition.

| | **Quick format** | **Full format** |
|---|---|---|
| **What it does** | Creates a fresh, empty file system | Same, **and scans for bad sectors**. Modern Windows also overwrites the whole volume with zeros. |
| **Time** | Seconds | Possibly hours on a large drive |
| **Old data** | Often **recoverable** with special tools | Not recoverable with normal tools |
| **Use it for** | A drive you know is healthy | An old or suspicious drive |

**Safety trap:** a quick format is **not** a safe way to erase a drive you're selling or giving away. You'll learn proper data destruction in the Security domain.

## Upgrade considerations

Before upgrading:
- **Back up files and user preferences.** Upgrades usually keep them, but not always. Preferences include browser bookmarks, email settings, and saved networks.
- Check **application and driver support / backward compatibility**: will the user's apps and devices work on the new version? **Backward compatible** means the new version still works with older things. Check each maker's website, especially for printers, scanners, and specialist programs.
- Check **hardware compatibility**: does the computer meet the new OS's requirements (e.g. Windows 11 needs TPM 2.0)?

**For many computers, test first.** Upgrade a small **pilot group**, fix what breaks, and then continue.

**If an upgrade goes wrong:** Windows keeps the old version in a folder called **Windows.old**. For a limited time, usually **10 days**, you can choose **Go back** under **Settings → System → Recovery**. Cleaning up that folder to save space also removes your way back.

> **On the job:** The morning after an office moves to Windows 11, a label printer stops working, because its maker never released a new driver. A five-minute driver check before the upgrade would have found it. Now the choice is to go back within the time limit or buy a new printer.

## Feature updates and product life cycle

- **Feature updates** add new features (Windows 11 gets one each year, with names like 25H2). Smaller monthly **quality updates** fix bugs and security issues.
- Each OS version has a **product life cycle**: a date after which it stops getting updates. Each yearly version of Windows 11 is supported for **24 months** on Home and Pro, and **36 months** on Enterprise.

So even a Windows 11 PC can be **out of support** if it never gets its yearly feature update. Check the version with `winver`, and plan upgrades before support ends.

## Exam tips and traps

- **"Keep files, settings, and apps"** → in-place **upgrade**, or **repair installation** if the goal is to fix a damaged system.
- **Badly infected or "start fresh"** → **clean install**, after a backup.
- **Many identical PCs** → **image deployment**. **Shipped straight to users** → **zero-touch**. **No USB, uses a server** → **PXE**.
- **Setup can't see the drive on a RAID controller** → load the **third-party driver**.
- **Larger than 2 TB, or UEFI** → **GPT**. **Limited to four primary partitions** → **MBR**.
- **Full format** is the one that checks for **bad sectors**.
- The **first step** before almost any install or upgrade is a **backup**.

## Key takeaways
- Boot installers from USB, network (PXE), internal partitions, or the internet. Change the boot order if needed.
- Clean install erases everything; upgrade and repair keep files and apps; image deployment copies a prepared setup to many PCs; zero-touch sets itself up for the user.
- Load third-party storage drivers if setup can't see the drive.
- MBR: 2 TB, 4 primary partitions, BIOS. GPT: huge disks, 128 partitions, UEFI. Style and firmware must match.
- Quick format = empty file system. Full format = also checks for bad sectors.
- Before upgrading: back up, and check app, driver, and hardware compatibility. Windows usually lets you go back for 10 days.
