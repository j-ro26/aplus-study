---
id: core2-4-04
title: Safety Procedures
objective: "4.4"
order: 4
---

Technicians work with electricity, heavy equipment, and delicate parts. Safety procedures protect **you** from injury and **the equipment** from damage.

## How it works: two kinds of danger

| Danger to | Examples | Main protection |
|---|---|---|
| **The equipment** | Static electricity (ESD), rough handling | ESD strap and mat, antistatic bags, holding parts by the edges |
| **You** | Electric shock, heavy lifting, fire, dust, flying debris | Unplugging, lifting correctly, the right extinguisher, goggles and masks |

Some tools protect one but endanger the other. An ESD strap protects the computer, but it's dangerous to wear near **high voltage**. So it helps to know **why** each rule exists.

## Protecting components: electrostatic discharge (ESD)

**ESD** is a sudden flow of static electricity — like the small shock you get from a doorknob. Even a discharge **too small to feel** can damage computer components.

**Why can't I feel it?** You need roughly **3,000 volts** before you notice a static shock. Some chips can be damaged by **100 volts or less**. So you can ruin a part without feeling anything. The damage might not show right away either: a weakened part may work today and fail weeks later.

**What makes static worse:** dry air (low humidity), carpets, wool and synthetic clothing, and shuffling your feet.

| Tool / practice | What it does |
|---|---|
| **ESD strap** (wrist strap) | Worn on the wrist and clipped to a **ground** (like the computer's bare metal frame), so static drains away safely instead of into parts |
| **ESD mat** | An antistatic mat to work on, also connected to ground |
| **Antistatic bags** | Store and carry components (RAM, cards, drives) in these shielding bags |
| **Proper component handling and storage** | Hold parts by their **edges**; don't touch the chips or gold contacts; keep parts in antistatic bags until installed |

If you have no strap, **touch bare metal on the computer case** to equalize the charge before handling parts.

**Using a strap correctly:** wear it **against your skin**, snugly, not over a sleeve. Clip it to **unpainted** metal on the case or to the mat. Paint doesn't conduct well.

**The strap's cord contains a resistor** (usually about 1 megohm). It lets static drain away slowly, and limits the current if you accidentally touch something live.

**Antistatic bags:** put a part **inside** the bag, never on top of it. The outside can collect a charge.

**Never wear an ESD strap when working on high-voltage equipment** like the inside of a power supply. The strap would give electricity a path **through your body** to ground.

## Electrical safety

- **Equipment grounding:** the ground pin on power plugs carries electricity safely away if something goes wrong. **Never remove or bypass the ground pin.**
- **Disconnect power before repairing a PC** — shut down **and unplug** it. Even when off, a plugged-in PC still has some power flowing to the motherboard.
- **Power supplies** and old CRT monitors hold dangerous charges in their **capacitors** even after unplugging — **don't open them**. Replace a faulty power supply as a whole unit.

**Notice the small light on the motherboard** in many PCs. If it's lit, power is still flowing, even with the PC "off." After unplugging, press the **power button** for a few seconds to drain what's left in the motherboard's circuits.

**Laptops:** unplug the charger, and disconnect the **battery** (inside the case on most modern laptops) before working on the motherboard.

**Unplug, then strap?** You unplug for **your** safety and for the parts. The ground pin isn't needed for ESD: touch or clip to the case's bare metal, which keeps you and the case at the same charge.

## Cable management

Keep cables **tidy and secured** (cable ties, raceways, covers). Loose cables are **trip hazards** and can be pulled out by accident. Don't run cables across walkways without a cover.

**Also:**
- Don't run cables **under carpets**. People step on them, and damaged power cables can overheat.
- Don't overload power strips, and don't plug one power strip into another (**daisy-chaining**).
- Label both ends of a cable, so the right one gets unplugged later.

## Personal safety

| Practice | Why |
|---|---|
| **Disconnect power** before repairs | Avoid shocks and damage |
| **Lifting techniques** | **Bend your knees and lift with your legs, not your back**; keep the load close and your back straight. Get help or use a cart for heavy or awkward items. |
| **Fire safety** | Know where the **extinguishers** are. For **electrical fires**, use a **Class C** (in the US) or **CO₂** extinguisher — **never water**. |
| **Safety goggles** | Protect your eyes from flying debris, chemicals, or when using compressed air |
| **Air filter mask** | Protects your lungs from **dust and toner particles** (e.g. when cleaning printers or dusty PCs) |

### Lifting, step by step

1. **Check the weight** first: tip a corner. If it's heavy or awkward, get help or a cart.
2. Stand close, feet apart.
3. **Bend your knees**, not your waist. Keep your back straight.
4. Hold the load **close to your body**.
5. Lift with your **legs**. Don't **twist**: turn your feet instead.
6. Make sure the path is clear **before** you lift.

### Fire extinguisher classes (US)

| Class | Fire type |
|---|---|
| **A** | Ordinary materials: paper, wood, cloth |
| **B** | Flammable liquids: fuel, oil, solvents |
| **C** | **Electrical equipment** that's still powered |
| **D** | Burning metals |
| **K** | Kitchen oils and fats |

Many offices have **ABC** extinguishers, which can be used on electrical fires, but leave a powder that's hard to clean out of electronics. **CO₂** extinguishers leave no residue, so server rooms often have them. **Never use water** on electrical equipment: water conducts electricity.

**Your safety comes first.** If you can, cut the power. Fight only small fires, with your back to an exit. If it grows, get out and call for help.

### Eyes and lungs

- **Goggles:** when using compressed air, cutting cable ties under tension, working with chemicals, or working above your head.
- **Mask:** toner is an extremely fine powder, and dust from inside an old PC isn't something you want to breathe. Clean in a ventilated area.
- **Toner spills:** don't use a regular vacuum. Its filter can't hold the fine powder, so it blows it back into the room. Use a **toner vacuum**. Wipe with **cold** water, because heat makes toner stick.

> **On the job:** A colleague is about to open a failed power supply to "check the fuse." Stop them. Its capacitors can hold a dangerous charge even after it's unplugged, and power supplies aren't designed to be repaired by technicians. Replace the whole unit, and recycle the old one.

## Compliance with government regulations

Follow **local and national laws** on workplace safety (in the US, **OSHA**) and building electrical codes. Company safety rules must meet these regulations.

**In practice:** report injuries and near misses, follow the company's safety procedures, keep exits and extinguishers clear, and don't do electrical work that requires a licensed electrician, such as wiring new outlets.

## Exam tips and traps

- **Installing RAM or a card** → ESD strap to ground, hold by the edges.
- **No strap** → touch bare metal on the case.
- **High voltage or a power supply** → no ESD strap, and don't open it.
- **Before working inside a PC** → shut down and **unplug**.
- **Heavy item** → lift with the legs, or get help.
- **Electrical fire** → Class C or CO₂, never water.
- **Dust or toner** → air filter mask. **Compressed air or debris** → goggles.
- **Cables across a walkway** → trip hazard; use covers or reroute.
- **Safety laws (US)** → OSHA.

## Key takeaways
- ESD can damage parts with charges far too small to feel.
- Use an ESD strap and mat connected to ground; store parts in antistatic bags; hold parts by the edges.
- Never wear an ESD strap on high-voltage equipment; never open power supplies.
- Unplug before working inside a PC; never bypass the ground pin.
- Lift with your legs; manage cables to prevent trips.
- Electrical fires: Class C or CO₂ extinguisher, never water.
- Wear goggles and a mask when working with dust, toner, or chemicals.
