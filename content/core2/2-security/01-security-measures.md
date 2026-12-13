---
id: core2-2-01
title: Security Measures
objective: "2.1"
order: 1
---

Security protects people, buildings, devices, and data. It comes in layers: **physical security** keeps people out of places, and **logical security** controls who can use systems and data. Using several layers together is called **defense in depth**. If one layer fails, the next one can still stop the attacker.

## How it works: four jobs of a security control

No single measure does everything. It helps to ask which **job** each one does:

| Job | Question it answers | Examples |
|---|---|---|
| **Deter** | Will an attacker even try? | Lighting, fences, visible cameras |
| **Prevent** | Can they get in? | Locks, bollards, access control vestibules, passwords |
| **Detect** | Will we notice? | Motion sensors, alarms, video surveillance |
| **Respond** | Who acts? | Security guards, IT staff |

A camera doesn't stop a thief at the door. A lock doesn't tell you who tried to open it. That's why a server room often has a badge reader, a camera, **and** an alarm.

## Physical security

| Measure | What it does |
|---|---|
| **Bollards** | Short, sturdy posts that stop **vehicles** from driving into a building or entrance |
| **Access control vestibule** | A small room with **two doors**; the second opens only after the first closes. Stops **tailgating** (someone following an authorized person in). Once called a *mantrap*. |
| **Badge reader** | Unlocks a door when an authorized ID badge is scanned, and logs who entered |
| **Video surveillance** | Cameras (CCTV) that deter and record activity |
| **Alarm systems** | Alert security when a door is forced or a sensor is triggered |
| **Motion sensors** | Detect movement in an area (e.g. after hours) |
| **Door locks** | Keyed, keypad, or electronic locks on rooms like server closets |
| **Equipment locks** | Cable locks that attach laptops and equipment to desks so they can't be carried off |
| **Security guards** | People who check IDs, watch for problems, and respond — they can make judgment calls machines can't |
| **Fences** | Keep people out of an area and steer them to controlled entrances |

> **On the job:** A small office keeps its server in an unlocked closet that also holds cleaning supplies. Strong passwords don't help much here, because anyone could carry the server away, unplug it, or plug something into it. A **door lock** is the cheapest improvement, and a badge reader is better because it also records **who** went in and when.

## Physical access security

| Method | Notes |
|---|---|
| **Key fobs** | Small devices that unlock doors when held near a reader (using RFID) |
| **Smart cards** | Cards with a chip that holds credentials; often used for both doors **and** signing in to computers |
| **Mobile digital key** | A phone app acts as the key or badge |
| **Keys** | Traditional metal keys — simple, but easy to copy and hard to track |
| **Biometrics** | Use a **body feature**: **retina** scanner, **fingerprint** scanner, **palm print** scanner, **facial recognition** technology (FRT), or **voice recognition** |
| **Lighting** | Well-lit areas discourage intruders and help cameras |
| **Magnetometers** | **Metal detectors** that scan people for weapons or devices at entrances |

### When a key is lost

This is where the methods really differ:
- **Lost metal key:** nobody can "switch it off." To be safe, you change the lock and give everyone new keys.
- **Lost badge, fob, or phone key:** disable that one item in the system. Everyone else carries on as normal.

### Biometrics: good and bad

**Good:** you can't forget your finger or lend it to a friend.

**Bad:** readers make two kinds of mistakes. They sometimes **reject the right person** (a wet or cut finger), and more seriously, they can **accept the wrong person**. Also, if fingerprint data is stolen, you can't change your fingerprint the way you change a password. That's why biometrics work best **together with** another factor, and why there should be a backup way to sign in.

## Logical security

| Concept | What it means |
|---|---|
| **Principle of least privilege** | Give users **only the access they need** to do their jobs — nothing more |
| **Zero Trust model** | **"Never trust, always verify."** No user or device is trusted automatically, even inside the network; every access request is checked. |
| **Access control list (ACL)** | A list of **rules** saying who or what is allowed or denied access (to a file, or through a router/firewall) |
| **Single sign-on (SSO)** | Sign in **once** and get access to many apps without signing in again |
| **SAML** (Security Assertion Markup Language) | A standard that lets an **identity provider** tell other apps "this user is signed in" — often used to make SSO work across websites |
| **Just-in-time access** | Admin rights are given **only when needed, for a short time**, then removed automatically. Managed with **PAM** (privileged access management) tools. |
| **MDM** (mobile device management) | Central control of phones, tablets, and laptops: enforce security settings, push apps, wipe lost devices |
| **DLP** (data loss prevention) | Detects and **blocks sensitive data** (like credit card numbers) from leaving the company — e.g. by email or USB drive |
| **IAM** (identity and access management) | The overall system for creating user identities and controlling what each can access |
| **Directory services** | A central database of users, computers, and groups — e.g. **Active Directory** |

