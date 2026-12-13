---
id: core1-3-03
title: RAM Characteristics
objective: "3.3"
order: 3
---

**RAM** (random access memory) is the computer's short-term working space. Adding RAM is one of the most common upgrades a technician does, and buying the wrong kind is one of the most common mistakes. This lesson covers how RAM works, the form factors and generations, ECC, and how channels affect performance.

## How RAM works

The CPU works on data far faster than any drive can deliver it. So when you open a program or file, it's **copied from the drive into RAM**, and the CPU works with it there. Getting a piece of data from RAM is roughly **hundreds of times faster** than getting it from even a fast SSD.

RAM is **volatile**: everything in it is lost when the power goes off. That's why unsaved work disappears in a power cut, and why files must be saved to a drive.

### What happens when RAM runs out

When RAM is full, Windows moves data that hasn't been used recently out to a **page file** on the drive (this is called **virtual memory** or **paging**). That keeps programs running, but the drive is far slower than RAM, so the computer slows down — especially with a hard drive.

**Signs of too little RAM:** the PC is fine with one or two programs but crawls with many browser tabs open; **Task Manager → Performance → Memory** shows usage near 100%; the drive is constantly busy.

> **On the job:** An office PC with 8 GB of RAM freezes every afternoon. Task Manager shows memory at 95% with dozens of browser tabs, email, and spreadsheets open. Upgrading to 16 GB (two matching 8 GB sticks) fixes it — and adding a second stick also enables dual-channel.

## Form factors: DIMM vs. SODIMM

| Form factor | Used in | Size |
|---|---|---|
| **DIMM** (dual in-line memory module) | **Desktops** and servers | Full-size stick, about 13 cm (5.25 in) long |
| **SODIMM** (small outline DIMM) | **Laptops**, mini PCs, some all-in-ones and small printers | About half the length |

**Note:** many thin laptops have RAM **soldered** to the motherboard, so it can't be upgraded at all. Some newer laptops use **CAMM2** modules, which lie flat and screw down. Check the manual before promising an upgrade.

## DDR generations

Modern RAM is **DDR SDRAM** (double data rate synchronous dynamic RAM). "Double data rate" means it transfers data **twice per clock cycle**.

Each generation is faster and uses less power, but they are **not interchangeable**: the **notch** (key) in the edge connector is in a different spot on each generation, so a stick physically won't fit in the wrong slot. The **motherboard (and CPU) decides** which generation you can use.

| Generation | DIMM pins | SODIMM pins | Standard voltage | Typical speeds |
|---|---|---|---|---|
| **DDR3** | 240 | 204 | 1.5 V | 800–2133 MT/s |
| **DDR4** | 288 | 260 | 1.2 V | 2133–3200 MT/s |
| **DDR5** | 288 | 262 | 1.1 V | 4800 MT/s and up |

DDR4 and DDR5 DIMMs both have 288 pins, but their notches are in different places — they still won't fit each other's slots. DDR5 also moved **power management onto the module itself**, and splits each stick into **two independent 32-bit subchannels** for efficiency.

### Speed and timings

- **Speed** is shown in **MT/s** (megatransfers per second), e.g. DDR4-3200 or DDR5-6000. It's often written as "MHz," though technically it's transfers per second.
- **Latency (CAS latency, "CL")** is the delay before data comes back, in clock cycles. **Lower is better** at the same speed (e.g. CL16 beats CL18).
- **XMP** (Intel) and **EXPO** (AMD) are profiles stored on performance RAM. RAM runs at a **standard, slower speed by default**; you enable the profile in **BIOS/UEFI** to run it at its advertised speed.
- **Mixing** sticks of different speeds usually works, but **all of them run at the speed of the slowest** — and mismatched sticks can cause instability. Buying a matched **kit** avoids problems.

> **On the job:** A gamer's new DDR5-6000 RAM shows as 4800 MT/s in Task Manager. Nothing is wrong — it's running at the default speed. Enable the **XMP/EXPO** profile in UEFI setup.

## ECC vs. non-ECC

Memory can occasionally have a **bit flip** — a 0 becoming a 1 — caused by electrical noise, faulty chips, or even cosmic rays. In a home PC, that's rare and usually harmless. In a server running a bank's database for years, it could corrupt data or crash the system.

