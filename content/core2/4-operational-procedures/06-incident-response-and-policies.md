---
id: core2-4-06
title: Incident Response, Licensing, and Policies
objective: "4.6"
order: 6
---

Technicians sometimes find **prohibited content or activity** (like illegal files or policy violations) on a computer. They also handle software licenses and sensitive data every day. This lesson covers how to respond correctly and the policies that apply.

## How it works: why the rules are so strict

When something might end up in a **court case** or a **disciplinary hearing**, it isn't enough to know what happened. You must be able to **prove** that the evidence is exactly what was found, and that nobody changed it. Every rule in incident response protects one of these:
- **The evidence:** don't change it, and record who has touched it.
- **The people:** report to the right person, and don't spread what you saw.
- **You:** follow the procedure, so nobody can claim you planted or damaged something.

## Incident response

If you find **prohibited content or activity**:

1. **Don't** investigate on your own, copy files, or show anyone. **Stop and report** it.
2. **Inform management** (and, as policy requires, **law enforcement**) — follow your organization's procedure.
3. **Preserve the evidence** — don't change anything on the system.

**What "don't investigate" means in practice:**
- Don't open more files to "see how bad it is." Every file you open changes its **last-accessed** information, and may look like you were the one browsing.
- Don't delete it, even if it's offensive. Deleting destroys evidence.
- Don't confront the user or warn them.
- Don't tell co-workers. Only the people the procedure names need to know.

| Term | What it means |
|---|---|
| **Chain of custody** | A **documented record** of **everyone who handled the evidence**, when, and why. If it's broken, the evidence may not be accepted in court. |
| **Copy of drive** | Investigators work on an **exact copy (image)** of the drive, not the original, to **preserve data integrity**. A **hash** of the original and the copy proves they're identical. |
| **Incident documentation** | Write down **what you saw, when, and what you did** — accurate times and details |
| **Order of volatility** | Collect evidence starting with the data that **disappears fastest**: **CPU registers and cache → RAM → temporary files/swap → disk → remote logs → backups/archives**. Turning off a computer **erases RAM**, so don't power it off without guidance. |

### Chain of custody, in practice

Each time the evidence changes hands, the form records:

| Field | Example |
|---|---|
| Item | Laptop, asset tag 3109, serial number … |
| Date and time | 12 March, 14:05 |
| Released by | Technician A |
| Received by | Security manager B |
| Purpose | Secure storage pending investigation |

The evidence goes in a **sealed, labeled** bag or container and is kept **locked up**. If there's an hour nobody can account for, a lawyer can argue the evidence was changed.

### Why hashes matter

A **hash** is a short "fingerprint" calculated from all the data on a drive (for example, with **SHA-256**). Change one bit, and the hash is completely different. Investigators hash the original drive and the copy: **matching hashes** prove the copy is exact. Later, they can hash it again to show nothing changed during the investigation.

**Copies are made with a write blocker**, a device that lets the drive be read but never written to, so even connecting it can't change it.

### Order of volatility, explained

| Data | How long it lasts |
|---|---|
| CPU registers and cache | Nanoseconds |
| RAM (running programs, open network connections, encryption keys) | Until the power goes off |
| Temporary files and swap | Until they're overwritten or cleaned up |
| Disk | Until deleted or overwritten |
| Remote logs | Until rotated out |
| Backups and archives | Months or years |

Pulling the plug is the fastest way to lose the RAM. That's why your job as a technician is usually to **leave it as it is** and let trained responders decide.

> **On the job:** While fixing a slow PC, you see a folder of files that looks like illegal content. Stop working on that folder. Don't open more files, don't copy anything, don't tell the user. Note the time and what you saw, keep others away from the computer, and report it to your manager or the person your procedure names. They decide whether to call law enforcement.

## Licensing, DRM, and EULAs

| Term | Meaning |
|---|---|
| **EULA** (end-user license agreement) | The **legal terms** you accept to use software: how many devices, what's allowed |
| **DRM** (digital rights management) | Technology that **controls how digital content is used** (copying, sharing) |
| **Valid licenses** | Every installed copy must be **properly licensed** — unlicensed software is illegal and risky |
| **Perpetual license** | **Pay once, use forever** (for that version). Compare a **subscription**, which must be renewed. |
| **Personal-use vs. corporate-use license** | Personal/home licenses often **don't allow business use**. Companies need **commercial (corporate)** licenses. |
| **Open-source license** | The **source code is public** and can be used, changed, and shared — following the license's rules (some require sharing your changes) |

