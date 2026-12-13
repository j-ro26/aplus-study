---
id: core2-2-09
title: Data Destruction and Disposal
objective: "2.9"
order: 9
---

When computers, drives, or phones are thrown away, sold, or reused, the data on them must be **properly destroyed**. Deleting files or a quick format does **not** remove the data — recovery tools can often bring it back.

## How it works: why "deleted" isn't gone

Think of a drive as a library. The **file system** is the catalog that says where each book is.

| Action | In the library | Can the data come back? |
|---|---|---|
| **Delete a file** | Throw away its catalog card. The book is still on the shelf. | Often yes |
| **Quick format** | Throw away the **whole catalog** | Often yes |
| **Wipe (overwrite)** | Replace every page in every book with blanks | Not with normal tools |
| **Shred** | Destroy the library | No |

Recovery programs walk along the shelves and read the books without using the catalog. That's great after an accident, and terrible after you've sold the PC.

**SSDs are a little different.** When you delete a file, the computer usually tells the SSD that the space is free (a command called **TRIM**), and the SSD may clear it soon after. Recovery is often harder, but you **can't count on it**. Treat an SSD as if the data were still there.

## First decision: will it be used again?

| Situation | Use |
|---|---|
| Yes: new employee, donation, sale | **Wipe** it (the drive still works) |
| No: old, broken, or too sensitive | **Physically destroy** it |
| The drive is **broken**, so it can't be wiped | **Physically destroy** it. Its data may still be readable in a lab. |

## Physical destruction

Use when drives **won't be reused** and data must be unrecoverable.

| Method | How it works | Notes |
|---|---|---|
| **Drilling** | Drill holes through the drive's platters or chips | Simple and cheap. Small undamaged areas may still hold data. |
| **Shredding** | An industrial **shredder** grinds the drive into small pieces | Very thorough; works on **HDDs and SSDs** |
| **Degaussing** | A very strong **magnet** scrambles the magnetic data on hard drive platters | Works only on **magnetic media** (HDDs, tapes). **Does not work on SSDs or flash drives.** Usually leaves the HDD unusable. |
| **Incineration** | **Burn** the media completely | Thorough; often done by specialist companies |

### Which method for which device?

| Media | Degauss | Shred | Incinerate | Wipe for reuse |
|---|---|---|---|---|
| **Hard disk drive (HDD)** | Yes | Yes | Yes | Overwrite |
| **Magnetic tape** | Yes | Yes | Yes | Overwrite |
| **SSD** | **No** | Yes | Yes | **Secure erase** |
| **USB flash drive, SD card** | **No** | Yes | Yes | Overwriting may miss areas; destroy it if the data is sensitive |
| **CD/DVD** | **No** | Yes | Yes | Usually can't be wiped |

**Why does degaussing also ruin the drive?** A modern hard drive has special magnetic marks from the factory that guide its heads. The degausser erases those too, so the drive can't find its way around anymore. The drive **looks** exactly the same as before, though. Label each one as you finish it, so nobody wonders whether it was done.

**Drilling an SSD:** the data is stored in several small **chips**. A hole that misses one chip leaves its data untouched. Shredding is safer.

**Stay safe:** wear eye protection when you drill. Platters in some drives are made of **glass** and shatter. **Never** drill, crush, or burn anything that contains a **battery**: a damaged lithium battery can catch fire. Specialists do the incineration, not you in the parking lot.

> **On the job:** Your manager gives you a box with 20 old drives and a drill. Before you start, **sort them**: 14 are hard drives, and 6 are SSDs. Then ask what was on them. If they held customer data, suggest a **certified shredding company** for all of them. It handles both types, and the company gets written proof.

## Recycling or repurposing

Use when the drive **will be reused** (given to another employee, donated, or sold).

