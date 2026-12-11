---
id: core1-2-04
title: Network Services
objective: "2.3"
order: 3
---

A **server** is a computer (or a program on one) that provides a **service** to other devices — the **clients** — on the network. Many services run quietly in the background, but when one fails, users notice fast: "the internet is down," "I can't print," "I can't log in." Knowing what each server does lets you trace a symptom back to the service behind it.

## How the services work together

Here's what happens behind the scenes when an employee arrives and starts work:

1. The laptop joins the network and asks a **DHCP server** for an IP address and network settings.
2. The user signs in. An **authentication (AAA) server** checks their password — which only works if the **NTP server** has kept the clocks in sync.
3. The user opens a mapped drive on the **file server** and sends a document to the **print server**.
4. They check email from the **mail server**, which has already passed incoming messages through a **spam gateway**.
5. They open the company's web app. A **DNS server** turns its name into an IP address, a **load balancer** sends them to one of several **web servers**, and the app pulls data from a **database server**.
6. Every device logs what happened to a **syslog server**.

## Server roles

### DNS server

**DNS (Domain Name System)** translates names people can remember (`example.com`) into IP addresses computers use (`203.0.113.10`).

**How a lookup works:**
1. The computer checks its own **cache** (recent answers it has saved).
2. If the answer isn't there, it asks its configured **DNS server** (usually provided by DHCP — often the router, the company's server, or the ISP's).
3. If that server doesn't know, it asks other DNS servers on the internet, starting from the **root servers**, then the servers for the ending (`.com`), then the domain's own **authoritative** server, which holds the real records.
4. The answer comes back, and every server along the way **caches** it for a while, so the next lookup is instant.

**Symptom of DNS failure:** websites "don't work," but **pinging an IP address works**. The connection is fine; only the name lookup is broken. (The DNS **records** themselves are covered in the next lesson.)

### DHCP server

**DHCP (Dynamic Host Configuration Protocol)** automatically gives devices an **IP address, subnet mask, default gateway, and DNS server**. Without it, every device would need to be set up by hand. In homes and small offices the **router** is usually the DHCP server; in companies it's often a Windows Server.

**Symptom of DHCP failure:** new devices get a **169.254.x.x** address (APIPA — covered in the IP addressing lesson) and can't reach anything.

### File server (fileshare)

Stores **shared files and folders** in one central place. Benefits: everyone works on the same copy, **permissions** control who can open what, and the server is **backed up** centrally instead of each PC. Windows file sharing uses **SMB** (port 445); users reach shares by a path like `\\fileserver\accounting` or as a **mapped drive** (e.g. `S:`).

A **NAS** (network-attached storage) device is a small, dedicated file server common in small offices and homes.

### Print server

Manages **shared printers** and their **print queues**. Instead of installing each printer separately on every PC, computers send jobs to the print server, which:
- **Queues** jobs from many users and sends them to the printer in order.
- Hands out the correct **printer drivers** to clients automatically.
- Lets admins control **who may print**, and track usage.

**Symptom:** if jobs pile up and nothing prints, check the **queue** for a stuck job, and the print server's **spooler** service.

### Mail server

Sends, receives, and stores email. It **sends and relays** with **SMTP** and lets users **retrieve** mail with **IMAP** or **POP3**. Many companies now use **cloud** mail servers (Microsoft 365, Google Workspace) instead of running their own.

### Web server

Hosts **websites and web apps**, answering requests over **HTTP (80)** and **HTTPS (443)**. Common web server software includes Apache, nginx, and Microsoft IIS. Company intranet sites and many internal business apps run on internal web servers.

### Database server

Stores **structured data** — customer records, orders, inventory, employee information — in **tables**, and answers **queries** from applications. Most business apps are really a web or desktop front end connected to a database server behind it. Databases often hold the company's most sensitive data, so they're placed on **protected internal networks**, never directly on the internet.

### Syslog server

**Syslog** is a standard way for devices — routers, switches, firewalls, Linux servers, printers — to send **log messages**. A **syslog server** **collects logs from many devices in one place**, which helps in two ways:
- **Troubleshooting:** see the sequence of events across devices during an outage.
- **Security:** if an attacker breaks into a device and deletes its local logs, a copy is already safe on the syslog server.

Syslog messages have a **severity level** from **0 (Emergency)** to **7 (Debug)** — the lower the number, the more serious.

### NTP server

**NTP (Network Time Protocol)**, on **UDP port 123**, keeps every device's clock in sync. Devices get time from an NTP server, which gets it from more accurate time sources (ultimately atomic clocks and GPS).

**Why accurate time matters:**
- **Logins fail:** Microsoft's Active Directory authentication (Kerberos) rejects sign-ins by default when the computer's clock is more than **5 minutes** off from the server's.
- **Certificates fail:** a PC with a badly wrong date sees secure websites' certificates as "not yet valid" or "expired."
- **Logs can't be matched:** during an investigation, if each device's clock is different, you can't line up what happened when.

### AAA server