**Common ways software is licensed:**

| Model | How it counts |
|---|---|
| **Per device / per seat** | Each computer (or installation) needs a license |
| **Per user** | Each person needs a license, for use on several of their devices |
| **Subscription** | Pay monthly or yearly; it stops working if you stop paying |
| **Site / volume license** | One agreement covers many installations in an organization |

**"Perpetual" doesn't mean "free updates forever."** You can keep using the version you bought, but newer versions usually cost more, and the vendor eventually stops making security updates.

**Open source isn't "no rules."** Some licenses (such as **MIT**) only ask you to keep the copyright notice. Others (such as the **GPL**) require that if you share software built from it, you share your source code under the same license.

**Why unlicensed software is risky:** besides fines in a software **audit**, "free" cracked copies are a common way malware gets in.

> **On the job:** A small business owner says, "I bought the home version of an office suite, it's cheaper, and it works fine." Read the EULA with them: many home editions are for **non-commercial** use only. Recommend the business version, and record the licenses in the asset list.

## NDA and MNDA

- **NDA** (non-disclosure agreement): a contract promising **not to share confidential information**. Technicians often sign them because they see sensitive data.
- **MNDA** (mutual NDA): **both** parties promise to protect each other's information.

**When would it be mutual?** Two companies working together, such as your company and an IT contractor, where **both** share secrets: your company shares its network design, and the contractor shares its tools and prices.

## Regulated data

Some data is protected **by law**, with rules on how it's stored, shared, and destroyed.

| Type | Examples |
|---|---|
| **Credit card payment information** | Card numbers — protected by the **PCI DSS** standard |
| **Personal government-issued information** | Social Security numbers, passport and driver's license numbers |
| **PII** (personally identifiable information) | Anything that identifies a person: name with address, birth date, email, phone, ID numbers |
| **Healthcare data** | Medical records — in the US, protected by **HIPAA** |

- **Data retention requirements:** laws and policies say how **long** certain data must be **kept** (e.g. financial records for several years) — and when it must be **destroyed**.

**Retention works both ways.** Deleting records too early can break the law, and keeping data **longer than needed** increases what can be stolen in a breach. The policy sets the period; IT makes sure it's followed, including in backups.

**Handling regulated data as a technician:**
- Only look at what you need to fix the problem.
- Don't copy it to a USB stick, your laptop, or a personal cloud account to "work on it later."
- Use the approved, encrypted tools. Report anything that looks like a leak.

## Policies

- **AUP** (acceptable use policy): the rules for **how employees may use** company computers, networks, and internet access. Users usually must agree to it.
- **Regulatory and business compliance requirements:** rules from laws, regulators, and the business itself that IT must follow and prove it follows.
- **Splash screens:** a **message shown at sign-in** (a logon banner) — e.g. "This system is for authorized use only and may be monitored." Users must acknowledge it before signing in, which supports legal and policy requirements.

**What an AUP usually covers:** personal use of company devices and internet, which sites and downloads are forbidden, installing software, using personal USB drives, and the warning that activity may be **monitored**. If an employee breaks it, the signed AUP shows they knew the rules.

## Exam tips and traps

- **Found illegal content** → stop, don't touch, report it according to policy.
- **Record of who had the evidence** → chain of custody.
- **Prove a copy is identical** → hash both.
- **Collect first** → the most volatile data (RAM before disk). Don't power off without guidance.
- **Home license at a business** → usually not allowed; buy a commercial license.
- **Pay once** → perpetual. **Pay regularly** → subscription.
- **Card numbers** → PCI DSS. **Medical records (US)** → HIPAA.
- **Rules for using company IT** → AUP. **Message at sign-in** → splash screen (logon banner).

## Key takeaways
- Found prohibited content? Don't investigate yourself: report to management, preserve evidence, document everything.
- Chain of custody records everyone who handled evidence. Work on a drive copy, verified by hash.
- Order of volatility: collect RAM and other fast-changing data before disk data.
- Perpetual = pay once; personal licenses usually can't be used for business; open source allows sharing and changes, under its license's rules.
- Regulated data: card data (PCI DSS), PII, government IDs, healthcare (HIPAA). Follow retention rules.
- AUP sets acceptable use; splash screens show policy notices at sign-in.