| Method | What it does |
|---|---|
| **Erasing/wiping** | Software **overwrites** the whole drive (e.g. with zeros or random data) so old data can't be recovered. For **SSDs**, use the manufacturer's **secure erase** tool or the drive's built-in sanitize command, because SSDs store data differently. |
| **Low-level formatting** | Originally a **factory** process that set up the drive's physical tracks and sectors. Users can't truly do this on modern drives; "low-level format" tools today usually **overwrite the drive with zeros**. |
| **Standard formatting** | Creates a fresh file system. A **quick format does not erase the data** — it can be recovered. (A full format in Windows writes zeros, but a dedicated wiping tool is the better choice.) |

### Why can't you just overwrite an SSD?

An SSD spreads its writing across all its chips so they wear evenly (**wear leveling**). It also keeps **spare areas** that the computer can't see. When you "overwrite" a file, the SSD often writes the new data **somewhere else**, and the old copy stays for a while. A **secure erase** command tells the SSD itself to clear **everything**, including the hidden parts.

### A shortcut: encryption

If a drive was encrypted **from the beginning**, destroying the **key** makes everything on it unreadable. This is called **cryptographic erase**. It takes seconds, and many modern SSDs use it for secure erase. It's another good reason to turn on BitLocker or FileVault on day one.

### Passing on a Windows PC

**Settings → System → Recovery → Reset this PC → Remove everything**, and then turn on **Clean data** in the options. Without Clean data, files are easier to recover. Microsoft says that this option is meant for home users and **doesn't meet government or industry standards**, so a business should use a proper wiping tool.

**Before you wipe anything:**
1. **Back up** what's needed, and open a few files to test the backup.
2. Check the **serial number**. Wiping the wrong drive can't be undone.
3. Sign out of accounts and release software licenses.
4. Afterwards, **verify** the wipe, and write down the date, the serial number, the method, and your name.

> **On the job:** An employee asks you to wipe an old laptop for a colleague. You check the recycle bin and the desktop, and both are empty. But in the user's folder you find the only copy of last year's project files. Always ask, "Is everything you need somewhere else?" and wait for a clear **yes**.

## Outsourcing

- **Third-party vendor:** a specialist company destroys or recycles the equipment for you.
- **Certificate of destruction/recycling:** a document from the vendor **proving** the media was destroyed — keep it for your records and audits.

**A useful certificate lists** the date, the method, the company, and the **serial number** of each drive. "One box of drives" proves very little.

**Between your office and the shredder**, things can get lost. Keep drives waiting for destruction in a **locked** container, count them at pickup, and compare the numbers with the certificate. Some vendors bring a shredding truck, so you can watch.

## Regulatory and environmental requirements

- **Laws and regulations** may require certain data (health, financial, personal) to be destroyed in specific ways and documented.
- **Environmental rules:** electronics can contain toxic materials (such as lead and mercury) and must be **recycled properly**, not thrown in the regular trash.

**Some data must be kept.** Tax and legal records often have a **retention period**: a time during which you aren't allowed to destroy them. Ask before you shred.

**Choosing a recycler:** in the US, look for a certified one. The two main certifications are **R2** and **e-Stewards**. **Lithium batteries** go to a battery or hazardous-waste collection point, never in household trash or recycling bins.

**Don't forget the hidden storage.** Phones, tablets, and USB sticks are obvious. Office **printers and copiers** may also have a drive with copies of scanned documents, and routers store passwords. Reset or wipe them before they leave.

## Exam tips and traps

- **Degaussing + SSD** = wrong answer. Degaussing is only for **magnetic** media.
- **Reuse the drive** → wipe, not shred or degauss.
- **Proof for an audit** → certificate of destruction.
- **Quick format** → data is still recoverable.
- **SSD to be reused** → secure erase.
- **Broken drive with sensitive data** → physical destruction.
- **Low-level format** → originally done at the factory; today it usually means zero-filling.
- **Old electronics and batteries** → follow environmental rules, not the trash.

## Key takeaways
- Deleting and quick formatting don't remove data.
- Destroy: drill, shred, degauss (HDDs and tapes only — not SSDs), incinerate.
- Reuse: wipe/overwrite the drive; use secure erase for SSDs.
- Back up and check the serial number before wiping; verify and record it afterwards.
- Third-party vendors should provide a certificate of destruction.
- Follow data regulations and recycle electronics responsibly.