**AAA** stands for:
- **Authentication:** *Who are you?* Proving identity — password, smart card, fingerprint.
- **Authorization:** *What may you do?* Which resources and actions are allowed.
- **Accounting:** *What did you do?* Recording logins, time connected, commands run.

AAA servers let a company manage access **centrally**: one account works on Wi-Fi, VPN, and network devices, and disabling it removes access everywhere. Two common AAA protocols:

| | **RADIUS** | **TACACS+** |
|---|---|---|
| Transport | UDP | TCP (port 49) |
| Encryption | Encrypts **only the password** | Encrypts the **entire** conversation |
| Typical use | **Network access**: Wi-Fi (WPA2/WPA3-Enterprise), VPN logins | **Device administration**: who may log in to routers and switches and which commands they may run |

## Internet appliances

These devices usually sit between the network and the internet, to **protect** it or **spread out** traffic.

| Appliance | How it works and why it's used |
|---|---|
| **Spam gateway** | Checks all **incoming email** before it reaches the mail server: blocks spam, phishing, and malicious attachments, and checks sender authenticity (SPF, DKIM, DMARC). Often a cloud service today. |
| **UTM** (unified threat management) | One **all-in-one security device**: firewall, intrusion detection/prevention (IDS/IPS), anti-malware, content and URL filtering, spam filtering, and often VPN. **Pros:** cheaper and easier to manage than many separate boxes — popular in small businesses. **Cons:** a **single point of failure**, and it can slow down when every feature is turned on. |
| **Load balancer** | Spreads incoming requests across **several identical servers**, so no single server is overloaded. It runs **health checks**, and if a server fails, it stops sending traffic there — so the site stays up. |
| **Proxy server** | Makes requests **on behalf of** users. A forward proxy sits in front of users: it can **filter** which websites they visit, **cache** popular content to save bandwidth, and **hide** internal addresses. (A *reverse* proxy does the opposite: it sits in front of servers and receives requests from the internet for them.) |

> **On the job:** A company's online store slows to a crawl during holiday sales and crashes when its one web server is overloaded. Adding a second and third web server behind a **load balancer** shares the traffic, and the store stays up even if one server fails.

## Legacy and embedded systems

**Embedded systems** are computers built into equipment for one job: medical devices, factory machines, ATMs, building controls. **Legacy** systems are old systems still in use because replacing them is expensive or risky.

**SCADA** (supervisory control and data acquisition) systems **monitor and control industrial equipment** — power grids, water treatment plants, pipelines, factories — often spread over large areas. They're a type of **industrial control system (ICS)**.

**Why they need special care:**
- They often **can't be patched** easily (or at all) — the vendor may no longer support them, or updating means shutting down a plant.
- A failure can cause **physical harm**, not just lost data.
- Best practice is to **isolate** them on **separate networks**, sometimes completely disconnected from the internet (**air-gapped**), and tightly control who can reach them.

## IoT (Internet of Things) devices

**IoT devices** are everyday objects with network connections: smart thermostats, cameras, doorbells, speakers, light bulbs, TVs, and in businesses, sensors and smart building controls.

**Why they're risky:**
- Many ship with **default passwords** that users never change.
- They often get **few or no security updates**.
- Users rarely think of them as computers, so they aren't monitored.

In 2016, the **Mirai** malware took over huge numbers of IoT cameras and routers that still used default passwords and used them to knock major websites offline.

**Best practices:** change default passwords, update firmware, disable features you don't use, and put IoT devices on a **separate network or VLAN** (or the guest Wi-Fi) away from computers that hold important data.

## Exam tips and traps

- **Websites fail by name but work by IP address** → DNS.
- **New devices get 169.254.x.x addresses** → DHCP server unreachable.
- **Logins fail and clocks are off** → NTP.
- **Logs from many devices in one place** → syslog.
- **All-in-one security device** → UTM. **Spread traffic across servers** → load balancer. **Filter and cache users' web traffic** → proxy. **Filter incoming email** → spam gateway.
- **AAA: Authentication = who you are; Authorization = what you may do; Accounting = what you did.**
- **RADIUS** encrypts only the password and uses UDP; **TACACS+** encrypts everything and uses TCP.
- **SCADA, legacy, and IoT devices** → isolate them on separate networks.

## Key takeaways
- DNS = names to addresses (with caching). DHCP = automatic IP settings. NTP = time sync (UDP 123). Syslog = central logging (severity 0–7).
- File servers share files with central permissions and backups; print servers queue jobs and hand out drivers; mail servers use SMTP, IMAP, and POP3; web servers use HTTP/HTTPS; database servers store structured data for apps.
- AAA = authentication, authorization, accounting. RADIUS (UDP, network access) vs. TACACS+ (TCP 49, device admin, full encryption).
- Spam gateways filter email; UTMs combine many security features in one box; load balancers spread traffic and survive server failures; proxies filter and cache web traffic.
- Isolate SCADA, legacy, and IoT devices; change IoT default passwords and keep firmware updated.
