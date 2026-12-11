---
id: core1-3-03
title: RAM Characteristics
objective: "3.3"
order: 3
---

**RAM** (random access memory) is the computer's short-term working space. Programs and files you have open sit in RAM because it's far faster than a drive. RAM is **volatile**: everything in it is lost when the power goes off.

## Form factors: DIMM vs. SODIMM

| Form factor | Used in | Size |
|---|---|---|
| **DIMM** (dual in-line memory module) | **Desktops** and servers | Full-size stick |
| **SODIMM** (small outline DIMM) | **Laptops**, mini PCs, some all-in-ones | About half the length |

**Note:** many thin laptops have RAM **soldered** to the motherboard, so it can't be upgraded at all. Check before promising an upgrade.

## DDR generations

Modern RAM is **DDR SDRAM** (double data rate). Each generation is faster and uses less power, but they are **not interchangeable**: the **notch** (key) in the edge connector is in a different spot on each generation, so a stick physically won't fit in the wrong slot. The motherboard decides which generation you can use.

| Generation | DIMM pins | SODIMM pins | Standard voltage |
|---|---|---|---|
| **DDR3** | 240 | 204 | 1.5 V |
| **DDR4** | 288 | 260 | 1.2 V |
| **DDR5** | 288 | 262 | 1.1 V |

DDR4 and DDR5 DIMMs both have 288 pins, but their notches are in different places — they still won't fit each other's slots.

## ECC vs. non-ECC

- **ECC** (error-correcting code) RAM can **detect and fix** small memory errors (a single flipped bit) as they happen. It's used in **servers** and workstations, where a crash or corrupted data is costly. The **motherboard and CPU must support ECC**.
- **Non-ECC** RAM is the normal, cheaper RAM in most desktops and laptops.

**Watch out:** DDR5 chips include **on-die ECC**, which fixes some errors inside each memory chip. That is **not** the same as true ECC RAM, which protects data on its way between the RAM and the CPU. A DDR5 stick is only "ECC RAM" if it's sold as an ECC module.

## Channel configurations

A **memory channel** is a separate path between the RAM and the CPU's memory controller. More channels working at once = more memory bandwidth.

| Configuration | Typical use |
|---|---|
| **Single-channel** | One stick, or sticks placed so they share one channel |
| **Dual-channel** | Most desktops and laptops — usually **2 matching sticks** |
| **Triple- / quad-channel and more** | High-end workstations and servers |

To get dual-channel, install **matching sticks** (same size and speed — ideally a kit) in the slots the **motherboard manual** says to use. Those slots are often **color-coded**. Two 8 GB sticks in dual-channel are usually faster than one 16 GB stick in single-channel.

## Key takeaways
- DIMM = desktop, SODIMM = laptop. Some laptops have soldered RAM.
- DDR3, DDR4, and DDR5 are keyed differently and aren't interchangeable — the motherboard decides.
- ECC RAM detects and corrects errors; used in servers; needs motherboard and CPU support. DDR5 on-die ECC isn't the same thing.
- For dual-channel, install matching sticks in the slots the manual shows.
