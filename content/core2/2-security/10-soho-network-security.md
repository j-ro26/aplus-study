---
id: core2-2-10
title: Securing SOHO Networks
objective: "2.10"
order: 10
---

A **SOHO** (small office/home office) network usually has a single all-in-one router: router, switch, Wi-Fi access point, and firewall in one box. Its default settings are often **not** secure. Here's how to lock it down.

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

## Wireless-specific settings

| Setting | Notes |
|---|---|
| **Change the SSID** | Change the default network name, which can reveal the router's brand and model (and default weaknesses). Don't use personal info in the name. |
| **Disable SSID broadcast** | Hides the network name from the list of networks. **Weak protection** — the name can still be found with simple tools — but it keeps casual users away. |
| **Encryption settings** | Use **WPA3**, or WPA2 with **AES**. Never open, WEP, or TKIP. Use a strong Wi-Fi password. |
| **Guest access** | A **separate guest network** for visitors, **isolated** from your private devices and shared files |

## Firewall settings

| Setting | Notes |
|---|---|
| **Disable unused ports** | Close any ports not needed; turn off unused **physical switch ports** too, so nobody can plug in |
| **Port forwarding / mapping** | Sends incoming traffic on a specific port to **one inside device** — e.g. forward TCP 443 to a web server. Only forward what's needed; each forwarded port is an opening. |

## Key takeaways
- First: change the router's default admin password. Then update firmware.
- Disable UPnP and remote management unless needed; manage the router over HTTPS from inside.
- Use WPA3 or WPA2-AES; create an isolated guest network.
- Hiding the SSID is weak security on its own.
- Put internet-facing servers in a screened subnet; forward only the ports you need.
