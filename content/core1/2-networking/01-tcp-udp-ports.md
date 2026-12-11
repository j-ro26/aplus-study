---
id: core1-2-01
title: TCP, UDP, and Common Ports
objective: "2.1"
order: 1
---

When two devices talk over a network, they need to agree on **how** to send data and **which program** on the other end should receive it. That's what transport protocols and port numbers are for.

## TCP vs. UDP

Both TCP and UDP carry data between devices, but they make different trade-offs.

| | TCP | UDP |
|---|---|---|
| Full name | Transmission Control Protocol | User Datagram Protocol |
| Connection | **Connection-oriented**: sets up a session first (the "three-way handshake") | **Connectionless**: just sends |
| Reliability | Confirms delivery, resends lost data, keeps data in order | No delivery guarantee, no resending |
| Speed / overhead | Slower, more overhead | Faster, less overhead |
| Good for | Web pages, email, file transfers — anything that must arrive complete | Streaming, voice calls, online games, DNS lookups — where speed matters more than a lost packet |

**Analogy:** TCP is like certified mail — you get confirmation it arrived. UDP is like shouting across a room — fast, but you don't know if they heard.

### The three-way handshake

Before TCP sends data, the two devices set up a connection:

1. **SYN** — the client asks to start a connection.
2. **SYN-ACK** — the server agrees and acknowledges.
3. **ACK** — the client acknowledges back. The connection is open.

## What is a port?

An IP address gets data to the right **device**. A **port number** gets it to the right **program** on that device. A web server, for example, listens on port 443 for HTTPS traffic.

Think of the IP address as an apartment building's street address and the port as the apartment number.

## Ports to memorize

| Port | Protocol | TCP/UDP | What it does |
|---|---|---|---|
| 20, 21 | FTP | TCP | File transfer (21 = control, 20 = data). Unencrypted. |
| 22 | SSH | TCP | Secure remote command line. Also used by SFTP. |
| 23 | Telnet | TCP | Remote command line — **unencrypted**, avoid it. |
| 25 | SMTP | TCP | **Sending** email between mail servers. |
| 53 | DNS | TCP/UDP | Turns names (example.com) into IP addresses. |
| 67, 68 | DHCP | UDP | Hands out IP addresses automatically (67 = server, 68 = client). |
| 80 | HTTP | TCP | Web pages — unencrypted. |
| 110 | POP3 | TCP | **Downloading** email to one device. |
| 137–139 | NetBIOS/NetBT | TCP/UDP | Older Windows file/printer sharing and name lookups. |
| 143 | IMAP | TCP | **Syncing** email across many devices. |
| 389 | LDAP | TCP/UDP | Directory lookups (users, groups) — e.g. Active Directory. |
| 443 | HTTPS | TCP | Secure web pages (HTTP + TLS encryption). |
| 445 | SMB/CIFS | TCP | Modern Windows file and printer sharing. |
| 3389 | RDP | TCP | Remote Desktop — control a Windows PC's screen remotely. |

This table matches the port list in the official 220-1201 objectives. (You may also see **SNMP**, UDP 161/162, used for monitoring network devices — it's useful in IT jobs but isn't on the current A+ port list.)

### Memory tips
- **SMTP = Send Mail To People.** POP3 and IMAP are for *receiving*.
- **POP3 vs. IMAP:** POP3 usually downloads and removes mail from the server; IMAP keeps it on the server so your phone and laptop stay in sync.
- **Secure vs. insecure pairs:** Telnet (23) → SSH (22). HTTP (80) → HTTPS (443). FTP (20/21) → SFTP (22).

## Key takeaways
- TCP = reliable and ordered, with a handshake. UDP = fast, no guarantees.
- IP address finds the device; port number finds the program.
- Know every port in the table above — port questions are common on the exam.
