---
id: core1-2-02
title: Network Devices
objective: "2.5"
order: 5
---

A network is built from devices that each have one job: connect computers together, move traffic between networks, or protect and power the network. A technician needs to recognize each one and know what it's for.

## Connecting devices on the same network

**Network interface card (NIC)** — the hardware in a computer that connects it to a network, wired (Ethernet port) or wireless. Every NIC has a unique hardware address called a **MAC address**.

### The MAC address
A **MAC (media access control) address** is the physical address burned into a network adapter by its manufacturer.

- It's **48 bits**, written as 12 hexadecimal digits in pairs: `00:1A:2B:3C:4D:5E` (or `00-1A-2B-3C-4D-5E` on Windows).
- The **first half** identifies the manufacturer; the second half identifies the specific adapter.
- Switches use MAC addresses to deliver traffic within a local network. Routers use **IP addresses** to move traffic between networks.
- Find it on Windows with `ipconfig /all` (listed as "Physical Address").

**MAC vs. IP address:** the MAC address is like a person's name — it stays with the device. The IP address is like a mailing address — it changes when the device joins a different network.

**Hub** — an old device that repeats every incoming signal out to *every* port. Simple but wasteful, and everyone shares the bandwidth. Rarely used today.

**Switch** — connects devices on the same local network (LAN). Unlike a hub, it learns which MAC address is on which port and sends traffic **only where it needs to go**.

- **Unmanaged switch:** plug and play, no settings. Common in homes and small offices.
- **Managed switch:** can be configured — for example to split the network into **VLANs** (virtual LANs), prioritize traffic, or monitor ports. Common in businesses.

**Access point (AP)** — lets wireless devices join a wired network. Think of it as a switch port for Wi-Fi.

**Patch panel** — a panel of ports where cables from around a building end. Short "patch cables" then connect each port to the switch. It keeps wiring organized and makes changes easy.

## Connecting networks to each other

**Router** — moves traffic **between different networks** using IP addresses — for example between your home network and the internet. Most home "routers" are actually several devices in one box: router + switch + access point + firewall.

**Firewall** — filters traffic, allowing or blocking it based on rules (such as port numbers and addresses). It can be a hardware device or software on a computer.

## Getting internet service into the building

| Device | Connects to |
|---|---|
| **Cable modem** | Coaxial cable from a cable TV provider |
| **DSL modem** | Telephone lines |
| **ONT** (optical network terminal) | Fiber-optic lines — converts light signals to Ethernet |

## Power over Ethernet (PoE)

**PoE** sends electrical power *and* data over the same Ethernet cable, so devices like access points, IP phones, and security cameras don't need a separate power outlet.

| Standard | Name | Max power per port |
|---|---|---|
| 802.3af | PoE | 15.4 W |
| 802.3at | PoE+ | 30 W |
| 802.3bt | PoE++ | 60 W (Type 3) or 90 W (Type 4) |

If a switch doesn't support PoE, a **PoE injector** can add power to a single cable.

## Hub vs. switch vs. router — quick check
- Same network, sends to everyone → **hub**
- Same network, sends only to the right device (MAC addresses) → **switch**
- Between different networks (IP addresses) → **router**

## Key takeaways
- Switches connect devices within a network; routers connect networks.
- Managed switches can be configured (VLANs); unmanaged switches cannot.
- PoE delivers power over Ethernet — know af, at, and bt.
