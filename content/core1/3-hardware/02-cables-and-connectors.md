---
id: core1-3-02
title: Cables and Connectors
objective: "3.2"
order: 2
---

A technician spends a lot of time plugging things in, so you need to recognize cables and connectors **on sight**, know what each is for, and know their **limits** — how far, how fast, and where they're allowed. Many "it doesn't work" problems turn out to be the wrong cable, a damaged cable, or a cable that's too long.

## Network cables: copper

### How twisted pair works

**Twisted pair** cable has **8 wires twisted into 4 pairs**. Each pair carries a signal and its mirror image. Electrical noise from outside hits both wires of a pair about equally, and because they're twisted, the receiving device can cancel that noise out. Twisting also reduces **crosstalk** — signals leaking between neighboring pairs. Each pair has a different twist rate for the same reason.

Two problems limit copper cable:
- **EMI (electromagnetic interference)** from motors, fluorescent lights, power cables, and machinery adds noise.
- **Attenuation:** the signal gets weaker over distance. That's why copper Ethernet is limited to **100 meters** (328 feet) per run.

| Type | What it is | When to use it |
|---|---|---|
| **UTP** (unshielded twisted pair) | No extra shielding | Most office and home networks — cheap, thin, easy to install |
| **STP** (shielded twisted pair) | Foil or braided shielding around the pairs (or the whole cable) | Areas with lots of **EMI**, like factories, near motors, elevators, or heavy electrical equipment. The shield must be **grounded** to work properly. |
| **Direct burial** | Waterproof, tough jacket, often gel-filled to keep water out | Buried in the ground **without conduit**, e.g. between buildings |
| **Coaxial** | A single copper core, surrounded by insulation, a metal shield, and a jacket | Cable TV and cable internet, with **F-type** connectors. **RG-6** is the modern standard for TV and cable modems (thicker and better than older **RG-59**). |

> **On the job:** A shop's network connection to a PC near a large welding machine keeps dropping. The UTP cable runs right past the machine. Reroute the cable away from it, or replace that run with **STP**.

### Categories

| Category | Max speed (typical use) | Max distance |
|---|---|---|
| **Cat 5e** | 1 Gbps | 100 m |
| **Cat 6** | 1 Gbps at 100 m; **10 Gbps up to 55 m** | 100 m |
| **Cat 6a** | **10 Gbps** | 100 m |
| **Cat 8** | 25–40 Gbps | **30 m** (data centers) |

A network runs at the speed of its **weakest link**: a Cat 5e patch cable in a Cat 6a building will limit that connection to 1 Gbps.

### T568A and T568B

These standards set the **order of the colored wires** in an RJ45 connector. Hold the connector with the clip facing away from you, pins pointing up; pin 1 is on the left.

| Pin | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **T568A** | white/green | green | white/orange | blue | white/blue | orange | white/brown | brown |
| **T568B** | white/orange | orange | white/green | blue | white/blue | green | white/brown | brown |

The only difference: the **green and orange pairs swap places**.
- Same standard on both ends (usually T568B) = **straight-through** cable — the normal patch cable.
- T568A on one end and T568B on the other = **crossover** cable. Modern devices detect and adjust automatically (**auto-MDIX**), so crossovers are rarely needed now.
- Whichever standard a building uses, use it **consistently** everywhere.

### Plenum-rated cable

The **plenum** is the air-handling space above a drop ceiling or under a raised floor. In a fire, air there spreads smoke through the building. **Plenum-rated** cable has a fire-resistant jacket that gives off less smoke and fewer toxic fumes, and fire codes require it in plenum spaces. Regular cable often has a PVC jacket, which isn't allowed there. Plenum cable costs more, so it's used where required, not everywhere.

## Network cables: fiber optic

### How fiber works

**Fiber** sends data as **pulses of light** through a hair-thin glass **core**. The core is surrounded by **cladding**, a glass layer that reflects the light back into the core so it bounces along the cable, even around gentle bends.

