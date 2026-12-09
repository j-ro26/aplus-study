---
id: core1-2-06
title: IPv4 and IPv6 Addressing
objective: "2.6"
order: 6
---

Every device on a network needs an **IP address** so traffic can find it. A technician must be able to read an address, tell whether it's private or public, and spot when something went wrong — like a device that never got an address from DHCP.

## IPv4

An IPv4 address is **32 bits**, written as four numbers from 0 to 255 separated by dots: `192.168.1.25`.

That allows about 4.3 billion addresses — not enough for every device on Earth, which is why private addresses and IPv6 exist.

### The settings a device needs

| Setting | Example | What it's for |
|---|---|---|
| **IP address** | 192.168.1.25 | This device's address |
| **Subnet mask** | 255.255.255.0 (also written **/24**) | Which part of the address is the network and which is the device. With /24, the first three numbers are the network. |
| **Default gateway** | 192.168.1.1 | The router — where traffic goes when the destination is on a *different* network (like the internet). |
| **DNS server** | 192.168.1.1 or 8.8.8.8 | Where to look up names |

If the default gateway is wrong, a device can reach things on its own network but **not the internet**.

### Private vs. public addresses

**Private** addresses are used inside homes and offices and can't be reached directly from the internet. The router translates them to its one **public** address (this is called **NAT**, network address translation).

Memorize the three private ranges:

| Range | Common use |
|---|---|
| **10.0.0.0 – 10.255.255.255** | Large business networks |
| **172.16.0.0 – 172.31.255.255** | Medium networks |
| **192.168.0.0 – 192.168.255.255** | Home and small office routers |

Any address outside these (and a few special ranges) is **public**.

### Special addresses

| Address | Meaning |
|---|---|
| **127.0.0.1** | **Loopback** — "this computer." Used to test the device's own network software. |
| **169.254.x.x** | **APIPA** (automatic private IP addressing). Windows gives itself one of these when it **can't reach a DHCP server**. |

**Troubleshooting tip:** if `ipconfig` shows a 169.254 address, the device couldn't get an address from DHCP. Check the cable or Wi-Fi connection, and whether the DHCP server is working. The device can only talk to others with 169.254 addresses — no internet.

## IPv6

An IPv6 address is **128 bits**, written as eight groups of four hexadecimal digits separated by colons:

`2001:0db8:0000:0000:0000:0000:0000:0001`

That's enough addresses for practically unlimited devices. Two rules make addresses shorter:

1. Drop **leading zeros** in each group: `0db8` → `db8`, `0000` → `0`.
2. Replace **one** run of all-zero groups with `::` (only once per address).

So the address above becomes `2001:db8::1`.

| IPv6 address | Meaning |
|---|---|
| **::1** | Loopback (like 127.0.0.1) |
| **fe80::** ... | **Link-local** — every IPv6 device creates one automatically; works only on the local network |

## Static vs. dynamic addresses

| | Static | Dynamic |
|---|---|---|
| How it's set | Typed in by hand | Assigned automatically by **DHCP** |
| Used for | Servers, printers, routers — devices others must always find at the same address | Laptops, phones, most computers |
| Risk | Typos, or **IP conflicts** if two devices get the same address | Needs a working DHCP server |

## Key takeaways
- IPv4 = 32 bits, dotted decimal. IPv6 = 128 bits, hexadecimal with colons; `::` replaces one run of zeros.
- Private ranges: 10.x, 172.16–31.x, 192.168.x. Everything else is (mostly) public.
- 169.254.x.x = APIPA = DHCP failed. 127.0.0.1 / ::1 = loopback. fe80:: = IPv6 link-local.
- A device needs an IP address, subnet mask, default gateway, and DNS server.
