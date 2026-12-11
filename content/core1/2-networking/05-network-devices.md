---
id: core1-2-02
title: Network Devices
objective: "2.5"
order: 5
---

A network is built from devices that each have one job: **connect** computers together, **move traffic between** networks, **protect** the network, **power** devices, or **bring internet service** into the building. A technician needs to recognize each one, know what it's for, and know which one to suspect when something breaks.

## The network interface card (NIC) and MAC address

A **NIC** (network interface card, or network adapter) is the hardware that connects a device to a network — an **Ethernet port** for wired networks or a **wireless adapter** for Wi-Fi. Most are built into the motherboard; add-in cards (PCIe or USB) can add faster speeds, more ports, or fiber connections.

On a wired NIC, the **link light** shows a working connection to the switch, and an **activity light** blinks as data moves. No link light → check the cable, the switch port, or the NIC.

### The MAC address

A **MAC (media access control) address** is the **physical address** assigned to a network adapter by its manufacturer.

- It's **48 bits**, written as **12 hexadecimal digits** (0–9 and A–F) in pairs: `00:1A:2B:3C:4D:5E` (Windows shows dashes: `00-1A-2B-3C-4D-5E`).
- The **first half** (the **OUI**, organizationally unique identifier) identifies the **manufacturer**; the second half identifies the specific adapter.
- **Switches** use MAC addresses to deliver traffic **within** a local network. **Routers** use **IP addresses** to move traffic **between** networks.
- Find it on Windows with `ipconfig /all` (listed as "**Physical Address**").

**MAC vs. IP address:** the MAC address is like a person's name — it stays with the device. The IP address is like a mailing address — it changes when the device moves to a different network.

MAC addresses are used for **DHCP reservations** and **MAC filtering** on access points. Note that many phones and laptops now use a **random (private) MAC address** for each Wi-Fi network, for privacy — so a reservation or MAC filter may not recognize them unless that feature is turned off for the network.

## Connecting devices on the same network

### Hub (legacy)

An old device that repeats every incoming signal out of **every** port. Every device shares the bandwidth, and every device sees everyone's traffic. You may see hubs mentioned in comparisons, but they're essentially obsolete.

### Switch

Connects devices on the same **local network (LAN)**. A switch **learns** which MAC address is on each port (by watching traffic) and stores it in a **MAC address table**. After that, it sends each frame **only to the port** where the destination device is. That means less wasted traffic, and each port gets its full speed.

| | **Unmanaged switch** | **Managed switch** |
|---|---|---|
| Setup | **Plug and play** — no settings | Configured through a web page or command line |
| Features | Just forwards traffic | **VLANs**, **QoS** (quality of service — prioritizing traffic like voice calls), **port mirroring** (copying traffic for monitoring), port security, disabling unused ports, monitoring with statistics |
| Cost | Cheap | More expensive |
| Where | Homes, small offices, adding ports at a desk | Businesses |

> **On the job:** A small office wants its guest Wi-Fi kept apart from the staff network, and its VoIP phones' calls to stay clear even when someone downloads a big file. Both need a **managed switch**: VLANs for the separation, QoS for the call priority.

### Access point (AP)

Lets **wireless** devices join a **wired** network — think of it as a switch port for Wi-Fi. It connects to the switch with an Ethernet cable. Businesses use several APs across a building, often managed centrally by a **wireless controller** (hardware or cloud) so they share settings and hand users off as they walk around.

### Patch panel

A panel of ports, usually in a **wiring closet** or **rack**, where the cables from wall jacks around the building end. The building's cables are **punched down** on the back of the panel permanently; short **patch cables** connect the front ports to the switch.

**Why use one?** The long cables in walls and ceilings are fragile and hard to replace. With a patch panel, they're never moved — to change which switch port an office uses, you just move a short patch cable. It also keeps the closet **organized and labeled** (e.g. panel port 24 = Room 112, jack B).

## Connecting networks to each other

### Router

Moves traffic **between different networks** using **IP addresses** — for example between an office network and the internet, or between two VLANs. Each network has a **default gateway**: the router address that devices send traffic to when it's meant for another network.

Most home and small-office "routers" are actually **several devices in one box**: router + switch + access point + firewall + DHCP server + DNS forwarder. They also do **NAT** (network address translation), which lets all the private-addressed devices inside share one public IP address on the internet (covered in the IP addressing lesson).

### Firewall

Filters traffic, **allowing or blocking** it based on rules — such as source and destination **IP addresses**, **port numbers**, and protocols. By default, a typical firewall **blocks unrequested incoming traffic** from the internet while allowing replies to connections started from inside.

