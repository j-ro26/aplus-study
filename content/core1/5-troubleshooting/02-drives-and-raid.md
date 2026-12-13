---
id: core1-5-02
title: Troubleshooting Drives and RAID
objective: "5.2"
order: 2
---

A dead power supply can be replaced in minutes. Lost family photos or company records can't. That's why drive problems need quick, careful handling, and why the first rule is always the same: **if a drive shows signs of failing, back up the data immediately** — before trying repairs that could make it worse.

## HDD vs. SSD: why the symptoms differ

- A **hard disk drive (HDD)** has spinning platters and a moving read/write head. Moving parts wear out, and they often **make noise** and slow down as they fail. That gives you a warning.
- A **solid-state drive (SSD)** stores data in flash memory chips with **no moving parts**, so it's silent — it can't click or grind. Its memory cells slowly wear out as data is written, and its electronics can fail **suddenly with no warning**. Some worn SSDs switch to **read-only** mode: you can still copy files off, but can't save anything new.

| Sign of failure | HDD | SSD |
|---|---|---|
| Clicking or grinding | **Yes** | Never |
| Getting gradually slower | Common | Possible |
| Files become corrupted | Yes | Yes |
| Becomes read-only | Uncommon | Possible |
| Vanishes completely, no warning | Possible | **More typical** |

## Noises

| Sound | Meaning |
|---|---|
| **Clicking** (repeated) | The HDD's read/write head is failing to find its place and keeps trying again — often called the **"click of death."** Failure is near. |
| **Grinding** | Physical damage inside an HDD, such as a failing motor bearing or the head scraping the platter. |

Either sound means: **back up now** (if the data is still readable) and **replace the drive**. Keep the backup short, starting with the most important files. Every extra minute of running can do more damage. If the data is essential and the drive can't be read, **turn it off** and contact a professional **data recovery** service instead of trying tool after tool.

If an SSD-only computer makes noises, the sound is coming from something else, like a fan.

> **On the job:** A user's only copy of their thesis is on a laptop whose hard drive has started clicking. Don't run a disk repair or reinstall Windows first. Copy the thesis to another drive right away, then replace the drive.

## Warnings and slowdowns

### S.M.A.R.T. failure

**S.M.A.R.T.** (Self-Monitoring, Analysis, and Reporting Technology) is built into drives. It counts things like read errors, hours of use, and worn-out areas. A S.M.A.R.T. warning — often shown at startup — predicts that the drive **may fail soon**, even if everything seems to work.

- A **warning** → believe it. Back up and replace the drive.
- **No warning** → not a guarantee. Drives sometimes fail without S.M.A.R.T. noticing.

### Extended read/write times and low IOPS

**IOPS** = input/output operations per second: how many separate reads and writes a drive can do each second. It matters most when the computer opens **many small files**, such as when starting Windows.

| Drive | Rough IOPS for small, scattered files |
|---|---|
| **7,200 RPM HDD** | About 75–100 |
| **SATA SSD** | Tens of thousands |
| **NVMe SSD** | Hundreds of thousands or more |

The HDD must physically move its head for each request, so it can't do many per second.

When a user says "everything takes forever to open," work out which of these it is:
- **Nearly full drive** → free up space. SSDs in particular slow down when almost full.
- **Failing drive** → check S.M.A.R.T. and Event Viewer for disk errors.
- **Fragmented HDD** → run Windows' **Optimize Drives**. (Never defragment an SSD; Windows sends it TRIM commands instead.)
- **Loose or damaged SATA cable** → reseat or replace it. It's a cheap test.
- **Healthy HDD that's simply slow** → upgrade to an SSD.

In **Task Manager → Performance → Disk**, a drive that sits at **100% active time** while moving very little data is struggling.

### LED status indicators

Desktops have one drive activity light that flickers when a drive is busy. Servers and RAID enclosures usually have lights on **each drive bay**. **Green** commonly means healthy, and **amber or red** commonly marks a failed or failing drive. Meanings differ, so check the manufacturer's documentation — especially before you pull a drive out.

### Data loss or corruption

Files won't open, have strange contents, or disappear. Possible causes are a failing drive, sudden power loss, unplugging a USB drive while it's writing, bad RAM, or malware.

1. **Back up** what can still be read.
2. Check the drive's S.M.A.R.T. status.
3. If the drive seems healthy, run a disk check. In Windows, `chkdsk` reports problems, `chkdsk /f` **fixes file system errors**, and `chkdsk /r` also **finds bad sectors** (damaged spots) and recovers readable data. These can take hours.
4. **Restore** damaged files from backup.

**Why back up before `chkdsk /r`?** It reads the entire drive, which is hard work for a drive that's already dying.

**Prevention:** use **Safely Remove Hardware** for USB drives, and a **UPS** (battery backup) for important desktops and servers.

## "Bootable device not found"

