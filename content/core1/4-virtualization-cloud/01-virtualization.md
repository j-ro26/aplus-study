---
id: core1-4-01
title: Virtualization Concepts
objective: "4.1"
order: 1
---

**Virtualization** lets one physical computer run several **virtual machines (VMs)** — complete computers made of software, each with its own operating system. The physical computer is the **host**; each VM is a **guest**. It's how data centers run many servers on a few machines, and how you can try Linux on your own laptop without touching Windows.

## How it works

A VM has a virtual CPU, virtual RAM, a virtual disk, and a virtual network card. The guest OS uses them as if they were real hardware. Behind the scenes, a program called the **hypervisor** gives each VM a share of the host's real hardware and keeps the VMs **separate from each other**.

**Why bother?** Many physical servers sit mostly idle. Running ten lightly used servers as VMs on one powerful host saves hardware, electricity, and space. This is called **server consolidation**. The trade-off: if that one host fails, **all ten servers go down**, so businesses usually have a second host ready to take over.

VMs are also easy to copy and move, because a VM is mostly a **set of files**: its settings plus its virtual disk.

## Hypervisors

A **hypervisor** is the software that creates and runs VMs, sharing the host's CPU, RAM, storage, and network among them.

| Type | Runs on | Examples | Typical use |
|---|---|---|---|
| **Type 1** ("bare metal") | **Directly on the hardware** — no regular OS underneath | VMware ESXi, Microsoft Hyper-V, Proxmox VE | **Servers and data centers**: faster and more efficient |
| **Type 2** ("hosted") | **On top of a normal OS** like Windows or macOS, as an app | Oracle VirtualBox, VMware Workstation | **Desktops**: testing, learning, running a second OS |

**Memory tip:** Type **1** = **1st** thing on the hardware. Type **2** = **2nd**, on top of an OS.

**Why Type 1 is more efficient:** a Type 2 hypervisor has to share the computer with a full desktop OS and everything else running on it. A Type 1 hypervisor has the hardware to itself.

**A confusing one: Hyper-V.** You turn it on inside Windows, so it looks like Type 2. But once it's on, the hypervisor runs **underneath** Windows, directly on the hardware. Microsoft describes it as **Type 1**.

## Why use virtual machines?

### Sandbox

A **sandbox** is an isolated place to run something risky — like a suspicious file or untrusted software — without endangering the host. If it breaks, delete the VM.

Isolation is only as good as the settings, though. **Shared folders, a shared clipboard, and a connection to the office network** all give malware a way out. Turn them off before testing anything dangerous.

### Test development

Test software or updates on several operating systems without needing a computer for each. A **snapshot** saves a VM's state at one moment, so you can **roll back** instantly if a test goes wrong.

**A snapshot is not a backup.** It depends on the VM's original disk files, so if those are lost, the snapshot can't restore the VM. Snapshots also grow over time and can slow the VM down. Take one before a risky change, and delete it once you know the change worked.

> **On the job:** You need to install a major update on a virtual server. First, confirm there's a current **backup**. Then take a **snapshot** and install the update. If it fails, roll back in minutes. If all is well after testing, delete the snapshot.

### Application virtualization

| Use | Example |
|---|---|
| **Legacy software/OS** | Keep an old program running that only works on an old OS (e.g. Windows XP) — inside a VM, without keeping old hardware around |
| **Cross-platform virtualization** | Run software made for another OS, e.g. a Windows-only app on a Mac |

**Legacy caution:** an old OS no longer gets security updates, even inside a VM. Keep that VM **off the internet** and away from the main network where possible.

**Cross-platform caution:** virtualization shares the host's real CPU, so the guest OS must normally be made for the **same CPU type**. A Mac with Apple silicon has an **ARM** processor, so it runs the **ARM version** of Windows in a VM. Running an OS made for a different CPU type needs **emulation** (imitating the other CPU in software), which is much slower.

> **On the job:** A machine shop's cutting machine is controlled by a program that only runs on Windows XP, and the PC is dying. Moving the old system into a VM on a modern PC removes the failing hardware. Before promising anything, check that the VM can use the **machine's connection** (such as a serial port) — special hardware doesn't always work from inside a VM.

## Requirements

### Hardware resources

- The CPU must support virtualization, **enabled in BIOS/UEFI** (**Intel VT-x** or **AMD-V**).
- The host needs **enough RAM and CPU cores** for itself **plus every VM** running at the same time.

**Worked example:** a host has 32 GB of RAM. You keep 8 GB for the host itself, leaving 24 GB. That's enough for **three VMs with 8 GB each**. A fourth would push the host past its RAM, and everything would slow down.

