---
id: core2-2-09
title: Data Destruction and Disposal
objective: "2.9"
order: 9
---

When computers, drives, or phones are thrown away, sold, or reused, the data on them must be **properly destroyed**. Deleting files or a quick format does **not** remove the data — recovery tools can often bring it back.

## Physical destruction

Use when drives **won't be reused** and data must be unrecoverable.

| Method | How it works | Notes |
|---|---|---|
| **Drilling** | Drill holes through the drive's platters or chips | Simple and cheap. Small undamaged areas may still hold data. |
| **Shredding** | An industrial **shredder** grinds the drive into small pieces | Very thorough; works on **HDDs and SSDs** |
| **Degaussing** | A very strong **magnet** scrambles the magnetic data on hard drive platters | Works only on **magnetic media** (HDDs, tapes). **Does not work on SSDs or flash drives.** Usually leaves the HDD unusable. |
| **Incineration** | **Burn** the media completely | Thorough; often done by specialist companies |

## Recycling or repurposing

Use when the drive **will be reused** (given to another employee, donated, or sold).

| Method | What it does |
|---|---|
| **Erasing/wiping** | Software **overwrites** the whole drive (e.g. with zeros or random data) so old data can't be recovered. For **SSDs**, use the manufacturer's **secure erase** tool or the drive's built-in sanitize command, because SSDs store data differently. |
| **Low-level formatting** | Originally a **factory** process that set up the drive's physical tracks and sectors. Users can't truly do this on modern drives; "low-level format" tools today usually **overwrite the drive with zeros**. |
| **Standard formatting** | Creates a fresh file system. A **quick format does not erase the data** — it can be recovered. (A full format in Windows writes zeros, but a dedicated wiping tool is the better choice.) |

## Outsourcing

- **Third-party vendor:** a specialist company destroys or recycles the equipment for you.
- **Certificate of destruction/recycling:** a document from the vendor **proving** the media was destroyed — keep it for your records and audits.

## Regulatory and environmental requirements

- **Laws and regulations** may require certain data (health, financial, personal) to be destroyed in specific ways and documented.
- **Environmental rules:** electronics contain toxic materials (lead, mercury) and must be **recycled properly**, not thrown in the regular trash.

## Key takeaways
- Deleting and quick formatting don't remove data.
- Destroy: drill, shred, degauss (HDDs only — not SSDs), incinerate.
- Reuse: wipe/overwrite the drive; use secure erase for SSDs.
- Third-party vendors should provide a certificate of destruction.
- Follow data regulations and recycle electronics responsibly.
