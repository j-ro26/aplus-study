---
id: core2-1-05
title: Windows Command-Line Tools
objective: "1.5"
order: 5
---

The **command line** (Command Prompt or PowerShell) lets you control Windows by typing commands. It's often faster than clicking, works over remote connections, and some tools exist *only* here. Some commands need an **administrator** prompt: right-click Terminal or Command Prompt and choose **Run as administrator**.

**Getting help:** add `/?` to any command (e.g. `ipconfig /?`) to see what it does and its options.

## Navigation

| Command | What it does | Example |
|---|---|---|
| `cd` | **C**hange **d**irectory (move to another folder). `cd ..` goes up one level. | `cd C:\Users` |
| `dir` | List the files and folders in the current folder | `dir` |

## Network

| Command | What it does |
|---|---|
| `ipconfig` | Show IP address, subnet mask, and default gateway. `ipconfig /all` adds DNS servers and MAC address. `/release` and `/renew` get a new DHCP address. `/flushdns` clears the DNS cache. |
| `ping` | Test whether another device answers. `ping 8.8.8.8` checks internet reachability. |
| `tracert` | Show each **router (hop)** along the path to a destination — finds *where* a connection fails |
| `pathping` | Combines ping and tracert: traces the route, then measures **packet loss at each hop** |
| `netstat` | Show **active connections and listening ports** on this computer |
| `nslookup` | Ask a **DNS** server what IP address a name resolves to — tests DNS |
| `net use` | **Map a network drive**, e.g. `net use Z: \\server\share` |

## Disk management

| Command | What it does |
|---|---|
| `chkdsk` | **Check a disk** for file system errors. `/f` **fixes** errors; `/r` also finds **bad sectors** and recovers readable data. |
| `format` | Format a drive with a file system, e.g. `format E: /fs:ntfs` (erases it) |
| `diskpart` | A powerful tool to manage disks and partitions from the command line (create, delete, clean, convert to GPT) |

## File management

| Command | What it does |
|---|---|
| `md` | **M**ake a **d**irectory (new folder): `md Reports` |
| `rmdir` | **R**e**m**ove a **dir**ectory. `rmdir /s` also deletes everything inside it. |
| `robocopy` | **Robust copy**: copies large sets of folders reliably — can retry, resume, and **mirror** folders. Great for migrating user data. |

## Informational

| Command | What it does |
|---|---|
| `hostname` | Show the computer's name |
| `whoami` | Show which **user account** you're signed in as |
| `winver` | Open a window showing the **Windows version and build** |
| `net user` | List local user accounts, or manage one (e.g. reset a password) |
| `[command] /?` | Show help for any command |

## OS management

| Command | What it does |
|---|---|
| `gpupdate` | **Apply Group Policy changes now** instead of waiting. `gpupdate /force` reapplies all policies. |
| `gpresult` | Show **which Group Policies** are applied to this user and computer (`gpresult /r` for a summary) |
| `sfc` | **System File Checker**: `sfc /scannow` scans protected **Windows system files** and repairs damaged ones (run as administrator) |

## Which command would you use?

- "Can't reach websites by name, but `ping 8.8.8.8` works." → `nslookup` (test DNS)
- "Need to see where traffic stops on the way to a server." → `tracert`
- "The new policy hasn't reached this PC yet." → `gpupdate /force`
- "Windows is acting strangely; system files may be corrupt." → `sfc /scannow`
- "Copy a whole user folder to a new PC reliably." → `robocopy`

## Key takeaways
- `ipconfig`, `ping`, `tracert`, `pathping`, `netstat`, `nslookup`, `net use` for networking.
- `chkdsk /f /r` checks disks; `format` and `diskpart` manage them.
- `md`, `rmdir`, `robocopy` manage files and folders; `cd` and `dir` navigate.
- `gpupdate` applies policy; `gpresult` shows it; `sfc /scannow` repairs system files.
- Add `/?` for help; some commands need an administrator prompt.
