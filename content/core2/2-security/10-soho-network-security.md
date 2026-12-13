---
id: core2-2-10
title: Securing SOHO Networks
objective: "2.10"
order: 10
---

A **SOHO** (small office/home office) network usually has a single all-in-one router: router, switch, Wi-Fi access point, and firewall in one box. Its default settings are often **not** secure. Here's how to lock it down.

## How it works: the router is the front door

Everything between your devices and the internet goes through this one box. Whoever controls it can send you to fake websites, open ports, or watch which sites you use. And it runs for years without anyone looking at it.

**A router normally blocks incoming connections that nobody inside asked for.** When you open a website, the router remembers your request and lets the answer back in. A stranger who starts a connection from outside is turned away. Most settings in this lesson either **keep** that protection or make a careful **hole** in it.

### Two passwords that people confuse

| Password | What it protects | Who should know it |
|---|---|---|
| **Router admin password** | The router's **settings** | Only the person who manages it |
| **Wi-Fi password** | Joining the **wireless network** | Everyone who uses the Wi-Fi |

Changing one **doesn't** change the other. Change both, and make them different.

## Router settings

| Setting | What to do and why |
|---|---|
| **Change default passwords** | **The first thing to do.** Default admin usernames and passwords are published online, so anyone could log in to the router. |
| **Firmware updates** | Install router firmware updates to fix security flaws. Check regularly or turn on automatic updates. |
| **IP filtering** | Allow or block traffic from specific **IP addresses** |
| **Content filtering** | Block **websites** by category or name (e.g. adult content or malware sites) |
| **Physical placement / secure locations** | Keep the router in a **locked or private area**, so nobody can press its reset button or plug in directly. Central placement also limits how far Wi-Fi leaks outside. |
| **UPnP** (Universal Plug and Play) | Lets devices and apps **open ports on the router automatically**. Convenient for games, but malware can use it too. **Disable it** if you don't need it. |
| **Screened subnet** | A separate network area for devices that **must be reachable from the internet** (like a web server), keeping them apart from the private network. Formerly called a **DMZ**. |
| **Secure management access** | Manage the router only over **HTTPS**, only from the **inside** network (turn off **remote management** from the internet unless needed), with a strong password. |

### Opening the router's settings

1. Connect to the network, by cable if you can.
2. Find the router's address: run `ipconfig` and look at the **default gateway** (for example `192.168.1.1`).
3. Type that address into a browser, or use the maker's app.
4. Sign in, and change the admin password.

**Forgot the admin password?** Hold the **reset button** (see the manual for how long). This returns **everything** to the factory settings, including the default password, so you have to set the router up again. It also shows why placement matters: anyone who can reach the button can do the same.

### Firmware

A router has no screen to tell you that an update is waiting. Many old ones are **never** updated. Newer models can do it automatically, so turn that on. Before a manual update, **save the configuration**, and don't switch off the power in the middle.

**Routers reach end of life too.** When the maker stops releasing updates, no setting can fix new holes. The FBI warned in 2025 that criminals were taking over outdated routers this way. **Replace** them.

> **On the job:** A dentist's office says some websites "look strange" on **every** device, even phones. One PC wouldn't explain that, so suspect the router. You sign in with `admin`/`admin`, and find that the **DNS server** was changed to an unknown address. Someone has been sending the office to fake sites. Reset the router, update its firmware, set new passwords, turn off remote management, and have staff change passwords they used recently.

### Screened subnet

Imagine a shop. Customers may enter the **shop floor**, but not the **office** behind it. A screened subnet is the shop floor: the internet can reach it, and if an attacker breaks in there, a firewall still separates them from the private network.

**Careful with home routers:** their "DMZ" setting is usually something else. It sends **all** unrequested incoming traffic to **one** device, and that device is still on your normal network. Avoid it.

## Wireless-specific settings

