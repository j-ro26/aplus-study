---
id: core1-2-07
title: Internet Connection and Network Types
objective: "2.7"
order: 7
---

When a customer asks "which internet should I get?" or a ticket says "the WAN link is down," a technician needs to know the common connection types and the names for networks of different sizes.

## Internet connection types

| Type | Delivered over | Strengths | Weaknesses |
|---|---|---|---|
| **Fiber** | Glass fiber-optic cable (light) | **Fastest**, very low latency, often same upload and download speed | Not available everywhere; expensive to install |
| **Cable** | Coaxial cable from a cable TV company | Fast, widely available | Bandwidth is **shared** with neighbors, so it can slow at busy times |
| **DSL** | Telephone lines | Available wherever there are phone lines | Slower; speed drops the **farther** you are from the provider's equipment |
| **Satellite** | Dish pointed at satellites | Works almost **anywhere**, including remote rural areas | Traditional satellites have **high latency** (delay) — bad for gaming and video calls. Weather can interrupt it. Low-orbit satellite services have much lower latency. |
| **Cellular** | 4G/5G mobile networks | Portable; good backup; phones can share it as a **hotspot** | Data caps; signal varies by location |
| **WISP** (wireless internet service provider) | Radio link from a tower to a fixed antenna on the building | Brings broadband to rural areas without cables | Needs line of sight; weather and obstacles can affect it |

**Latency vs. bandwidth:** bandwidth is how *much* data can flow (a wide pipe). Latency is how *long* each piece takes to arrive (a long pipe). Satellite can have decent bandwidth but high latency.

## Network types by size

| Type | Name | Covers | Example |
|---|---|---|---|
| **PAN** | Personal area network | A few meters around one person | Phone + earbuds + smartwatch over Bluetooth |
| **LAN** | Local area network | One building or floor | An office's wired network |
| **WLAN** | Wireless LAN | Same as a LAN, over Wi-Fi | A home Wi-Fi network |
| **MAN** | Metropolitan area network | A city or campus | A city connecting its libraries and offices |
| **WAN** | Wide area network | Large distances — countries, the world | A company linking offices in different states; the internet is the largest WAN |
| **SAN** | Storage area network | A data center | A fast, dedicated network connecting servers to shared storage |

**Smallest to largest:** PAN → LAN → MAN → WAN. (SAN is about *purpose* — storage — not size.)

## Key takeaways
- Fiber = fastest. Cable = shared bandwidth. DSL = phone lines, slows with distance.
- Satellite = available anywhere but traditionally high latency. Cellular = portable, hotspots. WISP = fixed wireless for rural areas.
- PAN < LAN < MAN < WAN. WLAN = wireless LAN. SAN = storage network.
