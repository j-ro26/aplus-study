---
id: core1-3-06
title: Power Supplies
objective: "3.6"
order: 6
---

The **power supply unit (PSU)** takes **AC** (alternating current) power from the wall and converts it into the low-voltage **DC** (direct current) power that computer parts use. Every other part depends on it. A weak or poor-quality PSU causes random shutdowns, crashes under load, and can even damage other parts — so choosing and installing the right one matters.

> **Safety:** never open a power supply. Its **capacitors** can hold a dangerous charge even when unplugged. A failed PSU is **replaced**, not repaired.

## How a power supply works

**AC vs. DC:** wall power is **AC** — its direction flips back and forth (60 times per second in North America, 50 in most other countries). Computer chips need **DC** — a steady flow in one direction, at **low, exact voltages**.

Inside, a modern PSU:
1. **Filters** the incoming AC and **rectifies** it (converts it to DC).
2. Uses fast switching circuits and a small **transformer** to step the voltage **down**. (This is why they're called **switching** or switch-mode power supplies — and why they're much smaller than old-style transformers.)
3. **Regulates** the outputs so they stay steady at 12 V, 5 V, and 3.3 V, even as the computer's power use jumps up and down.
4. A **fan** cools it, since some energy is always lost as heat.

A PSU also has **protection circuits** that shut it down on overloads, short circuits, overheating, or wrong voltages — that's why an overloaded PC **suddenly switches off** rather than catching fire.

## Input voltage

Wall power differs by country:
- **110–120 VAC** — North America and some other countries.
- **220–240 VAC** — most of Europe, Asia, Africa, and Australia.

Most modern PSUs are **auto-switching** (also called auto-ranging or universal input) and accept either range automatically. Some older or cheaper PSUs have a **manual voltage switch** on the back.
- Set to **115 V** and plugged into **230 V**: the PSU gets **double** the voltage and can be **destroyed** (often with a pop and smoke).
- Set to **230 V** and plugged into **115 V**: the PC usually **won't start** or runs unstably — but isn't usually damaged.

Check any manual switch before powering on — especially with computers moved from another country. Laptop power bricks are almost always auto-switching (look for "100–240V" on the label), so travelers need only a **plug adapter**, not a voltage converter.

## Output voltages

The PSU produces three main DC voltages (called **rails**):

| Voltage | Powers |
|---|---|
| **12 V** | The power-hungry parts: **CPU**, **graphics card**, drive motors, fans. Modern PCs draw most of their power from the 12 V rail. |
| **5 V** | USB ports, some drive electronics, older components |
| **3.3 V** | Some motherboard chips and **M.2** devices (M.2 slots run on 3.3 V) |

The wire colors follow a standard: **yellow = 12 V**, **red = 5 V**, **orange = 3.3 V**, **black = ground**. A technician can check them with a **multimeter** or a **PSU tester**.

## Connectors

| Connector | Powers |
|---|---|
| **20+4 pin motherboard (ATX main power)** | Modern motherboards use a **24-pin** main power connector. Older boards used **20 pins**, so the connector's extra 4 pins **detach** to fit either. |
| **4/8-pin CPU power** (ATX12V / EPS12V) | The CPU's voltage regulators. Often labeled "CPU." High-end boards may need two. |
| **6/8-pin PCIe power** | Graphics cards (6-pin is rated for up to 75 W, 8-pin up to 150 W, on top of the 75 W from the slot). Newer high-power cards use a **12V-2x6** connector (the update of 12VHPWR) delivering up to 600 W through one cable. |
| **SATA power** | Drives (15-pin, flat, L-shaped) |
| **Molex** | Older drives, fans, and accessories (4-pin) |

**Don't mix modular cables between PSU brands or models.** Cables that fit the same plug can have their pins wired in a different order, which can destroy drives and other parts.

## Choosing a power supply

### Wattage rating

The wattage rating is the **most** power the PSU can deliver **continuously**. The PC only draws what it needs at any moment — a 1,000 W PSU doesn't use 1,000 W.

**How to size it:**
1. Add up the maximum power of the parts. The **CPU** and **graphics card** use the most (a high-end graphics card can draw 300 W or more by itself); drives, fans, and RAM use much less.
2. Add **headroom** — often about 20–30% extra — so the PSU isn't running at its limit, and there's room for upgrades.
3. Check the graphics card maker's **recommended PSU wattage**, or use a PSU calculator.

