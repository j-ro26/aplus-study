---
id: core1-2-08
title: Network Tools
objective: "2.8"
order: 8
---

Running cables and fixing network problems takes a few specialized tools. On the job, picking the right one saves hours — a toner probe finds in two minutes a cable that could take all afternoon to trace by hand. On the exam, you'll usually get a scenario ("a technician needs to…") and have to pick the right tool, so focus on **what problem each tool solves**.

## Building cables

| Tool | What it does |
|---|---|
| **Cable stripper** | Removes the outer **jacket** of a cable without nicking the wires inside. Usually you insert the cable, spin the stripper once around it, and pull the jacket off. |
| **Crimper** | Attaches an **RJ45 connector** (plug) to the end of an Ethernet cable. Squeezing it pushes the connector's **gold pins** down through the wires' insulation to make contact, and presses a tab that grips the cable jacket. Most crimpers also have a cutting blade, and many have a die for **RJ11** phone connectors too. |
| **Punchdown tool** | Pushes individual wires into the slots (**IDC** — insulation displacement connectors) of a **patch panel**, **keystone jack** (wall outlet), or **110 block**, and **trims** the extra wire in one motion. The blade side faces the **outside** (the wire end to be cut off). |

**Crimper vs. punchdown:** a crimper puts a **plug** on the **end of a cable** (patch cables). A punchdown tool connects wires into a **jack or panel** that stays in place (the permanent building wiring).

### Making an Ethernet patch cable, step by step

1. **Cut** the cable to length, plus a little extra.
2. **Strip** about 2–3 cm (1 inch) of jacket with the **cable stripper**.
3. **Untwist** the pairs and arrange the wires in **T568B** order (the usual choice): white/orange, orange, white/green, blue, white/blue, green, white/brown, brown.
4. **Trim** the wires straight across, leaving about 1.3 cm (½ inch) — just enough to reach the end of the connector, with the jacket inside the connector.
5. **Slide** the wires into the RJ45 connector, clip facing down, and check every wire reaches the **end** of its channel in the right order.
6. **Crimp** firmly with the crimper.
7. Repeat on the other end (same standard for a normal **straight-through** cable), then **test** it with a cable tester.

**Common mistakes:** untwisting too much wire (causes interference, called **crosstalk**), the jacket not reaching inside the connector (the cable pulls apart), and wires in the wrong order.

## Testing and finding cables

### Cable tester

Checks that every wire in a cable is connected correctly **from end to end** — the **wire map**. A basic tester has two parts: plug one into each end of the cable, and lights show each pin connecting (1–1, 2–2, and so on).

It finds:
| Fault | Meaning |
|---|---|
| **Open** | A wire doesn't connect end to end (broken, or not pushed into the connector) |
| **Short** | Two wires touch each other |
| **Miswire / reversed pair** | Wires are in the wrong order (e.g. one end T568A and the other T568B by mistake) |
| **Split pair** | Wires from two different twisted pairs used together — the pins match, but interference makes the cable unreliable. Better testers can detect it. |

More advanced **cable certifiers** also measure length, interference, and whether the cable meets the speed rating for its category (e.g. Cat 6) — used when installing new building wiring.

### Toner probe

Finds one specific cable in a big bundle, wall, or patch panel. It has two parts:
- The **toner** (tone generator) clips or plugs onto one end of the cable and sends an electrical **tone** down it.
- The **probe** (a wand) is moved along the cables at the other end; it **beeps loudest** at the cable carrying the tone.

Perfect for "which of these 48 unlabeled cables goes to office 214?" — plug the toner into the jack in office 214, then wave the probe over the patch panel. Once found, **label it**.

### Loopback plug

Plugs into a network port and sends the port's outgoing signal **straight back** into its incoming pins. Used with diagnostic software, it tests whether the **port itself** works, with no cable, switch, or other device involved. If the port fails with a loopback plug, the **NIC** is the problem. (Loopback plugs also exist for serial and fiber ports.)

> **On the job:** A desktop has no network link light. Swap the cable for a known-good one — still nothing. Try the same cable on another PC — it works there. Test the desktop's port with a **loopback plug**: it fails, so the built-in **NIC is dead**. Install a PCIe or USB network adapter.

## Wireless and monitoring

### Wi-Fi analyzer

An app or device that shows nearby wireless networks, their **channels**, **bands**, and **signal strength**. Used to:
- Pick the **least crowded channel** for an access point.
- Find **dead spots** and weak coverage by walking around a building (a **site survey**). Many analyzers draw a **heat map** of signal strength over a floor plan.
- Spot **interference** and **rogue access points** (ones that shouldn't be there).

Signal strength is shown in **dBm** as a **negative number** — **closer to zero is stronger**. As rough rules of thumb: about **−30 dBm** is excellent (right next to the access point), **−67 dBm** or better is good for calls and video, and below about **−80 dBm** connections become unreliable.

> **On the job:** Users in the back conference room complain that video calls freeze. A Wi-Fi analyzer shows −82 dBm there and three neighbors' networks on the same channel. Fix: move or add an access point to improve signal, and change channels to avoid the neighbors.

### Network tap

A device installed **in-line** on a network cable that **copies all the traffic** passing through it to a monitoring device (like a computer running a packet analyzer such as Wireshark, or a security system), **without interrupting** the connection. Used for **troubleshooting** and **security monitoring**.

**Tap vs. port mirroring:** a **managed switch** can do something similar in software by copying one port's traffic to another (**port mirroring**, or SPAN). A tap is a separate piece of hardware that copies **every** packet, even under heavy load, and is invisible on the network.

## Matching problems to tools

| Situation | Tool |
|---|---|
| Making a new patch cable | **Cable stripper + crimper** (then a cable tester) |
| Wiring a new wall jack or patch panel | **Punchdown tool** |
| "Is this cable wired correctly?" / "Is there a break?" | **Cable tester** |
| "Which cable in the ceiling goes to this room?" | **Toner probe** |
| "Is the network port on this PC dead?" | **Loopback plug** |
| Slow Wi-Fi, dead spots, or channel interference | **Wi-Fi analyzer** |
| Capturing all traffic on a link for analysis | **Network tap** |

## Exam tips and traps

- **Crimper = plug on a cable end (RJ45). Punchdown = wires into a jack, patch panel, or 110 block.** Don't mix them up.
- **Find a cable** → toner probe. **Check a cable's wiring** → cable tester. These are the most common mix-up.
- **Test a port by itself** → loopback plug.
- **Channel selection, dead spots, signal strength** → Wi-Fi analyzer.
- **Copy traffic without interrupting it** → network tap.
- A Wi-Fi signal of **−40 dBm is stronger** than −80 dBm (closer to zero = stronger).

## Key takeaways
- Stripper + crimper make patch cables with RJ45 plugs (T568B on both ends for straight-through). Punchdown tools wire jacks, patch panels, and 110 blocks.
- Cable testers check the wire map (opens, shorts, miswires). Toner probes find a specific cable. Loopback plugs test a port on its own.
- Wi-Fi analyzers show channels and signal strength (dBm — closer to zero is stronger) for channel planning and site surveys.
- Network taps copy all traffic on a link for monitoring without interrupting it.
