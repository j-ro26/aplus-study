---
id: core2-2-05
title: Social Engineering, Threats, and Vulnerabilities
objective: "2.5"
order: 5
---

Attackers don't always break in through technology — often they trick **people**. This lesson covers **social engineering** (manipulating people), other common **threats** (attacks), and **vulnerabilities** (weaknesses attackers look for).

## Social engineering

| Attack | What happens |
|---|---|
| **Phishing** | Fake **emails** that look real, trying to get you to click a link, open an attachment, or enter your password |
| **Spear phishing** | Phishing **aimed at a specific person or group**, using personal details to look convincing |
| **Whaling** | Spear phishing aimed at **executives** ("big fish") like the CEO or CFO |
| **Vishing** | **Voice** phishing — a phone call (e.g. "This is your bank's fraud department...") |
| **Smishing** | **SMS** phishing — a text message with a malicious link |
| **QR code phishing** | A **QR code** (e.g. a sticker placed over a real one on a parking meter) that leads to a fake site |
| **Shoulder surfing** | Watching someone's screen or keyboard to see passwords or data. Defense: **privacy screens**, awareness. |
| **Tailgating** | Following an authorized person through a secure door without badging in. (When the person *knowingly* lets them in, it's often called *piggybacking*.) |
| **Impersonation** | Pretending to be someone trusted — IT support, a delivery driver, a manager |
| **Dumpster diving** | Searching the **trash** for papers with passwords, account details, or other useful information. Defense: **shred** documents. |

## Threats

| Threat | What it is |
|---|---|
| **DoS** (denial of service) | Overwhelming a service so real users **can't use it** |
| **DDoS** (distributed DoS) | A DoS from **many computers at once** — often a **botnet** of infected devices |
| **Evil twin** | A **fake Wi-Fi access point** with the same name as a real one, to capture users' traffic |
| **Zero-day attack** | Exploits a flaw that the vendor **doesn't know about yet or hasn't patched** — no fix exists |
| **Spoofing** | **Faking an identity**: a forged email sender, a fake caller ID, a forged IP or MAC address |
| **On-path attack** | The attacker secretly **sits between two parties**, reading or changing their traffic (formerly "man-in-the-middle") |
| **Brute-force attack** | Trying **every possible password** combination until one works |
| **Dictionary attack** | Trying **common words and known passwords** from a list — faster than brute force against weak passwords |
| **Insider threat** | A risk from **someone inside** the organization — an employee or contractor, malicious or careless |
| **SQL injection** | Typing **database commands** into a website's form so the database runs them (to steal or change data) |
| **Cross-site scripting (XSS)** | Getting a website to show **malicious script** to other visitors, which runs in their browsers |
| **Business email compromise (BEC)** | Using a **hacked or faked business email account** to trick staff into **sending money** or data (e.g. a fake "CEO" asking for an urgent wire transfer) |
| **Supply chain / pipeline attack** | Attacking a **trusted vendor or software update** so the malware reaches all of its customers |

## Vulnerabilities

| Vulnerability | Why it's a risk |
|---|---|
| **Non-compliant systems** | Devices that **don't meet the company's security policies** (e.g. missing encryption) |
| **Unpatched systems** | Missing updates leave **known flaws** open to attack |
| **Unprotected systems** | Missing **antivirus or firewall** |
| **EOL** (end-of-life) | No more security updates from the vendor — flaws stay open forever |
| **BYOD** (bring your own device) | Personal devices may be less secure and are harder for IT to control |

## Key takeaways
- Phishing = email; vishing = voice; smishing = SMS; spear phishing targets someone; whaling targets executives.
- Tailgating = following through a door; shoulder surfing = watching; dumpster diving = trash.
- DDoS uses many machines; evil twin = fake Wi-Fi; zero-day = no patch yet; on-path = attacker in the middle.
- Brute force tries everything; dictionary tries common words.
- SQL injection attacks databases through forms; XSS runs scripts in other users' browsers; BEC tricks staff into paying.
- Patch, protect, and retire EOL systems to remove vulnerabilities.
