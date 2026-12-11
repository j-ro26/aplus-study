---
id: core1-2-06
title: IPv4 and IPv6 Addressing
objective: "2.6"
order: 6
---

Every device on a network needs an **IP address** so traffic can find it. A technician must be able to read an address, tell whether it's private or public, set addresses by hand when needed, and spot when something went wrong — like a device that never got an address from DHCP, or a typo in a gateway. Running `ipconfig` (Windows) and reading its output correctly solves a large share of "no internet" tickets.

## IPv4

### How an IPv4 address is built

An IPv4 address is **32 bits** long. To make it readable, it's split into four 8-bit pieces called **octets**, each written as a decimal number from **0 to 255**, separated by dots: `192.168.1.25`. (8 bits can represent 256 values, 0–255 — which is why you'll never see an octet like 300.)

32 bits allow about **4.3 billion** addresses — not enough for every phone, PC, and smart device on Earth. That shortage is why **private addresses with NAT** and **IPv6** exist.

### The settings a device needs

| Setting | Example | What it's for |
|---|---|---|
| **IP address** | 192.168.1.25 | This device's address |
| **Subnet mask** | 255.255.255.0 (also written **/24**) | Which part of the address is the **network** and which part is the **device (host)** |
| **Default gateway** | 192.168.1.1 | The **router** — where traffic goes when the destination is on a **different** network (like the internet) |
| **DNS server** | 192.168.1.1 or 8.8.8.8 | Where to look up names |

### How the subnet mask works

The subnet mask tells the device which addresses are **local** (same network — send directly) and which are **remote** (send to the default gateway).

- `255` in the mask means "this octet is part of the **network**."
- `0` means "this octet identifies the **device**."

| Mask | Short form (CIDR) | Network part | Devices per network |
|---|---|---|---|
| 255.0.0.0 | **/8** | First octet | About 16.7 million |
| 255.255.0.0 | **/16** | First two octets | 65,534 |
| 255.255.255.0 | **/24** | First three octets | **254** (the most common for homes and small offices) |

The **/number** (called **CIDR notation**) counts how many bits of the mask are 1s: 255.255.255.0 = 24 ones = /24.

**Worked example:** a PC is `192.168.1.25 /24`.
- It wants to reach `192.168.1.80`. The first three octets (192.168.1) match → **same network** → it sends directly.
- It wants to reach `142.250.80.46` (a website). The first three octets don't match → **remote** → it sends the traffic to its **default gateway**, the router, which forwards it toward the internet.

In a /24 network, the first address (`192.168.1.0`) identifies the **network itself**, and the last (`192.168.1.255`) is the **broadcast** address — so neither can be given to a device. That leaves 1–254.

**Why the settings matter for troubleshooting:**
- **Wrong default gateway** (or a gateway on a different network): the device reaches local printers and PCs, but **nothing beyond** — no internet.
- **Wrong subnet mask:** the device may think local devices are remote, or remote ones are local — so some connections work and others fail strangely.
- **Wrong or missing DNS server:** everything works **by IP address**, but **names** don't resolve.

> **On the job:** A user's PC was set up by hand with IP `192.168.1.50`, mask `255.255.255.0`, gateway `192.168.10.1`. They can print to the local printer but can't reach the internet. The gateway isn't even on their network (192.168.**10** vs. 192.168.**1**). Fix it to the router's real address, `192.168.1.1` — or better, switch the PC back to DHCP.

### Private vs. public addresses

**Public** addresses are unique across the whole internet and are assigned through ISPs. **Private** addresses are for use **inside** homes and organizations — anyone can use them, the same ranges are reused in millions of networks, and they **can't be reached directly from the internet**.

Memorize the three private ranges:

| Range | CIDR | Common use |
|---|---|---|
| **10.0.0.0 – 10.255.255.255** | 10.0.0.0/8 | Large business networks |
| **172.16.0.0 – 172.31.255.255** | 172.16.0.0/12 | Medium networks |
| **192.168.0.0 – 192.168.255.255** | 192.168.0.0/16 | Home and small office routers |

Watch the 172 range: **172.16 through 172.31** only. `172.32.0.5` and `172.15.0.5` are **public**.

### NAT: how private addresses reach the internet

The router performs **NAT** (network address translation). When a device with a private address sends traffic to the internet, the router **replaces the private source address with its own public address**, remembers which inside device made the request, and passes replies back to it. Dozens of devices can share **one public IP address** this way.

A side effect: devices on the internet **can't start** connections to your private devices, because the router doesn't know which device they're meant for. That's helpful for security. When you *do* need to let traffic in (for example to a game server or camera system), you set up **port forwarding** on the router.

### Special addresses

