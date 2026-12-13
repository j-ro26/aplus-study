---
id: core2-4-05
title: Environmental Impacts and Controls
objective: "4.5"
order: 5
---

Computers are affected by their environment — heat, humidity, dust, and power problems — and computers affect the environment when they're thrown away. This lesson covers both.

## How it works: two directions

| Direction | Examples | What you do |
|---|---|---|
| **The environment → the computer** | Heat, humidity, dust, power problems | Control the room, clean, use a UPS or surge protection |
| **The computer → the environment** | Batteries, toner, old devices | Follow the SDS, recycle properly |

## Material safety data sheets (MSDS / SDS)

A **safety data sheet** (often still called an **MSDS**; the current name is **SDS**) comes with chemical products such as **toner**, cleaning solutions, and **batteries**. It explains:
- What's in the product and its **hazards**.
- How to **handle and store** it safely, and **first aid** if exposed.
- How to **dispose** of it properly.

**Check the SDS** whenever you're unsure how to handle or dispose of a product.

**Same layout every time:** in the US, an SDS has **16 numbered sections** in a fixed order, so you can find things quickly in an emergency. For example, section 4 is **first-aid measures** and section 13 is **disposal**.

**Where do you find it?** From the manufacturer's website, the supplier, or the company's safety binder. Employers must make them available to workers who handle the chemicals.

> **On the job:** A technician gets toner on their hands and face while replacing a leaking cartridge, and their eyes start to sting. Find the toner's SDS: the **first-aid** section says what to do, such as rinsing with water for a set time. Then report it according to company policy.

## Proper disposal

| Item | How to dispose |
|---|---|
| **Batteries** | **Recycle** them — don't put them in the trash. Lithium-ion batteries can start **fires** in garbage trucks; many batteries contain toxic metals. Use battery recycling programs. |
| **Toner cartridges** | **Recycle** them (many manufacturers have **return programs**). Toner is a fine powder — don't throw it in the trash or let it spread; follow the SDS. |
| **Other devices and assets** | Computers, monitors, and phones contain **lead, mercury**, and other hazardous materials. Use certified **e-waste recyclers** — and **destroy the data** first. Follow local regulations. |

**Handling used lithium batteries before recycling:**
- Cover the **terminals** with tape, or put each battery in its own plastic bag, so they can't short-circuit against each other.
- Keep **damaged or swollen** batteries apart, in a fire-safe container, and ask the recycler how to deliver them.
- Never crush or puncture them.

**Rules differ by place.** Your city, state, or country decides what goes where. When in doubt: the SDS, the manufacturer's take-back program, or a household hazardous-waste site.

## Temperature, humidity, and ventilation

| Factor | Why it matters |
|---|---|
| **Temperature** | **Heat** shortens component life and causes shutdowns. Keep equipment cool, especially server rooms. |
| **Low humidity** | Dry air increases **static electricity (ESD)** |
| **High humidity** | Moist air can cause **condensation** and **corrosion** |
| **Ventilation** | Equipment needs **airflow**. Don't block vents or stack devices tightly. |

- **Location / equipment placement:** keep computers **out of direct sunlight**, away from heaters, off the floor (dust), and in areas with good airflow. Servers belong in a **climate-controlled** room.
- **Dust cleanup:** dust blocks airflow and traps heat. Clean regularly with **compressed air** (outdoors or in a ventilated area, while wearing a mask) or an **electronics-safe vacuum** — regular household vacuums can create static.

**Guidelines, not laws:** a widely used industry guideline (from **ASHRAE**) recommends a server room air temperature of about **18–27 °C (64–81 °F)**. The equipment manufacturer's specifications come first.

**Cold to warm:** a laptop brought in from a freezing car can collect **condensation** inside, like a cold drink on a summer day. Let it reach room temperature before you turn it on.

**Heat has signs:** loud fans, slowdowns under load (the CPU slows itself to cool down), and sudden shutdowns. Check the vents before blaming software.

### Cleaning dust safely

1. Shut down and **unplug** the computer.
2. Take it **outside** or to a ventilated area. Wear a mask and goggles.
3. **Hold fans still** with a finger before blowing air on them. A fan spun by compressed air can generate current and get damaged.
4. Use short bursts, and keep the can **upright**, so liquid doesn't spray out.
5. For printers and toner, use a **toner vacuum**, not compressed air, which spreads the powder.

> **On the job:** A shop's PC sits on the floor of a back room, next to a heater, and shuts down every afternoon. Inside, the CPU heatsink is a solid block of dust. Cleaning it fixes the shutdowns **today**. Moving the PC **off the floor and away from the heater** keeps it fixed.

## Power surges, brownouts, and blackouts

| Problem | What happens |
|---|---|
| **Surge / spike** | A short **increase** in voltage (e.g. lightning, power returning after an outage) — can damage equipment |
| **Brownout** | A drop in voltage (**sag**) for a period — can cause crashes or damage |
| **Blackout** | A complete **loss of power** — unsaved work is lost, and drives can be corrupted |

| Protection | What it does |
|---|---|
| **Surge suppressor** | A power strip that **absorbs surges**. Does **not** help in a brownout or blackout. |
| **UPS** (uninterruptible power supply) | Has a **battery** that keeps equipment running during **brownouts and blackouts** — long enough to save work and **shut down safely**. Most also include surge protection. |

**Don't plug laser printers into a UPS** — they draw a lot of power when heating up and can overload it.

### Matching the problem to the protection

| Symptom | Problem | Protection |
|---|---|---|
| Equipment damaged after a thunderstorm | **Surge** | Surge suppressor or UPS |
| Lights dim and PCs restart | **Brownout** | **UPS** |
| Power goes out, work is lost | **Blackout** | **UPS** (plus a generator for long outages) |

**A UPS isn't a generator.** It usually gives **minutes** of power, not hours. Its job is to keep things running through short dips and give time for a **clean shutdown**. Connect its **USB or network cable** to the computer or server, so the computer can shut itself down automatically when the battery runs low.

**A UPS needs care too.** Its battery wears out after a few years. Run its **self-test**, and replace the battery when it fails.

**Not every power strip is a surge suppressor.** A cheap power strip may just be an extension cord with more sockets. Look for a stated surge rating.

> **On the job:** A small office buys a UPS for its file server and plugs the server **and** the laser printer into it. The first time someone prints, the UPS overloads and beeps. Move the printer to a **surge protector**, and keep the UPS for the server and network equipment.

## Exam tips and traps

- **How to handle or dispose of a chemical** → SDS (MSDS).
- **Batteries and toner** → recycle, never regular trash.
- **Dry air** → more ESD. **Humid air** → condensation and corrosion.
- **Overheating** → airflow, placement, and dust cleaning.
- **Surge** → surge suppressor. **Brownout or blackout** → UPS.
- **Laser printer** → not on a UPS.
- **Compressed air** → mask and goggles, ventilated area, hold the fans.

## Key takeaways
- The SDS (MSDS) explains a product's hazards, first aid, handling, and disposal.
- Recycle batteries, toner, and e-waste; never put them in regular trash. Protect battery terminals.
- Low humidity → static; high humidity → condensation. Keep equipment cool, ventilated, and dust-free.
- Clean dust safely: unplug, ventilate, mask and goggles, hold the fans still.
- A surge suppressor stops spikes only; a UPS also covers brownouts and blackouts, long enough for a safe shutdown.