This message (or "no boot device") means the firmware can't find a drive with an operating system to start. Check, in order:
1. Was a **USB drive** or disc left in? The computer may be trying to start from it.
2. Is the **boot order** in BIOS/UEFI correct, with the system drive first?
3. Is the drive **detected in BIOS/UEFI** at all?
   - **Not detected** → check its data and power cables (or reseat an M.2 drive). Still missing? The drive has probably failed.
   - **Detected** → the drive works, but the **boot files** may be damaged. Start from Windows installation media and choose **Startup Repair**.
4. Were firmware settings **changed or reset**? Switching the storage mode (**AHCI/RAID**) can stop an existing Windows installation from starting with the stop code `INACCESSIBLE_BOOT_DEVICE`. Set it back to what it was.

That third check is the key one: it separates a **hardware** problem from a **software** problem.

> **On the job:** A desktop says "Bootable device not found" after its CMOS battery was replaced. The drive is detected, but the firmware went back to its default settings, including the storage mode and boot order. Restoring the old settings fixes it. No data was lost.

## Missing drives in the operating system

The computer starts, but another drive doesn't show up in File Explorer. Open **Disk Management** and see what it says:

| In Disk Management | Meaning | Fix |
|---|---|---|
| **Not there at all** | Windows can't see the hardware | Check cables, power, and BIOS/UEFI; try another port |
| **"Not initialized" / unallocated** | A **brand-new drive** | **Initialize** it, then create and **format** a volume |
| **Healthy, but no letter** | Nothing is wrong | Assign a **drive letter** |
| **RAW** | Windows can't read the file system: corruption or a failing drive | **Don't format it** if you need the data. Try recovery first. |

> **Trap:** initializing and formatting are right for a **new, empty** drive. On a drive that **used to have data**, formatting erases your access to the files. If Windows offers to format a drive that had files on it, choose **Cancel**.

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
| **RAID failure / degraded array** | A drive failed. In RAID 1, 5, 6, or 10 the array keeps working in a **degraded** state: slower, and with less protection (or none) against the next failure. |
| **Array missing** | The whole array doesn't appear. Possible causes: **more drives failed than the RAID level can survive**, a failed **RAID controller**, a disconnected cable, or RAID mode switched off in BIOS/UEFI. |
| **Audible alarms** | Many RAID controllers and storage enclosures **beep** when a drive fails or the array is degraded. |

### Replacing a failed drive

1. Confirm there's a **current backup**. Rebuilding makes the remaining drives work hard, and an older one may fail during it.
2. Use the **RAID management software** to identify exactly **which** drive failed. Match its bay number and fault light.
3. Replace it with a drive of the **same or larger size** and a compatible type. Many servers allow **hot-swapping** (replacing it while running).
4. Let the array **rebuild**. This can take many hours, and performance is slower until it finishes.
5. Check that the status returns to healthy.

**Pulling the wrong drive is a classic disaster.** In a degraded RAID 5, removing a *good* drive takes the whole array offline.

> **On the job:** A server room is beeping, and one bay in a RAID 5 array shows an amber light. Users haven't noticed anything. Verify the backup, confirm the failed bay in the management software, swap that drive, and watch the rebuild. Don't just mute the alarm: a second failure now would lose the array.

**If an array is missing**, don't create a new array or initialize the drives "to get it back." That can overwrite the old setup. Check cables and the controller first, and follow the manufacturer's steps.

**RAID is not a backup.** It protects against a drive failing — not against deleted files, malware, or the whole system being lost. You still need backups.

## Exam tips and traps

- **Any sign of a failing drive** → back up **first**. "Run chkdsk" or "replace the drive" is usually the second step.
- **Clicking or grinding** → HDD, never an SSD.
- **S.M.A.R.T. error** → predicted failure. Back up and replace, even if it still works.
- **"Bootable device not found"** → first look for a USB drive left plugged in, then the boot order.
- **Detected in BIOS/UEFI but not in File Explorer** → Disk Management. **Not detected in BIOS/UEFI** → cable or dead drive.
- **RAID 0 + one failed drive** = data gone; restore from backup. **RAID 5 + two failed drives** = data gone as well.
- **RAID 6** is the one that survives **any two** failures.
- **Low IOPS on a healthy hard drive** → replace it with an SSD.

## Key takeaways
- Failing drive? **Back up first.** HDDs often warn you; SSDs may not.
- Clicking or grinding = failing HDD. S.M.A.R.T. warning = failure predicted.
- "Bootable device not found" → USB drives, boot order, then whether BIOS/UEFI sees the drive.
- New drive missing in Windows → initialize and format it in Disk Management. Never format a drive whose data you need.
- RAID 0 has no redundancy; 1, 5, 6, and 10 survive drive failures. Identify the right drive, replace it, and let the array rebuild.
- RAID is not a backup.