| Address | Meaning |
|---|---|
| **127.0.0.1** | **Loopback** — "this computer." `ping 127.0.0.1` tests the device's own network software without using the network at all. |
| **169.254.x.x** | **APIPA** (Automatic Private IP Addressing). Windows (and other systems) give themselves one of these when they **can't reach a DHCP server**. |

**APIPA troubleshooting:** if `ipconfig` shows a 169.254 address, the device asked for an address but no DHCP server answered. It can only talk to other devices with 169.254 addresses on the same network — **no internet**. Check:
1. The **physical connection**: cable plugged in, link light on, or connected to the right Wi-Fi.
2. Whether the **DHCP server** (often the router) is running.
3. Then run `ipconfig /release` and `ipconfig /renew` to try again.

## IPv6

### How an IPv6 address is built

An IPv6 address is **128 bits** — four times as long as IPv4 — written as **eight groups of four hexadecimal digits** (0–9 and a–f), separated by colons:

`2001:0db8:0000:0000:0000:0000:0000:0001`

That's about 340 undecillion (3.4 × 10³⁸) addresses — enough that every device can have its own **globally unique** address, with no need for NAT.

### Shortening IPv6 addresses

Two rules make addresses shorter:
1. Drop **leading zeros** in each group: `0db8` → `db8`, `0000` → `0`.
2. Replace **one** run of consecutive all-zero groups with `::` — **only once** per address (otherwise you couldn't tell how many zeros each `::` stood for).

So the address above becomes `2001:db8::1`.

**Another example:** `fe80:0000:0000:0000:0204:61ff:fe9d:f156` → `fe80::204:61ff:fe9d:f156`.

### Types of IPv6 addresses

| Address | Meaning |
|---|---|
| **::1** | **Loopback** (like 127.0.0.1) |
| **fe80::** ... | **Link-local** — every IPv6 device creates one **automatically**; works only on the local network segment and isn't routed. (Similar in spirit to APIPA, but always present, not a sign of failure.) |
| **2000::/3** (addresses starting with **2** or **3**) | **Global unicast** — public, routable on the internet |

IPv6 devices can configure their own global addresses using information from the router (**SLAAC**, stateless address autoconfiguration), or get them from a **DHCPv6** server.

### IPv4 and IPv6 together

Most networks today run **dual stack**: devices have **both** an IPv4 and an IPv6 address and use whichever the destination supports. That's why `ipconfig` usually shows both.

## Static vs. dynamic addresses

| | **Static** | **Dynamic** |
|---|---|---|
| How it's set | **Typed in by hand** on the device | Assigned automatically by **DHCP** |
| Used for | Servers, printers, routers, network devices — things others must always find at the same address | Laptops, phones, most computers |
| Pros | Never changes; doesn't depend on DHCP | No manual work; no typos; settings can be changed centrally |
| Risks | **Typos**, and **IP conflicts** if the address is also handed out by DHCP | Needs a working DHCP server |

**Best practice:** give static addresses from a part of the network **outside the DHCP scope** (or **exclude** them from it). Many admins prefer **DHCP reservations** for printers — the address never changes, but it's still managed centrally.

To set a static address on Windows: **Settings → Network & internet → (Ethernet or Wi-Fi) → IP assignment → Edit → Manual**, then enter the IP address, subnet mask (or prefix length), gateway, and DNS servers.

## Exam tips and traps

- **169.254.x.x** → APIPA → **DHCP failed**. Not a "private address" in the 10/172/192 sense — a sign of a problem.
- **Private ranges:** 10.x.x.x, **172.16–172.31**.x.x, 192.168.x.x. Watch for 172.32 or 172.15 traps.
- **Works locally, no internet** → check the **default gateway**. **Works by IP but not by name** → check **DNS**.
- **255.255.255.0 = /24.** Same first three octets = same network.
- **IPv6: 128 bits, hex, colons. `::` can appear only once.**
- **Loopback:** 127.0.0.1 (IPv4) and ::1 (IPv6). **Link-local:** fe80:: (IPv6).
- **Static** for servers, printers, and routers; **dynamic** (DHCP) for everyone else.

## Key takeaways
- IPv4: 32 bits in four octets (0–255). IPv6: 128 bits in eight hex groups; drop leading zeros, and `::` replaces one run of zeros.
- Devices need an IP address, subnet mask, default gateway, and DNS server. The mask decides local vs. remote; remote traffic goes to the gateway.
- Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. NAT lets private devices share one public address.
- 169.254.x.x = APIPA = DHCP failed. 127.0.0.1 / ::1 = loopback. fe80:: = IPv6 link-local.
- Static addresses for devices others must find; dynamic (DHCP) for the rest. Avoid conflicts by keeping statics out of the DHCP scope.
