---
id: core2-4-02
title: Change Management
objective: "4.2"
order: 2
---

Changes to IT systems — new software, upgrades, configuration changes — can break things that people depend on. **Change management** is the formal process for planning, approving, and tracking changes, so they happen safely and everyone knows about them.

## Documented business processes

Before a change, document:

| Item | Purpose |
|---|---|
| **Rollback plan** | How to **undo the change** and return to the way things were if it fails |
| **Backup plan** | **Back up** systems and data first, so nothing is lost |
| **Sandbox testing** | Test the change in a **safe, isolated copy** of the environment before touching real systems |
| **Responsible staff members** | Who does the work, who approves it, and who to contact if there's a problem |

## The change management process

| Step / item | What it means |
|---|---|
| **Request form** | The change starts with a written **request** |
| **Purpose of the change** | **Why** it's needed (fix a problem, add a feature, security) |
| **Scope of the change** | **What exactly** will change — which systems, how many users |
| **Change type** | See below |
| **Date and time** | When it will happen — usually in a **maintenance window** |
| **Affected systems / impact** | What will be affected, and how (e.g. "email will be down for 30 minutes") |
| **Risk analysis** | What could go wrong and how likely it is, giving a **risk level** (low, medium, high) |
| **Change board approval** | A **change advisory board (CAB)** reviews and approves (or rejects) the change |
| **Implementation** | The change is carried out as planned |
| **Peer review** | Another technician **checks the work** |
| **End-user acceptance** | Users **confirm** the change works for them — the final sign-off |

### Change types

| Type | Meaning |
|---|---|
| **Standard change** | A **routine, low-risk** change that's **pre-approved** (e.g. installing an approved app). No board review each time. |
| **Normal change** | Goes through the **full process**, including review and approval by the change board |
| **Emergency change** | Must happen **right away** (e.g. patching an actively exploited flaw or fixing an outage). Uses a faster approval process, then is documented and reviewed afterward. |

### Timing

- **Maintenance window:** a scheduled time for changes when they'll disrupt the fewest people (e.g. Sunday at 2 a.m.).
- **Change freeze:** a period when **no changes are allowed** (except emergencies) — e.g. during the holiday shopping season for a retailer, or the end of the financial year.

## Key takeaways
- Every change needs a rollback plan, a backup, sandbox testing, and named responsible staff.
- Requests describe purpose, scope, timing, impact, and risk level, then go to the change board for approval.
- After implementation: peer review and end-user acceptance.
- Standard = pre-approved routine; normal = full review; emergency = urgent, fast-tracked.
- Changes happen in maintenance windows; change freezes block non-emergency changes.
