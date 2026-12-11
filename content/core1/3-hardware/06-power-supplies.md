---
id: core1-3-06
title: Power Supplies
objective: "3.6"
order: 6
---

The **power supply unit (PSU)** takes **AC** (alternating current) power from the wall and converts it into the low-voltage **DC** (direct current) power that computer parts use. Picking the right one keeps a computer stable — a weak or poor-quality PSU causes random shutdowns and can damage parts.

> **Safety:** never open a power supply. Its capacitors can hold a dangerous charge even when unplugged. A failed PSU is replaced, not repaired.

## Input voltage

Wall power differs by country:
- **110–120 VAC** — North America and some other countries.
- **220–240 VAC** — most of Europe, Asia, Africa, and Australia.

Most modern PSUs are **auto-switching** and accept either range automatically. Some older or cheaper PSUs have a **manual voltage switch** on the back. Setting it to 115 V and plugging into 230 V can **destroy** the PSU — check it before powering on, especially with computers from another country.

## Output voltages

The PSU produces three main DC voltages:

| Voltage | Powers |
|---|---|
| **12 V** | The power-hungry parts: **CPU**, **graphics card**, drive motors, fans |
| **5 V** | USB ports, some drive electronics, older components |
| **3.3 V** | Some motherboard chips and **M.2** devices (M.2 slots run on 3.3 V) |

## Connectors

- **20+4 pin motherboard connector:** modern motherboards use a **24-pin** main power connector. Older boards used **20 pins**, so the connector's extra 4 pins **detach** to fit either.
- Other PSU connectors: **4/8-pin CPU** power, **6/8-pin PCIe** for graphics cards, **SATA power** for drives, and **Molex** for older devices.

## Choosing a power supply

| Feature | What it means |
|---|---|
| **Wattage rating** | The most power the PSU can deliver. Add up what the parts need (the CPU and graphics card use the most) and choose a PSU with **extra headroom** — don't run it at its limit. Graphics card makers often list a recommended PSU wattage. |
| **Energy efficiency** | How much wall power becomes useful DC power instead of heat. The **80 PLUS** program certifies PSUs that are at least **80% efficient**; higher tiers (Bronze, Silver, Gold, Platinum, Titanium) are more efficient. More efficient = less heat and lower electricity bills. |
| **Modular power supply** | Cables **detach**, so you only plug in the ones you need. Less clutter = better airflow and easier building. (**Semi-modular** = the main cables are fixed; others detach.) |
| **Redundant power supply** | **Two (or more) PSUs** in one system. If one fails, the other keeps it running, and the failed one can often be **swapped while running** (hot-swap). Used in **servers**, where downtime is costly. Each one is often connected to a different power circuit. |

## Key takeaways
- PSUs convert wall AC to DC. Input: 110–120 VAC or 220–240 VAC; most are auto-switching — check any manual switch.
- Outputs: 12 V (CPU, GPU, motors), 5 V (USB), 3.3 V (some motherboard chips and M.2).
- 20+4 pin connector fits both old 20-pin and modern 24-pin boards.
- Pick enough wattage with headroom. 80 PLUS = at least 80% efficient.
- Modular = detachable cables. Redundant = two PSUs for servers, often hot-swappable.
