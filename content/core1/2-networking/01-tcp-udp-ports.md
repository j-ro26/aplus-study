---
id: core1-2-01
title: TCP, UDP, and Common Ports
objective: "2.1"
order: 1
---

When two devices talk over a network, they need to agree on **how** to send data (carefully, or quickly) and **which program** on the other end should receive it. Transport protocols (**TCP** and **UDP**) handle the "how," and **port numbers** handle the "which program." Port questions are some of the most common on the A+ exam, and knowing them makes firewall and connection problems much easier to solve on the job.

## TCP vs. UDP

### How it works

Data on a network travels in small chunks called **packets**. Big files and web pages are split into many packets, sent separately, and put back together at the other end. Along the way, packets can be **lost**, **delayed**, or arrive **out of order**. TCP and UDP deal with that in opposite ways.

| | **TCP** | **UDP** |
|---|---|---|
| Full name | Transmission Control Protocol | User Datagram Protocol |
| Connection | **Connection-oriented**: sets up a session first (the three-way handshake) | **Connectionless**: just starts sending |
| Reliability | Numbers every packet, **confirms delivery** (acknowledgments), **resends** anything lost, and puts packets **back in order** | No confirmation, no resending, no ordering — the app has to cope with any loss |
| Speed / overhead | Slower, with more overhead | Faster, with less overhead |
| Good for | Web pages, email, file transfers, remote logins — anything that must arrive **complete and correct** | Live video and voice calls, online games, streaming, DNS lookups, DHCP — where **speed matters more** than a lost packet |

**Analogy:** TCP is like certified mail: you get a receipt, and if a letter goes missing it's sent again. UDP is like shouting across a room: fast, but you don't know if they heard.

**Why would anyone want unreliable delivery?** In a live video call, a packet that arrives late is useless — the moment has passed. Waiting for TCP to resend it would make the call freeze and stutter. It's better to skip the lost packet (a tiny glitch) and keep going. For a file download, though, one missing packet would corrupt the file, so TCP is the right choice.

### The three-way handshake

Before TCP sends any data, the two devices set up a connection:

1. **SYN** (synchronize): the client asks to start a connection.
2. **SYN-ACK** (synchronize-acknowledge): the server agrees and acknowledges.
3. **ACK** (acknowledge): the client acknowledges back. The connection is open, and data can flow.

UDP has no handshake — the first packet is already data. That's part of why it's faster.

## What is a port?

An **IP address** gets data to the right **device**. A **port number** gets it to the right **program** on that device. One server might run a website, an email service, and remote access at the same time; the port number tells it which service each incoming packet is for.

**Analogy:** the IP address is an apartment building's street address; the port is the apartment number.

### How ports are used in a connection

- **Servers listen** on a fixed, well-known port. A web server waits on port **443** for HTTPS.
- **Clients use a temporary port.** When your browser connects, your computer picks a random high-numbered port (an **ephemeral** port) for its side of the conversation, so replies come back to the right browser tab.
- An IP address plus a port (like `93.184.215.14:443`) is called a **socket** — one end of a connection.

Port numbers run from **0 to 65,535**. The ports below 1024 are the **well-known ports** reserved for common services — that's where every port on the A+ list lives, except RDP.

### Why ports matter for troubleshooting

**Firewalls** allow or block traffic **by port**. If a service suddenly stops working for everyone — but the network is otherwise fine — a firewall rule blocking its port is a prime suspect. Knowing which port each service uses tells you exactly which rule to check.

> **On the job:** After a firewall update, users can reach websites but nobody can connect to the office's Remote Desktop server. Websites use 443, so the network works. Remote Desktop uses **TCP 3389** — check whether the new firewall rules block it.

## Ports to memorize

This table matches the port list in the official 220-1201 objectives.