- **ECC** (error-correcting code) RAM stores **extra check bits** with the data, so it can **detect and fix** single-bit errors as they happen (and detect larger ones). It's used in **servers** and workstations, where a crash or corrupted data is costly. The **motherboard and CPU must support ECC**.
- **Non-ECC** RAM is the normal, cheaper RAM in most desktops and laptops.
- Servers often also use **registered (buffered) DIMMs** (RDIMMs), which add a chip that eases the electrical load so a server can hold much more RAM. Regular desktop sticks are **unbuffered** (UDIMMs). The two usually can't be mixed.

**Watch out:** DDR5 chips include **on-die ECC**, which fixes some errors inside each memory chip. That is **not** the same as true ECC RAM, which protects data on its way between the RAM and the CPU. A DDR5 stick is only "ECC RAM" if it's sold as an ECC module.

## Channel configurations

### How channels work

A **memory channel** is a separate path between the RAM and the CPU's **memory controller**. With two channels, the CPU can read from two sticks **at the same time** — like opening a second checkout lane. More channels = more **memory bandwidth**, which especially helps **integrated graphics** (which use system RAM as video memory) and gaming.

| Configuration | Typical use |
|---|---|
| **Single-channel** | One stick, or sticks placed so they share one channel |
| **Dual-channel** | Most desktops and laptops — usually **2 matching sticks** |
| **Triple-, quad-, and more channels** | High-end workstations and servers (8 or 12 channels per CPU on some servers) |

### Getting dual-channel right

- Install **matching sticks** (same size and speed — ideally a kit).
- Use the slots the **motherboard manual** shows. On a four-slot board, two sticks usually go in **A2 and B2** (often the **second and fourth** slots from the CPU), and the slots may be **color-coded**. Putting both sticks in the same channel gives you single-channel.
- Two 8 GB sticks in dual-channel are usually faster than one 16 GB stick in single-channel.
- Check the mode with a utility like CPU-Z, or in UEFI setup.

## Installing RAM

1. Check the motherboard's **supported type, speed, and maximum capacity** (manual or the manufacturer's memory finder).
2. **Power off, unplug**, and use **ESD protection** — RAM is sensitive to static.
3. **Open the slot clips**, line up the **notch** with the key in the slot, and **press straight down firmly** on both ends until the clips snap shut. DIMMs need more force than you might expect; laptop SODIMMs go in at an angle and press down.
4. Power on. The first boot may take longer while the system **trains** the new memory (especially DDR5) — don't panic if the screen stays blank for a minute.
5. Confirm the total in **System Information** or **Task Manager → Performance → Memory**.

**If something's wrong:** no display or **beep codes** at startup often mean RAM isn't seated properly — reseat it. To test for faulty RAM, use **Windows Memory Diagnostic** (`mdsched.exe`) or **MemTest86**. Random crashes and blue screens can be caused by bad RAM.

## Exam tips and traps

- **DIMM = desktop, SODIMM = laptop.** Soldered RAM can't be upgraded.
- **DDR generations aren't interchangeable** — the notch is in a different place. The motherboard decides.
- **Voltages:** DDR3 1.5 V, DDR4 1.2 V, DDR5 1.1 V.
- **Detect and correct memory errors** → ECC (needs motherboard and CPU support). **DDR5 on-die ECC ≠ ECC RAM.**
- **Two sticks, but single-channel** → wrong slots; move them to the slots the manual shows.
- **Mixed speeds** → everything runs at the **slowest** stick's speed.
- **RAM runs slower than advertised** → enable **XMP/EXPO** in UEFI.
- **PC slows down with many programs open; memory near 100%** → add RAM.

## Key takeaways
- RAM is fast, volatile working memory. When it runs out, Windows pages to the drive and slows down.
- DIMM = desktop, SODIMM = laptop. Some laptops have soldered RAM or CAMM2 modules.
- DDR3, DDR4, and DDR5 are keyed differently and aren't interchangeable. Speed is in MT/s; lower CL latency is better; XMP/EXPO unlock advertised speeds.
- ECC RAM detects and corrects errors; used in servers; needs motherboard and CPU support. DDR5 on-die ECC isn't the same thing.
- More channels = more bandwidth. For dual-channel, install matching sticks in the slots the manual shows.
- Install with ESD protection, notch aligned, pressed until the clips snap. Test suspect RAM with Windows Memory Diagnostic or MemTest86.
