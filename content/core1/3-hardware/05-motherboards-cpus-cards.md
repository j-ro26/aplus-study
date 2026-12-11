---
id: core1-3-05
title: Motherboards, CPUs, and Add-on Cards
objective: "3.5"
order: 5
---

The **motherboard** connects everything in a computer. The **CPU** (central processing unit) does the processing. Together they decide what other parts you can use, so compatibility matters a lot when building or upgrading.

## Motherboard form factors

| Form factor | Size | Notes |
|---|---|---|
| **ATX** | 12 × 9.6 inches | Standard full-size desktop board; the most expansion slots |
| **microATX** | Up to 9.6 × 9.6 inches | Smaller, fewer slots. Usually fits in an ATX case too. |
| **ITX** (Mini-ITX) | 6.7 × 6.7 inches | Very small, for compact PCs. Often just one expansion slot. |

The **case** and the board must match: an ATX board won't fit in a Mini-ITX case.

## Motherboard connectors

| Connector | Used for |
|---|---|
| **PCIe** (PCI Express) | Modern expansion slots. Sizes **x1, x4, x8, x16** = number of data **lanes**. Graphics cards use **x16**. A smaller card fits in a larger slot (an x1 card works in an x16 slot). |
| **PCI** | **Older**, slower expansion slot, replaced by PCIe. Found on older boards. |
| **Power connectors** | **24-pin** main power, **4- or 8-pin** CPU power near the CPU socket. Graphics cards get **6- or 8-pin PCIe power** from the power supply. |
| **SATA** | Small ports for drive data cables. |
| **eSATA** | External SATA port, on the back panel of some boards. |
| **M.2** | Slot for M.2 SSDs (and sometimes Wi-Fi cards). |
| **Headers** | Groups of pins for case connections: **front panel** (power button, reset, lights), front **USB**, **audio**, and **fan** headers. |

## CPU compatibility

A CPU only fits a motherboard with the matching **socket**:

| Maker | Socket design |
|---|---|
| **Intel** | **LGA** (land grid array): the **pins are in the socket**; the CPU has flat contacts. |
| **AMD** | Older **AM4** boards use **PGA** (pin grid array): the **pins are on the CPU**. Newer **AM5** boards use **LGA**. |

Even with the right socket, check the motherboard's **CPU support list** — a newer CPU may need a **BIOS update** first.

**Multisocket** motherboards hold **two or more CPUs**. They're used in servers that need lots of processing power.

## CPU architecture

| Architecture | Notes |
|---|---|
| **x86** | The traditional Intel/AMD design, **32-bit**. A 32-bit OS can use only about **4 GB of RAM**. |
| **x64** | **64-bit** version of x86. Can use far more RAM and runs most 32-bit programs too. Most PCs today. |
| **ARM** | A **RISC** design (simpler instructions) that is very **power-efficient**. Used in phones, tablets, Apple-silicon Macs, and some Windows laptops. Software must be made for ARM or run through **emulation**. |

**Core configurations:** modern CPUs have **multiple cores** (independent processors on one chip). Many cores can also run **two threads at once** (Intel calls it **Hyper-Threading**; AMD calls it **SMT**), so an 8-core CPU may show 16 threads.

## BIOS/UEFI settings

**BIOS** (older) and **UEFI** (modern) are the **firmware** that starts the computer before the OS loads. You open its setup screen with a key at startup (often Del, F2, or F10 — check the manual).

| Setting | What it does |
|---|---|
| **Boot options** | The **boot order** (which drive starts first), and whether booting from USB or the network is allowed |
| **USB permissions** | Enable or disable USB ports — e.g. to stop people booting from or copying to flash drives |
| **TPM security features** | Turn the TPM chip on (see Encryption below) |
| **Secure Boot** | Only lets the computer start **trusted, digitally signed** boot loaders — blocks some malware (rootkits) that loads before the OS |
| **Boot password** | Required to **start** the computer at all |
| **BIOS password** (supervisor/setup password) | Required to **change firmware settings** |
| **Fan considerations** | Fan speed curves: quieter vs. cooler |
| **Temperature monitoring** | Shows CPU and system temperatures; can warn or shut down if too hot |

### Virtualization support

To run **virtual machines** (covered in Domain 4), the CPU's virtualization feature must be **enabled in BIOS/UEFI**. Intel calls it **VT-x**; AMD calls it **AMD-V** (sometimes "SVM"). If a hypervisor says virtualization isn't available, check this setting first.

### Encryption: TPM and HSM

- **TPM** (Trusted Platform Module): a security chip on the motherboard (or built into the CPU) that **securely stores encryption keys**. **BitLocker** drive encryption uses it. **Windows 11 requires TPM 2.0.**
- **HSM** (hardware security module): a separate, dedicated device — often a plug-in card or network appliance — that creates and protects **many keys for servers and organizations**. Think: TPM protects one computer; an HSM serves a whole organization's systems.

## Expansion cards

| Card | Adds |
|---|---|
| **Video card** (graphics card, GPU) | Better graphics for gaming, design, video editing, and AI work. Usually PCIe x16 and needs extra power connectors. |
| **Sound card** | Better audio quality or more audio inputs/outputs than the motherboard's built-in sound |
| **Capture card** | **Records or streams video** from an outside source, like a camera or game console |
| **Network interface card (NIC)** | A network port (or a faster one, e.g. 10 Gbps), or Wi-Fi |

## Cooling

| Part | Job |
|---|---|
| **Fans** | Move air through the case and over heat sinks |
| **Heat sink** | Metal fins that draw heat away from the CPU or other chips |
| **Thermal paste / thermal pads** | Fill tiny air gaps between the chip and the heat sink so heat transfers well. Use a **small amount** of paste; replace it whenever the cooler is removed. Pads are used on parts like memory chips. |
| **Liquid cooling** | A pump moves liquid from a block on the CPU to a **radiator** with fans. Handles more heat and can be quieter. All-in-one (AIO) kits come sealed and pre-filled. |

## Key takeaways
- ATX (largest) → microATX → ITX (smallest). PCIe x16 for graphics; PCI is legacy.
- Intel = LGA (pins in socket). AMD AM4 = PGA (pins on CPU); AM5 = LGA. Check the CPU support list.
- x64 = 64-bit PCs; ARM = power-efficient RISC (phones, Apple silicon).
- Secure Boot blocks unsigned boot loaders. Boot password = to start; BIOS password = to change settings.
- Enable VT-x / AMD-V for VMs. TPM stores keys for one computer (BitLocker, Windows 11); HSM manages keys for many.