RAM usually runs out first. A VM that's **powered off** uses no RAM or CPU, but it still takes up disk space.

### Storage

Each VM's hard drive is stored as one or more **files** on the host (a **virtual disk**). Plan enough space for all of them, plus snapshots. Many hypervisors offer two choices:

| Virtual disk | How it works |
|---|---|
| **Fixed size** | Takes its full size on the host right away |
| **Dynamic** (thin) | Starts small and **grows** as the VM saves data |

Dynamic disks save space, but be careful: several of them can grow until the **host's drive is full**, which can stop every VM at once. Put VMs on an **SSD** where possible, since they all share the same drive.

### Network

VMs connect through a **virtual switch**, which works like a physical switch made of software.

| Mode | What the VM can reach | Good for |
|---|---|---|
| **Bridged** | The real network, as its **own computer** with its own IP address there | Servers that other computers must reach |
| **NAT** | The network and internet **through the host's IP address**; other computers can't easily start a connection to it | Everyday use: browsing and updates |
| **Host-only** | Only the **host** and other VMs on the same host-only network | Testing that needs to talk to the host |
| **Internal** | Only **other VMs** on the same internal network | Isolated labs |

Names differ slightly between products, so check the documentation.

### Security

- Each VM is a full computer: it needs **updates, antivirus, and strong passwords** just like a physical one.
- Keep the **hypervisor patched** too — a flaw could let malware **escape** from a VM to the host ("**VM escape**").
- **Protect the host most of all.** Anyone who controls the host controls every VM on it.
- Watch for **VM sprawl**: forgotten VMs that nobody updates any more. Delete the ones you don't need.

## Desktop virtualization: VDI

With **VDI** (virtual desktop infrastructure), users' desktops run as VMs on **central servers** in a data center or cloud. Users connect from any device — even a simple **thin client** (a small, low-powered computer used mainly to connect) — and see their own desktop. Only the screen image, keyboard, and mouse travel over the network.

| Benefits | Drawbacks |
|---|---|
| IT manages, updates, and backs up all desktops in one place | **Depends on the network** — no connection means no desktop |
| Data stays on the server, so a stolen laptop holds no company files | Servers, storage, and licenses cost a lot up front |
| Users can move between devices and keep working | A server problem can affect many users at once |

> **On the job:** Twenty VDI users all report slow desktops at the same time. With that many affected at once, the cause is probably something they **share** — the server, its storage, or the network — not twenty bad thin clients.

## Containers

A **container** packages an **application with everything it needs** (libraries, settings) to run the same way anywhere. Docker is a well-known example. Containers solve the classic problem of "it works on my computer, but not on the server."

| | **Virtual machine** | **Container** |
|---|---|---|
| Includes | A **full operating system** | Just the **app and its dependencies** — it **shares the host's OS kernel** |
| Size and startup | Gigabytes; can take minutes to start | Much smaller; usually starts in seconds |
| Isolation | Stronger | Lighter |
| Choose it for | Running a **different OS**, or stronger separation | Running **many copies of an app** quickly |

The **kernel** is the core of an operating system, the part that talks to the hardware. Because containers share it, a container can't bring its own separate OS kernel the way a VM can.

**Analogy:** a VM is a **house**, with its own plumbing and wiring. A container is an **apartment**: private inside, but sharing the building's plumbing and wiring.

## Exam tips and traps

- **Type 1** = directly on hardware (servers). **Type 2** = an app on top of an OS (desktops).
- **"Virtualization isn't available"** on a CPU that supports it → enable **VT-x/AMD-V** in BIOS/UEFI.
- **Snapshot** = quick rollback. **Backup** = a separate copy that survives losing the original. Don't mix them up.
- **Own IP address on the real network** → bridged. **Shares the host's IP** → NAT. **Must stay isolated** → host-only or internal.
- **Full OS inside** → VM. **Shares the host's kernel, starts fast** → container.
- **Desktops run on central servers, opened from thin clients** → VDI.
- **Open something suspicious safely** → sandbox VM.

## Key takeaways
- A hypervisor shares one host's hardware among many guest VMs. Type 1 = bare metal (servers). Type 2 = runs on a host OS (desktops).
- VMs are for sandboxing, testing (with snapshots), legacy software, and cross-platform apps. Snapshots aren't backups.
- Enable VT-x/AMD-V, and give the host enough RAM, CPU, and disk for all VMs running at once.
- Network modes: bridged (its own place on the network), NAT (shares the host's IP), host-only and internal (isolated).
- Patch VMs and the hypervisor, and protect the host above all.
- VDI runs users' desktops on central servers. Containers package an app and share the host's OS kernel.
