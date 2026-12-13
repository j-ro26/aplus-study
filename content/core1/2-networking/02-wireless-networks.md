---
id: core1-2-03
title: Wireless Networks
objective: "2.2"
order: 2
---

Wi-Fi sends data over **radio waves**. Most "the Wi-Fi is slow" complaints come down to three things: **distance and walls**, **interference** from other networks and devices, and **old equipment** that doesn't support newer standards. To set up or fix a wireless network, a technician needs to understand **frequency bands**, **channels**, and the **802.11 standards** — and to recognize a few short-range wireless technologies.

## Frequency bands: 2.4 GHz, 5 GHz, and 6 GHz

### How it works

A radio's **frequency** is how many times per second its wave repeats, measured in **hertz**. 2.4 GHz means 2.4 billion times per second. Wi-Fi uses three ranges of frequencies, called **bands**.

Two physics facts explain almost everything about them:
1. **Lower frequencies travel farther and pass through walls better.** Higher frequencies fade faster and are blocked more easily by walls, floors, and even people.
2. **Higher bands have more room** (more spectrum), so they fit more and wider channels — which means more speed and less crowding.

Think of a band as a highway and channels as its lanes.

| | **2.4 GHz** | **5 GHz** | **6 GHz** |
|---|---|---|---|
| Range | **Longest** — passes through walls best | Medium | Shortest |
| Speed | Slowest | Faster | **Fastest** |
| Congestion | **Most crowded**: neighbors' networks, Bluetooth, microwave ovens, cordless phones, baby monitors | Less crowded | **Least crowded** — the newest band |
| Non-overlapping channels | Only 3: **1, 6, 11** | Many (about two dozen at 20 MHz, varying by country) | Many more |
| Device support | Almost everything, including old and IoT devices | Most devices from the last decade | Only newer devices: **Wi-Fi 6E**, and **many (not all) Wi-Fi 7** devices |

**The trade-off to remember:** lower frequency = longer range but slower and more crowded. Higher frequency = faster and cleaner but shorter range.

**Dual-band** (2.4 + 5 GHz) and **tri-band** (adding 6 GHz or a second 5 GHz radio) access points broadcast on several bands at once, so each device can use the best one it supports. Many use **band steering** to nudge capable devices off the crowded 2.4 GHz band.

> **On the job:** A user's laptop works perfectly next to the router but drops constantly in the back bedroom. On 5 GHz, the signal can't get through the walls well. Options: let the laptop use **2.4 GHz** in that room (slower but reaches farther), **move the access point** to a more central spot, or add a **mesh** node or second access point.

> **On the job:** The office Wi-Fi gets slow every day around lunchtime — near the break room. **Microwave ovens** leak energy around 2.4 GHz and can disrupt 2.4 GHz Wi-Fi nearby. Move devices to 5 GHz, or the access point away from the kitchen.

## Channels and channel selection

Each band is divided into **channels**. If two nearby access points use the **same or overlapping** channels, they have to take turns talking, and both slow down.

### 2.4 GHz channels

In the 2.4 GHz band, channels are numbered 1–11 in the US (up to 13 in many other countries), but each channel is wide enough to **overlap its neighbors**. Only **1, 6, and 11** don't overlap each other — always pick one of those. Putting a network on channel 3, for example, overlaps both 1 and 6, causing interference with networks on both.

### Choosing a channel

1. Use a **Wi-Fi analyzer** app to see nearby networks, their channels, and their signal strength.
2. Pick the **least crowded** non-overlapping channel.
3. Or use the access point's **auto channel** setting, which scans and chooses automatically.

### Regulations

Each country's government decides which radio frequencies Wi-Fi may use, and at what power. That's why **allowed channels differ by country** (e.g. channels 12–13 at 2.4 GHz are allowed in much of Europe but not normally in the US). Set the access point's **country/region** correctly so it only uses legal channels.

Some 5 GHz channels are shared with **weather and military radar**. Access points using them must listen for radar and **switch channels** if they detect it — a feature called **DFS** (Dynamic Frequency Selection). If a 5 GHz network occasionally drops for a minute and comes back on a new channel, DFS may be the reason.

### Channel width

Channels can be **bonded** together into a wider channel: **20, 40, 80, or 160 MHz** (and **320 MHz** with Wi-Fi 7 on 6 GHz).

- **Wider channel** = more speed (a wider highway carries more traffic), but it takes up more of the band, leaving fewer non-overlapping choices and more chance of interference.
- **Narrower channel** = less speed, but more reliable in a crowded area.