### Least privilege in real life

Access tends to **grow**. Someone moves from Sales to Support and gets the Support folders, but nobody removes the Sales ones. After a few job changes, that one account can open almost everything. If it's hacked, so can the attacker. Review access when people change jobs, not only when they leave.

### Old model vs. Zero Trust

The old idea was a castle: hard to enter, but once you're inside, everyone trusts you. An attacker who tricked **one** employee was then inside the walls. **Zero Trust** checks every request instead: Who is this? Is the device healthy? Should this person open this file?

### How SSO and SAML fit together

1. You open the company's HR website.
2. The site sends you to the company's **identity provider** (the system that knows your account).
3. You sign in there, usually with MFA. If you've already signed in today, this step is skipped.
4. The identity provider sends the HR site a signed message: "This is Maria." That message is the **SAML assertion**.
5. The HR site lets you in. **It never sees your password.**

**The trade-off:** with SSO, one stolen password opens many doors. That's why the SSO account should always have **MFA**.

> **On the job:** An accountant can't send a spreadsheet to a customer: the email is blocked with a policy message. Nothing is broken. The **DLP** system found card numbers in the file. Don't look for a way around it. Help the user remove the numbers, or pass the request to whoever approves exceptions.

## Multifactor authentication (MFA)

MFA requires **two or more different kinds** of proof:
- **Something you know** — a password or PIN.
- **Something you have** — a phone, token, or smart card.
- **Something you are** — a fingerprint or face.

**Is it MFA?** Count the **kinds**, not the steps:

| Sign-in | MFA? | Why |
|---|---|---|
| Password + PIN | **No** | Both are things you know |
| Password + code from a phone app | **Yes** | Know + have |
| Smart card + PIN | **Yes** | Have + know |
| Fingerprint + face | **No** | Both are things you are |

| MFA method | How it works |
|---|---|
| **Email** | A code is sent to your email address |
| **SMS** | A code is texted to your phone (convenient, but texts can be intercepted or redirected) |
| **Voice call** | An automated call reads you a code |
| **Hardware token** | A small physical device (like a USB security key or a key-fob code generator) |
| **Authenticator application** | An app on your phone that shows codes or approves sign-ins with a tap |
| **TOTP** (time-based one-time password) | A code that **changes every 30 seconds or so**, generated by an app or token |
| **OTP** (one-time password/passcode) | A code that works **only once** |

### Some methods are stronger than others

- **SMS and voice** are weaker. In a **SIM swap**, an attacker persuades the phone company to move your number to their SIM card, and then they receive your codes.
- **Codes from an app** are better, because they don't travel over the phone network. But a fake website can still trick you into typing one.
- **Security keys** (using a standard called **FIDO**) are the strongest common choice. The key checks the real website's address, so it won't work on a fake one.

**Any MFA is much better than none.** Don't turn off SMS codes for someone unless something better replaces them.

> **On the job:** A user's phone keeps asking them to approve a sign-in they didn't start. An attacker **already has the password** and hopes the user gets tired and taps Approve. Tell the user to deny it, then **change the password** and report it. Apps that make you type a number shown on the sign-in screen help stop this trick.

**TOTP codes always rejected?** The code depends on the **time**. Check that the phone's clock is set automatically.

**New phone?** The authenticator app may not move by itself. Users should save their **backup codes** and set up the new phone **before** erasing the old one.

## Exam tips and traps

- **Stop cars** → bollards. **Stop people following others in** → access control vestibule.
- **Metal detector** = magnetometer.
- **Two passwords, or a password and a PIN, isn't MFA.** The factors must be different kinds.
- **SSO** = one sign-in, many apps. **MFA** = more than one proof for a sign-in. They're often used together.
- **SAML** passes the sign-in result between an identity provider and an app.
- **Temporary admin rights** → just-in-time access (PAM).
- **Keep data from leaving** → DLP. **Control phones** → MDM.
- **ACL** = the list of rules. **Least privilege** = the principle behind good rules.
- **Laptop on a public desk** → equipment (cable) lock.

## Key takeaways
- Physical: bollards stop vehicles; access control vestibules stop tailgating; badge readers log entry; magnetometers detect metal.
- Controls deter, prevent, detect, or respond. Combine them (defense in depth).
- Biometrics use body features: fingerprint, retina, palm, face, voice. They can't be changed if stolen.
- Least privilege = only what's needed. Zero Trust = verify everything, every time.
- SSO = one sign-in for many apps (often via SAML). DLP stops sensitive data from leaving.
- MFA = two or more *different* factors: know, have, are. Security keys are stronger than app codes, and SMS is weaker.