| Setting | Notes |
|---|---|
| **Change the SSID** | Change the default network name, which can reveal the router's brand and model (and default weaknesses). Don't use personal info in the name. |
| **Disable SSID broadcast** | Hides the network name from the list of networks. **Weak protection** — the name can still be found with simple tools — but it keeps casual users away. |
| **Encryption settings** | Use **WPA3**, or WPA2 with **AES**. Never open, WEP, or TKIP. Use a strong Wi-Fi password. |
| **Guest access** | A **separate guest network** for visitors, **isolated** from your private devices and shared files |

**WPS** (Wi-Fi Protected Setup) lets you connect by pressing a button or typing a short PIN. The PIN method can be guessed, so **turn WPS off**.

**MAC filtering** allows only listed devices. Like hiding the SSID, it's weak, because a MAC address can be copied. It also causes trouble: many phones can use a **private, changing** MAC address, so they may stop matching the list.

### Guest networks aren't only for guests

Smart TVs, cameras, and light bulbs often get few updates. Put them on the guest network (or a separate IoT network), so a hacked bulb can't reach the PC with your tax files. **The catch:** your phone on the main network may not be able to control a device on the guest network. Test it before you move everything.

> **On the job:** A café gives customers the same Wi-Fi password that its cash register uses. Any customer could try to reach the register and the back-office PC. Turn on the **guest network** with its own password, check that "access to local network" is **off**, and change the main password. Then test it yourself: join the guest Wi-Fi and try to open the office printer's page. It should fail.

## Firewall settings

| Setting | Notes |
|---|---|
| **Disable unused ports** | Close any ports not needed; turn off unused **physical switch ports** too, so nobody can plug in |
| **Port forwarding / mapping** | Sends incoming traffic on a specific port to **one inside device** — e.g. forward TCP 443 to a web server. Only forward what's needed; each forwarded port is an opening. |

**"Port" has two meanings here.** A **network port** is a number, like 443. A **physical port** is the socket where you plug in a cable. The exam can mean either one, so read the question.

### How port forwarding works

Suppose a small office has a web server at `192.168.1.50`:

1. Someone on the internet connects to the office's **public** address on port **443**.
2. Normally the router would refuse. But a rule says: "port 443 goes to `192.168.1.50`."
3. The router passes the traffic to that device.

**For this to keep working**, the device needs an address that **doesn't change**. Use a static IP or a **DHCP reservation**. "It worked last week, and nothing changed" often means that the device got a new address from DHCP.

**Never forward Remote Desktop (3389)** straight to a PC. Attackers scan the internet for it constantly. Use a **VPN** to enter the network first, and then connect.

**Check from outside.** Test a forwarded port from a phone with **Wi-Fi turned off**. From inside, some routers give misleading results.

## A checklist for a new router

1. Change the **admin password**.
2. Update the **firmware**, and turn on automatic updates.
3. Change the **SSID**, choose **WPA3** (or WPA2-AES), and set a long Wi-Fi password.
4. Turn off **WPS**, **UPnP**, and **remote management**.
5. Set up the **guest network**.
6. Put the router in a **safe, central** place.
7. **Write down** the settings, and save a copy of the configuration.

## Exam tips and traps

- **First step with a new router** → change the default **admin** password.
- **Hiding the SSID or filtering MAC addresses** isn't real security. **Encryption** is.
- **Ports open by themselves** → UPnP.
- **Public server** → screened subnet. **One service on one inside device** → port forwarding.
- **Visitors need internet only** → guest network.
- **Block websites** → content filtering. **Block addresses** → IP filtering.
- **Empty network socket in the lobby** → disable that switch port.
- **Manage the router** → HTTPS, from inside, with remote management off.
- **No more firmware updates** → replace the router.

## Key takeaways
- First: change the router's default admin password. Then update firmware.
- The admin password protects the settings; the Wi-Fi password protects the network. Change both.
- Disable UPnP, WPS, and remote management unless needed; manage the router over HTTPS from inside.
- Use WPA3 or WPA2-AES; create an isolated guest network.
- Hiding the SSID is weak security on its own.
- Put internet-facing servers in a screened subnet; forward only the ports you need.
