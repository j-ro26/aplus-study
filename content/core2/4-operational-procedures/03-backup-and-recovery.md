---
id: core2-4-03
title: Backup and Recovery
objective: "4.3"
order: 3
---

Drives fail, laptops get stolen, ransomware encrypts files, and people delete things by mistake. **Backups** are copies of data that let you recover. A technician must know the types of backup, how to restore, and how to keep backups reliable.

## How it works: two questions decide your backup plan

1. **How much work can we afford to lose?** If you back up every night, a crash at 4 p.m. loses a day's work. If that's too much, back up more often.
2. **How quickly must we be working again?** Restoring a whole server from the cloud can take many hours. If that's too slow, keep a copy nearby too.

**A backup is a separate copy.** These are **not** backups on their own:
- **RAID**: it protects against one drive failing, but if you delete a file, it's deleted on all drives at once.
- **Sync** (OneDrive, iCloud): a deletion or ransomware encryption is synced everywhere.
- **A second folder on the same drive**: if the drive dies, both copies die.

## Backup types

| Type | What it copies | Backup speed / size | To restore you need |
|---|---|---|---|
| **Full** | **Everything** | Slowest, largest | Just the full backup |
| **Incremental** | Only what changed **since the last backup of any kind** | **Fastest, smallest** | The full backup **plus every incremental** since then, in order (slowest restore) |
| **Differential** | Everything that changed **since the last full backup** | Grows each day until the next full | The full backup **plus only the latest differential** (faster restore) |
| **Synthetic full** | A new full backup **built on the backup server** by combining the last full backup with the incrementals since | No need to read all the data from the computer again | Just the synthetic full |

**Example:** full backup on Sunday, then a backup each weekday. The drive fails on Thursday.
- With **incrementals**: restore Sunday's full + Monday + Tuesday + Wednesday.
- With **differentials**: restore Sunday's full + Wednesday's differential.

### Watching it grow

Say 1 GB of different files changes each day after Sunday's full backup:

| Day | Incremental copies | Differential copies |
|---|---|---|
| Monday | Monday's 1 GB | 1 GB |
| Tuesday | Tuesday's 1 GB | 2 GB (Mon + Tue) |
| Wednesday | Wednesday's 1 GB | 3 GB (Mon–Wed) |

**The trade-off in one line:** incrementals are quick to **make** and slow to **restore**. Differentials are slower to make and quicker to restore.

**A weak link:** with incrementals, if **one** of the backups in the chain is damaged, the ones after it may be useless too.

**How does the software know what changed?** Traditionally, each file has an **archive bit** that turns on when the file changes. A full backup and an incremental turn it **off** afterwards. A differential leaves it **on**, which is why differentials keep growing until the next full backup. Modern tools often use dates or change tracking instead, but the idea is the same.

### Synthetic full

Doing a real full backup every week means reading **everything** from the computer and sending it over the network again. A synthetic full is built **on the backup server**, from data it already has. You get the easy restore of a full backup without the heavy load on the computer and network.

## Recovery

| Method | What it means |
|---|---|
| **In-place / overwrite** | Restore files to their **original location**, replacing the current versions |
| **Alternative location** | Restore to a **different folder or computer**, so you can compare or keep both versions without overwriting anything |

**When in doubt, restore to an alternative location.** An in-place restore replaces the current file. If the user saved important changes this morning, they're gone. Restoring elsewhere lets the user compare and choose.

**Use in-place** when the current files are clearly bad, for example damaged or encrypted by ransomware, and you're sure the backup is clean.

> **On the job:** A manager accidentally saved over a contract last Tuesday, and has edited other parts since. Restoring Monday's version **in place** would wipe out this week's edits. Restore it to a **different folder**, so the manager can copy back the parts that were lost.

## Backup testing

A backup you've never restored from **might not work**. **Test restores regularly** (set a **frequency**, e.g. monthly) to prove that the backups are complete and usable — before you actually need them.

**What a real test looks like:**
1. Pick a file, a folder, or a whole system.
2. Restore it to an **alternative location**, such as a test machine.
3. **Open** the files, or start the restored system, and check that they work.
4. Write down how long it took, so you know what to expect in a real emergency.

**A "backup successful" message isn't a test.** It might have backed up the wrong folder, or skipped open files every night. Many companies have found out during an emergency that their backups were empty.

**Frequency** depends on how important the data is: important systems monthly or more often, plus a test after any big change to the backup setup.

## Backup rotation schemes

| Scheme | What it means |
|---|---|
| **Onsite vs. offsite** | **Onsite** backups are close by for **fast restores**. **Offsite** backups (another building or the cloud) survive **fire, flood, or theft** at the main site. Use both. |
| **Grandfather-father-son (GFS)** | Keep **daily** backups (son), **weekly** backups (father), and **monthly** backups (grandfather). Older backups are reused on a schedule, so you can go back days, weeks, or months. |
| **3-2-1 rule** | Keep **3** copies of the data, on **2** different types of media, with **1** copy **offsite** |

### GFS in practice

| Set | How many to keep, for example | Lets you go back |
|---|---|---|
| **Son** (daily) | 6 | Any day this week |
| **Father** (weekly) | 4 or 5 | Any week this month |
| **Grandfather** (monthly) | 12 | Any month this year |

You don't need 365 backups to go back a year. You lose some detail the further back you go: you can recover **a** day from March, but not **every** day.

### The 3-2-1 rule, explained

- **3 copies:** the original plus two backups. One failure isn't the end.
- **2 types of media:** for example, an internal drive and the cloud, so one weakness doesn't affect both.
- **1 offsite:** a disaster at your building doesn't take all copies.

Keeping at least one backup **offline** or unchangeable (**immutable**) also protects against **ransomware**, which tries to encrypt or delete backups it can reach. Some vendors call this **3-2-1-1-0**: one copy offline or immutable, and **zero** errors when you test restores.

> **On the job:** A small office backs up to a USB drive that stays plugged into the server, and copies it to the cloud each night. Ransomware encrypts the server **and** the USB drive. The cloud copy also synced the encrypted files, but the cloud service keeps **30 days of versions**. You restore last Thursday's version. Without that history, the "offsite copy" would have been useless.

## Exam tips and traps

- **Fastest backup, slowest restore** → incremental.
- **Restore needs full + the latest one** → differential.
- **Full backup built on the server** → synthetic full.
- **Keep the current version too** → restore to an alternative location.
- **Backups found to be failing too late** → regular restore testing.
- **Daily, weekly, monthly** → GFS. **3 copies, 2 media, 1 offsite** → 3-2-1.
- **Fire or flood** → offsite. **Ransomware** → offline or immutable.
- **RAID and sync** aren't backups.

## Key takeaways
- Full = everything. Incremental = changes since the last backup (fast backup, slow restore). Differential = changes since the last full (restore needs full + latest differential).
- Synthetic full is built from existing backups on the backup server.
- Restore in place (overwrite) or to an alternative location; the alternative location is safer when unsure.
- Test backups regularly by actually restoring — untested backups may fail.
- GFS = daily/weekly/monthly. 3-2-1 = 3 copies, 2 media types, 1 offsite. Keep one copy offline against ransomware.
