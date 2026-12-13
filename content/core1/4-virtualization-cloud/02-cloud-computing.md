---
id: core1-4-02
title: Cloud Computing Concepts
objective: "4.2"
order: 2
---

**Cloud computing** means using computing resources — servers, storage, software — over the internet from a provider, instead of buying and running all the hardware yourself. You usually pay for what you use and can grow or shrink quickly. As a technician you'll support cloud email, cloud storage, and cloud servers, so you need to know **what the provider looks after and what's still your job**.

## How it works

Cloud providers run huge data centers full of servers and use **virtualization** to divide them up. When you "create a server" in the cloud, you're really starting a **virtual machine** on the provider's hardware, and it can be ready in minutes.

**Cloud vs. on-premises** (equipment in your own building, often shortened to "on-prem"):

| | **On-premises** | **Cloud** |
|---|---|---|
| Cost | Large purchase **up front**, plus power, cooling, and repairs | Usually **ongoing** payments based on use |
| Adding capacity | Order, wait, and install hardware | Minutes |
| Hardware failures | You fix them | The provider fixes them |
| If the internet goes down | Local systems keep working | Cloud services can't be reached |

The cloud isn't automatically cheaper. A server that runs at full power all day, every day can cost more to rent than to own.

## Cloud deployment models

These describe **who uses the cloud**.

| Model | Who uses it | Example |
|---|---|---|
| **Public cloud** | **Anyone** can rent resources from a provider; customers share the provider's infrastructure | Amazon Web Services (AWS), Microsoft Azure, Google Cloud |
| **Private cloud** | **One organization only**, on its own or dedicated hardware | A bank running its own cloud in its data center |
| **Hybrid cloud** | A **mix** of two or more models, usually public and private, connected together | Sensitive data in a private cloud, a public website in the public cloud |
| **Community cloud** | **Several organizations with shared needs** (often the same rules or regulations) share it | Government agencies, or a group of hospitals |

**"Public" doesn't mean your data is public.** It means anyone can *become a customer*. Your files are still private unless someone sets them up wrongly.

**Why choose each one:**
- **Public:** low starting cost, and almost unlimited room to grow.
- **Private:** the most control, often chosen for strict rules about data. You pay for all the hardware, even when it's idle.
- **Hybrid:** keep sensitive systems private and use the public cloud for everything else, or for extra capacity at busy times.
- **Community:** organizations split the cost of a cloud that meets rules they all follow.

> **On the job:** A clinic's patient records must stay on its own systems, but its website gets overloaded every flu season. A **hybrid cloud** fits: the records stay private, and the website moves to a public cloud that can grow when traffic does.

## Cloud service models

These describe **how much the provider manages**.

| Model | The provider gives you | You manage | Example |
|---|---|---|---|
| **IaaS** (infrastructure as a service) | Virtual **servers, storage, and networks** | The **operating system** and everything on it | Renting virtual machines in AWS or Azure |
| **PaaS** (platform as a service) | A ready **platform to build and run your own apps** — OS, runtime, and databases managed for you | **Your application code** and data | Developers deploying a web app to a hosting platform |
| **SaaS** (software as a service) | **Complete, ready-to-use software** | Just your **data, users, and settings** | Microsoft 365, Gmail, Salesforce |

**Memory tip:** from most to least that **you** manage — **I**aaS (Infrastructure: you install the OS) → **P**aaS (Platform: you bring the app) → **S**aaS (Software: you just log in).

**Pizza analogy:** IaaS is renting a kitchen: you bring the ingredients and do the cooking. PaaS is a take-and-bake pizza: the base is ready, and you finish it your way. SaaS is eating at a restaurant: it just arrives.

### Who is responsible for what?

Security in the cloud is **shared** between you and the provider. This is called the **shared responsibility model**:

| | IaaS | PaaS | SaaS |
|---|---|---|---|
| Buildings and physical servers | Provider | Provider | Provider |
| Operating system updates | **You** | Provider | Provider |
| Application | **You** | **You** (your code) | Mostly the provider; you control its settings |
| Data, user accounts, and your devices | **You** | **You** | **You** |

The bottom row is the one people forget: **even with SaaS, your data, your accounts, and the devices you sign in from are your responsibility**. The provider can't stop an employee from using a weak password or sharing a file with the wrong person.

