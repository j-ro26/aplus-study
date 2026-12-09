---
id: core1-2-04
title: Network Services
objective: "2.3"
order: 3
---

A **server** is a computer that provides a service to other devices on the network. Many services run quietly in the background — but when one fails, users notice fast. A technician should know what each common service does.

## Server roles

| Server | What it does |
|---|---|
| **DNS server** | Translates names (example.com) into IP addresses. If DNS fails, websites "don't work" even though the internet connection is fine. |
| **DHCP server** | Automatically gives devices an IP address, subnet mask, default gateway, and DNS server. |
| **File server** | Stores shared files and folders for many users (Windows uses SMB for this). |
| **Print server** | Manages shared printers and their print queues. |
| **Mail server** | Sends (SMTP) and stores/delivers (IMAP, POP3) email. |
| **Web server** | Hosts websites and web apps (HTTP/HTTPS). |
| **Database server** | Stores structured data that applications query — customer records, inventory, and so on. |
| **Syslog server** | Collects log messages from many devices in one place, so problems can be investigated centrally. |
| **NTP server** | Keeps every device's clock in sync using Network Time Protocol (UDP port 123). |
| **AAA server** | Handles **A**uthentication (who are you?), **A**uthorization (what may you do?), and **A**ccounting (what did you do?). RADIUS and TACACS+ are common AAA protocols. |

### Why accurate time matters
NTP sounds minor, but wrong clocks cause real problems: logins can fail (some authentication systems reject requests when clocks differ by more than a few minutes), security certificates can appear invalid, and log timestamps can't be lined up during an investigation.

## Internet appliances

These devices sit between a network and the internet to protect it or spread out traffic.

| Appliance | What it does |
|---|---|
| **Spam gateway** | Filters incoming email, blocking spam and malicious messages before they reach inboxes. |
| **UTM** (unified threat management) | One all-in-one security device: firewall, intrusion prevention, anti-malware, content/URL filtering, often VPN. Popular in small businesses. |
| **Load balancer** | Spreads incoming requests across several servers, so no single server is overloaded — and the site stays up if one server fails. |
| **Proxy server** | Makes requests on behalf of users. It can cache content, filter which sites users may visit, and hide internal addresses. |

## Legacy, embedded, and IoT devices

**Legacy and embedded systems** are older or special-purpose computers built into equipment — for example **SCADA** (supervisory control and data acquisition) systems that run factories, power plants, and water treatment. They often can't be updated easily, so they are usually kept on **isolated networks**.

**IoT (Internet of Things) devices** are everyday objects with network connections: smart thermostats, cameras, doorbells, speakers, light bulbs. They're convenient but often have weak security, so it's best practice to put them on a **separate network or VLAN** from computers that hold important data.

## Key takeaways
- DNS = names to addresses. DHCP = automatic IP settings. NTP = time sync. Syslog = central logging.
- AAA = authentication, authorization, accounting (RADIUS, TACACS+).
- UTM = all-in-one security box. Load balancer = spreads traffic across servers. Proxy = makes requests for users.
- Isolate SCADA/legacy systems and IoT devices from the main network.