Because it carries light, not electricity, fiber is:
- **Immune to EMI** and can't be tapped as easily as copper.
- Able to carry signals **much farther** — kilometers instead of 100 m.
- Safe between buildings, because it doesn't conduct electricity (no ground loops or lightning-surge paths).

| Type | Distance | Notes |
|---|---|---|
| **Single-mode** (SMF) | **Long** — many kilometers | Very thin core (about 9 microns); one path of light from a **laser**. Costs more. Used between buildings, across cities, and by internet providers. Jacket often **yellow**. |
| **Multimode** (MMF) | **Shorter** — up to hundreds of meters | Thicker core (50 or 62.5 microns); many light paths from cheaper LEDs or lasers. Used inside buildings and data centers. Jacket often **orange** or **aqua**. |

**Handling fiber:** don't bend it sharply (it can crack or lose signal), keep connectors capped and **clean** (dust blocks light), and **never look into** a fiber end — laser light can be invisible and damage your eyes.

## Peripheral cables

| Cable | Notes |
|---|---|
| **USB 2.0** | Up to **480 Mbps**. Maximum cable length about **5 m**. Fine for keyboards, mice, and printers. |
| **USB 3.0** | Up to **5 Gbps**. USB-A 3.0 ports are often **blue**, and the connectors have extra pins. Later versions are faster (10 and 20 Gbps), and **USB4** reaches up to 40 Gbps (up to 80 Gbps with the newer USB4 Version 2.0). |
| **Thunderbolt** | Very fast: Thunderbolt 3 and 4 up to **40 Gbps**, Thunderbolt 5 up to 80 Gbps. Carries data, video, and power in one cable, and can **daisy-chain** devices. Thunderbolt 3 and newer use the **USB-C** connector; ports are marked with a **lightning-bolt** symbol. |
| **Serial** | Old, slow standard (**RS-232**) with a **DB9** connector. Still used to connect to the **console port** of network switches and routers — today usually through a **USB-to-serial adapter**. |

**USB version names are confusing:** USB 3.0 was later renamed **USB 3.1 Gen 1** and then **USB 3.2 Gen 1** — all three are the same 5 Gbps. Check the speed, not just the number.

**Backward compatibility:** a USB 3 device works in a USB 2.0 port, but only at USB 2.0 speed.

> **On the job:** A user says copying files to their new external SSD is slow. It's plugged into a black USB-A port on the front of their PC — USB 2.0. Move it to a **blue USB 3** port (or a USB-C port) and the copy is several times faster.

## Video cables

| Cable | Signal | Carries audio? | Notes |
|---|---|---|---|
| **HDMI** | Digital | **Yes** | The standard for TVs, projectors, and most monitors. Newer versions (HDMI 2.1) support 4K at 120 Hz and beyond — older cables may not. |
| **DisplayPort** | Digital | **Yes** | Common on PC monitors and graphics cards; supports high refresh rates. Can **daisy-chain** monitors (one cable to the first monitor, then on to the next) with supporting monitors. |
| **USB-C** | Digital (DisplayPort or Thunderbolt over USB-C, on supporting devices) | **Yes** | One cable for video, data, and charging — ideal for laptops and docks. |
| **DVI** | Digital (**DVI-D**), analog (**DVI-A**), or both (**DVI-I**) | No | Older. Mostly found on older monitors and graphics cards. |
| **VGA** | **Analog**, blue 15-pin connector in three rows (DE-15) | No | Oldest; image quality drops at high resolutions and on long cables. Still found on old projectors. |

**Digital vs. analog:** digital signals are either perfect or missing; analog signals degrade gradually, causing **fuzzy** or **ghosted** images on long or damaged VGA cables.

## Hard drive cables

- **SATA:** a thin **7-pin** data cable connects internal drives to the motherboard (SATA III = 6 Gbps). A separate, wider **15-pin SATA power** connector comes from the power supply. The L-shaped connectors only fit one way.
- **eSATA:** **external** SATA for outside drives. It carries **data only**, so the drive needs its own power, and its connector has no L-shape. Largely replaced by USB 3 and Thunderbolt.