> **On the job:** An employee's Microsoft 365 account is taken over after they type their password into a fake login page. Microsoft's servers weren't broken into. Protecting **accounts** was the company's part: reset the password, sign out all sessions, and require **multifactor authentication** (a second proof, like a phone prompt).

## Cloud characteristics

### Shared vs. dedicated resources

- **Shared:** your workloads run on hardware that other customers also use. It's cheaper, but other customers' heavy use can occasionally affect your speed (the "**noisy neighbor**" problem).
- **Dedicated:** hardware reserved for you alone. It costs more, and is sometimes needed to meet regulations or get steady performance.

### Metered utilization

You're billed for what you actually use — computing time, storage, and data — like a water or electricity bill. That also means **forgotten resources keep costing money**: a test server nobody turned off is like a tap left running. Set up **spending alerts**.

**Ingress and egress** are the two directions data moves:
- **Ingress** = data going **into** the cloud.
- **Egress** = data coming **out**.

Many providers charge little or nothing for ingress but **charge for egress**, so moving lots of data out can be expensive. Ask about egress costs **before** choosing where to keep large backups.

**Memory tip:** **E**gress = **E**xit.

### Elasticity

Resources **automatically grow** when demand rises (a holiday sale) and **shrink** when it falls, so you only pay for what you need.

You may also hear **scalability**, which means being *able* to grow. **Elasticity** is doing it automatically, in **both directions**. There are two ways to grow:
- **Scale up:** make one server bigger (more CPU or RAM).
- **Scale out:** add more servers and share the work between them.

### Availability

**Availability** is how reliably a service stays up. Providers spread services across multiple data centers so one failure doesn't take them down, and promise uptime in a **service-level agreement (SLA)**. Small differences in the percentage matter:

| Uptime promise | Downtime allowed per year (about) |
|---|---|
| 99% | 3.7 days |
| 99.9% ("three nines") | 8.8 hours |
| 99.99% ("four nines") | 53 minutes |

If the provider misses its promise, customers usually get a **credit on their bill** — not payment for lost business. Important systems still need their own backup plan.

### File synchronization

Files stored in the cloud stay up to date across all your devices (OneDrive, Google Drive, iCloud). Edit a file on your laptop, and the new version appears on your phone.

**Sync isn't the same as backup.** If you delete or damage a file on one device, that change syncs everywhere too. Many services keep deleted files and older versions for a limited time, so check there first when a user loses a file.

### Multitenancy

Many customers (**tenants**) use the **same infrastructure**, but each one's data is kept **separate and private** from the others. It's like an apartment building: everyone shares the building, but each door has its own lock. Sharing the costs is a big part of what makes public cloud affordable.

## Exam tips and traps

- **Deployment model** = *who* uses it (public, private, hybrid, community). **Service model** = *how much is managed for you* (IaaS, PaaS, SaaS). Check which one the question is asking for.
- **"Install their own operating system"** → IaaS. **"Developers deploy code without managing servers"** → PaaS. **"Users just log in"** → SaaS.
- **Several organizations with the same regulations** → community, not hybrid.
- **Hybrid** = different *types* of cloud connected. Using two public providers isn't hybrid by itself — that's usually called **multicloud**.
- **Grows and shrinks automatically** → elasticity. **Pay for what you use** → metered utilization. **Uptime percentage** → availability (in the SLA). **Customers share hardware but stay separate** → multitenancy.
- **Surprise bill after downloading a lot of data** → egress.
- **Your data and accounts are always your responsibility**, even with SaaS.

## Key takeaways
- Cloud = renting computing over the internet, built on virtualization. It swaps up-front costs for ongoing ones.
- Public = anyone; private = one organization; hybrid = a connected mix; community = organizations with shared needs.
- IaaS = you manage the OS and up. PaaS = you manage just your app. SaaS = ready-made software. Data and accounts are always yours to protect.
- Metered utilization = pay for what you use. Egress (data out) is often charged.
- Elasticity = automatically scale up and down. Availability = uptime, promised in an SLA. Multitenancy = many customers share infrastructure, kept separate.
- File sync keeps files current on every device, but it isn't a backup.
