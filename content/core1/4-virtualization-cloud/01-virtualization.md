---
id: core1-4-01
title: Virtualization Concepts
objective: "4.1"
order: 1
---

**Virtualization** lets one physical computer run several **virtual machines (VMs)** — complete computers made of software, each with its own operating system. The physical computer is the **host**; each VM is a **guest**.

## Hypervisors

A **hypervisor** is the software that creates and runs VMs, sharing the host's CPU, RAM, storage, and network among them.

| Type | Runs on | Examples | Typical use |
|---|---|---|---|
| **Type 1** ("bare metal") | **Directly on the hardware** — no regular OS underneath | VMware ESXi, Proxmox VE | **Servers and data centers**: faster and more efficient |
| **Type 2** ("hosted") | **On top of a normal OS** like Windows or macOS, as an app | Oracle VirtualBox, VMware Workstation | **Desktops**: testing, learning, running a second OS |

**Memory tip:** Type **1** = **1st** thing on the hardware. Type **2** = **2nd**, on top of an OS.

## Why use virtual machines?

| Purpose | Example |
|---|---|
| **Sandbox** | An isolated place to run something risky — like a suspicious file or untrusted software — without endangering the host. If it breaks, delete the VM. |
| **Test development** | Test software or updates on several operating systems without needing a computer for each. **Snapshots** save a VM's state so you can roll back instantly after a test. |
| **Application virtualization: legacy software/OS** | Keep an old program running that only works on an old OS (e.g. Windows XP) — inside a VM, without keeping old hardware around. |
| **Application virtualization: cross-platform** | Run software made for another OS, e.g. a Windows-only app on a Mac. |

## Requirements

| Requirement | What to plan for |
|---|---|
| **Hardware resources** | The CPU must support virtualization, **enabled in BIOS/UEFI** (Intel VT-x / AMD-V). The host needs **enough RAM and CPU cores** for itself **plus every VM** running at the same time. |
| **Storage** | Each VM's hard drive is stored as one or more **files** on the host (a virtual disk). Plan enough disk space for all of them, plus snapshots. |
| **Network** | VMs connect through a **virtual switch**. Common modes: **bridged** (the VM appears on the real network like any other computer), **NAT** (the VM shares the host's IP address), and **host-only/internal** (the VM can talk only to the host or other VMs). |
| **Security** | Each VM is a full computer: it needs **updates, antivirus, and strong passwords** just like a physical one. Keep the hypervisor patched too — a flaw could let malware **escape** from a VM to the host ("VM escape"). |

## Desktop virtualization: VDI

With **VDI** (virtual desktop infrastructure), users' desktops run as VMs on **central servers** in a data center or cloud. Users connect from any device — even a simple **thin client** — and see their own desktop. IT manages, updates, and backs up all desktops in one place, and data never has to be stored on the user's device.

## Containers

A **container** packages an **application with everything it needs** (libraries, settings) to run the same way anywhere. Docker is a well-known example.

| | **Virtual machine** | **Container** |
|---|---|---|
| Includes | A **full operating system** | Just the **app and its dependencies** — it **shares the host's OS kernel** |
| Size and startup | Gigabytes; starts in minutes | Much smaller; starts in seconds |
| Isolation | Stronger | Lighter |

## Key takeaways
- Type 1 hypervisor = bare metal (servers). Type 2 = runs on a host OS (desktops).
- VMs are for sandboxing, testing (with snapshots), legacy software, and cross-platform apps.
- Enable VT-x/AMD-V, and give the host enough RAM, CPU, and disk for all VMs. Patch VMs like real computers.
- VDI runs users' desktops on central servers. Containers package an app and share the host's OS kernel.
