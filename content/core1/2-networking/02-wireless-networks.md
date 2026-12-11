---
id: core1-2-03
title: Wireless Networks
objective: "2.2"
order: 2
---

Wi-Fi sends data over radio waves. To set up or fix a wireless network, a technician needs to understand **frequency bands** and **channels** — and to recognize a few short-range wireless technologies.

## Frequency bands: 2.4 GHz, 5 GHz, and 6 GHz

Think of a frequency band as a highway, and channels as its lanes.

| | 2.4 GHz | 5 GHz | 6 GHz |
|---|---|---|---|
| Range | **Longest** — passes through walls best | Medium | Shortest |
| Speed | Slowest | Faster | **Fastest** |
| Congestion | **Most crowded** (microwaves, Bluetooth, older devices, neighbors) | Less crowded | **Least crowded** — newest band |
| Non-overlapping channels | Only 3: **1, 6, 11** | Many | Many more |
| Device support | Almost everything | Most modern devices | Only newer devices (Wi-Fi 6E and later) |

**The trade-off to remember:** lower frequency = longer range but slower and more crowded. Higher frequency = faster and cleaner but shorter range.

**Dual-band / tri-band** access points broadcast on two or three bands at once, so each device can use the best one it supports.

## Channels and channel selection

Each band is divided into **channels**. If two nearby access points use the same or overlapping channels, they interfere and both slow down.

- In 2.4 GHz, channels are close together and overlap. Only **1, 6, and 11** don't overlap — always pick one of those.
- Use a **Wi-Fi analyzer** app to see which channels nearby networks use, then choose the least busy one.
- Many access points have an **auto channel** setting that does this automatically.
- Allowed channels differ by country, because each country's **regulations** control which radio frequencies may be used.

### Channel width

Channels can be bonded together to make a wider channel: **20, 40, 80, or 160 MHz** (and 320 MHz on the newest gear).

- **Wider channel** = more speed, but it uses up more of the band, so there are fewer non-overlapping choices and more chance of interference.
- **Narrower channel** = less speed, but more reliable in a crowded area.

In the crowded 2.4 GHz band, stick to **20 MHz** channels.

## The 802.11 standards

Wi-Fi standards are named **802.11** plus letters (set by the IEEE). Newer ones also have friendlier "Wi-Fi" generation numbers. Know which bands each uses.

| Standard | Wi-Fi name | Bands | Max speed (theoretical) |
|---|---|---|---|
| 802.11a | — | 5 GHz | 54 Mbps |
| 802.11b | — | 2.4 GHz | 11 Mbps |
| 802.11g | — | 2.4 GHz | 54 Mbps |
| 802.11n | Wi-Fi 4 | 2.4 and 5 GHz | 600 Mbps |
| 802.11ac | Wi-Fi 5 | 5 GHz | about 6.9 Gbps |
| 802.11ax | Wi-Fi 6 / **Wi-Fi 6E** | 2.4 and 5 GHz (**6E adds 6 GHz**) | about 9.6 Gbps |
| 802.11be | Wi-Fi 7 | 2.4, 5, and 6 GHz | about 46 Gbps |

The speeds are **theoretical maximums** under ideal conditions with the most antennas and widest channels. Real devices get much less — a typical laptop gets a fraction of these numbers.

**Memory tip:** 802.11**g** combined **b**'s band (2.4 GHz) with **a**'s speed (54 Mbps).

A device can only use a band it supports — an older laptop won't see a 6 GHz network at all.

## Short-range wireless

| Technology | Range | Used for |
|---|---|---|
| **Bluetooth** | About 10 m (varies) | Headphones, keyboards, mice, car audio. Devices must be **paired** first. A network of Bluetooth devices is a **PAN** (personal area network). |
| **NFC** (near-field communication) | A few centimeters | Tap-to-pay, tapping a phone to pair or share |
| **RFID** (radio-frequency identification) | Centimeters to many meters | Inventory and asset tags, ID badges, toll passes |

## Key takeaways
- 2.4 GHz: longest range, slowest, most crowded — use channels 1, 6, or 11.
- 5 GHz and 6 GHz: faster with less interference, but shorter range; 6 GHz needs Wi-Fi 6E or Wi-Fi 7.
- Know the 802.11 standards: a (5 GHz), b and g (2.4 GHz), n/Wi-Fi 4 (both), ac/Wi-Fi 5 (5 GHz), ax/Wi-Fi 6 (both; 6E adds 6 GHz), be/Wi-Fi 7 (all three).
- Choose channels with a Wi-Fi analyzer. Wider channels are faster but more prone to interference.
- Bluetooth pairs devices, NFC works only at a few centimeters, RFID tracks tagged items.
