---
id: core1-5-05
title: Troubleshooting Network Issues
objective: "5.5"
order: 5
---

"The internet is down" can mean dozens of different problems. A technician narrows it down by asking: **Is it one device or everyone? Wired or wireless? Is it slow, unreliable, or completely down?** This lesson builds on the Networking lessons.

## Helpful commands

These commands (covered fully in Core 2) are the first tools for most network problems:

| Command | Use |
|---|---|
| `ipconfig` (Windows) | Shows the device's IP address, subnet mask, and default gateway. A **169.254.x.x** address means DHCP failed. |
| `ping` | Tests whether another device answers, and how long replies take (latency). |
| `tracert` (Windows) / `traceroute` | Shows each router hop on the way to a destination — where delays or failures happen. |
| `nslookup` | Tests DNS name lookups. |

## Connectivity problems

| Symptom | Likely causes | What to check |
|---|---|---|
| **Limited connectivity** | The device is connected to the local network but **can't reach the internet**. Often a DHCP failure (169.254.x.x **APIPA** address), a wrong default gateway, or a problem with the router or internet service. | `ipconfig`; renew the address; check the router and modem. |
| **Intermittent wireless connectivity** | Weak signal (too far from the access point, walls), **interference**, overlapping channels, or a device switching between access points. | Signal strength; a **Wi-Fi analyzer** for channel overlap; move closer or add access points. |
| **Intermittent internet connectivity** | Problems with the modem/ONT or the provider's service, a loose cable, or an overheating or failing router. | Check whether *all* devices drop at the same time (points to the router/ISP); restart the modem and router; check the provider's outage status. |
| **Authentication failures** | Wrong Wi-Fi password, expired or locked user account, incorrect time on the device, or a problem with the authentication server (e.g. **RADIUS**) on enterprise Wi-Fi. | Re-enter credentials; check the account; check the clock; check the authentication server. |

## Performance problems

| Symptom | Meaning and causes | What to check |
|---|---|---|
| **Slow network speeds** | Too many users or devices, large downloads or backups, weak Wi-Fi signal, a slow internet plan, or a cable/port running at a lower speed than it should. | Speed test; what's using bandwidth; link speed on the network adapter. |
| **High latency** | **Latency** is the delay before data arrives. High latency makes everything feel sluggish. Causes: a congested network, a distant server, or satellite connections. | `ping` times; `tracert` to see where delays start. |
| **Jitter** | **Jitter** is **variation** in latency — packets arrive unevenly, some fast and some slow. Real-time traffic suffers most. | Repeated `ping` results that vary widely; network congestion. |
| **Poor VoIP quality** | Choppy, robotic, or dropped voice calls over the internet (**VoIP** = Voice over IP). Usually caused by **jitter**, **high latency**, or **packet loss** — voice needs a steady stream, not just speed. | Fix jitter and congestion; configure **QoS** (quality of service) on the router to prioritize voice traffic. |
| **External interference** | Other devices using the same radio frequencies — microwave ovens, cordless phones, Bluetooth devices, and neighbors' Wi-Fi, especially on **2.4 GHz**. | A Wi-Fi analyzer; switch to a less crowded channel or to 5/6 GHz; move the access point away from interference sources. |

## Port flapping

**Port flapping** means a switch port **repeatedly goes up and down** — connecting and disconnecting over and over. Users see their connection drop and return.

Common causes: a **damaged cable** or loose connector, a failing network card, or a misconfiguration (such as a speed/duplex mismatch). Switches log these events, so check the switch logs, then swap the cable and test the port.

## Key takeaways
- First ask: one device or everyone? Wired or wireless? Slow or down?
- 169.254.x.x = DHCP failed. Connected but no internet = limited connectivity (DHCP, gateway, router, ISP).
- Latency = delay. Jitter = uneven delay. Both ruin VoIP calls — use QoS.
- Interference is worst on 2.4 GHz (microwaves, cordless phones, Bluetooth).
- Port flapping = a switch port going up and down — check the cable first.
