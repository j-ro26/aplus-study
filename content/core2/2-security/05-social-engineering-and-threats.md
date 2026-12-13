---
id: core2-2-05
title: Social Engineering, Threats, and Vulnerabilities
objective: "2.5"
order: 5
---

Attackers don't always break in through technology — often they trick **people**. This lesson covers **social engineering** (manipulating people), other common **threats** (attacks), and **vulnerabilities** (weaknesses attackers look for).

**Threat or vulnerability?** A **vulnerability** is an unlocked window. A **threat** is the burglar who might use it. You usually can't remove burglars, but you can lock windows.

## Social engineering

### How it works

A good trick makes you act **before you think**. Most use one or more of these:

| Feeling | Sounds like |
|---|---|
| **Urgency** | "Your account will be closed in one hour." |
| **Authority** | "This is the CEO. I need this now." |
| **Fear** | "We found illegal files on your computer." |
| **Helpfulness** | "My hands are full, could you hold the door?" |
| **Reward** | "You've won a gift card!" |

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

### Spotting a phishing message

- It's **urgent** or plays on your feelings.
- The **sender's address** doesn't match the company (`support@paypa1-help.com`).
- The **link goes somewhere else.** Rest the mouse on it to see the real address. Read the part just before the first single `/`: in `bank.com.login-check.net/`, the real site is **login-check.net**.
- It asks for a password, a code, or personal details.
- You didn't expect the **attachment**.

**Good spelling proves nothing.** AI tools let anyone write a perfect message, so don't rely on spotting mistakes.

**The best habit:** don't use the link or phone number **in the message**. Open the website yourself, or call a number you already know.

### If someone clicked

1. **Stay calm and thank them** for telling you. People who get blamed hide the next one.
2. If they entered a password, **change it right away** from a clean device, along with any other account that uses it. Sign out all sessions, and check that MFA is on.
3. If they opened a file, **disconnect the PC** from the network and start the malware removal procedure.
4. **Report it** to the security team. Others probably got the same message.

> **On the job:** Someone calls the help desk: "I'm the finance director, I'm at the airport, and I need my password reset **right now**." The voice is angry and in a hurry. Follow the same identity check as for everyone else, for example by calling back on the number in the company directory. A real director may complain for a minute. A fake one hangs up. This is **impersonation** combined with **vishing**.

## Threats

### Attacks on availability

| Threat | What it is |
|---|---|
| **DoS** (denial of service) | Overwhelming a service so real users **can't use it** |
| **DDoS** (distributed DoS) | A DoS from **many computers at once** — often a **botnet** of infected devices |

**Why is DDoS harder to stop?** You can block one address. You can't easily block 50,000 home computers and cameras spread around the world. Companies use special filtering services for this.

### Attacks on the connection

| Threat | What it is |
|---|---|
| **Evil twin** | A **fake Wi-Fi access point** with the same name as a real one, to capture users' traffic |
| **Spoofing** | **Faking an identity**: a forged email sender, a fake caller ID, a forged IP or MAC address |
| **On-path attack** | The attacker secretly **sits between two parties**, reading or changing their traffic (formerly "man-in-the-middle") |

**These often work together.** An attacker **spoofs** the café's network name, which creates an **evil twin**, which puts them **on the path** of your traffic. In a question, look at what's being described: a fake access point, a fake identity, or someone in the middle.

**Defense:** HTTPS, a **VPN** on public Wi-Fi, and **never ignoring certificate warnings**.

### Attacks on passwords

| Threat | What it is |
|---|---|
| **Brute-force attack** | Trying **every possible password** combination until one works |
| **Dictionary attack** | Trying **common words and known passwords** from a list — faster than brute force against weak passwords |

**Defense:** long, unique passwords, **account lockout** after several failures, and MFA. Each extra character multiplies the number of combinations a brute-force attack must try. `Summer2025!` looks complicated, but it's on attackers' lists.

### Attacks on websites and their databases

| Threat | What it is |
|---|---|
| **SQL injection** | Typing **database commands** into a website's form so the database runs them (to steal or change data) |
| **Cross-site scripting (XSS)** | Getting a website to show **malicious script** to other visitors, which runs in their browsers |

