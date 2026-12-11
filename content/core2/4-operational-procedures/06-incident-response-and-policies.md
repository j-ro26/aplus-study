---
id: core2-4-06
title: Incident Response, Licensing, and Policies
objective: "4.6"
order: 6
---

Technicians sometimes find **prohibited content or activity** (like illegal files or policy violations) on a computer. They also handle software licenses and sensitive data every day. This lesson covers how to respond correctly and the policies that apply.

## Incident response

If you find **prohibited content or activity**:

1. **Don't** investigate on your own, copy files, or show anyone. **Stop and report** it.
2. **Inform management** (and, as policy requires, **law enforcement**) — follow your organization's procedure.
3. **Preserve the evidence** — don't change anything on the system.

| Term | What it means |
|---|---|
| **Chain of custody** | A **documented record** of **everyone who handled the evidence**, when, and why. If it's broken, the evidence may not be accepted in court. |
| **Copy of drive** | Investigators work on an **exact copy (image)** of the drive, not the original, to **preserve data integrity**. A **hash** of the original and the copy proves they're identical. |
| **Incident documentation** | Write down **what you saw, when, and what you did** — accurate times and details |
| **Order of volatility** | Collect evidence starting with the data that **disappears fastest**: **CPU registers and cache → RAM → temporary files/swap → disk → remote logs → backups/archives**. Turning off a computer **erases RAM**, so don't power it off without guidance. |

## Licensing, DRM, and EULAs

| Term | Meaning |
|---|---|
| **EULA** (end-user license agreement) | The **legal terms** you accept to use software: how many devices, what's allowed |
| **DRM** (digital rights management) | Technology that **controls how digital content is used** (copying, sharing) |
| **Valid licenses** | Every installed copy must be **properly licensed** — unlicensed software is illegal and risky |
| **Perpetual license** | **Pay once, use forever** (for that version). Compare a **subscription**, which must be renewed. |
| **Personal-use vs. corporate-use license** | Personal/home licenses often **don't allow business use**. Companies need **commercial (corporate)** licenses. |
| **Open-source license** | The **source code is public** and can be used, changed, and shared — following the license's rules (some require sharing your changes) |

## NDA and MNDA

- **NDA** (non-disclosure agreement): a contract promising **not to share confidential information**. Technicians often sign them because they see sensitive data.
- **MNDA** (mutual NDA): **both** parties promise to protect each other's information.

## Regulated data

Some data is protected **by law**, with rules on how it's stored, shared, and destroyed.

| Type | Examples |
|---|---|
| **Credit card payment information** | Card numbers — protected by the **PCI DSS** standard |
| **Personal government-issued information** | Social Security numbers, passport and driver's license numbers |
| **PII** (personally identifiable information) | Anything that identifies a person: name with address, birth date, email, phone, ID numbers |
| **Healthcare data** | Medical records — in the US, protected by **HIPAA** |

- **Data retention requirements:** laws and policies say how **long** certain data must be **kept** (e.g. financial records for several years) — and when it must be **destroyed**.

## Policies

- **AUP** (acceptable use policy): the rules for **how employees may use** company computers, networks, and internet access. Users usually must agree to it.
- **Regulatory and business compliance requirements:** rules from laws, regulators, and the business itself that IT must follow and prove it follows.
- **Splash screens:** a **message shown at sign-in** (a logon banner) — e.g. "This system is for authorized use only and may be monitored." Users must acknowledge it before signing in, which supports legal and policy requirements.

## Key takeaways
- Found prohibited content? Don't investigate yourself: report to management, preserve evidence, document everything.
- Chain of custody records everyone who handled evidence. Work on a drive copy, verified by hash.
- Order of volatility: collect RAM and other fast-changing data before disk data.
- Perpetual = pay once; personal licenses usually can't be used for business; open source allows sharing and changes.
- Regulated data: card data (PCI DSS), PII, government IDs, healthcare (HIPAA). Follow retention rules.
- AUP sets acceptable use; splash screens show policy notices at sign-in.
