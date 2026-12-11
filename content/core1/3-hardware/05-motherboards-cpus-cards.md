---
id: core1-3-05
title: Motherboards, CPUs, and Add-on Cards
objective: "3.5"
order: 5
---

The **motherboard** connects everything in a computer. The **CPU** (central processing unit) does the processing. Together they decide what other parts you can use — which RAM, how many drives, which graphics card — so compatibility matters a lot when building or upgrading. This lesson also covers the **firmware settings** (BIOS/UEFI) that control how the computer starts, and the **cooling** that keeps it all running.

## How the motherboard ties things together

The motherboard is a large circuit board whose copper **traces** carry data and power between parts. Key pieces:
- The **CPU socket**, where the processor sits.
- **RAM slots**, wired directly to the CPU's memory controller.
- The **chipset**, a chip that connects the CPU to slower parts: SATA ports, USB, extra PCIe slots, and networking. The chipset model largely decides a board's features (how many USB ports, whether overclocking is allowed).
- **Expansion slots** (PCIe) and **storage connectors** (SATA, M.2).
- The **firmware chip** that holds the BIOS/UEFI, and a coin-cell **CMOS battery** that keeps the clock and settings when the PC is unplugged.
- The **rear I/O panel**: USB, video outputs (for the CPU's built-in graphics), network, and audio ports.

## Motherboard form factors

The **form factor** sets the board's size, mounting-hole positions, and where the rear I/O panel goes, so it fits in a matching case.

| Form factor | Size | Notes |
|---|---|---|
| **ATX** | 12 × 9.6 inches | Standard full-size desktop board; the most expansion slots (up to 7) |
| **microATX** | Up to 9.6 × 9.6 inches | Smaller, fewer slots (up to 4). Usually fits in an ATX case too, because the mounting holes line up. |
| **ITX** (Mini-ITX) | 6.7 × 6.7 inches | Very small, for compact PCs and home theater PCs. Usually just **one** expansion slot and two RAM slots. |

The **case** and the board must match: an ATX board won't fit in a Mini-ITX case. Smaller cases also limit graphics card length and cooler height — check clearances.

## Motherboard connectors

| Connector | Used for |
|---|---|
| **PCIe** (PCI Express) | Modern expansion slots. Sizes **x1, x4, x8, x16** = number of data **lanes**. Graphics cards use **x16**. A smaller card fits in a larger slot (an x1 card works in an x16 slot). Each PCIe **generation** (3.0, 4.0, 5.0) roughly **doubles** the speed per lane, and generations are backward compatible. |
| **PCI** | **Older**, slower, parallel expansion slot, replaced by PCIe. Found on older boards; PCI and PCIe cards aren't interchangeable. |
| **Power connectors** | **24-pin** (20+4) main power, **4- or 8-pin** CPU power (labeled ATX12V or EPS) near the CPU socket. Graphics cards get **6- or 8-pin PCIe power** (or the newer 12V-2x6 connector) from the power supply. |
| **SATA** | Small L-shaped ports for drive data cables. |
| **eSATA** | External SATA port, on the back panel of some (mostly older) boards. |
| **M.2** | Slot for M.2 SSDs (and sometimes Wi-Fi cards). |
| **Headers** | Groups of pins for case connections: **front panel** (power button, reset, power and drive lights), front **USB** (USB 2.0, USB 3, and USB-C headers), front **audio**, **fan** headers, and RGB lighting. The motherboard manual shows which pin is which. |

> **On the job:** A new build powers on, but the case's front USB-C port doesn't work. The case's USB-C cable was never connected to the motherboard's **USB-C header** — or the board doesn't have one. Check the manual for the header's location.

## The CPU

### How a CPU works

The CPU follows a program's **instructions**, one tiny step at a time: fetch an instruction, decode it, execute it, store the result — billions of times per second.

- **Clock speed** (in **GHz**) is how many cycles per second the CPU runs. 4 GHz = 4 billion cycles per second. Modern CPUs **boost** higher when cool and busy, and slow down when idle to save power.
- **Cores** are independent processors on one chip. More cores help when doing **many things at once** — video rendering, virtual machines, many open programs. Many cores can also run **two threads at once** (Intel calls it **Hyper-Threading**; AMD calls it **SMT**), so an 8-core CPU may show 16 threads.
- **Cache** is a small amount of very fast memory **inside** the CPU (levels L1, L2, L3) that holds data the CPU is about to need, so it doesn't have to wait for RAM.
- Many CPUs include **integrated graphics** (a GPU built in), so the PC can display video without a separate graphics card.

**Core configurations:** some modern CPUs mix **performance cores** (fast, for demanding work) with **efficiency cores** (smaller, low-power, for background tasks) — Intel calls them P-cores and E-cores. Phones and Apple-silicon Macs use the same idea.

### CPU compatibility

A CPU only fits a motherboard with the matching **socket**:

| Maker | Socket design |
|---|---|
| **Intel** | **LGA** (land grid array): the **pins are in the socket**; the CPU has flat contacts. Be careful not to bend the socket pins. |
| **AMD** | Older **AM4** boards use **PGA** (pin grid array): the **pins are on the CPU**. Newer **AM5** boards use **LGA**. |

Even with the right socket, check the motherboard's **CPU support list** — a newer CPU may need a **BIOS update** first. The board's **chipset** and **power delivery** must also support the CPU.

**Multisocket** motherboards hold **two or more CPUs**. They're used in servers that need lots of processing power and memory (each CPU has its own RAM slots).

### Installing a CPU

1. Power off, unplug, use **ESD protection**.
2. Open the socket's **retention lever** (and load plate on LGA sockets).
3. Line up the CPU's **triangle marker** with the marker on the socket — it only fits one way. **Lower it straight down**; never force it.
4. Close the lever.
5. Apply a **small** amount of **thermal paste** (about pea-sized) if the cooler doesn't have it pre-applied, and mount the cooler evenly.
6. Connect the cooler's fan to the **CPU_FAN** header, and the **CPU power** cable.

> **On the job:** A customer's old PC upgrade went wrong: the new CPU fits the socket, but the PC shows nothing on screen. The motherboard was made before that CPU was released. Install the **old CPU**, **update the BIOS**, then install the new CPU. (Some boards have a "BIOS flashback" button that updates without a CPU installed.)

## CPU architecture

| Architecture | Notes |
|---|---|
| **x86** | The traditional Intel/AMD instruction set, **32-bit**. A 32-bit OS can use only about **4 GB of RAM**. |
| **x64** | **64-bit** version of x86 (also called x86-64 or AMD64). Can use far more RAM and runs most 32-bit programs too. Most PCs today. |
| **ARM** | A **RISC** design (reduced instruction set computer — simpler instructions) that is very **power-efficient**, giving long battery life and little heat. Used in phones, tablets, **Apple-silicon Macs**, and some **Windows laptops**. Software must be made for ARM or run through **emulation**, which can be slower; some older drivers and apps won't work. |

**Why it matters:** software is compiled for an architecture. A 64-bit program won't run on a 32-bit OS, and a printer driver made for x64 Windows may not exist for ARM Windows — check before buying.

## BIOS/UEFI settings

**BIOS** (Basic Input/Output System, older) and **UEFI** (Unified Extensible Firmware Interface, modern) are the **firmware** that tests the hardware (the **POST**, power-on self-test) and starts the operating system. You open the setup screen with a key at startup (often **Del, F2, or F10** — check the manual), or from Windows: **Settings → System → Recovery → Advanced startup → UEFI Firmware Settings**.

### BIOS vs. UEFI

| | Legacy BIOS | UEFI |
|---|---|---|
| Boot drives | Uses **MBR** partitioning — boot drives up to 2 TB | Uses **GPT** — boot drives far larger than 2 TB |
| Security | No Secure Boot | Supports **Secure Boot** |
| Interface | Text, keyboard only | Often graphical, with mouse support |
| Today | Legacy; available on some boards as **CSM** (compatibility support module) | Standard on modern PCs; **required by Windows 11** (with Secure Boot capability) |

### Settings to know

| Setting | What it does |
|---|---|
| **Boot options** | The **boot order** (which drive starts first), and whether booting from USB or the network (**PXE**) is allowed. Change the order to boot from a USB installer. |
| **USB permissions** | Enable or disable USB ports — e.g. to stop people booting from or copying to flash drives |
| **TPM security features** | Turn the TPM chip on (see Encryption below). Often labeled **Intel PTT** or **AMD fTPM** when built into the CPU. |
| **Secure Boot** | Only lets the computer start **trusted, digitally signed** boot loaders — blocks some malware (**rootkits** and **bootkits**) that loads before the OS |
| **Boot password** | Required to **start** the computer at all |
| **BIOS password** (supervisor/setup password) | Required to **change firmware settings** — stops users from turning off security settings or changing the boot order |
| **Fan considerations** | Fan speed curves: quieter vs. cooler. Make sure fans are connected to the right headers. |
| **Temperature monitoring** | Shows CPU and system temperatures; can warn or shut down if too hot |

**Resetting settings:** if the firmware is misconfigured (or a BIOS password is forgotten on a desktop), settings can usually be reset with a **Clear CMOS** jumper or button, or by removing the CMOS battery for a few minutes — check the manual. **Firmware updates** ("flashing the BIOS") add CPU support and fix bugs; never let the power fail during an update.

### Virtualization support

To run **virtual machines** (covered in Domain 4), the CPU's virtualization feature must be **enabled in BIOS/UEFI**. Intel calls it **VT-x**; AMD calls it **AMD-V** (sometimes "SVM"). If a hypervisor says virtualization isn't available, check this setting first.

### Encryption: TPM and HSM

- **TPM** (Trusted Platform Module): a security chip on the motherboard (or built into the CPU) that **securely stores encryption keys** and checks that the startup process hasn't been tampered with. **BitLocker** drive encryption uses it: the drive unlocks automatically only on that computer, with its startup unchanged. **Windows 11 requires TPM 2.0.**
- **HSM** (hardware security module): a separate, dedicated device — often a plug-in card, network appliance, or cloud service — that creates and protects **many keys for servers and organizations** (for example, a website's certificate keys or a bank's payment keys). Think: TPM protects one computer; an HSM serves a whole organization's systems.

## Expansion cards

| Card | Adds |
|---|---|
| **Video card** (graphics card, GPU) | Better graphics for gaming, design, video editing, and AI work. Usually PCIe x16. Powerful cards need **extra power connectors**, a big enough **power supply**, and **space** in the case. Connect monitors to the **card's** ports, not the motherboard's. |
| **Sound card** | Better audio quality or more audio inputs/outputs than the motherboard's built-in sound — for music production, for example |
| **Capture card** | **Records or streams video** from an outside source, like a camera or game console (often over HDMI) |
| **Network interface card (NIC)** | A network port (or a faster one, e.g. 10 Gbps), extra ports, fiber, or Wi-Fi |

**Installing a card:** power off and unplug, use ESD protection, remove the slot cover, press the card firmly into the slot, secure it with a screw, connect any power cables, then install the **driver**. If a new card isn't detected, reseat it and check that any needed power cables are connected.

> **On the job:** A user installed a graphics card but plugged their monitor into the motherboard's HDMI port, and games still run poorly. Move the cable to the **graphics card's** output — the motherboard port uses the CPU's integrated graphics.

## Cooling

The CPU and GPU turn almost all the power they use into **heat**. If it isn't removed, they **throttle** (slow themselves down) to protect themselves, and eventually shut down.

| Part | Job |
|---|---|
| **Fans** | Move air through the case and over heat sinks. Good airflow usually means **front/bottom fans pull cool air in** and **rear/top fans push hot air out**. |
| **Heat sink** | Metal (aluminum or copper) fins that draw heat away from the CPU or other chips, often with **heat pipes**, and give it a large surface for air to cool |
| **Thermal paste / thermal pads** | Fill the tiny air gaps between the chip and the heat sink so heat transfers well (air is a poor conductor). Use a **small amount** of paste; too much can make a mess. **Replace it whenever the cooler is removed.** Pads are used on parts like memory chips and voltage regulators. |
| **Liquid cooling** | A pump moves liquid from a block on the CPU to a **radiator** with fans. Handles more heat and can be quieter. **All-in-one (AIO)** kits come sealed and pre-filled; custom loops are built by enthusiasts. Risks: pump failure and, rarely, leaks. |

**Maintenance:** dust clogs heat sinks and filters, raising temperatures. Clean them with **compressed air** (hold fans still so they don't overspin).

## Exam tips and traps

- **ATX (largest) → microATX → ITX (smallest).**
- **PCIe x16** = graphics cards. A smaller card fits a larger PCIe slot. **PCI** is legacy.
- **Intel = LGA** (pins in the socket). **AMD AM4 = PGA** (pins on the CPU); **AM5 = LGA**. New CPU, old board, no display → **BIOS update** needed.
- **x86 = 32-bit** (about 4 GB RAM max). **x64 = 64-bit.** **ARM** = power-efficient RISC; software may need emulation.
- **Secure Boot** blocks unsigned boot loaders. **Boot password** = to start the PC; **BIOS/supervisor password** = to change settings.
- **VMs won't start** → enable **VT-x / AMD-V** in UEFI.
- **TPM** = keys for **one computer** (BitLocker, Windows 11). **HSM** = keys for **many** systems.
- **Capture card** = record/stream from an outside source. **Removed the cooler** → new thermal paste.

## Key takeaways
- The motherboard's chipset, slots, and connectors decide what a PC can use. ATX > microATX > ITX; the case must match.
- PCIe lanes (x1–x16) and generations set expansion speed. Power: 24-pin main, 4/8-pin CPU, 6/8-pin PCIe for graphics. Headers connect case buttons, USB, audio, and fans.
- CPUs: clock speed (GHz), cores and threads, cache, integrated graphics. Intel = LGA; AMD AM4 = PGA, AM5 = LGA. Check the CPU support list and update the BIOS if needed.
- x86 (32-bit), x64 (64-bit), ARM (efficient RISC).
- UEFI replaced BIOS (GPT, Secure Boot). Know boot order, USB permissions, TPM, Secure Boot, boot vs. BIOS passwords, fans, and temperatures. Enable VT-x/AMD-V for VMs.
- TPM stores keys for one computer (BitLocker, Windows 11); HSM manages keys for many.
- Expansion cards: video, sound, capture, NIC. Cooling: fans, heat sinks, thermal paste (replace when the cooler is removed), liquid.
