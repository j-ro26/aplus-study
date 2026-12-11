---
id: core2-1-07
title: Windows Networking
objective: "1.7"
order: 7
---

Connecting a Windows computer to a network means setting its address, joining it to the right kind of network, and reaching shared files and printers. This lesson covers the settings a technician configures on a client (desktop or laptop).

## Domain vs. workgroup

| | **Workgroup** | **Domain** |
|---|---|---|
| Accounts | Each PC has its **own** local accounts | **Central** accounts on a server (Active Directory) — one login works on any domain PC |
| Management | Each PC set up separately | Settings pushed out with **Group Policy** |
| Size | A few home or small-office PCs | Businesses of any size |
| Edition | Any | **Pro or higher** (Home can't join) |

### Shared resources

- **Shared printers:** a printer connected to one computer or print server, used by others over the network.
- **File servers:** central computers that hold shared folders for everyone.
- **Mapped drives:** a shared folder given a **drive letter** (like `Z:`) so it looks like a local drive. In File Explorer: **This PC → Map network drive**, or on the command line `net use Z: \\server\share`.

## File Explorer navigation: network paths

A network share is written as a **UNC path** (Universal Naming Convention): `\\server\share` — two backslashes, the computer name, then the share name. For example, `\\fileserver01\marketing`. Type it into File Explorer's address bar to open the share.

## Local OS firewall settings

**Windows Defender Firewall** blocks unwanted incoming traffic.
- **Application restrictions and exceptions:** **allow** a specific app through the firewall (an exception) or block it.
- **Configuration:** turn the firewall on or off **per network profile** (domain, private, public), and create advanced inbound and outbound rules for specific ports or programs.

## Client network configuration

| Setting | What it is |
|---|---|
| **IP address** | This computer's unique address on the network (e.g. `192.168.1.25`) |
| **Subnet mask** | Shows which part of the IP address is the network (e.g. `255.255.255.0`) |
| **Gateway** (default gateway) | The router's address — the way **off** the local network to the internet |
| **DNS settings** | The DNS server(s) that turn names into IP addresses |

**Static vs. dynamic:**
- **Dynamic (DHCP):** a DHCP server assigns the settings automatically. The default, and best for most clients.
- **Static:** typed in by hand and never change. Used for servers and printers that must keep the same address.

If a DHCP client gets a **169.254.x.x** address, it couldn't reach a DHCP server (this is **APIPA**, an automatic private address), so it can only talk to the local network.

## Establishing network connections

| Connection | Notes |
|---|---|
| **Wired** | Plug in Ethernet; usually connects automatically with DHCP |
| **Wireless** | Choose the Wi-Fi network (SSID) and enter its password |
| **VPN** (virtual private network) | An encrypted "tunnel" over the internet into the company network. Set up in **Settings → Network & Internet → VPN** (server address, VPN type, sign-in info). |
| **WWAN / cellular** | Connect through a mobile carrier's network using a built-in cellular modem or a hotspot |

## Proxy settings

A **proxy server** sits between users and the internet, forwarding web requests — often to filter content or cache pages. Set it in **Settings → Network & Internet → Proxy** (or Internet Options). A wrong proxy setting is a common reason "the internet works on my phone but not my PC."

## Public vs. private network

When connecting to a new network, Windows assigns a **network profile**:
- **Public:** for coffee shops, airports, and other untrusted networks. The PC is **hidden** from other devices (**network discovery is off**). The safer choice.
- **Private:** for trusted home or work networks. The PC can **be discovered** and can share files and printers.

## Metered connections

Marking a connection as **metered** (in its Wi-Fi or cellular settings) tells Windows the data is limited or costly. Windows then **limits background data** — for example, many updates and sync tasks are paused or reduced. Useful on cellular hotspots.

## Key takeaways
- Domain = central accounts and Group Policy (Pro+). Workgroup = each PC on its own.
- UNC path: `\\server\share`. Map it to a drive letter for easy access.
- Client settings: IP address, subnet mask, gateway, DNS. DHCP for most clients; static for servers and printers.
- 169.254.x.x (APIPA) means no DHCP server was reached.
- Public profile hides the PC; private allows discovery and sharing.
- Metered connections limit background data use.
