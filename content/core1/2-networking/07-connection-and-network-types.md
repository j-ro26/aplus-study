---
id: core1-2-07
title: Internet Connection and Network Types
objective: "2.7"
order: 7
---

When a customer asks "which internet should I get?", when a small business needs a backup connection, or when a ticket says "the WAN link is down," a technician needs to know the common **internet connection types**, their trade-offs, and the names for **networks of different sizes and purposes**.

## Two measurements: bandwidth and latency

Before comparing connections, separate two ideas that people often mix up:

| | **Bandwidth** | **Latency** |
|---|---|---|
| What it measures | How **much** data can flow per second | How **long** each piece of data takes to arrive |
| Unit | **Mbps / Gbps** (megabits / gigabits per second) | **Milliseconds (ms)**, often measured as round-trip "ping" time |
| Pipe analogy | How **wide** the pipe is | How **long** the pipe is |
| Matters most for | Downloads, streaming, backing up large files, many users at once | Video calls, online gaming, remote desktop — anything **interactive** |

Speeds are also often **asymmetrical**: download much faster than upload. That's fine for streaming but painful for video calls, uploading to the cloud, or hosting anything. **Symmetrical** connections have equal upload and download speeds.

## Internet connection types

### Fiber

**Delivered over:** glass **fiber-optic** cable carrying **light**, ending at an **ONT** in the building.
- **Fastest** option, commonly 1 Gbps or more, often **symmetrical**, with **very low latency**.
- Light isn't affected by electrical interference, and signals travel long distances without weakening much.
- **Downside:** not available everywhere — laying new fiber is expensive.

"Fiber" plans can also mean **fiber to the neighborhood**, with the last stretch on copper — check whether it's **fiber to the home (FTTH)** for full fiber speed.

### Cable

**Delivered over:** **coaxial** cable from a cable TV company, to a **cable modem** (DOCSIS standard).
- **Fast** and **widely available** in towns and cities.
- Usually **asymmetrical** — much slower upload than download.
- **Shared bandwidth:** everyone in a neighborhood shares the capacity of the local cable line, so speeds can **drop at busy times** (evenings).

### DSL (digital subscriber line)

**Delivered over:** existing **telephone lines** to a **DSL modem**.
- Available wherever there are phone lines, and the phone can be used at the same time.
- **Slower** than cable or fiber, and speed **drops the farther** the customer is from the provider's equipment (the copper signal weakens with distance).
- Common type: **ADSL** (asymmetric DSL) — faster download than upload.
- Many providers are retiring DSL in favor of fiber.

### Satellite

**Delivered over:** a **dish** pointed at satellites.
- Works almost **anywhere** with a clear view of the sky — remote rural areas, ships, disaster zones.
- **Traditional (geostationary) satellites** orbit about 36,000 km (22,000 miles) up. The long round trip gives **high latency, often 600 ms or more** — fine for browsing and email, poor for gaming and video calls.
- **Low Earth orbit (LEO)** services such as Starlink use thousands of satellites much closer to Earth, giving **much lower latency** (tens of milliseconds) and higher speeds.
- **Weather** (heavy rain or snow) and obstructions like trees can interrupt the signal.

### Cellular

**Delivered over:** the mobile carriers' **4G/5G** networks — through a phone **hotspot**, a USB or built-in cellular modem, or a **5G home internet** router.
- **Portable**, and quick to set up — no installation.
- A popular **backup connection** for businesses: if the main line fails, the router fails over to cellular.
- **Downsides:** speed depends on signal and tower congestion; plans may have **data caps**.

### WISP (wireless internet service provider)

**Delivered over:** a **radio link** from the provider's tower to a **fixed antenna** mounted on the customer's building.
- Brings broadband to **rural areas** where running cables isn't worth it.
- Needs **line of sight** (or close to it) to the tower — hills, trees, and new buildings can block it; weather can affect it.

### Choosing a connection

| Situation | Best fit |
|---|---|
| Fastest possible, available at the address | **Fiber** |
| In town, no fiber | **Cable** (or DSL if cable isn't available) |
| Remote cabin, no wired service or cell signal | **Satellite** (LEO if latency matters) |
| Rural home with a WISP tower in sight | **WISP** |
| Temporary job site, or backup when the main line fails | **Cellular** |
| Video calls and uploading large files | Prefer **symmetrical** connections (often fiber) |

> **On the job:** A small business loses all sales every time its cable internet goes down, because its card terminals need the internet. Add a **cellular backup**: a router with a 5G modem that switches over automatically when the cable connection fails.

## Network types

| Type | Name | Covers | Example |
|---|---|---|---|
| **PAN** | Personal area network | A few meters around **one person** | Phone + earbuds + smartwatch over Bluetooth |
| **LAN** | Local area network | One **building** or floor | An office's wired network of PCs, printers, and servers |
| **WLAN** | Wireless LAN | Same as a LAN, but over **Wi-Fi** | A home Wi-Fi network; a coffee shop hotspot |
| **MAN** | Metropolitan area network | A **city** or large campus | A city connecting its libraries, schools, and offices |
| **WAN** | Wide area network | Large distances — **states, countries, the world** | A company linking offices in different cities; the **internet** is the largest WAN |
| **SAN** | Storage area network | Usually one **data center** | A fast, dedicated network connecting servers to shared storage |

**Smallest to largest:** PAN → LAN → MAN → WAN. **SAN** is defined by its **purpose** (storage), not its size.

### A closer look at LAN vs. WAN

- A **LAN** is owned and run by the organization: its own switches, cables, and access points. It's fast and cheap to use once built.
- A **WAN** usually uses connections **leased from a provider** (ISP or telecom company) to join LANs that are far apart. WAN links are slower and cost money every month. When a ticket says "the WAN link is down," a branch office has likely lost its connection to headquarters or the internet.

### SAN vs. NAS

These two are easy to confuse:
- A **NAS** (network-attached storage) is a **device** on the ordinary LAN that shares **files and folders** (e.g. `\\nas\photos`). Common in homes and small offices.
- A **SAN** is a **separate, high-speed network** that gives servers access to storage as if it were a local drive (**block-level** access). Used in data centers, often with **Fibre Channel** or **iSCSI**.

## Exam tips and traps

- **Bandwidth = how much; latency = how long.** "Downloads are fine but calls and games lag" → latency.
- **Traditional satellite** → **high latency**. Available almost anywhere.
- **Cable** → shared with neighbors → slows at busy times.
- **DSL** → phone lines → slower with distance from the provider.
- **Fiber** → fastest, often symmetrical, ends at an ONT.
- **WISP** → fixed wireless antenna on the building, line of sight to a tower.
- **PAN** = Bluetooth around one person. **WLAN** = Wi-Fi. **MAN** = a city. **WAN** = offices in different cities, or the internet. **SAN** = storage network for servers.

## Key takeaways
- Bandwidth (Mbps) is capacity; latency (ms) is delay. Many connections are asymmetrical.
- Fiber: fastest, low latency. Cable: fast, shared, asymmetrical. DSL: phone lines, slows with distance. Satellite: anywhere, high latency unless LEO. Cellular: portable and a good backup. WISP: fixed wireless for rural areas.
- PAN < LAN < MAN < WAN. WLAN is a wireless LAN. SAN is a dedicated storage network (NAS is a file-sharing device on the LAN).