| Port | Protocol | TCP/UDP | What it does |
|---|---|---|---|
| **20, 21** | FTP (File Transfer Protocol) | TCP | Transfers files. **21 = control** (commands), **20 = data** (the files themselves). Sends everything, including passwords, **unencrypted**. |
| **22** | SSH (Secure Shell) | TCP | **Encrypted** remote command line, mainly for Linux servers and network devices. **SFTP** (secure file transfer) also runs over SSH on port 22. |
| **23** | Telnet | TCP | Remote command line — **unencrypted**, so passwords can be captured. Replaced by SSH; avoid it. |
| **25** | SMTP (Simple Mail Transfer Protocol) | TCP | **Sending** email, and passing email between mail servers. |
| **53** | DNS (Domain Name System) | **UDP and TCP** | Turns names (example.com) into IP addresses. Everyday lookups use **UDP** (small and fast); **TCP** is used for large responses and for copying DNS data between servers (**zone transfers**). |
| **67, 68** | DHCP (Dynamic Host Configuration Protocol) | UDP | Hands out IP addresses automatically. **67 = server**, **68 = client**. |
| **80** | HTTP (Hypertext Transfer Protocol) | TCP | Web pages, **unencrypted**. Browsers mark these sites "Not secure." |
| **110** | POP3 (Post Office Protocol 3) | TCP | **Downloading** email to one device; usually removes it from the server. |
| **137–139** | NetBIOS / NetBT (NetBIOS over TCP/IP) | TCP and UDP | **Older** Windows name lookups and file/printer sharing. Still found on networks with old systems. |
| **143** | IMAP (Internet Message Access Protocol) | TCP | **Syncing** email: mail stays on the server, so every device sees the same mailbox. |
| **389** | LDAP (Lightweight Directory Access Protocol) | TCP and UDP | Looking up **directory** information — users, groups, computers — for example in Microsoft **Active Directory**. |
| **443** | HTTPS (HTTP Secure) | TCP | Web pages **encrypted with TLS**. The padlock in the browser. |
| **445** | SMB / CIFS (Server Message Block / Common Internet File System) | TCP | **Modern Windows file and printer sharing** — mapped drives and shared folders (`\\server\share`). |
| **3389** | RDP (Remote Desktop Protocol) | TCP (and UDP) | **Remote Desktop**: see and control a Windows computer's screen from another computer. It connects over **TCP**; newer versions can also use **UDP 3389** for smoother performance. |

You may also see these in real jobs, but they **aren't on the current A+ port list**: SNMP (UDP 161/162, network monitoring), secure email ports such as IMAPS (993) and POP3S (995), and SMTP mail submission on 587.

### How the ports fit together in everyday use

- **Loading a website:** your PC uses **DHCP (67/68)** to get an IP address when it joins the network, **DNS (53)** to look up the site's IP address, then **HTTPS (443)** to load the page.
- **Email:** your mail app **sends** with **SMTP (25)** and **receives** with **IMAP (143)** or **POP3 (110)**.
- **Office file server:** mapped drives use **SMB (445)**; logging in checks the account against Active Directory with **LDAP (389)**.
- **Remote support:** Windows PCs with **RDP (3389)**; Linux servers and network devices with **SSH (22)**.

### Memory tips
- **SMTP = Send Mail To People.** POP3 and IMAP are for **receiving**.
- **POP3 vs. IMAP:** POP3 usually downloads and removes mail from the server (one device). IMAP keeps it on the server so your phone and laptop stay in sync.
- **Secure replacements:** Telnet (23) → **SSH (22)**. HTTP (80) → **HTTPS (443)**. FTP (20/21) → **SFTP (22)**.
- **DHCP 67/68:** the server's number comes first (67), the client's second (68).
- **SMB 445 vs. NetBIOS 137–139:** both are Windows sharing; NetBIOS is the **older** method, 445 the modern one.

## Exam tips and traps

- **"Secure remote command line"** → SSH, port 22. **"Remote graphical desktop"** on Windows → RDP, port 3389. Don't mix them up.
- **Telnet and FTP send passwords in plain text.** A question asking for the secure choice wants SSH or SFTP.
- **DNS uses both UDP and TCP** on port 53 — but if a question asks about normal name lookups, the answer is UDP.
- **DHCP uses UDP**, not TCP.
- **SMTP sends; POP3 and IMAP receive.** "Keep mail in sync across devices" → IMAP (143).
- **Streaming, voice, video, and games** → UDP. **Files, web pages, email** → TCP.
- **One service broken, everything else fine** → think firewall rule blocking that service's port.

## Key takeaways
- TCP is reliable and ordered: handshake (SYN, SYN-ACK, ACK), acknowledgments, resending. UDP is fast with no guarantees — great for live audio/video.
- The IP address finds the device; the port finds the program. Servers listen on well-known ports; clients use temporary ports.
- Firewalls filter by port, so knowing ports is key to troubleshooting.
- Know every port in the table: 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 137–139 NetBIOS, 143 IMAP, 389 LDAP, 443 HTTPS, 445 SMB, 3389 RDP.
