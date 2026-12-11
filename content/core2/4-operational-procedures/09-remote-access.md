---
id: core2-4-09
title: Remote Access Technologies
objective: "4.9"
order: 9
---

**Remote access** lets a technician see and control a computer, or connect to a network, from somewhere else. It saves travel time — but every remote access method is also a possible way in for attackers, so security matters.

## Methods and tools

| Tool | What it does | Notes |
|---|---|---|
| **RDP** (Remote Desktop Protocol) | Control a **Windows** computer's desktop remotely | Microsoft's built-in tool. Uses **TCP 3389**. The host needs Windows **Pro** or higher. |
| **VPN** (virtual private network) | An **encrypted tunnel** into a private network over the internet | Lets remote users reach internal resources as if they were in the office |
| **VNC** (Virtual Network Computing) | **Screen sharing and remote control** that works **across operating systems** (Windows, macOS, Linux) | Commonly uses TCP **5900**. Older versions have weak security — use it over a VPN or SSH. |
| **SSH** (Secure Shell) | **Encrypted command-line access** to remote computers, especially **Linux** servers and network devices | Uses **TCP 22**. Replaced the insecure Telnet. |
| **RMM** (remote monitoring and management) | Software that lets IT (often a **managed service provider**) **monitor many computers** — alerts, patching, scripts, remote control — from one console | Powerful: protect RMM accounts carefully, because attackers target them |
| **SPICE** (Simple Protocol for Independent Computing Environments) | Remote display protocol for accessing **virtual machines** (especially on Linux KVM/QEMU) | Supports features like USB redirection to the VM |
| **WinRM** (Windows Remote Management) | Runs **commands and PowerShell remotely** on Windows systems (no desktop) | Uses ports **5985 (HTTP)** and **5986 (HTTPS)** |

### Third-party tools

| Type | Examples of use |
|---|---|
| **Screen-sharing software** | Help desk tools where the user shares their screen (often with a one-time code) |
| **Videoconferencing software** | Meetings that can share screens or give control |
| **File transfer software** | Send large files securely (e.g. SFTP clients or secure file-sharing services) |
| **Desktop management software** | Manage and control many desktops from one place |

## Security considerations

- **Use strong authentication** — strong passwords and **MFA** for every remote access tool.
- **Don't expose RDP, VNC, or similar directly to the internet**; attackers scan constantly for them. Put them **behind a VPN** or a secure gateway.
- **Use encryption** (SSH, VPN, HTTPS for WinRM); avoid unencrypted protocols like Telnet.
- **Keep tools patched**, and **limit who** can use them (least privilege).
- **Get the user's permission** before connecting to their screen, and **verify** who's asking — **scammers** often pretend to be tech support and ask people to install remote access tools.
- **Log** remote sessions so activity can be reviewed.

## Key takeaways
- RDP (TCP 3389) = Windows desktops. SSH (TCP 22) = secure command line. VNC = cross-platform screen sharing.
- VPN = encrypted tunnel into a network. RMM = monitor and manage many computers.
- SPICE = virtual machine display. WinRM (5985/5986) = remote PowerShell.
- Secure remote access with MFA, encryption, VPNs, patching, logging — and never expose it directly to the internet.
- Beware of fake "tech support" asking users to install remote tools.