**Rules of thumb:** use **20 MHz on 2.4 GHz** (there's no room for wider channels without overlap). Use **40 or 80 MHz on 5 GHz** depending on how crowded the area is. **6 GHz** has room for 160 MHz channels.

> **On the job:** In an apartment building, the analyzer shows 25 networks on 2.4 GHz, mostly on channels 1 and 6. Set the user's router to **channel 11, 20 MHz wide**, and connect their newer devices to **5 GHz**.

## The 802.11 standards

Wi-Fi standards are set by the **IEEE** (Institute of Electrical and Electronics Engineers) and named **802.11** plus letters. The **Wi-Fi Alliance**, which certifies devices, gave newer ones friendlier generation numbers. Know which bands each uses.

| Standard | Wi-Fi name | Bands | Max speed (theoretical) |
|---|---|---|---|
| 802.11a | — | 5 GHz | 54 Mbps |
| 802.11b | — | 2.4 GHz | 11 Mbps |
| 802.11g | — | 2.4 GHz | 54 Mbps |
| 802.11n | Wi-Fi 4 | 2.4 and 5 GHz | 600 Mbps |
| 802.11ac | Wi-Fi 5 | 5 GHz | about 6.9 Gbps |
| 802.11ax | Wi-Fi 6 / **Wi-Fi 6E** | 2.4 and 5 GHz (**6E adds 6 GHz**) | about 9.6 Gbps |
| 802.11be | Wi-Fi 7 | 2.4, 5, and 6 GHz (some devices leave out 6 GHz) | about 46 Gbps |

The speeds are **theoretical maximums** under ideal conditions with the most antennas and widest channels. Real devices get much less — a typical laptop gets a fraction of these numbers.

**Memory tip:** 802.11**g** combined **b**'s band (2.4 GHz) with **a**'s speed (54 Mbps).

### What made each generation faster

- **MIMO** (multiple input, multiple output), introduced with 802.11n: several antennas send several streams of data at once.
- **MU-MIMO** (multi-user MIMO), with 802.11ac and ax: the access point talks to **several devices at the same time** instead of one after another.
- **Wider channels** (up to 160 MHz with ac, 320 MHz with Wi-Fi 7).
- **Wi-Fi 6** added **OFDMA**, which splits a channel so many devices share it efficiently — a big help in crowded places like offices and stadiums.
- **Wi-Fi 7** added **multi-link operation**: a device can use several bands at once.

### Compatibility

- Newer access points are **backward compatible**: a Wi-Fi 6 access point still serves older 802.11n devices.
- A device can only use a band it supports — an **older laptop won't see a 6 GHz network at all**, and an 802.11g device can only join on 2.4 GHz.
- The connection runs at the speed of the **slower** side. A Wi-Fi 7 router doesn't make a Wi-Fi 4 laptop faster.
- **Check the box, not just the number:** some cheaper Wi-Fi 7 routers and devices are **dual-band** (2.4 and 5 GHz only), with no 6 GHz radio.
- Password-protected 6 GHz networks require **WPA3**; devices that only support WPA2 can't join them. (Open 6 GHz networks, like guest Wi-Fi, must use **Enhanced Open**, which encrypts traffic without a password.)

> **On the job:** A customer bought a new Wi-Fi 7 router but says their old laptop "can't find" the network name they set up for 6 GHz. The laptop's wireless card doesn't support 6 GHz. Have it join the 5 GHz network, or upgrade its wireless card.

## Short-range wireless

| Technology | Range | How it works and what it's used for |
|---|---|---|
| **Bluetooth** | About 10 m for typical phone and laptop accessories (varies by device) | Uses the **2.4 GHz** band. Devices must be **paired** first. Headphones, keyboards, mice, smartwatches, car audio. A network of Bluetooth devices is a **PAN** (personal area network). |
| **NFC** (near-field communication) | About 4 cm or less — a tap | Tap-to-pay, door badges, tapping a phone to pair a speaker or share a contact. The short range is a security feature. |
| **RFID** (radio-frequency identification) | Centimeters to many meters | A **reader** sends out a radio signal and reads **tags**. **Passive tags** have **no battery** — the reader's signal powers them — so they're cheap and tiny. **Active tags** have a battery and much longer range. Used for inventory and pallet tracking, asset tags, ID badges, and toll passes. |

**NFC vs. RFID:** NFC is actually a specialized, very short-range form of RFID, designed for two-way communication between devices like phones and payment terminals. RFID in general covers longer-range, one-way tag reading.

## Exam tips and traps

- **Longest range / through walls** → 2.4 GHz. **Fastest / least interference** → 6 GHz (then 5 GHz).
- **2.4 GHz non-overlapping channels: 1, 6, 11.** A channel like 3 or 9 overlaps neighbors.
- **Wider channel** → faster but more interference. In a crowded area, **narrow** the channel.
- **6 GHz needs Wi-Fi 6E, or Wi-Fi 7 with a 6 GHz radio,** on both ends. Wi-Fi 6 (without the E) can't use it.
- **Know the band of each standard:** a = 5 GHz; b and g = 2.4 GHz; n = both; ac = 5 GHz only; ax = 2.4/5 (6E adds 6); be = all three.
- **Speeds in the table are theoretical maximums.** Don't expect them in real life.
- **Choosing a channel** → Wi-Fi analyzer.
- **Passive RFID tags have no battery.** Tracking items through a doorway → RFID. Tapping a phone to pay → NFC.

## Key takeaways
- Lower frequencies reach farther; higher frequencies are faster with more room. 2.4 GHz: longest range, slowest, most crowded. 5 and 6 GHz: faster, cleaner, shorter range.
- Use 2.4 GHz channels 1, 6, or 11. Choose channels with a Wi-Fi analyzer or auto channel. Regulations decide which channels are legal in each country; DFS avoids radar on some 5 GHz channels.
- Wider channels (20/40/80/160/320 MHz) are faster but more prone to interference.
- 802.11: a (5), b and g (2.4), n/Wi-Fi 4 (both), ac/Wi-Fi 5 (5), ax/Wi-Fi 6 (both; 6E adds 6), be/Wi-Fi 7 (all three). MIMO, MU-MIMO, OFDMA, and wider channels made each faster.
- Devices only use bands they support; connections run at the slower side's speed. 6 GHz doesn't allow WPA2: it needs WPA3 (or Enhanced Open for open networks).
- Bluetooth pairs nearby devices (PAN); NFC works at a tap; RFID reads tags, and passive tags need no battery.