**The easy way to tell them apart: who is the victim?**
- **SQL injection** attacks the **server's database**.
- **XSS** attacks the **other visitors' browsers**.

Both happen when a website trusts what people type. Programmers prevent SQL injection by keeping data separate from commands (**parameterized queries**). They prevent XSS by making sure the browser shows user text as plain text (**output encoding**).

### Attacks through trust

| Threat | What it is |
|---|---|
| **Insider threat** | A risk from **someone inside** the organization — an employee or contractor, malicious or careless |
| **Business email compromise (BEC)** | Using a **hacked or faked business email account** to trick staff into **sending money** or data (e.g. a fake "CEO" asking for an urgent wire transfer) |
| **Supply chain / pipeline attack** | Attacking a **trusted vendor or software update** so the malware reaches all of its customers |
| **Zero-day attack** | Exploits a flaw that the vendor **doesn't know about yet or hasn't patched** — no fix exists |

**Insiders aren't always criminals.** Emailing a customer list to a private address "to finish at home" is careless, but the data is still out of the company's control. Least privilege and DLP limit the damage.

**BEC often contains no malware and no link**, so filters may miss it. The best defense is a **rule**: confirm every new or changed bank account **by phone, using a number you already have**, never the one in the email.

**What can you do about a zero-day?** There's no patch yet, so rely on the other layers: behavior-based protection, least privilege, and turning off the affected feature if the vendor recommends it. Install the patch as soon as it's released.

> **On the job:** An employee asks for help attaching a file for "the CEO," who emailed asking for gift card codes as a surprise for staff. The name is right, but the address is a free webmail account. Stop the employee before they send anything. Gift cards are popular with scammers because they're hard to trace or refund. Report the message, and warn others.

## Vulnerabilities

| Vulnerability | Why it's a risk | What to do |
|---|---|---|
| **Non-compliant systems** | Devices that **don't meet the company's security policies** (e.g. missing encryption) | Find them with management tools, and fix or block them |
| **Unpatched systems** | Missing updates leave **known flaws** open to attack | Install updates promptly |
| **Unprotected systems** | Missing **antivirus or firewall** | Turn protection on |
| **EOL** (end-of-life) | No more security updates from the vendor — flaws stay open forever | **Replace** it, or isolate it |
| **BYOD** (bring your own device) | Personal devices may be less secure and are harder for IT to control | MDM, clear rules, and a separate network |

**Why are unpatched systems so risky?** When a vendor releases a patch, it also shows attackers **where the hole was**. Everyone who waits is now easier to attack than before.

**Unpatched or EOL?** An **unpatched** system has a fix available that nobody installed. An **EOL** system has **no more fixes coming**.

> **On the job:** A factory machine is controlled by a PC with a very old Windows version, and the machine's software won't run on anything newer. You can't patch it, and replacing the machine would cost a fortune. **Isolate** it: take it off the internet, put it on its own network segment, allow only the traffic it needs, and write down the risk so management knows about it.

## Exam tips and traps

- **Email** → phishing. **Voice** → vishing. **SMS** → smishing.
- **One named person** → spear phishing. **An executive** → whaling.
- **Asks staff to pay or change bank details** → BEC.
- **One attacker computer** → DoS. **Many** → DDoS.
- **Fake Wi-Fi** → evil twin. **Between two parties** → on-path.
- **Every combination** → brute force. **A word list** → dictionary.
- **Database** → SQL injection. **Script in visitors' browsers** → XSS.
- **No patch exists yet** → zero-day. **Patch exists but isn't installed** → unpatched system.
- **Trusted vendor's update is infected** → supply chain.

## Key takeaways
- Phishing = email; vishing = voice; smishing = SMS; spear phishing targets someone; whaling targets executives.
- Urgency and authority are warning signs. Verify using contact details you already have.
- Tailgating = following through a door; shoulder surfing = watching; dumpster diving = trash.
- DDoS uses many machines; evil twin = fake Wi-Fi; zero-day = no patch yet; on-path = attacker in the middle.
- Brute force tries everything; dictionary tries common words.
- SQL injection attacks databases through forms; XSS runs scripts in other users' browsers; BEC tricks staff into paying.
- Patch, protect, and retire EOL systems to remove vulnerabilities.
