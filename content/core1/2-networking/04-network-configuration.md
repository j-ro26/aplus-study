---
id: core1-2-05
title: "DNS, DHCP, VLANs, and VPNs"
objective: "2.4"
order: 4
---

The previous lesson covered **what** DNS and DHCP servers do. This lesson covers how they're **configured** — DNS records and DHCP settings — plus two tools for shaping networks: **VLANs**, which split one physical network into several, and **VPNs**, which securely connect remote users and offices.

## DNS records

A DNS server stores **records** for each domain (a **zone**). Each record type answers a different question about a name.

| Record | Answers | Example |
|---|---|---|
| **A** | What's the **IPv4** address for this name? | `example.com → 203.0.113.10` |
| **AAAA** | What's the **IPv6** address for this name? | `example.com → 2001:db8::10` |
| **CNAME** (canonical name) | Is this name an **alias** for another name? | `www.example.com → example.com` |
| **MX** (mail exchanger) | Which server receives **email** for this domain? | `example.com → mail.example.com` |
| **TXT** (text) | Any **text** the domain owner wants to publish — mostly used for **email security** and for **proving domain ownership** to services like Microsoft 365 or Google. | `v=spf1 include:_spf.google.com ~all` |

**Memory tip:** an IPv6 address is **four times** as long as an IPv4 address (128 bits vs. 32), and **AAAA** has **four** A's.

### How the records work together

- **CNAME saves work.** If `www`, `shop`, and `support` are all CNAMEs pointing to `example.com`, changing the one A record for `example.com` updates all of them.
- **MX records point to a name, not an IP address**, and that name needs its own A (or AAAA) record. MX records also have a **priority** number: mail goes to the **lowest** number first, and to the others as backups.
- **TTL (time to live):** every record says how long other servers may **cache** it. When you change a record, some users keep getting the old answer until their cached copy expires — this delay is often called **DNS propagation**. Lowering the TTL a day before a planned change makes the switch faster.

> **On the job:** A company moves its email to a new provider. The admin updates the **MX records** to the new provider's servers and adds the provider's **TXT records** (for domain verification and SPF). For a few hours, some mail still arrives at the old system until cached records expire — so the old mailboxes are kept running until the TTL has passed.

### Fighting spam with TXT records

Email was designed without any way to prove who sent a message, so anyone can *claim* to send email from your domain (**spoofing**) — a favorite phishing trick. Three checks, all published as **TXT records** in DNS, let receiving servers spot fakes:

| Check | What it does | How it works |
|---|---|---|
| **SPF** (Sender Policy Framework) | Lists which mail servers are **allowed to send** email for the domain | The receiving server looks up the sending domain's SPF record and checks whether the message came from a listed server |
| **DKIM** (DomainKeys Identified Mail) | Adds a **digital signature** to each outgoing email | The sending server signs the message with a **private key**; the receiver checks it with the **public key** published in DNS. If the message was changed in transit, the signature fails. |
| **DMARC** (Domain-based Message Authentication, Reporting, and Conformance) | Tells receivers **what to do** when SPF or DKIM checks fail, and where to send **reports** | Policy options: **none** (just report), **quarantine** (send to spam), or **reject** (block) |

**SPF = who may send. DKIM = signed and unchanged. DMARC = the policy and the reports.** They work best together.

