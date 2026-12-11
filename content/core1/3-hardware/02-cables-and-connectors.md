---
id: core1-3-02
title: Cables and Connectors
objective: "3.2"
order: 2
---

A technician spends a lot of time plugging things in, so you need to recognize cables and connectors on sight and know what each is for.

## Network cables: copper

**Twisted pair** cable has 8 wires twisted into 4 pairs. The twisting reduces interference.

| Type | What it is | When to use it |
|---|---|---|
| **UTP** (unshielded twisted pair) | No extra shielding | Most office and home networks — cheap and easy |
| **STP** (shielded twisted pair) | Foil or braided shielding around the pairs | Areas with lots of **electromagnetic interference (EMI)**, like near motors or factory equipment |
| **Direct burial** | Waterproof, tough jacket | Buried in the ground **without conduit**, e.g. between buildings |
| **Coaxial** | One copper core inside shielding | Cable TV and cable internet, with **F-type** connectors |

### Categories

| Category | Max speed (typical use) | Max distance |
|---|---|---|
| **Cat 5e** | 1 Gbps | 100 m |
| **Cat 6** | 1 Gbps at 100 m; **10 Gbps up to 55 m** | 100 m |
| **Cat 6a** | **10 Gbps** | 100 m |
| **Cat 8** | 25–40 Gbps | **30 m** (data centers) |

### T568A and T568B

These standards set the **order of the colored wires** in an RJ45 connector. Hold the connector with the clip facing away from you, pins pointing up; pin 1 is on the left.

| Pin | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **T568A** | white/green | green | white/orange | blue | white/blue | orange | white/brown | brown |
| **T568B** | white/orange | orange | white/green | blue | white/blue | green | white/brown | brown |

The only difference: the **green and orange pairs swap places**.
- Same standard on both ends (usually T568B) = **straight-through** cable — the normal patch cable.
- T568A on one end and T568B on the other = **crossover** cable. Modern devices detect and adjust automatically (**auto-MDIX**), so crossovers are rarely needed now.

### Plenum-rated cable

The **plenum** is the air-handling space above a drop ceiling or under a raised floor. In a fire, air there spreads smoke through the building. **Plenum-rated** cable has a fire-resistant jacket that gives off less smoke and fewer toxic fumes, and fire codes require it in plenum spaces. Regular cable often has a PVC jacket, which isn't allowed there.

## Network cables: fiber optic

**Fiber** sends data as **light** through glass. It's immune to EMI and reaches much farther than copper.

| Type | Distance | Notes |
|---|---|---|
| **Single-mode** | **Long** — many kilometers | Very thin core, uses lasers, costs more. Used between buildings and by internet providers. |
| **Multimode** | **Shorter** — up to hundreds of meters | Thicker core, cheaper. Used inside buildings and data centers. |

## Peripheral cables

| Cable | Notes |
|---|---|
| **USB 2.0** | Up to **480 Mbps** |
| **USB 3.0** | Up to **5 Gbps**. USB-A 3.0 ports are often **blue**. |
| **Thunderbolt** | Very fast (Thunderbolt 3 and 4: up to **40 Gbps**) — carries data, video, and power. Thunderbolt 3 and newer use the **USB-C** connector. |
| **Serial** | Old, slow standard (RS-232) with a **DB9** connector. Still used to connect to the **console port** of network switches and routers. |

## Video cables

| Cable | Signal | Carries audio? |
|---|---|---|
| **HDMI** | Digital | **Yes** |
| **DisplayPort** | Digital | **Yes** |
| **USB-C** | Digital (DisplayPort or Thunderbolt over USB-C, on supporting devices) | **Yes** |
| **DVI** | Digital (DVI-D), analog (DVI-A), or both (DVI-I) | No |
| **VGA** | **Analog**, blue 15-pin connector in three rows | No |

## Hard drive cables

- **SATA:** a thin **7-pin** data cable connects internal drives to the motherboard. A separate **15-pin SATA power** connector comes from the power supply.
- **eSATA:** **external** SATA for outside drives. It carries data only, so the drive needs its own power.

## Adapters

Adapters connect different connector types, such as DisplayPort to HDMI or USB-C to RJ45 (Ethernet). Converting between **analog and digital** (for example, VGA to HDMI) needs an **active** adapter with a chip inside, not just a simple plug.

## Connector types

| Connector | Used for |
|---|---|
| **RJ11** | Telephone lines and DSL. Smaller than RJ45; usually 2 or 4 wires. |
| **RJ45** | Ethernet (twisted pair). 8 pins. |
| **F-type** | Coaxial cable — screws on. Cable TV and cable modems. |
| **ST** (straight tip) | Fiber. Round, twist-lock (bayonet). "**S**tick and **T**wist." |
| **SC** (subscriber connector) | Fiber. **Square**, push-pull. "**S**quare **C**onnector." |
| **LC** (Lucent connector) | Fiber. **Small**, with a latch — common in modern equipment. "**L**ittle **C**onnector." |
| **Punchdown block** | Not a plug: a block where individual wires are pressed into place with a punchdown tool (e.g. on a patch panel or wall jack). |
| **MicroUSB / MiniUSB** | Older small USB connectors on phones, cameras, and accessories. Only fit one way up. |
| **USB-C** | Modern, small, **reversible** USB connector. Can carry data, video, and power. |
| **Molex** | Older **4-pin** power connector from the power supply, for older drives and fans. |
| **Lightning** | Apple's **8-pin, reversible** connector for older iPhones and iPads. iPhone 15 and newer use USB-C. |
| **DB9** | 9-pin D-shaped serial connector. |

## Key takeaways
- UTP for most networks, STP for heavy EMI, direct burial underground, plenum-rated in air-handling spaces.
- Cat 5e: 1 Gbps. Cat 6: 10 Gbps to 55 m. Cat 6a: 10 Gbps to 100 m. Copper Ethernet max: 100 m.
- T568A vs T568B: green and orange pairs swap. Same on both ends = straight-through.
- Single-mode fiber goes farther than multimode. ST = twist, SC = square, LC = little.
- HDMI, DisplayPort, and USB-C carry audio; DVI and VGA don't. VGA is analog.