**Example:** CPU 125 W + graphics card 285 W + everything else about 75 W = about **485 W**. With headroom, choose a quality **650 W** PSU.

> **On the job:** A user installs a powerful new graphics card, and the PC now shuts off suddenly during games, though temperatures are normal. Their old PSU is 450 W — not enough for the new card under load. Replace it with a PSU that meets the card's recommended wattage.

### Energy efficiency

**Efficiency** is how much of the wall power becomes useful DC power; the rest becomes **heat**. If a PC needs 400 W of DC power and the PSU is 80% efficient, it pulls **500 W** from the wall and turns 100 W into heat.

The **80 PLUS** program certifies PSUs that are at least **80% efficient** at typical loads. Higher tiers are more efficient: **Bronze, Silver, Gold, Platinum, Titanium** (roughly 85% up to about 94% at half load, for 115 V models). More efficient = **less heat**, **quieter** fans, and **lower electricity bills** — which adds up in offices and servers that run all day.

### Modular power supply

| Type | Cables |
|---|---|
| **Non-modular** | All cables **permanently attached** — cheapest, but unused cables clutter the case |
| **Semi-modular** | The essential cables (24-pin, CPU) are fixed; the rest **detach** |
| **Fully modular** | **Every** cable detaches |

Fewer cables means **better airflow**, a tidier build, and easier installation.

### Redundant power supply

**Two (or more) PSUs** in one system, sharing the load. If one fails, the other keeps it running, and the failed one can usually be **swapped while the system runs** (**hot-swap**). Used in **servers** and network equipment where downtime is costly. For best protection, connect each PSU to a **different power circuit** or UPS, so one tripped breaker doesn't take down both.

### Form factor

PSUs also come in sizes that must fit the case: **ATX** (standard desktop) and smaller **SFX** for compact cases. Servers use their own slide-in PSUs.

## Installing and testing a PSU

1. **Turn off** the PSU's switch and **unplug** it. Disconnect all its cables from the parts, noting where they went.
2. Remove the **screws** on the back of the case and lift the PSU out.
3. Install the new PSU with its **fan facing a vent** (usually down, if the case has a bottom filter), and screw it in.
4. Connect the **24-pin**, **CPU**, **PCIe**, and **drive** power cables. Make sure every connector clicks in fully.
5. Check any **voltage switch**, then power on.

**Signs of a failing PSU:** the PC won't power on at all (no fans, no lights), random restarts or shutdowns (especially under load), a burning smell, or loud fan or **whining/buzzing** noises. Test with a **PSU tester** or multimeter, or swap in a known-good PSU.

## Exam tips and traps

- **Input:** 110–120 VAC (North America) vs. 220–240 VAC (most of the world). Most PSUs auto-switch; a **manual switch set to 115 V on 230 V power can destroy the PSU**.
- **Outputs:** **12 V** = CPU, GPU, motors. **5 V** = USB. **3.3 V** = some chips and M.2.
- **20+4 pin** connector fits both 20-pin and 24-pin boards.
- **Shuts off under load after a GPU upgrade, temps normal** → PSU wattage too low.
- **80 PLUS** = at least 80% efficient; higher tiers (Bronze → Titanium) waste less as heat.
- **Modular** = detachable cables (better airflow). **Redundant** = two PSUs, hot-swappable, for servers.
- **Never open a PSU** — replace it.

## Key takeaways
- PSUs convert wall AC to regulated DC, with protection circuits that shut down on faults. Never open one.
- Input: 110–120 VAC or 220–240 VAC; most are auto-switching — check any manual switch.
- Outputs: 12 V (CPU, GPU, motors — most of the load), 5 V (USB), 3.3 V (some chips and M.2).
- Connectors: 20+4 pin main, 4/8-pin CPU, 6/8-pin PCIe (or 12V-2x6), SATA, Molex. Don't mix modular cables between PSUs.
- Size wattage from the CPU and GPU, plus 20–30% headroom. 80 PLUS tiers = efficiency.
- Modular = detachable cables. Redundant = two hot-swappable PSUs for servers.
