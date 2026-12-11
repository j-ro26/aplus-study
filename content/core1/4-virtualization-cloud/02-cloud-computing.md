---
id: core1-4-02
title: Cloud Computing Concepts
objective: "4.2"
order: 2
---

**Cloud computing** means using computing resources — servers, storage, software — over the internet from a provider, instead of buying and running all the hardware yourself. You pay for what you use and can grow or shrink quickly.

## Cloud deployment models (where the cloud is and who uses it)

| Model | Who uses it | Example |
|---|---|---|
| **Public cloud** | **Anyone** can rent resources from a provider; customers share the provider's infrastructure | Amazon Web Services (AWS), Microsoft Azure, Google Cloud |
| **Private cloud** | **One organization only**, on its own or dedicated hardware | A bank running its own cloud in its data center |
| **Hybrid cloud** | A **mix** of public and private, connected together | Sensitive data in a private cloud, a public website in the public cloud |
| **Community cloud** | **Several organizations with shared needs** (often the same rules or regulations) share it | Government agencies, or a group of hospitals |

## Cloud service models (how much the provider manages)

| Model | The provider gives you | You manage | Example |
|---|---|---|---|
| **IaaS** (infrastructure as a service) | Virtual **servers, storage, and networks** | The **operating system** and everything on it | Renting virtual machines in AWS or Azure |
| **PaaS** (platform as a service) | A ready **platform to build and run your own apps** — OS, runtime, and databases managed for you | **Your application code** and data | Developers deploying a web app to a hosting platform |
| **SaaS** (software as a service) | **Complete, ready-to-use software** | Just your **data and settings** | Microsoft 365, Gmail, Salesforce |

**Memory tip:** from most to least that **you** manage — **I**aaS (Infrastructure: you install the OS) → **P**aaS (Platform: you bring the app) → **S**aaS (Software: you just log in).

## Cloud characteristics

| Characteristic | Meaning |
|---|---|
| **Shared vs. dedicated resources** | **Shared:** your workloads run on hardware shared with other customers — cheaper. **Dedicated:** hardware reserved for you alone — costs more, sometimes needed for compliance or performance. |
| **Metered utilization** | You're billed for what you actually use (computing time, storage, data), like a utility bill. |
| **Ingress / egress** | **Ingress** = data going **into** the cloud; **egress** = data coming **out**. Many providers charge little or nothing for ingress but **charge for egress**, so moving lots of data out can be expensive. |
| **Elasticity** | Resources **automatically grow** when demand rises (a holiday sale) and **shrink** when it falls, so you only pay for what you need. |
| **Availability** | How reliably a service stays up. Providers spread services across multiple data centers so one failure doesn't take them down, and promise uptime in a **service-level agreement (SLA)**. |
| **File synchronization** | Files stored in the cloud stay up to date across all your devices (OneDrive, Google Drive, iCloud). |
| **Multitenancy** | Many customers (**tenants**) use the **same infrastructure**, but each one's data is kept **separate and private** from the others. |

## Key takeaways
- Public = anyone; private = one organization; hybrid = a mix; community = organizations with shared needs.
- IaaS = you manage the OS and up. PaaS = you manage just your app. SaaS = ready-made software.
- Metered utilization = pay for what you use. Egress (data out) is often charged.
- Elasticity = automatically scale up and down. Multitenancy = many customers share infrastructure, kept separate.