> **On the job:** A company's invoices keep landing in customers' spam folders. Checking DNS shows no SPF or DKIM records for the new email service. Adding them (from the provider's setup instructions) lets receiving servers verify the mail, and delivery improves.

## DHCP settings

### How DHCP works: DORA

A new device doesn't have an IP address yet, so it can't send a normal message to a specific server. Instead, it **broadcasts** — sends to every device on the local network. Getting an address takes four messages, remembered as **DORA**:

1. **Discover:** the client broadcasts, "Is there a DHCP server out there?"
2. **Offer:** a DHCP server answers, "You can have 192.168.1.120."
3. **Request:** the client says, "I'd like 192.168.1.120, please."
4. **Acknowledge:** the server confirms, and sends the rest of the settings (subnet mask, gateway, DNS servers, lease time).

**Broadcasts don't cross routers.** On a network with several subnets or VLANs, a router or switch must forward DHCP requests to the server — a feature called a **DHCP relay** (or IP helper). Otherwise, devices on the other subnets get no address.

### The settings

| Setting | Meaning |
|---|---|
| **Scope** | The **range of addresses** the server can hand out on one network, e.g. 192.168.1.100–192.168.1.200, along with that network's settings (subnet mask, gateway, DNS servers). A server serving several networks has one scope for each. |
| **Lease** | How long a device may keep its address. The client tries to **renew** it partway through (normally at **half** the lease time), so a device that stays connected keeps the same address. Unrenewed addresses return to the pool. Short leases suit busy guest Wi-Fi; longer ones suit offices. |
| **Reservation** | A specific address **always** given to one device, matched by its **MAC address**. Good for printers and other devices people need to find at a fixed address, while still managing them through DHCP. |
| **Exclusion** | Addresses inside the scope that DHCP must **never** hand out — e.g. ones already used by servers and routers with **static** addresses. Prevents two devices getting the same address (an **IP conflict**). |

**Reservation vs. exclusion:** a reservation says "always give *this* address to *this* device." An exclusion says "never give these addresses to anyone."

### Useful commands (Windows)

- `ipconfig /all` — shows the current address, the DHCP server, and when the lease was obtained and expires.
- `ipconfig /release` then `ipconfig /renew` — gives up the current address and asks for a new one (runs DORA again).

### Common DHCP problems

| Problem | Likely cause |
|---|---|
| Devices get **169.254.x.x** addresses | No DHCP server answered: server down, network cable/Wi-Fi problem, or a missing DHCP relay |
| New devices can't get addresses, but existing ones work | The **scope is full** (all addresses leased). Shorten the lease or enlarge the scope. |
| Devices get addresses from the **wrong network** | A **rogue DHCP server** — often a home router someone plugged into the office network |
| "IP address conflict" warnings | A static address inside the scope that wasn't **excluded** |

## VLANs (virtual LANs)

### How they work

Normally, every device plugged into a switch is on the same network and can talk to every other device. A **VLAN** splits one physical switch (or a group of switches) into several **separate logical networks**. Each switch port is assigned to a VLAN (by its number, like VLAN 10 or VLAN 20).

- Devices on **different VLANs can't talk directly**, even on the same switch. Their traffic must go through a **router or firewall**, where rules decide what's allowed.
- Each VLAN is its own **broadcast domain** — broadcasts stay inside it — and usually its own **subnet** and DHCP scope.
- When VLANs span several switches, the links between switches are **trunk ports**, which carry many VLANs at once by adding a **tag** to each frame saying which VLAN it belongs to (the **802.1Q** standard). Ports for ordinary devices are **access ports**, each in one VLAN.

VLANs need a **managed switch**.

### Why use VLANs

- **Security:** keep guest Wi-Fi, IoT devices, and cameras away from staff computers and servers. If a smart TV is hacked, the attacker can't reach the accounting PCs directly.
- **Organization:** group devices by department or purpose, regardless of where they're plugged in.
- **Performance:** smaller broadcast domains mean less unnecessary traffic.
- **Voice:** many offices put **VoIP phones** on their own VLAN so calls get priority.

> **On the job:** A dental office's patient records must be protected, but the waiting room needs free Wi-Fi. Put the **guest Wi-Fi on its own VLAN** that can reach only the internet, and keep the office computers on a separate VLAN.

## VPNs (virtual private networks)

### How they work

A **VPN** creates an **encrypted tunnel** across the internet. Traffic is encrypted before it leaves the device and decrypted only at the other end of the tunnel, so anyone in between — on café Wi-Fi, at the ISP — sees only scrambled data. To the office network, a remote laptop on the VPN looks almost as if it were plugged in at the office.

| Type | What it does | Typical use |
|---|---|---|
| **Client-to-site** (remote access) | One user's device connects to the office network using **VPN client software** | Working from home or traveling |
| **Site-to-site** | Two networks are joined **permanently** by VPN devices (routers or firewalls) at each end. Users don't run any software. | Connecting a branch office to headquarters |

### Full tunnel vs. split tunnel

- **Full tunnel:** **all** the remote device's traffic, including general web browsing, goes through the VPN to the office. More secure and controllable, but uses office bandwidth and can be slower.
- **Split tunnel:** only traffic **for the company network** goes through the VPN; everything else goes straight to the internet. Faster, but less protection for that other traffic.

Common VPN technologies include **IPsec**, **SSL/TLS VPNs** (which can work through a web browser or app), and **WireGuard**.

> **On the job:** A remote employee connects to the VPN, but can't reach the file server by name — only by IP address. The VPN isn't giving them the company's **DNS server**, so internal names can't be resolved. Fix the VPN's DNS settings.

## Exam tips and traps

- **A = IPv4, AAAA = IPv6, CNAME = alias, MX = email, TXT = text (SPF, DKIM, DMARC, verification).**
- **Email moving to a new provider** → update **MX** records. **Emails marked as spam/spoofed** → set up **SPF, DKIM, DMARC**.
- **SPF** = allowed senders. **DKIM** = signature. **DMARC** = policy on failure + reports.
- **DORA**: Discover, Offer, Request, Acknowledge.
- **Reservation** = same address for one MAC every time. **Exclusion** = never hand out these addresses. **Scope** = the range. **Lease** = how long.
- **169.254.x.x** → DHCP failed. **Scope exhausted** → new devices can't get addresses.
- **VLANs** need a **managed switch**; devices on different VLANs need a **router** to communicate.
- **Client-to-site** = one user; **site-to-site** = two offices. **Split tunnel** sends only company traffic through the VPN.

## Key takeaways
- DNS records: A, AAAA, CNAME, MX (with priority), TXT. TTL controls caching; changes take time to spread.
- SPF, DKIM, and DMARC (TXT records) stop spoofed email: allowed senders, signatures, and the policy plus reports.
- DHCP uses DORA broadcasts (forwarded across routers by a DHCP relay). Scope = range; lease = time (renewed at half); reservation = fixed address by MAC; exclusion = never hand out.
- VLANs split a managed switch into separate networks for security and organization; trunk ports carry tagged traffic for many VLANs.
- VPNs encrypt traffic through the internet: client-to-site for remote users, site-to-site for offices; full vs. split tunnel.