- **Network (hardware) firewall:** a device or appliance protecting a **whole network**, at the edge between it and the internet (or between internal networks).
- **Host-based (software) firewall:** runs **on one computer** and protects just that computer — like **Windows Defender Firewall**.

Using both is common: the network firewall protects everything, and host firewalls protect each PC even from other devices inside the network.

## Getting internet service into the building

The ISP's line arrives at a device that converts its signal to **Ethernet** for your router.

| Device | Connects to | What it does |
|---|---|---|
| **Cable modem** | **Coaxial** cable from a cable TV provider (F-type connector) | Converts the cable signal to Ethernet. Uses the **DOCSIS** standard. |
| **DSL modem** | **Telephone lines** (RJ11 connector) | Sends data over phone wiring; slower the farther you are from the provider's equipment |
| **ONT** (optical network terminal) | **Fiber-optic** lines | Converts **light** signals into electrical Ethernet signals. Often mounted on a wall in a garage or utility room. |

Many ISPs provide a **gateway**: a modem and router (and Wi-Fi) combined in one box.

> **On the job:** A home user's internet is down. Restart in order: **modem/ONT first** (wait for its lights to settle), then the **router**. Check the modem's lights: if it shows no online/sync light, the problem is the ISP's line, not the home network — call the ISP.

## Power over Ethernet (PoE)

**PoE** sends electrical power **and** data over the same Ethernet cable. Devices like **access points, IP phones, and security cameras** often sit on ceilings or walls far from outlets — PoE means one cable does everything, and they can all be powered (and backed up by a UPS) from the wiring closet.

| Standard | Name | Max power per port (from the switch) | Power available at the device |
|---|---|---|---|
| **802.3af** | PoE | **15.4 W** | 12.95 W |
| **802.3at** | PoE+ | **30 W** | 25.5 W |
| **802.3bt** | PoE++ (4PPoE) | **60 W** (Type 3) or **90 W** (Type 4) | 51 W (Type 3) or 71.3 W (Type 4) |

Some power is lost in the cable, which is why the device receives less than the switch sends.

### Ways to provide PoE

- **PoE switch:** powers each port itself. Watch the switch's **total PoE budget** — a switch might supply 30 W per port but only 370 W total, so it can't power every port at full power at once.
- **PoE injector:** a small box between a non-PoE switch and one device. Plug the switch into the injector's data port, the device into its power-plus-data port, and the injector into an outlet. Good for adding **one or two** PoE devices.

**Compatibility:** PoE equipment **negotiates** power first, so a PoE switch won't send power to a laptop or other device that doesn't support it. A device needing more power than the port offers (e.g. a PoE++ camera on a PoE+ port) may not work or may run with features disabled.

> **On the job:** A new pan-tilt-zoom security camera powers on, but its motor and heater don't work. Its specs say 802.3bt, but the switch port is 802.3at (PoE+), limited to 30 W. Move it to a PoE++ port or use an 802.3bt injector.

## Hub vs. switch vs. router — quick check

| Device | Network layer it works with | Sends traffic to |
|---|---|---|
| **Hub** | Same network | **Every** port |
| **Switch** | Same network, using **MAC addresses** | **Only** the right port |
| **Router** | **Between** networks, using **IP addresses** | The next network toward the destination |

## Exam tips and traps

- **Switch = within a network (MAC). Router = between networks (IP).** Hubs send to everyone.
- **Need VLANs, QoS, or port mirroring** → **managed** switch.
- **Fiber into the house** → ONT. **Coax** → cable modem. **Phone line** → DSL modem.
- **PoE: af = 15.4 W, at (PoE+) = 30 W, bt (PoE++) = 60/90 W.** Know which standard a device needs.
- **One PoE device on a non-PoE switch** → **PoE injector**.
- **MAC address**: 48 bits, 12 hex digits, first half = manufacturer. Find it with `ipconfig /all` ("Physical Address").
- **Network firewall** protects a whole network; **host-based firewall** protects one computer.
- **Patch panel** = where building cables end, connected to the switch by short patch cables.

## Key takeaways
- NICs connect devices; each has a 48-bit MAC address (first half = manufacturer). Phones may use random MACs per network.
- Switches learn MAC addresses and forward only where needed. Managed switches add VLANs, QoS, and monitoring; unmanaged are plug and play.
- Access points add Wi-Fi to a wired network. Patch panels organize building cabling.
- Routers connect networks using IP addresses (home routers combine many roles). Firewalls allow or block traffic by rules, for a network or a single host.
- Cable modem = coax, DSL = phone line, ONT = fiber.
- PoE: af 15.4 W, at 30 W, bt 60/90 W. Use a PoE switch (watch the power budget) or an injector.
