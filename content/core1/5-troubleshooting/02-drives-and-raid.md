---
id: core1-5-02
title: Troubleshooting Drives and RAID
objective: "5.2"
order: 2
---

Drive questions on the exam test two things: whether you can tell **what kind of failure** a symptom points to, and whether you know that **protecting the data comes first**. A dead power supply can be replaced in minutes; lost files often can't. So whenever a drive shows signs of failing, the correct first step is almost always to **back up the data**, before any repair that could make things worse.

## What this lesson covers

These are the symptoms CompTIA lists for this objective. By the end of this lesson you should be able to explain what causes each one:

- **Light-emitting diode (LED) status indicators**
- **Grinding noises** and **clicking sounds**
- **Bootable device not found**
- **Data loss/corruption**
- **Self-Monitoring, Analysis, and Reporting Technology (S.M.A.R.T.) failure**
- **Extended read/write times** and **low performance input/output operations per second (IOPS)**
- **Missing drives in OS**
- **RAID failure**, **array missing**, and **audible alarms**

## Why HDDs and SSDs fail differently

The two main drive types store data in completely different ways, so they fail in different ways too.

- A **hard disk drive (HDD)** stores data on spinning magnetic platters, read by a **head** on an arm that moves across them. Moving parts wear out gradually, and they make **noise** and slow down as they do. An HDD often **warns you** before it dies.
- A **solid-state drive (SSD)** stores data in **flash memory chips** with **no moving parts**, so it's silent: it can never click or grind. Each memory cell survives only a limited number of writes, and its electronics can fail **suddenly, without warning**. Some worn-out SSDs switch to **read-only** mode, so you can still copy files off but can't save anything new.

| Sign of failure | HDD | SSD |
|---|---|---|
| Clicking or grinding | **Yes** | **Never** |
| Gradually slower | Common | Possible |
| Corrupted files | Yes | Yes |
| Becomes read-only | Uncommon | Possible |
| Disappears with no warning | Possible | **More typical** |

## Grinding noises and clicking sounds

Because only HDDs have moving parts, **any drive noise points to an HDD**. If a computer with only an SSD is grinding, the sound is coming from something else, such as a fan.

| Sound | What's physically happening |
|---|---|
| **Clicking** (repeated) | The read/write head can't find its position, so it resets and tries again, over and over. Often called the **"click of death"**: failure is close. |
| **Grinding** | Physical damage inside the drive, such as a worn motor bearing or the head scraping the platter surface. |

