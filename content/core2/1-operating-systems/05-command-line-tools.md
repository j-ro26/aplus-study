---
id: core2-1-05
title: Windows Command-Line Tools
objective: "1.5"
order: 5
---

The **command line** (Command Prompt or PowerShell) lets you control Windows by typing commands. It looks old-fashioned, but it's often faster than clicking, it works over remote connections, and some tools exist *only* here. It also gives exact answers you can copy into a support ticket.

## How it works: reading a command

Most commands follow the same pattern:

`command` + **what to act on** + **options**

For example, in `chkdsk D: /f`:
- `chkdsk` is the command: check a disk.
- `D:` is the **target**: which drive.
- `/f` is a **switch** (option): fix the errors you find.

| Habit | Why |
|---|---|
| Add `/?` to any command (`ipconfig /?`) | Shows what it does and its options. Nobody remembers them all. |
| Put names with spaces in **quotes**: `cd "C:\My Files"` | Otherwise Windows may read it as separate words |
| Press the **up arrow** | Brings back your last command |
| Press **Ctrl+C** | Stops a command that's running |

**Administrator rights:** some commands need an **elevated** prompt. Right-click Terminal or Command Prompt and choose **Run as administrator**. If you see "Access is denied" or "requires elevation," this is why.

## Navigation

| Command | What it does | Example |
|---|---|---|
| `cd` | **C**hange **d**irectory (move to another folder). `cd ..` goes up one level. | `cd C:\Users` |
| `dir` | List the files and folders in the current folder | `dir` |

The **prompt** shows where you are: `C:\Users\Sam>` means commands act on that folder. To move to another **drive** in Command Prompt, type its letter: `D:`.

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

### Using them in order

When a user "has no internet," these commands tell a story:

1. `ipconfig` → Is there a normal address? **169.254.x.x** means DHCP failed: try `ipconfig /release`, then `ipconfig /renew`.
2. `ping` the **default gateway** → Can the PC reach the router?
3. `ping 8.8.8.8` → Can it reach the internet?
4. `nslookup example.com` → Does DNS turn names into addresses?

The **first step that fails** shows where the trouble is.

### Reading the results

| You see | It means |
|---|---|
| `Reply from ... time=12ms` | It works; the reply took 12 milliseconds |
| `Request timed out` | No reply came back. The device may be off, unreachable, or **ignoring pings on purpose**. |
| `Destination host unreachable` | There's no route, or the device on the local network doesn't respond |
| `* * *` at one hop in `tracert`, then normal hops | That router just doesn't answer. Not a fault. |

**`netstat` options:** `netstat -a` shows all connections and listening ports, `-n` shows plain numbers, and `-o` adds the **process ID (PID)**. Run `netstat -ano`, then look up that PID in Task Manager to find which program is using a port.

**`ipconfig /flushdns` — when?** Windows remembers website addresses for a while. If a site **moved** and one PC still goes to the old address, clearing this memory fixes it.

> **On the job:** After a company's web server moved, one user still gets the old site, while everyone else sees the new one. `nslookup` returns the **new** address, so the DNS server is right. The PC is using its own saved answer. `ipconfig /flushdns` fixes it.

## Disk management

| Command | What it does |
|---|---|
| `chkdsk` | **Check a disk** for file system errors. `/f` **fixes** errors; `/r` also finds **bad sectors** and recovers readable data. |
| `format` | Format a drive with a file system, e.g. `format E: /fs:ntfs` (erases it) |
| `diskpart` | A powerful tool to manage disks and partitions from the command line (create, delete, clean, convert to GPT) |

**`chkdsk` without options only reports**; it changes nothing. On the **C:** drive, `/f` and `/r` can't run while Windows is using it, so Windows offers to do it at the **next restart**. Type **Y**, restart, and allow time: `/r` can take hours.

**`diskpart` is dangerous.** You **select** a disk, and every command then acts on it. `clean` wipes the partition information from that disk. Windows doesn't show you the files you're about to lose. Always:
1. Run `list disk`.
2. Find the right disk **by its size**.
3. Run `select disk 1` (using the right number), then `list disk` again. The **star** marks the selected one.

> **On the job:** A USB drive used as a Linux installer now shows up in Windows as tiny or broken. In `diskpart`, select **the USB drive** (checked by size), run `clean`, then create and format a new partition. The drive is normal again. Selecting Disk 0 by mistake would wipe the PC's main drive.

## File management

| Command | What it does |
|---|---|
| `md` | **M**ake a **d**irectory (new folder): `md Reports` |
| `rmdir` | **R**e**m**ove a **dir**ectory. `rmdir /s` also deletes everything inside it. |
| `robocopy` | **Robust copy**: copies large sets of folders reliably — can retry, resume, and **mirror** folders. Great for migrating user data. |

