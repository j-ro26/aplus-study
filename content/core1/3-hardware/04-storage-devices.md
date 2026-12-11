---
id: core1-3-04
title: Storage Devices
objective: "3.4"
order: 4
---

Unlike RAM, **storage** keeps data when the power is off. This lesson compares the kinds of drives and how they connect.

## Hard disk drives (HDDs)

An **HDD** stores data on spinning magnetic **platters**, read by a moving head. HDDs are **cheap per gigabyte**, so they're good for large amounts of data, but slower than SSDs and more easily damaged by drops.

**Spindle speed** is how fast the platters spin, in **RPM** (revolutions per minute). Faster = quicker access to data.

| Speed | Typical use |
|---|---|
| **5,400 RPM** | Laptops, low-power and budget drives |
| **7,200 RPM** | Standard desktop drives |
| **10,000 and 15,000 RPM** | Servers (enterprise drives) |

**Form factors:** **3.5-inch** drives are used in desktops and servers; **2.5-inch** drives in laptops (and also many SSDs).

## Solid-state drives (SSDs)

An **SSD** stores data in **flash memory chips** with **no moving parts**. SSDs are much faster than HDDs, silent, use less power, and handle bumps better — but cost more per gigabyte.

### How SSDs connect (interfaces)

| Interface | Notes |
|---|---|
| **SATA** | The same interface as HDDs. Limited to about **600 MB/s**, so it's the slowest SSD option — but works in almost any computer. |
| **PCIe** | The high-speed expansion bus on the motherboard. Fast SSDs connect through PCIe **lanes**. |
| **NVMe** (Non-Volatile Memory Express) | The protocol built for SSDs **over PCIe**. NVMe SSDs are **many times faster** than SATA SSDs. |
| **SAS** (Serial Attached SCSI) | Used in **servers**. Built for reliability and heavy workloads. SAS controllers can also run SATA drives, but SAS drives don't work on plain SATA ports. |

### SSD form factors

| Form factor | Notes |
|---|---|
| **2.5-inch** | Looks like a laptop hard drive; usually SATA. Easy drop-in upgrade for an HDD. |
| **M.2** | A small "stick" that plugs directly into the motherboard. An M.2 drive can be **SATA or NVMe** — the slot must support the type you buy. The notches (called **keys**) differ: NVMe drives usually use **M key**. |
| **mSATA** (mini-SATA) | An **older**, small SATA card used in some laptops before M.2 replaced it. |
| **PCIe add-in card** | An SSD on an expansion card that plugs into a PCIe slot. |

**Common mistake:** buying an NVMe M.2 SSD for a laptop whose M.2 slot only supports SATA. It will fit, but the drive won't be detected. Check the motherboard or laptop documentation first.

## Drive configurations: RAID

**RAID** combines drives for speed, protection against a drive failing, or both. (The Troubleshooting lesson covers RAID failures.)

| Level | Name | Min. drives | Survives a drive failure? |
|---|---|---|---|
| **RAID 0** | Striping | 2 | **No** — fastest, but one failure loses everything |
| **RAID 1** | Mirroring | 2 | Yes (one drive) |
| **RAID 5** | Striping with parity | 3 | Yes (one drive) |
| **RAID 6** | Striping with double parity | 4 | Yes (two drives) |
| **RAID 10** | Mirrored pairs, striped (1 + 0) | 4 | Yes (one drive per mirrored pair) |

**Usable space:** RAID 1 and RAID 10 keep half the total space (the rest holds copies). RAID 5 loses one drive's worth to parity; RAID 6 loses two. For example, four 2 TB drives give 6 TB usable in RAID 5 and 4 TB in RAID 6. **RAID is not a backup.**

## Removable storage

- **Flash drives** (USB thumb drives): small, portable flash storage.
- **Memory cards**: **SD** cards (cameras), **microSD** (phones, tablets, game consoles). Card readers are built into many laptops or connect by USB.

## Optical drives

Optical drives use a laser to read and write discs. They're less common today but still used for older software and media, and for archiving.

| Disc | Typical capacity |
|---|---|
| **CD** | 700 MB |
| **DVD** | 4.7 GB (single layer), 8.5 GB (dual layer) |
| **Blu-ray** | 25 GB (single layer), 50 GB (dual layer) |

## Key takeaways
- HDD: spinning platters, cheap per GB. 5,400 / 7,200 RPM for PCs; 10K / 15K for servers. 3.5" desktop, 2.5" laptop.
- SSD: flash, no moving parts. SATA SSDs top out around 600 MB/s; NVMe over PCIe is many times faster. SAS = servers.
- M.2 can be SATA or NVMe — check what the slot supports. mSATA is the older small form factor.
- RAID 0 = speed, no protection. RAID 1, 5, 6, 10 survive drive failures. RAID is not a backup.
