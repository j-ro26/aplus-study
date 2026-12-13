---
id: core2-1-07
title: Windows Networking
objective: "1.7"
order: 7
---

Connecting a Windows computer to a network means setting its address, joining it to the right kind of network, and reaching shared files and printers. Most "network problems" on a single PC come down to **one wrong setting**. This lesson covers the settings a technician configures on a client (desktop or laptop), and how to spot the wrong one.

## Domain vs. workgroup

| | **Workgroup** | **Domain** |
|---|---|---|
| Accounts | Each PC has its **own** local accounts | **Central** accounts on a server (Active Directory) — one login works on any domain PC |
| Management | Each PC set up separately | Settings pushed out with **Group Policy** |
| Size | A few home or small-office PCs | Businesses that need central control |
| Edition | Any | **Pro or higher** (Home can't join) |

**Joining a domain:** the PC must be able to reach the company network, and it must use the company's **DNS server**. That second part catches people out: the PC asks DNS where the domain is. If it uses a public DNS server, the answer is "never heard of it."

> **On the job:** A new laptop can browse the web but says the company domain can't be found. Someone typed in a public DNS server by hand. Setting DNS back to automatic gives the PC the company's DNS server, and it joins the domain.

## Shared resources

- **Shared printers:** a printer connected to one computer or print server, used by others over the network. If it's shared from someone's **PC**, that PC must be **switched on** for others to print.
- **File servers:** central computers that hold shared folders for everyone. They're easier to back up and control than files spread over many PCs.
- **Mapped drives:** a shared folder given a **drive letter** (like `Z:`) so it looks like a local drive.

### Network paths in File Explorer

A network share is written as a **UNC path** (Universal Naming Convention):

`\\server\share`

That's two backslashes, the computer name, one backslash, then the share name. For example, `\\fileserver01\marketing`. Type it into File Explorer's address bar to open the share. Typing only `\\fileserver01` lists the shares on that computer that you can see.

**Watch the slashes:** web addresses use `/` and network paths use `\`.

### Mapping a drive

- **File Explorer:** **This PC → Map network drive**. Choose a letter, type the path, and tick **Reconnect at sign-in** so it returns after a restart.
- **Command line:** `net use Z: \\server\share`

**Mapped drive not working?** Check in this order:
1. Is the PC on the company network or **VPN**? At home without a VPN, the server can't be reached.
2. Open the UNC path directly. If that works, only the mapping is broken: disconnect it and map it again.
3. **"Access denied"** → the network is fine, but the user has no **permission** to that share.
4. The password changed recently → Windows may be using an **old saved password**. Remove it in **Credential Manager** (in Control Panel).

> **On the job:** Every morning, a home worker's `Z:` drive shows a red X. It's fine once they connect to the VPN and open it. Nothing is broken: Windows tried to reconnect the drive **before** the VPN was on. Show the user to connect first.

## Local OS firewall settings

A **firewall** checks network traffic and decides what may pass. **Windows Defender Firewall** normally **blocks incoming connections that nobody asked for** and allows programs to connect out.

- **Application restrictions and exceptions:** **allow** a specific app through the firewall (an exception) or block it.
- **Configuration:** turn the firewall on or off **per network profile** (domain, private, public), and create advanced **inbound** and **outbound** rules for specific ports or programs.

| Direction | Means | Example |
|---|---|---|
| **Inbound** | Others connecting **to** this PC | Someone uses Remote Desktop to reach it |
| **Outbound** | This PC connecting **out** | You open a website |

**The right fix for a blocked app is an exception for that app**, not switching off the whole firewall. Turning it off leaves every door open to solve a problem with one. Also check that the exception covers the right **profile**: an app allowed on private networks is still blocked on public ones.

> **On the job:** A shared accounting program works on the server itself, but no other PC can connect. The server's firewall is blocking it. Add an inbound exception for that program on the domain or private profile only. Leave the firewall on.

## Client network configuration

Four settings make a PC work on a network. Think of sending a letter:

| Setting | What it is | Like... |
|---|---|---|
| **IP address** | This computer's unique address on the network (e.g. `192.168.1.25`) | Your house number |
| **Subnet mask** | Shows which part of the IP address is the network (e.g. `255.255.255.0`) | Which houses are on your street |
| **Gateway** (default gateway) | The router's address — the way **off** the local network to the internet | The post office for mail leaving your street |
| **DNS settings** | The DNS server(s) that turn names into IP addresses | The address book |

With the mask `255.255.255.0`, the first three numbers are the network. So `192.168.1.25` and `192.168.1.80` are neighbors and talk directly. Anything else is sent to the **gateway**.

### Which setting is wrong?

| What works | What doesn't | Suspect |
|---|---|---|
| Local devices | Anything outside | **Gateway** |
| `ping 8.8.8.8` | Websites by name | **DNS** |
| Some local devices | Other local devices | **Subnet mask** |
| It comes and goes, with an "IP conflict" message | — | **Two devices with the same IP address** |
| Nothing, and the address is 169.254.x.x | — | **DHCP** wasn't reached |

### Static vs. dynamic

- **Dynamic (DHCP):** a DHCP server assigns the settings automatically. The default, and best for most clients.
- **Static:** typed in by hand and doesn't change. Used for servers and printers that must keep the same address.

**Where to set it:** **Settings → Network & Internet → Wi-Fi or Ethernet → IP assignment → Edit**. The older way is **Network and Sharing Center → Change adapter settings → Properties → Internet Protocol Version 4**.

**Two traps with static addresses:**
- The address must be **inside the subnet** but **outside the DHCP range**. Otherwise DHCP may hand the same one to another device.
- A **laptop** with a static address works at the office and fails everywhere else.

**169.254.x.x** means the PC couldn't reach a DHCP server and gave itself an address. This is **APIPA** (automatic private IP addressing). It can only talk to other devices on the local network with the same kind of address. Check the cable or Wi-Fi, then run `ipconfig /renew`.

> **On the job:** A user's laptop works at the office but gets no internet at home or in hotels. `ipconfig /all` shows DHCP is **not** enabled. Someone set a static address to fix an old problem. Set it back to **Automatic (DHCP)**, and it works everywhere.

## Establishing network connections

| Connection | Notes |
|---|---|
| **Wired** | Plug in Ethernet; usually connects automatically with DHCP |
| **Wireless** | Choose the Wi-Fi network (SSID) and enter its password |
| **VPN** (virtual private network) | An encrypted "tunnel" over the internet into the company network. Set up in **Settings → Network & Internet → VPN** (server address, VPN type, sign-in info). |
| **WWAN / cellular** | Connect through a mobile carrier's network using a built-in cellular modem (with a SIM or eSIM) or a hotspot |

**Hidden Wi-Fi network?** Choose **Hidden network** in the list and type the name exactly.

**VPN connected, but can't open a share by name?** The tunnel works, so try the server's **IP address**. If that works, the PC isn't using the company's DNS through the VPN.

## Proxy settings

A **proxy server** sits between users and the internet, forwarding web requests — often to filter content or cache pages. Set it in **Settings → Network & Internet → Proxy** (or Internet Options).

**A wrong proxy setting has a clear pattern:** the browser can't open **any** website, but `ping 8.8.8.8` works, and other devices are fine. It often happens when a work laptop goes home with the office proxy still set, or after malware added its own.

## Public vs. private network

When connecting to a new network, Windows assigns a **network profile**:

| Profile | Use it for | Effect |
|---|---|---|
| **Public** | Coffee shops, airports, hotels | The PC is **hidden** (**network discovery is off**). The safer choice, and Windows 11's default for new Wi-Fi networks. |
| **Private** | Trusted home or work networks | The PC can **be discovered** and can share files and printers |
| **Domain** | A company domain | Set **automatically** when the PC reaches its domain |

Change it under **Settings → Network & Internet**, in the properties of the connection.

**"Public" doesn't mean public access to your PC.** It means you're **in** a public place, so Windows protects you more. Both profiles can reach the internet normally.

## Metered connections

Marking a connection as **metered** (in its Wi-Fi or Ethernet settings) tells Windows the data is limited or costly. Windows then **reduces background data**: for example, less urgent updates wait, and offline files might not sync by themselves. Cellular connections are metered by default.

**Limitations to remember:**
- It reduces data use; it's **not a hard limit**. Streaming video still uses plenty.
- A PC that's **always** on a metered connection can fall behind on updates. If updates never seem to install, check this setting.

## Exam tips and traps

- **Reaches local devices but not the internet** → default gateway. **Works by IP but not by name** → DNS.
- **169.254.x.x** → DHCP problem. Don't start with DNS.
- **App blocked** → add a firewall **exception**; never "turn off the firewall."
- **UNC path** = `\\server\share`, with backslashes.
- **Coffee shop or airport** → **Public**. **Can't see the home printer or other PCs** → change to **Private**.
- **Limited data plan** → **metered**.
- **Must keep the same address** → static (or a DHCP reservation). **Ordinary user PCs** → DHCP.
- **Phone works, PC browser doesn't** → check the **proxy**.

## Key takeaways
- Domain = central accounts and Group Policy (Pro+). Workgroup = each PC on its own.
- UNC path: `\\server\share`. Map it to a drive letter for easy access.
- Client settings: IP address, subnet mask, gateway, DNS. Each wrong setting leaves its own clue.
- DHCP for most clients; static for servers and printers. 169.254.x.x (APIPA) means no DHCP server was reached.
- Allow an app through the firewall instead of turning the firewall off.
- Public profile hides the PC; private allows discovery and sharing. Metered connections reduce background data.