**`rmdir` alone only removes empty folders.** With `/s` it deletes everything inside, and the files **don't go to the Recycle Bin**.

**`robocopy` options worth knowing:**

| Option | Meaning |
|---|---|
| `/e` | Include all subfolders, even empty ones |
| `/z` | Restartable: continue a copy that was interrupted |
| `/r:3 /w:5` | Retry a busy file 3 times, waiting 5 seconds between tries |
| `/mir` | **Mirror**: make the destination **exactly match** the source |
| `/l` | **List only**: show what would happen, without doing it |

**Danger:** `/mir` also **deletes** files in the destination that aren't in the source. If you swap the two folders by mistake, an empty folder can wipe out a full one. Test with `/l` first.

Example: `robocopy C:\Users\Sam\Documents E:\Backup\Documents /e /r:3 /w:5`

## Informational

| Command | What it does |
|---|---|
| `hostname` | Show the computer's name |
| `whoami` | Show which **user account** you're signed in as |
| `winver` | Open a window showing the **Windows version and build** |
| `net user` | List local user accounts, or manage one (e.g. reset a password) |
| `[command] /?` | Show help for any command |

These are ideal for phone support. Asking a user to type `hostname` and read you the answer is quicker and safer than asking them to look for a sticker.

## OS management

| Command | What it does |
|---|---|
| `gpupdate` | **Apply Group Policy changes now** instead of waiting. `gpupdate /force` reapplies all policies. |
| `gpresult` | Show **which Group Policies** are applied to this user and computer (`gpresult /r` for a summary) |
| `sfc` | **System File Checker**: `sfc /scannow` scans protected **Windows system files** and repairs damaged ones (run as administrator) |

**Why `gpupdate`?** By default, a PC checks for new Group Policy about every **90 minutes**, plus a random delay of up to 30 minutes. `gpupdate` asks right now. Some policies still need the user to **sign out** or the PC to **restart**.

**`gpupdate` or `gpresult`?** **Up**date **applies** policies. **Result** **shows** them. If a setting isn't working, run `gpresult /r` to see whether the policy reached the PC at all.

**When `sfc` isn't enough:** `sfc` takes good copies of system files from a store inside Windows. If that store is damaged too, repair it first with `DISM /Online /Cleanup-Image /RestoreHealth`, then run `sfc /scannow`. Microsoft recommends this order. (DISM isn't on the official list for this objective, but it's useful at work.)

> **On the job:** One PC didn't get the new company screen-lock policy. `gpresult /r` doesn't list it, so the policy never arrived. The laptop had been at home for two weeks without a VPN connection. Connect to the company network, run `gpupdate /force`, and check `gpresult /r` again.

## Which command would you use?

- "Can't reach websites by name, but `ping 8.8.8.8` works." → `nslookup` (test DNS)
- "Need to see where traffic stops on the way to a server." → `tracert`
- "The new policy hasn't reached this PC yet." → `gpupdate /force`
- "Windows is acting strangely; system files may be corrupt." → `sfc /scannow`
- "Copy a whole user folder to a new PC reliably." → `robocopy`
- "Which program is listening on this port?" → `netstat -ano`
- "Convert an empty disk to GPT without the graphical tools." → `diskpart`

## Exam tips and traps

- **`sfc` vs. `chkdsk`:** sfc repairs **Windows system files**. chkdsk checks the **drive and its file system**.
- **`tracert` vs. `pathping`:** both show the route. Only pathping measures **packet loss** at each hop, so it takes longer.
- **`ipconfig` vs. `ipconfig /all`:** you need `/all` for the **MAC address, DNS servers, and DHCP server**.
- **`chkdsk /r` includes `/f`.** Bad sectors → `/r`.
- **`gpupdate` applies; `gpresult` reports.**
- **`/mir`, `clean`, `format`, and `rmdir /s` destroy data.** Read the target twice before pressing Enter.
- **"Access is denied"** → run the prompt **as administrator**.

## Key takeaways
- `ipconfig`, `ping`, `tracert`, `pathping`, `netstat`, `nslookup`, `net use` for networking.
- Test in order: address → gateway → internet → DNS.
- `chkdsk /f /r` checks disks; `format` and `diskpart` manage them (and can erase them).
- `md`, `rmdir`, `robocopy` manage files and folders; `cd` and `dir` navigate.
- `gpupdate` applies policy; `gpresult` shows it; `sfc /scannow` repairs system files.
- Add `/?` for help; some commands need an administrator prompt.
