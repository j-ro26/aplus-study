---
id: core2-2-03
title: Wireless Security and Authentication
objective: "2.3"
order: 3
---

Wi-Fi signals travel through walls, so anyone nearby can try to listen in or connect. **Encryption** keeps the traffic private, and **authentication** decides who may connect.

## Wireless security protocols

| Protocol | Encryption | Notes |
|---|---|---|
| **WPA2** (Wi-Fi Protected Access 2) | **AES** | Has been the standard for many years; still widely used. Personal mode uses a shared password (PSK). |
| **WPA3** | **AES** (with stronger modes) | The **newest and most secure**. Personal mode uses **SAE**, which resists password-guessing attacks better than WPA2's shared key. |

## Encryption

| | Notes |
|---|---|
| **TKIP** (Temporal Key Integrity Protocol) | An **old, weak** method from the original WPA. **Deprecated — don't use it.** |
| **AES** (Advanced Encryption Standard) | **Strong, modern** encryption used by WPA2 and WPA3. **Always choose AES.** |

**Best choice:** WPA3 if all devices support it; otherwise WPA2 with AES (or WPA2/WPA3 mixed mode). Never TKIP.

## Personal vs. enterprise mode

- **Personal (PSK / SAE):** everyone uses **one shared password**. Fine for homes and small offices.
- **Enterprise (802.1X):** each user signs in with **their own credentials**, checked by an authentication server. When someone leaves, just disable their account — no need to change the Wi-Fi password for everyone.

## Authentication methods

| Method | What it is |
|---|---|
| **RADIUS** (Remote Authentication Dial-In User Service) | The common server for **enterprise Wi-Fi and VPN sign-ins**. Uses **UDP**; encrypts only the **password**. |
| **TACACS+** (Terminal Access Controller Access-Control System Plus) | Mainly for **administrators signing in to network devices** (routers, switches). Uses **TCP**; encrypts the **whole message**; Cisco-developed. |
| **Kerberos** | Microsoft **Active Directory's** sign-in protocol. Uses **tickets**: you sign in once, then get tickets to access services without resending your password (a form of SSO). |
| **Multifactor** | Requiring a second factor (like an authenticator app) on top of a password for Wi-Fi or VPN access |

**Tip to remember:** **RADIUS** = **R**emote users (Wi-Fi, VPN). **TACACS+** = network **T**ech admins. **Kerberos** = **Windows domain** sign-in.

## Key takeaways
- Use WPA3, or WPA2 with AES. TKIP is old and weak.
- Personal = one shared password. Enterprise = individual accounts via 802.1X and a RADIUS server.
- RADIUS (UDP, password-only encryption) for Wi-Fi/VPN; TACACS+ (TCP, full encryption) for device admin; Kerberos (tickets) for Active Directory.
