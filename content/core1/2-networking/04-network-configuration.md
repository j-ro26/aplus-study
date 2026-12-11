---
id: core1-2-05
title: "DNS, DHCP, VLANs, and VPNs"
objective: "2.4"
order: 4
---

This lesson covers how four core network services are **configured**: DNS records, DHCP settings, VLANs, and VPNs.

## DNS records

A DNS server stores **records**. Each record type answers a different question about a domain name.

| Record | Answers | Example |
|---|---|---|
| **A** | What's the **IPv4** address for this name? | `example.com → 203.0.113.10` |
| **AAAA** | What's the **IPv6** address for this name? | `example.com → 2001:db8::10` |
| **CNAME** | Is this name an **alias** for another name? | `www.example.com → example.com` |
| **MX** | Which server receives **email** for this domain? | `example.com → mail.example.com` |
| **TXT** | Any **text** the domain owner wants to publish — often used for email security (below). | |

**Memory tip:** an IPv6 address is **four times** as long as an IPv4 address (128 bits vs. 32), and **AAAA** has **four** A's.

### Fighting spam with TXT records

Anyone can *claim* to send email from your domain. Three TXT-record checks help receiving servers spot fakes:

| Check | What it does |
|---|---|
| **SPF** (Sender Policy Framework) | Lists which mail servers are **allowed to send** email for the domain. |
| **DKIM** (DomainKeys Identified Mail) | Adds a **digital signature** to outgoing email; the public key to check it is published in DNS. |
| **DMARC** (Domain-based Message Authentication, Reporting, and Conformance) | Tells receivers **what to do** when SPF or DKIM checks fail (nothing, quarantine, or reject) and where to send **reports**. |

## DHCP settings

A DHCP server hands out IP settings automatically. Getting an address takes four messages, remembered as **DORA**: **D**iscover → **O**ffer → **R**equest → **A**cknowledge.

| Setting | Meaning |
|---|---|
| **Scope** | The range of addresses the server can hand out, e.g. 192.168.1.100–192.168.1.200. |
| **Lease** | How long a device may keep its address before renewing it. |
| **Reservation** | A specific address always given to one device, matched by its **MAC address**. Good for printers. |
| **Exclusion** | Addresses inside the scope that DHCP must **never** hand out — e.g. ones already used by servers with static addresses. |

**Reservation vs. exclusion:** a reservation says "always give *this* address to *this* device." An exclusion says "never give these addresses to anyone."

## VLANs (virtual LANs)

A **VLAN** splits one physical switch into several separate logical networks. Devices on different VLANs can't talk directly — traffic must go through a router or firewall, where it can be controlled.

Typical use: staff computers on one VLAN, guest Wi-Fi on another, IoT devices on a third — all on the same switches. VLANs need a **managed switch**.

## VPNs (virtual private networks)

A **VPN** creates an **encrypted tunnel** across the internet, so traffic can't be read along the way.

- **Client-to-site (remote access):** one user's laptop connects securely to the office network from home or a café.
- **Site-to-site:** two offices' networks are joined permanently, as if they were one network.

## Key takeaways
- A = IPv4, AAAA = IPv6, CNAME = alias, MX = mail server, TXT = text (SPF, DKIM, DMARC).
- SPF = who may send; DKIM = signature; DMARC = what to do on failure + reports.
- DHCP: scope = range, lease = time, reservation = fixed address for one MAC, exclusion = never hand out.
- VLAN = separate logical networks on one switch. VPN = encrypted tunnel over the internet.
