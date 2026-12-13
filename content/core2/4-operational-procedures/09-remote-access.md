---
id: core2-4-09
title: Remote Access Technologies
objective: "4.9"
order: 9
---

**Remote access** lets a technician see and control a computer, or connect to a network, from somewhere else. It saves travel time — but every remote access method is also a possible way in for attackers, so security matters.

## How it works: what are you actually connecting to?

Remote access tools answer different needs:

| Need | Tool type |
|---|---|
| **See and control a desktop** | RDP, VNC, screen-sharing tools |
| **Type commands** on a remote system | SSH, WinRM |
| **Reach the internal network** from outside | VPN |
| **Manage hundreds of computers** at once | RMM, desktop management software |
| **See a virtual machine's screen** | SPICE |

Two more questions matter:
- **Attended or unattended?** Is a user there, watching and approving? Or are you connecting to a computer nobody is using, like a server at night?
- **Who starts the connection?** Some tools let the user generate a one-time code; others can connect whenever the technician wants. The second kind is more powerful, and more dangerous if stolen.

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

### More about each

- **RDP:** you work in a Windows session of your own. On a regular Windows PC, the local screen is **locked** while you're connected, so the person at the desk can't watch what you're doing. A Windows **Home** PC can connect **to** another PC, but can't be connected **to**. For helping someone while they watch, Windows includes **Quick Assist**, which works on Home editions too and uses a one-time code.
- **VPN:** it doesn't control a computer. It connects **your device to the network**, so you can then use file shares, internal websites, or RDP as if you were in the office.
- **VNC:** shares the **same screen** the local user sees, which is useful for showing them something. Different VNC products have different security features, so check that yours uses encryption.
- **SSH:** besides commands, it can **copy files securely** (SFTP and SCP) and can use **key pairs** instead of passwords for stronger sign-in.
- **RMM:** an agent on each computer reports health (disk space, failed backups, missing patches) and lets IT fix things remotely. One compromised RMM account can reach **every** managed computer.
- **SPICE:** used to show a virtual machine's display on Linux virtualization platforms, with features like sound and USB devices passed through to the VM.
- **WinRM:** the remote machine runs commands without anyone seeing a desktop. PowerShell remoting (`Enter-PSSession`, `Invoke-Command`) uses it.

### Third-party tools

| Type | Examples of use |
|---|---|
| **Screen-sharing software** | Help desk tools where the user shares their screen (often with a one-time code) |
| **Videoconferencing software** | Meetings that can share screens or give control |
| **File transfer software** | Send large files securely (e.g. SFTP clients or secure file-sharing services) |
| **Desktop management software** | Manage and control many desktops from one place |

**Third-party tools need the same care:** use only the tools your company approves, keep them updated, protect their accounts with MFA, and remove them when no longer needed. Attackers often install legitimate remote tools on purpose, because they look normal.

## Choosing the right tool

| Scenario | Best fit |
|---|---|
| Help a user while they watch, on a Windows Home PC | **Quick Assist** or an approved screen-sharing tool |
| Sign in to your Windows Pro office PC from home | **VPN**, then **RDP** |
| Fix a Linux web server's configuration | **SSH** |
| Show a Mac user how to change a setting | **VNC** or a screen-sharing tool |
| Check patch status on 300 laptops for clients | **RMM** |
| Run a PowerShell command on 20 Windows servers | **WinRM** (PowerShell remoting) |
| Open the console of a KVM virtual machine | **SPICE** |

## Security considerations

- **Use strong authentication** — strong passwords and **MFA** for every remote access tool.
- **Don't expose RDP, VNC, or similar directly to the internet**; attackers scan constantly for them. Put them **behind a VPN** or a secure gateway.
- **Use encryption** (SSH, VPN, HTTPS for WinRM); avoid unencrypted protocols like Telnet.
- **Keep tools patched**, and **limit who** can use them (least privilege).
- **Get the user's permission** before connecting to their screen, and **verify** who's asking — **scammers** often pretend to be tech support and ask people to install remote access tools.
- **Log** remote sessions so activity can be reviewed.

### Security by method

| Method | Main risk | Main protection |
|---|---|---|
| **RDP** | Password-guessing attacks when exposed to the internet | VPN or gateway in front; MFA; account lockout |
| **VNC** | Weak or no encryption in some versions | Use over a VPN or SSH tunnel; strong password |
| **SSH** | Password guessing | Key-based sign-in; disable password sign-in where possible |
| **RMM** | One stolen account reaches every computer | MFA, least privilege, logging, alerts on unusual use |
| **WinRM** | Remote commands with admin rights | Use HTTPS (5986), limit who can connect |
| **Screen sharing** | Scammers tricking users | Only approved tools; users verify who's calling |

### Tech support scams

A pop-up says "Your computer is infected! Call this number." Or someone calls claiming to be from Microsoft or the bank. They ask the user to install a remote access tool, "find" a virus, then demand payment, or steal data and money.

**Teach users:**
- Real companies don't call out of the blue to fix your computer, and real error messages don't include a phone number.
- Never install a remote access tool because someone you don't know asked you to.
- When unsure, hang up and call the help desk using a number you already know.

**If a user already gave access:** disconnect the computer from the network, run a malware scan (or reinstall), change passwords from a **different, clean** device, and contact the bank if payment details were shared.

> **On the job:** An RMM alert shows that a remote session was started on 40 client PCs at 3 a.m., from an unfamiliar location. Treat it as an incident: disable the account, end the sessions, check what was run, and reset credentials. That's why RMM accounts need MFA and why sessions are logged.

## Exam tips and traps

- **Windows desktop** → RDP (TCP 3389; host must be Pro or higher).
- **Secure command line, Linux** → SSH (TCP 22). **Telnet** → unencrypted, avoid.
- **Cross-platform screen sharing** → VNC (often 5900).
- **Encrypted tunnel into the network** → VPN.
- **Monitor and manage many computers** → RMM.
- **Virtual machine display** → SPICE. **Remote PowerShell** → WinRM (5985/5986).
- **RDP open to the internet** → put it behind a VPN, add MFA.
- **Unexpected call asking to install a remote tool** → scam.

## Key takeaways
- RDP (TCP 3389) = Windows desktops. SSH (TCP 22) = secure command line. VNC = cross-platform screen sharing.
- VPN = encrypted tunnel into a network. RMM = monitor and manage many computers.
- SPICE = virtual machine display. WinRM (5985/5986) = remote PowerShell.
- Pick the tool by the job: desktop, command line, network access, or many computers.
- Secure remote access with MFA, encryption, VPNs, patching, logging — and never expose it directly to the internet.
- Beware of fake "tech support" asking users to install remote tools.
