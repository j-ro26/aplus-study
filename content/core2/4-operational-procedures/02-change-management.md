---
id: core2-4-02
title: Change Management
objective: "4.2"
order: 2
---

Changes to IT systems — new software, upgrades, configuration changes — can break things that people depend on. **Change management** is the formal process for planning, approving, and tracking changes, so they happen safely and everyone knows about them.

## How it works: why bother with paperwork?

Many outages are caused by changes. A "quick" firewall rule, a driver update pushed to every PC, a server restarted during payroll. Change management slows things down **just enough** to ask:
- What exactly are we changing, and why?
- Who and what will it affect?
- What could go wrong, and how do we undo it?
- Does everyone who needs to know, know?

**It also protects you.** If an approved change goes wrong, the plan, the approval, and the rollback steps are already written down. If you made the change on your own, it's your problem.

## The flow of a change

1. **Request** → someone fills in the request form.
2. **Assess** → purpose, scope, impact, risk.
3. **Plan** → backup, rollback plan, testing, staff, schedule.
4. **Approve** → the change board (unless it's a standard change).
5. **Implement** → in the maintenance window, as planned.
6. **Review** → peer review, then end-user acceptance.
7. **Close** → document the result.

## Documented business processes

Before a change, document:

| Item | Purpose |
|---|---|
| **Rollback plan** | How to **undo the change** and return to the way things were if it fails |
| **Backup plan** | **Back up** systems and data first, so nothing is lost |
| **Sandbox testing** | Test the change in a **safe, isolated copy** of the environment before touching real systems |
| **Responsible staff members** | Who does the work, who approves it, and who to contact if there's a problem |

**Rollback plan vs. backup:** the **backup** is a copy of the data. The **rollback plan** is the list of steps that gets everything back to normal, and it may use the backup. A good rollback plan also says **when** to roll back: "If email isn't working by 3:00 a.m., roll back."

**Why a sandbox?** It behaves like the real systems, but nobody depends on it. If the test breaks it, nobody notices. It's only useful if it's **similar enough** to the real thing.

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

### Scope creep

**Scope** is what was approved. During the work, it's tempting to add "one more small thing." Don't. That extra change wasn't tested, wasn't approved, and isn't in the rollback plan. If it causes a problem, nobody will think to look there. Write a **new request** for it.

### Risk level

Risk combines **how likely** a problem is and **how bad** it would be:

| | Small impact | Large impact |
|---|---|---|
| **Unlikely** | Low | Medium |
| **Likely** | Medium | **High** |

Changing the color of the intranet's banner is low risk. Upgrading the main database during business hours is high risk.

### The change board

The **CAB** usually includes people from IT, security, and the business departments affected. They ask: Is the plan complete? Is the timing right? Does it clash with another change? They can approve, reject, or ask for changes to the plan.

> **On the job:** Your request to upgrade a file server is approved for Saturday at 10 p.m. While working, you notice the server's backup software is also out of date and think, "I'll update that too." **Stop.** It's not in the approved scope or the rollback plan. If backups fail next week, nobody will connect it to tonight. Finish the approved work and submit a separate request.

## Change types

| Type | Meaning |
|---|---|
| **Standard change** | A **routine, low-risk** change that's **pre-approved** (e.g. installing an approved app). No board review each time. |
| **Normal change** | Goes through the **full process**, including review and approval by the change board |
| **Emergency change** | Must happen **right away** (e.g. patching an actively exploited flaw or fixing an outage). Uses a faster approval process, then is documented and reviewed afterward. |

**Emergency doesn't mean "no process."** Many organizations have a small **emergency CAB** that can approve quickly. The change is still documented, and it's reviewed afterwards. "I was in a hurry" isn't an emergency. An active attack or a major outage is.

**Choosing the type:**

| Situation | Type |
|---|---|
| Adding a new user to an approved app, the same way every time | **Standard** |
| Moving the company's email to a new provider | **Normal** |
| Patching a flaw that attackers are exploiting right now | **Emergency** |

## Timing

- **Maintenance window:** a scheduled time for changes when they'll disrupt the fewest people (e.g. Sunday at 2 a.m.).
- **Change freeze:** a period when **no changes are allowed** (except emergencies) — e.g. during the holiday shopping season for a retailer, or the end of the financial year.

**"Quiet" depends on the business.** For an office, it's the weekend. For a hospital or online shop, there may be no quiet time, only less busy hours. Leave time inside the window to **roll back** if needed: a 4-hour change in a 4-hour window leaves no time to undo it.

## After the change

- **Peer review:** a second technician checks the settings and the result, with fresh eyes.
- **End-user acceptance:** the people who use it confirm they can do their work. IT saying "it works" isn't the same as payroll saying "we can pay people."
- **Communication:** tell users **before** (what will change and when) and **after** (it's done, and who to contact).

> **On the job:** A new version of the time-tracking app passes every IT test. On Monday, the HR team finds the overtime report is missing. End-user acceptance testing with HR **before** the change was closed would have caught it while the old version could still be restored.

## Exam tips and traps

- **How to undo the change** → rollback plan.
- **Test without risk to real systems** → sandbox.
- **Why** → purpose. **What exactly** → scope. **What could go wrong** → risk analysis.
- **Who approves normal changes** → change advisory board.
- **Routine and pre-approved** → standard change. **Urgent** → emergency change.
- **Low-impact scheduled time** → maintenance window. **No changes allowed** → change freeze.
- **Another technician checks** → peer review. **Users confirm** → end-user acceptance.

## Key takeaways
- Every change needs a rollback plan, a backup, sandbox testing, and named responsible staff.
- Requests describe purpose, scope, timing, impact, and risk level, then go to the change board for approval.
- Stay within the approved scope; new ideas need a new request.
- After implementation: peer review and end-user acceptance.
- Standard = pre-approved routine; normal = full review; emergency = urgent, fast-tracked, still documented.
- Changes happen in maintenance windows; change freezes block non-emergency changes.
