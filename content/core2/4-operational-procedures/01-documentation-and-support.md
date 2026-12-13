---
id: core2-4-01
title: Documentation and Support Systems
objective: "4.1"
order: 1
---

IT support runs on **good records**: tickets track problems, asset lists track equipment, and documents explain how things should be done. Good documentation means problems get solved faster — and the next technician can see what was already tried.

## How it works: the life of a ticket

1. **A request arrives**: by phone, email, a web form, or chat. It becomes a ticket with a **number**.
2. **Triage:** someone sets the **category** and **severity**, and assigns it.
3. **Tier 1** tries common fixes: password resets, known issues, simple setup.
4. If they can't solve it, they **escalate** it to **tier 2** (deeper skills), and maybe **tier 3** (experts, engineers, or the vendor).
5. Every step is written in the **progress notes**.
6. Once it's fixed, the **resolution** is recorded, and the user confirms.
7. The ticket is **closed**. Common fixes become **knowledge base** articles.

**Why bother?** Without a ticket, a request that was made in the hallway is forgotten. With one, nothing gets lost, the next technician can pick it up, and managers can see patterns, like "30 tickets this month about the same printer."

## Ticketing systems

A **ticketing system** (help desk software) tracks each support request from start to finish. A good ticket includes:

| Field | Contents |
|---|---|
| **User information** | Who has the problem, and how to contact them |
| **Device information** | Which computer or device (asset tag, model, OS) |
| **Description of issue** | What's wrong, in clear words |
| **Category** | The type of problem (hardware, software, network, account) — used for routing and reports |
| **Severity** | How serious or urgent it is (e.g. one user's mouse vs. the whole office offline) |
| **Escalation level** | Which support **tier** handles it. **Escalate** to a higher tier (more expertise) when the problem is beyond the current tier. |

### Setting severity

Two questions decide most of it: **how many people** are affected, and **can they still work?**

| Situation | Severity |
|---|---|
| The whole company can't receive email | **Critical** |
| One department can't print | **High** |
| One user's second monitor flickers | **Medium** |
| A user wants a different desktop background | **Low** |

The user's **job title** doesn't make a problem more severe. If the CEO's mouse is broken, it's still one mouse, although some companies have special rules for executives.

**Escalating isn't giving up.** Escalate when the problem needs skills or permissions you don't have, or when the SLA deadline is near. Include everything you tried, so the next tier doesn't start from the beginning.

### Clear, concise written communication

- **Issue description:** what the user reports, plus what you observed. Avoid vague notes like "PC broken."
- **Progress notes:** each step you tried and what happened — so nobody repeats work.
- **Issue resolution:** what **actually fixed** it. This helps the next time the same problem appears.

**A good note and a weak note:**

| Weak | Clear |
|---|---|
| "Printer broken." | "HP printer, 3rd floor (asset 4471), shows 'paper jam' with no paper inside. 4 users affected." |
| "Tried stuff." | "Restarted printer: same error. Opened all doors, found torn paper behind rear door." |
| "Fixed." | "Removed torn paper from rear roller. Printed test page successfully. User confirmed." |

**Write for a stranger.** Someone else may read the ticket months later. Use facts, avoid opinions about the user, and leave out anything you wouldn't want the user to read, because they often can.

> **On the job:** A ticket bounces between tiers for a week. Its notes say only "Looked at it" and "Still broken." The third technician repeats the same three tests. Clear progress notes, with **what** was tested and **what happened**, would have saved days.

## Asset management

| Item | What it is |
|---|---|
| **Inventory lists** | A record of all hardware and software the organization owns |
| **CMDB** (configuration management database) | A database of IT assets **and how they're configured and connected** to each other |
| **Asset tags and IDs** | A label (often a barcode or QR code) with a **unique ID** stuck on each device, linking it to its record |
| **Procurement life cycle** | An asset's whole life: **request → buy → deploy → maintain → retire/dispose** |
| **Warranty and licensing** | Track warranty end dates and software licenses, so repairs are covered and the company stays licensed |
| **Assigned users** | Who each device is assigned to — important for support and for getting equipment back when people leave |

**Inventory or CMDB?** An inventory says **what** you have: "Server 12, bought 2023." A CMDB also says **how it connects**: "Server 12 runs the payroll app, which uses database server 7." That's how you know which users are affected before you restart server 12.

**Why track warranties?** Before paying for a repair, check the asset record. A failed drive in a laptop still under warranty may be replaced for free.

> **On the job:** An employee leaves, and nobody can say whether they ever returned their laptop. The inventory shows asset tag 2208 was **assigned to them**. Because the off-boarding checklist includes "collect equipment," HR has a record of whether it was returned. Without the assigned-user field, the laptop and its data would simply be missing.

## Types of documents

| Document | Purpose |
|---|---|
| **Incident reports** | Record **what happened** during an unusual event (a security incident, an outage, an injury): when, what, who was involved, and what was done |
| **SOP** (standard operating procedure) | **Step-by-step instructions** for a routine task, so it's done the same way every time — e.g. a **custom software installation procedure** with the exact settings to choose |
| **New user / onboarding checklist** | Everything to set up for a new employee: account, email, licenses, computer, phone, permissions, building access |
| **User off-boarding checklist** | Everything to do when someone leaves: **disable accounts**, remove access, collect equipment, transfer their files, remove licenses |
| **SLA** (service-level agreement) | A promise about **service levels**, like "critical issues answered within 1 hour." **Internal** SLAs are between IT and other departments; **external/third-party** SLAs are with outside vendors. |

**Incident report or ticket?** A ticket tracks **work** on a request. An incident report records an unusual **event** in detail, for managers, insurers, or investigators. A serious outage can have both.

**A good SOP** has a title, a purpose, numbered steps with the exact options to choose, screenshots where helpful, a way to check that it worked, and the date it was last updated. An SOP that nobody updates becomes a trap: the steps no longer match the software.

**SLA times to know:** the **response time** is how fast someone starts working on it. The **resolution time** is how fast it's fixed. They're different promises.

## Knowledge base / articles

A **knowledge base** is a searchable library of **articles**: how-to guides, known issues, and fixes. Technicians use it to solve problems faster; some articles are written for users to **help themselves**. Turn common ticket resolutions into knowledge base articles.

**Two kinds of audience:**
- **Internal articles** for technicians can include admin steps and technical details.
- **User articles** should use plain words and screenshots, and never include steps that need admin rights.

## Exam tips and traps

- **Beyond your skills or permissions** → escalate, with notes.
- **Ticket notes** → what you tried, what happened, what fixed it.
- **How many people affected and can they work** → severity.
- **Configuration and relationships** → CMDB. **List of what you own** → inventory.
- **Same steps every time** → SOP.
- **Someone joins** → onboarding checklist. **Someone leaves** → off-boarding checklist.
- **Promised response time** → SLA (internal or external).
- **Users can solve it themselves** → knowledge base article.

## Key takeaways
- Tickets need user and device info, a clear description, category, severity, and escalation level.
- Write clear progress notes and the real resolution, for a reader who wasn't there.
- Asset tags link devices to inventory records; a CMDB also tracks configurations and relationships.
- SOPs = step-by-step instructions. Onboarding and off-boarding checklists make sure nothing is missed.
- SLAs set promised response and resolution times. Knowledge bases share known fixes.
