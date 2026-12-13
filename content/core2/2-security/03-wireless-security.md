---
id: core2-2-03
title: Wireless Security and Authentication
objective: "2.3"
order: 3
---

Wi-Fi signals travel through walls, so anyone nearby can try to listen in or connect. **Encryption** keeps the traffic private, and **authentication** decides who may connect. This lesson covers both: which settings to choose on a wireless network, and which systems check people's sign-ins.

## How it works: two separate questions

| Question | Job | Examples |
|---|---|---|
| **Who are you?** | **Authentication** | A Wi-Fi password, a username, a certificate |
| **Can others read this?** | **Encryption** | AES, TKIP |

A network can do one without the other. An open coffee-shop network normally does **neither**: anyone can join, and the Wi-Fi itself doesn't scramble the traffic. (Websites that use HTTPS still encrypt their own pages.)

**Wi-Fi encryption only covers the air.** It protects the traffic between your device and the access point. After that, it travels over cables and the internet, where HTTPS or a VPN protects it.

## Wireless security protocols

| Protocol | Encryption | Notes |
|---|---|---|
| **WPA2** (Wi-Fi Protected Access 2) | **AES** | Has been the standard for many years; still widely used. Personal mode uses a shared password (PSK). |
| **WPA3** | **AES** (with stronger modes) | The **newest and most secure**. Personal mode uses **SAE**, which resists password-guessing attacks better than WPA2's shared key. |

You may also see two older names in a router's menu. **WEP** and the original **WPA** are both broken or outdated. If a network still uses them, change it.

### Why WPA3 is stronger

**The WPA2 problem:** when a device joins, an attacker nearby can record the "handshake" (the messages that start the connection). They take the recording home and try **millions of passwords against it**, without touching your network again. A short password falls quickly.

**WPA3 improvements:**
- **SAE** (Simultaneous Authentication of Equals) is designed so a recorded handshake **can't** be tested like that. The attacker has to try each guess against the live network, which is slow and easy to notice.
- **Forward secrecy:** if someone learns the password later, they still can't decrypt traffic they recorded **earlier**.
- **Protected management frames** are required. These stop attackers from faking the "disconnect now" messages that kick devices off Wi-Fi.

**A strong password still matters**, especially with WPA2. Length helps most, so a long phrase is better than a short mix of symbols.

## Encryption

| | Notes |
|---|---|
| **TKIP** (Temporal Key Integrity Protocol) | An **old, weak** method from the original WPA. **Deprecated — don't use it.** |
| **AES** (Advanced Encryption Standard) | **Strong, modern** encryption used by WPA2 and WPA3. **Always choose AES.** |

**TKIP was a temporary repair.** When WEP was broken, TKIP was designed to run on the **same old hardware** until people could buy newer equipment. AES is the proper replacement. Wi-Fi also gets faster without it: a connection that uses TKIP is normally limited to old speeds of up to 54 Mbps.

### Which option should you pick?

Router menus can look confusing. From best to worst:

| Menu option | Choose it? |
|---|---|
| **WPA3-Personal** | **Best**, if every device supports it |
| **WPA2/WPA3-Personal** (mixed or transition mode) | Good when some devices only know WPA2 |
| **WPA2-Personal (AES)** | Fine, with a long password |
| **WPA/WPA2 (TKIP + AES)** | Avoid: it still allows the weak method |
| **WPA (TKIP)** or **WEP** | **No** |
| **Open / None** | Never for a private network |

**Mixed mode is a compromise.** WPA2 devices can still join, and they still have WPA2's weakness. Switch to WPA3 only when the last old device is gone.

> **On the job:** After you change an office to **WPA3 only**, one older printer can no longer join. It isn't broken. It only understands WPA2. Check for a firmware update first. If there isn't one, use **WPA2/WPA3 mixed mode**, or connect the printer with a cable. Don't go back to TKIP for everyone because of one printer.

## Personal vs. enterprise mode

- **Personal (PSK / SAE):** everyone uses **one shared password**. Fine for homes and small offices.
- **Enterprise (802.1X):** each user signs in with **their own credentials**, checked by an authentication server. When someone leaves, just disable their account — no need to change the Wi-Fi password for everyone.

| | **Personal** | **Enterprise** |
|---|---|---|
| **Sign in with** | One shared password | Your own account or certificate |
| **Extra equipment** | None | An authentication server (RADIUS) |
| **Someone leaves** | Change the password on **every** device | Disable **one** account |
| **See who connected** | No, only which device | Yes |
| **Best for** | Homes, very small offices | Companies, schools |

### How an enterprise sign-in works

Three parts take part in **802.1X**:

1. Your **laptop** asks to join and sends your credentials.
2. The **access point** doesn't know any users. It passes the request to the server and keeps you blocked.
3. The **RADIUS server** checks your account, often against Active Directory, and answers **accept** or **reject**.
4. Only after "accept" does the access point let you onto the network.

So if **everyone** suddenly fails to sign in to the enterprise Wi-Fi but the signal is strong, suspect the **RADIUS server** or the link to it, not the access points.

> **On the job:** One employee's laptop stops connecting to the company Wi-Fi on the same day they changed their password. Their laptop is still sending the **old** saved password. **Forget** the network and connect again with the new one. If their account got locked by the repeated failures, unlock it as well.

## Authentication methods

| Method | What it is |
|---|---|
| **RADIUS** (Remote Authentication Dial-In User Service) | The common server for **enterprise Wi-Fi and VPN sign-ins**. Uses **UDP**; encrypts only the **password**. |
| **TACACS+** (Terminal Access Controller Access-Control System Plus) | Mainly for **administrators signing in to network devices** (routers, switches). Uses **TCP**; encrypts the **whole message**; Cisco-developed. |
| **Kerberos** | Microsoft **Active Directory's** sign-in protocol. Uses **tickets**: you sign in once, then get tickets to access services without resending your password (a form of SSO). |
| **Multifactor** | Requiring a second factor (like an authenticator app) on top of a password for Wi-Fi or VPN access |

**Tip to remember:** **RADIUS** = **R**emote users (Wi-Fi, VPN). **TACACS+** = network **T**ech admins. **Kerberos** = **Windows domain** sign-in.

### AAA: what these servers do

RADIUS and TACACS+ are called **AAA** servers because they handle three things:

- **Authentication:** who are you?
- **Authorization:** what may you do?
- **Accounting:** what did you do, and when?

| | **RADIUS** | **TACACS+** |
|---|---|---|
| **Transport** | UDP (ports 1812 and 1813) | TCP (port 49) |
| **Encrypts** | Only the password | The whole message body |
| **The three A's** | Authentication and authorization are **combined** | Each one is **separate** |
| **Typical use** | Users joining the network | Admins managing network equipment |

**Why separate matters:** with TACACS+, a company can let junior technicians sign in to a switch and **view** settings, but allow only senior ones to **change** them, command by command.

### How Kerberos works

Think of a theme park. You show your ID **once** at the entrance and get a wristband. At each ride you show the wristband, not your ID.

1. You sign in to Windows. The **domain controller** checks you and gives you a **ticket** (the wristband).
2. When you open a file server, your PC uses that ticket to ask for **another ticket** for that server.
3. The server accepts it. Your password isn't sent to the server.

**Kerberos cares about time.** Tickets are time-stamped, so an old one can't be copied and reused. In Active Directory, the PC's clock may be at most **5 minutes** different from the domain controller's by default.

> **On the job:** One PC can't sign in to the domain, but the network is fine and the password is right. The clock in the corner shows the wrong hour, because the motherboard's battery is dying. Correct the time, and the user can sign in. Then replace the **CMOS battery**, or it will happen again.

### Adding a second factor

A VPN reachable from the whole internet is a favorite target: with a stolen password, an attacker could sign in from anywhere. **MFA** means the password alone isn't enough. For company Wi-Fi, many businesses use a **certificate** installed on each managed device, so nobody has to type a code every time a laptop wakes up.

## Exam tips and traps

- **Most secure** → WPA3. **Old devices present** → WPA2 with AES, or mixed mode.
- **TKIP is always the wrong choice** when AES is available.
- **PSK** = pre-shared key = one shared password (**Personal**).
- **802.1X + RADIUS** = **Enterprise**. "Each user has their own sign-in" is the clue.
- **RADIUS: UDP, password only. TACACS+: TCP, everything encrypted.**
- **Routers and switches, admins, Cisco** → TACACS+.
- **Tickets, domain controller** → Kerberos. **Wrong clock** → Kerberos sign-ins fail.
- **WPA2 and WPA3** are security protocols. **AES and TKIP** are encryption methods. Read which one the question asks for.

## Key takeaways
- Use WPA3, or WPA2 with AES. TKIP is old and weak.
- WPA3's SAE stops attackers from recording a handshake and guessing the password offline.
- Personal = one shared password. Enterprise = individual accounts via 802.1X and a RADIUS server.
- RADIUS (UDP, password-only encryption) for Wi-Fi/VPN; TACACS+ (TCP, full encryption) for device admin; Kerberos (tickets) for Active Directory.
- Kerberos needs correct clocks: within 5 minutes by default.
- Add MFA to remote access such as a VPN.