Every minute a damaged HDD keeps running can cause more damage, so the right response is to **back up the most important data right away** (if it's still readable) and **replace the drive**. If the data is essential and the drive can no longer be read, the right answer is to **power it off and use a professional data recovery service**, not to keep trying tools on it.

## S.M.A.R.T. failure

**S.M.A.R.T.** (Self-Monitoring, Analysis, and Reporting Technology) is built into the drive itself. It keeps counts of things like read errors, damaged areas that had to be replaced, and hours of use. When those numbers cross the maker's limits, it reports a **predicted failure**, often as a warning at startup.

- A S.M.A.R.T. warning means **the drive is expected to fail soon**, even if it seems to work fine. Back up and replace it.
- **No warning is not a guarantee.** Drives, especially SSDs, can fail without S.M.A.R.T. noticing anything.

## Extended read/write times and low IOPS

**IOPS** (input/output operations per second) measures how many separate reads and writes a drive can handle each second. It matters most when a computer opens **many small files**, as when Windows starts up.

An HDD must physically move its head to each piece of data, which takes milliseconds, so it can manage only about **75–100 IOPS** (for a typical 7,200 RPM drive). An SSD just reads its memory chips electronically: **tens of thousands** of IOPS for a SATA SSD, and **hundreds of thousands or more** for an NVMe SSD. That's why replacing an HDD with an SSD makes an old computer feel brand new.

When everything "takes forever to open," the possible causes are:

- **The drive is failing.** Failing drives retry reads that don't work the first time, which takes time. S.M.A.R.T. and disk errors in Event Viewer confirm it.
- **The drive is nearly full.** SSDs especially slow down when they have little free space to work with.
- **The HDD is fragmented.** Files are split into pieces scattered across the platters, so the head has to move more. Windows' **Optimize Drives** fixes it. SSDs don't need defragmenting, because reading data takes the same time wherever it's stored. For SSDs, Optimize Drives sends **TRIM** commands instead, which tell the drive which blocks are no longer in use.
- **A loose or damaged SATA cable** causes errors and retries.
- **It's a healthy HDD that's simply slow** compared with modern software. The fix is an **SSD upgrade**.

In **Task Manager → Performance → Disk**, a drive at **100% active time** while moving very little data is struggling.

## LED status indicators

A desktop usually has a single drive activity light that flickers when any drive is busy. **Servers** and **RAID enclosures** have a light on **each drive bay**, so a technician can see at a glance which drive has a problem. Commonly, **green** means healthy and **amber or red** means failed or failing, but colors and blink patterns differ between manufacturers, so **check the documentation**, especially before removing a drive.

## Data loss/corruption

Corrupted files won't open, show garbled contents, or disappear. The causes share a theme: something interrupted or damaged data **while it was being stored**.

- **A failing drive** stores or reads data incorrectly.
- **Sudden power loss** stops a write halfway through. A **UPS** (uninterruptible power supply, a battery backup) prevents this.
- **Unplugging a USB drive while it's writing.** Using **Safely Remove Hardware** first prevents this.
- **Bad RAM** corrupts data before it ever reaches the drive.
- **Malware** can damage or encrypt files on purpose.

Windows' **`chkdsk`** checks a drive for problems: **`chkdsk /f`** fixes **file system errors**, and **`chkdsk /r`** also locates **bad sectors** (damaged areas) and recovers the readable data from them. Because `/r` reads the entire drive, which is hard work for a drive that's already failing, **back up first**.

## Bootable device not found

This message means the firmware (BIOS/UEFI) finished POST but **couldn't find a drive with an operating system** to start. There are two very different reasons, and the key question is **whether the firmware can see the drive at all**:

- **The drive isn't detected in BIOS/UEFI** → a **hardware** problem: a loose data or power cable, a badly seated M.2 drive, or a dead drive.
- **The drive is detected** → the hardware works, so the problem is **where the computer looks or what it finds**:
  - a **USB drive** or disc left plugged in, so the computer tries to start from that;
  - the wrong **boot order** in BIOS/UEFI;
  - **damaged boot files**, repaired with **Startup Repair** from Windows installation media;
  - **firmware settings that were reset or changed.** Changing the storage mode (**AHCI** or **RAID**) after Windows was installed can stop it starting, with the stop code `INACCESSIBLE_BOOT_DEVICE`.

> **Example:** A desktop shows "Bootable device not found" right after its CMOS battery was replaced. The drive is detected, but the firmware went back to its default settings, including the boot order and storage mode. Restoring the previous settings fixes it, and no data was lost.

## Missing drives in OS

Here the computer starts, but a drive doesn't appear in File Explorer. **Disk Management** shows how much Windows can see:

| In Disk Management | What it means |
|---|---|
| **Not listed at all** | Windows can't see the hardware: a cable, power, port, or BIOS/UEFI problem, or a dead drive |
| **"Not initialized" or unallocated** | A **brand-new, empty drive**: it needs to be **initialized**, then given a **formatted** volume |
| **Healthy, but no drive letter** | Nothing is wrong: it just needs a **drive letter** |
| **RAW** | Windows can't read the file system, because of corruption or a failing drive |

**The trap:** initializing and formatting are right for a **new** drive, but on a drive that **had data**, formatting destroys access to the files. When Windows offers to format a drive that should have files on it, the right answer is **Cancel**, then attempt recovery.

## RAID failure, array missing, and audible alarms

**RAID** (redundant array of independent disks) combines several drives into one, for speed, for protection against a drive failing, or both. To understand the symptoms, you need to know which levels can **survive** a failure:

| Level | How it works | Min. drives | Survives a failed drive? |
|---|---|---|---|
| **RAID 0** | **Striping:** data split across drives for speed | 2 | **No.** One failure loses everything. |
| **RAID 1** | **Mirroring:** identical copies on two drives | 2 | Yes (one drive) |
| **RAID 5** | Striping with **parity** (information that can rebuild missing data) spread across the drives | 3 | Yes (one drive) |
| **RAID 6** | Striping with **double parity** | 4 | Yes (**any two** drives) |
| **RAID 10** | Mirrored pairs, striped together (1 + 0) | 4 | Yes (one drive in each mirrored pair) |

**RAID failure (a degraded array):** when one drive fails in RAID 1, 5, 6, or 10, the array keeps working in a **degraded** state. Users may not notice, but it's slower, and it has less protection (or none) against the next failure. A replacement drive lets the array **rebuild** the missing data, which takes hours and works the remaining drives hard. That's why a **current backup** comes first: an older drive can fail during the rebuild.

**Array missing:** the whole array has disappeared. Either **more drives failed than the RAID level can survive** (two in RAID 5, or one in RAID 0), or something they all depend on failed: the **RAID controller**, a cable, or RAID being switched off in BIOS/UEFI. Creating a new array or initializing the drives "to get it back" can overwrite the old setup, so check the controller and connections first.

**Audible alarms:** many RAID controllers and storage enclosures **beep** when a drive fails or an array is degraded. The alarm is a warning to act on, not just to silence: a second failure could lose the array.

**Identifying the right drive matters.** In a degraded RAID 5, pulling a *healthy* drive by mistake is a second failure, and the whole array goes offline. The RAID management software and the bay's LED identify the failed one.

**RAID is not a backup.** It protects against a drive failing, but not against deleted files, malware, or losing the whole system. A separate backup is still needed.

## How the exam asks about this

- **"What should the technician do first?"** If a drive is failing (noises, S.M.A.R.T. warning, corruption), the answer is to **back up the data**. Running `chkdsk`, replacing the drive, or reinstalling come after.
- **"What is the most likely cause?"** Watch for clue words: *clicking* or *grinding* (failing HDD), *after the battery was replaced* (firmware settings reset), *new drive* (needs initializing), *beeping server* (RAID alarm), *slow but healthy* (HDD → upgrade to SSD).
- **RAID scenarios** usually come down to counting: how many drives failed, and how many can that level survive?

**Common mix-ups:**
- **SSDs never click or grind.** A noisy SSD-only computer has a fan problem.
- **Not in BIOS/UEFI** = hardware. **In BIOS/UEFI but not in File Explorer** = Disk Management.
- **RAID 0 has no redundancy** despite being called RAID. **RAID 6** is the level that survives any two failures.
- **No S.M.A.R.T. warning** doesn't mean the drive is healthy.
- **Defragmenting an SSD** is never the right answer.

## Key takeaways
- Failing drive? **Back up first.** HDDs (moving parts) usually warn you; SSDs (flash chips) may fail suddenly.
- Clicking = the head can't find its position; grinding = physical damage. Both mean a failing HDD.
- S.M.A.R.T. predicts failure from the drive's own error counts. Believe a warning; don't trust its silence.
- Low IOPS: HDDs move a head for every request, so SSDs are far faster with many small files.
- "Bootable device not found": first decide whether BIOS/UEFI sees the drive (hardware) or not (boot order, USB drive, boot files, settings).
- Missing in Windows: check Disk Management. Initialize and format only new drives; RAW means corruption.
- RAID: count failures against what the level survives. Degraded arrays still work but need a rebuild; a missing array means too many failures or a controller problem. RAID is not a backup.