## Adapters

Adapters connect different connector types, such as DisplayPort to HDMI, USB-C to RJ45 (Ethernet), or USB to serial (DB9).
- **Passive** adapters just rewire pins — they work when both sides use the same kind of signal (e.g. DVI-D to HDMI, which are both digital).
- **Active** adapters contain a chip that **converts** the signal. Converting between **analog and digital** (e.g. HDMI to VGA) always needs an active adapter, and some DisplayPort-to-HDMI conversions do too.

## Connector types

| Connector | Used for |
|---|---|
| **RJ11** | Telephone lines and DSL. Smaller than RJ45; usually 2 or 4 wires (6 positions). |
| **RJ45** | Ethernet (twisted pair). 8 pins. |
| **F-type** | Coaxial cable — **screws on**. Cable TV and cable modems. |
| **ST** (straight tip) | Fiber. Round, twist-lock (bayonet). "**S**tick and **T**wist." Older. |
| **SC** (subscriber connector) | Fiber. **Square**, push-pull. "**S**quare **C**onnector." |
| **LC** (Lucent connector) | Fiber. **Small**, with a latch, often in pairs — common in modern equipment. "**L**ittle **C**onnector." |
| **Punchdown block** | Not a plug: a block where individual wires are pressed into place with a punchdown tool (e.g. **110 blocks** on patch panels and wall jacks). |
| **MicroUSB / MiniUSB** | Older small USB connectors on phones, cameras, and accessories. Only fit one way up. |
| **USB-C** | Modern, small, **reversible** USB connector. Can carry data, video, and power. |
| **Molex** | Older **4-pin** power connector from the power supply (12 V and 5 V), for older IDE drives, optical drives, and fans. |
| **Lightning** | Apple's **8-pin, reversible** connector for older iPhones and iPads. iPhone 15 and newer use USB-C. |
| **DB9** | 9-pin D-shaped serial connector (RS-232). |

## Exam tips and traps

- **Heavy EMI** → STP. **Underground without conduit** → direct burial. **Above a drop ceiling (air space)** → plenum-rated.
- **Copper Ethernet max: 100 m.** Longer → fiber. **Between buildings, kilometers apart** → single-mode fiber.
- **10 Gbps at 100 m** → Cat 6a (Cat 6 only reaches 55 m at 10 Gbps).
- **T568A vs. B**: green and orange pairs swap. Same both ends = straight-through.
- **ST = twist, SC = square, LC = little.** **F-type** = coax, screws on. **RJ11** = phone/DSL. **RJ45** = Ethernet.
- **Audio over the video cable** → HDMI, DisplayPort, or USB-C — **not** DVI or VGA. **VGA is analog.**
- **Analog ↔ digital** adapters must be **active**.
- **eSATA** carries data only; **SATA power** is 15 pins, **SATA data** is 7 pins. **Molex** is the old 4-pin power connector.

## Key takeaways
- Twisting cancels noise and crosstalk; copper runs are limited to 100 m. UTP for most networks, STP for heavy EMI, direct burial underground, plenum-rated in air-handling spaces. Coax (RG-6) with F-type connectors for cable.
- Cat 5e: 1 Gbps. Cat 6: 10 Gbps to 55 m. Cat 6a: 10 Gbps to 100 m. Cat 8: 25–40 Gbps to 30 m.
- Fiber carries light: immune to EMI and long distance. Single-mode (lasers, kilometers) vs. multimode (shorter, cheaper). ST = twist, SC = square, LC = little.
- USB 2.0 = 480 Mbps; USB 3.0 = 5 Gbps (blue ports); Thunderbolt = 40+ Gbps over USB-C. Serial (DB9) for console ports.
- HDMI, DisplayPort, and USB-C carry audio; DVI and VGA don't. VGA is analog. Analog-to-digital adapters must be active.
- SATA: 7-pin data + 15-pin power. eSATA = external, data only. Molex = old 4-pin power.
