---
id: core1-5-02
title: Troubleshooting Drives and RAID
objective: "5.2"
order: 2
---

Drives hold everyone's data, so drive problems need quick, careful handling. The first rule: **if a drive shows signs of failing, back up the data immediately** — before trying repairs that could make it worse.

## HDD vs. SSD: why the symptoms differ

- A **hard disk drive (HDD)** has spinning platters and a moving read/write head. Its moving parts can **make noise** and wear out.
- A **solid-state drive (SSD)** stores data in flash memory chips with **no moving parts**, so it's silent — it can't click or grind.

## Noises

| Sound | Meaning |
|---|---|
| **Clicking** (repeated) | The HDD's read/write head is failing — often called the "click of death." Failure is near. |
| **Grinding** | Physical damage inside an HDD, such as a failing motor bearing or the head scraping the platter. |

Either sound means: **back up now** (if the data is still readable) and **replace the drive**. Don't keep running a grinding drive — it can destroy the data. If an SSD computer is making these noises, the sound is coming from something else, like a fan.

## Warnings and slowdowns

| Symptom | Meaning |
|---|---|
| **S.M.A.R.T. failure** | **S.M.A.R.T.** (Self-Monitoring, Analysis, and Reporting Technology) is built into drives and tracks their health. A S.M.A.R.T. warning — often shown at startup — predicts the drive may fail soon. Back up and replace it. |
| **Extended read/write times** | Files take much longer to open or save than before. Can be a failing drive, a nearly full drive, or (on HDDs) heavy fragmentation. |
| **Low IOPS** | **IOPS** = input/output operations per second, a measure of how many reads/writes a drive handles. HDDs have far lower IOPS than SSDs. A drive performing much worse than its normal IOPS may be failing — or the job may simply need a faster (SSD) drive. |
| **LED status indicators** | Drive activity lights, and the status lights on RAID enclosures or servers. An **amber/red** or blinking fault light usually marks a failed or failing drive — check the manufacturer's documentation for what each light means. |
| **Data loss or corruption** | Files won't open or are damaged. Possible causes: failing drive, sudden power loss, or malware. Back up whatever is still readable; run a disk check (such as `chkdsk` on Windows). |

## "Bootable device not found" and missing drives

**Bootable device not found** (or "no boot device") means the computer can't find an operating system to start. Check:
1. Was a **USB drive** or disc left in? The computer may be trying to boot from it.
2. Is the **boot order** in BIOS/UEFI correct, with the system drive first?
3. Is the drive **detected in BIOS/UEFI** at all? If not, check its data and power cables, or the drive has failed.
4. If the drive is detected, the **boot files** may be damaged — repair them with the OS installation media.

**Missing drives in the OS:** the drive doesn't show up in File Explorer. Check that it's connected and detected in BIOS/UEFI. A **brand-new drive** won't show up until it's **initialized and formatted** in **Disk Management**. An existing drive may just need a **drive letter** assigned.

## RAID problems

**RAID** combines several drives to improve speed, protect against drive failure, or both.

| Level | How it works | Min. drives | Survives a failed drive? |
|---|---|---|---|
| **RAID 0** | **Striping** — data split across drives for speed | 2 | **No.** One failure loses everything. |
| **RAID 1** | **Mirroring** — identical copies on two drives | 2 | Yes (one drive) |
| **RAID 5** | Striping with **parity** (recovery information) spread across drives | 3 | Yes (one drive) |
| **RAID 6** | Striping with **double parity** | 4 | Yes (two drives) |
| **RAID 10** | Mirrored pairs, striped together (1 + 0) | 4 | Yes (one drive in each mirrored pair) |

| Symptom | What's happening |
|---|---|
| **RAID failure / degraded array** | A drive in the array failed. In RAID 1, 5, 6, or 10 the array keeps working in a **degraded** state — but it's no longer protected. **Replace the failed drive promptly** so the array can **rebuild**. |
| **Array missing** | The whole array doesn't appear. Possible causes: **more drives failed than the RAID level can survive**, a failed RAID controller, or a disconnected cable. |
| **Audible alarms** | Many RAID controllers and storage enclosures **beep** when a drive fails or the array is degraded. Check the RAID management software to see which drive. |

**RAID is not a backup.** It protects against a drive failing — not against deleted files, malware, or the whole system being lost. You still need backups.

## Key takeaways
- Failing drive? **Back up first.**
- Clicking or grinding = failing HDD (SSDs make no noise). S.M.A.R.T. warning = failure predicted.
- "Bootable device not found" → check for USB drives, boot order, and whether BIOS/UEFI sees the drive.
- New drive missing in the OS → initialize and format it in Disk Management.
- RAID 0 has no redundancy; 1, 5, 6, and 10 survive drive failures. Replace failed drives quickly so the array can rebuild. RAID is not a backup.
