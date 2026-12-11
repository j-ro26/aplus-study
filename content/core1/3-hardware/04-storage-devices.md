---
id: core1-3-04
title: Storage Devices
objective: "3.4"
order: 4
---

Unlike RAM, **storage** keeps data when the power is off. Choosing storage is a trade-off between **speed**, **capacity**, **cost**, and **reliability** — a video editor, a file server, and a budget laptop all need different answers. This lesson compares hard drives and SSDs, how they connect, how RAID combines drives, and removable and optical storage.

## Hard disk drives (HDDs)

### How an HDD works

An **HDD** stores data magnetically on spinning metal or glass **platters**. A **read/write head** on an arm floats a tiny distance above each platter surface and moves across it to find data.

Reading data means waiting for two mechanical things:
1. **Seek time:** the arm moves the head to the right track.
2. **Rotational latency:** the platter spins until the right spot passes under the head.

These delays (several milliseconds each) are why HDDs feel slow at loading many small files — like starting Windows — even though they can read large files at decent speeds. When files get scattered across the platter (**fragmentation**), the head moves even more; **defragmenting** puts the pieces back together. Windows does this automatically on HDDs.

Moving parts also make HDDs **fragile**: a drop while running can make the head hit the platter (a **head crash**). Clicking or grinding noises are a warning sign that a drive is failing — back up immediately.

**Strengths:** **cheap per gigabyte** and available in very large capacities, so they're good for bulk storage, backups, and archives.

### Spindle speed

**Spindle speed** is how fast the platters spin, in **RPM** (revolutions per minute). Faster = less waiting for data to come around = quicker access, but more noise, heat, and power.

| Speed | Typical use |
|---|---|
| **5,400 RPM** | Laptops, low-power and budget drives, external backup drives |
| **7,200 RPM** | Standard desktop drives |
| **10,000 and 15,000 RPM** | Servers (enterprise drives) — now largely replaced by SSDs |

### Form factors

**3.5-inch** drives are used in desktops, servers, and NAS devices; **2.5-inch** drives in laptops (and also many SSDs). A 2.5-inch drive can go in a desktop with a simple **mounting bracket**.

## Solid-state drives (SSDs)

### How an SSD works

An **SSD** stores data in **NAND flash memory** chips, managed by a **controller** chip. There are **no moving parts**: any piece of data can be reached almost instantly, so SSDs are dramatically faster than HDDs, especially at loading many small files. They're also **silent**, use **less power**, and handle **bumps and drops** far better.

