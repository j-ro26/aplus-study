---
id: core2-4-03
title: Backup and Recovery
objective: "4.3"
order: 3
---

Drives fail, laptops get stolen, ransomware encrypts files, and people delete things by mistake. **Backups** are copies of data that let you recover. A technician must know the types of backup, how to restore, and how to keep backups reliable.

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

## Recovery

| Method | What it means |
|---|---|
| **In-place / overwrite** | Restore files to their **original location**, replacing the current versions |
| **Alternative location** | Restore to a **different folder or computer**, so you can compare or keep both versions without overwriting anything |

## Backup testing

A backup you've never restored from **might not work**. **Test restores regularly** (set a **frequency**, e.g. monthly) to prove that the backups are complete and usable — before you actually need them.

## Backup rotation schemes

| Scheme | What it means |
|---|---|
| **Onsite vs. offsite** | **Onsite** backups are close by for **fast restores**. **Offsite** backups (another building or the cloud) survive **fire, flood, or theft** at the main site. Use both. |
| **Grandfather-father-son (GFS)** | Keep **daily** backups (son), **weekly** backups (father), and **monthly** backups (grandfather). Older backups are reused on a schedule, so you can go back days, weeks, or months. |
| **3-2-1 rule** | Keep **3** copies of the data, on **2** different types of media, with **1** copy **offsite** |

Keeping at least one backup **offline** or unchangeable also protects against **ransomware**, which tries to encrypt backups it can reach.

## Key takeaways
- Full = everything. Incremental = changes since the last backup (fast backup, slow restore). Differential = changes since the last full (restore needs full + latest differential).
- Synthetic full is built from existing backups on the backup server.
- Restore in place (overwrite) or to an alternative location.
- Test backups regularly — untested backups may fail.
- GFS = daily/weekly/monthly. 3-2-1 = 3 copies, 2 media types, 1 offsite.