**Things to know about SSDs:**
- **Flash wears out slowly.** Each memory cell can only be rewritten a limited number of times. Manufacturers rate drives for **endurance** (e.g. a **TBW** rating — terabytes written). For normal use, a modern SSD easily lasts many years.
- **Don't defragment SSDs.** It doesn't help (there's no head to move) and adds unnecessary writes. Instead, Windows sends **TRIM** commands, which tell the SSD which blocks are no longer in use so it can stay fast. The **Optimize Drives** tool handles this automatically.
- **Cost:** more per gigabyte than HDDs, though prices have fallen a lot.

### How SSDs connect (interfaces)

| Interface | Notes |
|---|---|
| **SATA** | The same interface as HDDs. Limited to about **600 MB/s** (SATA III, 6 Gbps), so it's the slowest SSD option — but works in almost any computer and is still a **huge** upgrade over an HDD. |
| **PCIe** | The high-speed expansion bus on the motherboard. Fast SSDs connect through **PCIe lanes** (usually 4 lanes, written **x4**). Each PCIe generation roughly **doubles** the speed. |
| **NVMe** (Non-Volatile Memory Express) | The **protocol** (set of commands) built for SSDs **over PCIe**. NVMe SSDs are **many times faster** than SATA SSDs: roughly 3,500 MB/s on PCIe 3.0, about 7,000 MB/s on PCIe 4.0, and more on PCIe 5.0 (top drive speeds). |
| **SAS** (Serial Attached SCSI) | Used in **servers**. Built for reliability, heavy workloads, and connecting many drives. SAS controllers can also run SATA drives, but SAS drives **don't work on plain SATA ports**. |

**PCIe vs. NVMe:** PCIe is the **road** (the physical connection); NVMe is the **language** spoken on it.

### SSD form factors

| Form factor | Notes |
|---|---|
| **2.5-inch** | Looks like a laptop hard drive; usually **SATA**. Easy drop-in upgrade for an HDD, using the same SATA data and power cables. |
| **M.2** | A small card that plugs directly into the motherboard and screws down. Named by size: **2280** = 22 mm wide, 80 mm long (most common), plus 2242 and 2230. An M.2 drive can be **SATA or NVMe** — the slot must support the type you buy. The notches (**keys**) differ: NVMe drives use the **M key**; M.2 SATA drives usually have **B+M** keys. |
| **mSATA** (mini-SATA) | An **older**, small SATA card used in some laptops before M.2 replaced it. |
| **PCIe add-in card** | An SSD on an expansion card that plugs into a PCIe slot. Also used to add M.2 slots to a desktop. |

**Common mistake:** buying an NVMe M.2 SSD for a laptop whose M.2 slot only supports SATA. It will fit, but the drive won't be detected. Check the motherboard or laptop documentation first. Also, on some desktops, using an M.2 slot **disables** certain SATA ports because they share lanes — the manual explains which.

> **On the job:** A small business wants to speed up its five-year-old desktops. Each has a 7,200 RPM hard drive and a free M.2 slot that supports NVMe. Clone each drive to an **NVMe M.2 SSD**: startup drops from minutes to seconds. Keep the old HDD as extra storage if needed.

### Choosing a drive

| Need | Best choice |
|---|---|
| Fastest boot and app loading | **NVMe SSD** |
| Upgrade an old PC/laptop with only SATA | **2.5-inch SATA SSD** |
| Lots of cheap storage, speed not important (archives, backups) | **HDD** (3.5-inch, 5,400 or 7,200 RPM) |
| Server storage with heavy workloads | **SAS** drives or **enterprise NVMe** |

## Drive configurations: RAID

### How RAID works

**RAID** (redundant array of independent disks) combines several drives so the computer sees them as **one**. It uses three techniques:
- **Striping:** data is split across drives, so they all work at once → **faster**.
- **Mirroring:** the same data is written to two drives → if one fails, the other has a full copy.
- **Parity:** extra calculated information is stored so that, if a drive fails, its data can be **rebuilt** from the remaining drives.

| Level | Name | Min. drives | Survives a drive failure? | Good for |
|---|---|---|---|---|
| **RAID 0** | Striping | 2 | **No** — fastest, but one failure loses **everything** | Speed for temporary or easily replaced data (e.g. video scratch disks) |
| **RAID 1** | Mirroring | 2 | Yes (one drive) | Simple protection, e.g. a server's OS drive |
| **RAID 5** | Striping with parity | 3 | Yes (**one** drive) | File servers: good balance of space, speed, and protection |
| **RAID 6** | Striping with double parity | 4 | Yes (**two** drives) | Large arrays where a second failure during a rebuild is a real risk |
| **RAID 10** | Mirrored pairs, striped (1 + 0) | 4 | Yes (one drive per mirrored pair) | Databases: fast **and** protected |

**Usable space:** RAID 0 uses all the space. RAID 1 and RAID 10 keep **half** the total space (the rest holds copies). RAID 5 loses **one** drive's worth to parity; RAID 6 loses **two**. For example, four 2 TB drives (8 TB raw) give **8 TB** in RAID 0, **6 TB** in RAID 5, and **4 TB** in RAID 6 or RAID 10.

### More RAID facts

- **Hardware RAID** uses a dedicated **RAID controller** card or chip; **software RAID** is done by the operating system (e.g. Windows **Storage Spaces**). Many motherboards offer RAID in their **UEFI** settings.
- When a drive fails in a protected array, the array keeps working in a **degraded** state (slower and less protected). Replace the drive quickly so it can **rebuild**. Many servers keep a **hot spare** drive that takes over automatically.
- **RAID is not a backup.** It protects against a **drive failing** — not against deleted files, ransomware, fire, or theft. Those changes are copied to every drive instantly.

## Removable storage

- **Flash drives** (USB thumb drives): small, portable flash storage. Convenient but easy to **lose** — encrypt sensitive data on them, and many companies restrict their use.
- **Memory cards:** **SD** cards (cameras, drones), **microSD** (phones, tablets, game consoles). Capacity types: **SDHC** (up to 32 GB), **SDXC** (up to 2 TB), and **SDUC** (up to 128 TB) — an older device may not read a newer, larger card type. Card readers are built into many laptops or connect by USB.
- **External drives:** HDDs or SSDs in an enclosure, connected by **USB** or **Thunderbolt** — common for backups.

## Optical drives

Optical drives use a **laser** to read and write data as tiny marks on a spinning disc. They're much less common today, but still used for older software, media, and long-term **archiving**. Many PCs no longer have one; an **external USB optical drive** fills the gap.

| Disc | Typical capacity |
|---|---|
| **CD** | 700 MB |
| **DVD** | 4.7 GB (single layer), 8.5 GB (dual layer) |
| **Blu-ray** | 25 GB (single layer), 50 GB (dual layer) |

**R** discs (CD-R, DVD-R, BD-R) can be written **once**; **RW** (rewritable) discs can be erased and rewritten. A Blu-ray drive can read DVDs and CDs, but a DVD drive can't read Blu-ray discs.

## Exam tips and traps

- **Fastest** → NVMe SSD (over PCIe). **Cheapest per GB** → HDD. **SATA SSD** tops out around 600 MB/s.
- **M.2 can be SATA or NVMe.** Drive fits but isn't detected → wrong interface for the slot.
- **Server drives** → SAS, 10K/15K RPM HDDs, or enterprise SSDs.
- **RAID 0** = no protection. **RAID 1** = mirror. **RAID 5** = 3+ drives, survives one failure. **RAID 6** = 4+ drives, survives two. **RAID 10** = 4+ drives, mirrors + striping.
- **Usable space:** RAID 5 = total minus one drive; RAID 6 = minus two; RAID 1/10 = half.
- **RAID is not a backup.**
- **Don't defrag SSDs**; TRIM keeps them fast. **Clicking HDD** → back up now.

## Key takeaways
- HDDs: spinning platters and moving heads — cheap per GB, slower, fragile. 5,400 / 7,200 RPM for PCs; 10K / 15K for servers. 3.5" desktop, 2.5" laptop.
- SSDs: flash with no moving parts — much faster, silent, sturdy. SATA SSDs ~600 MB/s; NVMe over PCIe is many times faster. SAS = servers. Use TRIM, not defrag.
- M.2 (2280, 2242, 2230) can be SATA or NVMe — check the slot. mSATA is the older small form factor.
- RAID: striping (speed), mirroring (copies), parity (rebuild). RAID 0 has no protection; 1, 5, 6, 10 survive failures. RAID is not a backup.
- Removable: flash drives, SD/microSD (SDHC/SDXC/SDUC). Optical: CD 700 MB, DVD 4.7/8.5 GB, Blu-ray 25/50 GB.
