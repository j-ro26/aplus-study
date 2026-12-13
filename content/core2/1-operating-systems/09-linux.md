---
id: core2-1-09
title: Linux Features and Commands
objective: "1.9"
order: 9
---

**Linux** is widely used on servers, plus many desktops and devices. Technicians mostly use it through the **command line** (a terminal), so this lesson focuses on commands. You don't need to become an expert. You need to recognize what each command does and pick the right one for a job.

## How it works: the basics

**One big folder tree.** Linux has no C: or D: drives. Everything starts at `/`, called the **root directory**. Other drives are attached to a folder inside that tree.

| Folder | Holds |
|---|---|
| `/` | The top of everything |
| `/home` | Users' personal folders, e.g. `/home/maria` |
| `/root` | The administrator's home folder (not the same as `/`) |
| `/etc` | **Settings** files for the system |
| `/var/log` | **Logs** |

**Reading a command:** `ls -l /home` is the command (`ls`), an option (`-l`), and what to act on (`/home`). Options usually start with a dash.

**Four habits that save time:**
- Linux is **case-sensitive**: `File.txt` and `file.txt` are different files.
- Press **Tab** to finish a file name for you. It prevents typing mistakes.
- Press **Ctrl+C** to stop a running command.
- **No message usually means success.** Linux tends to speak up only when something goes wrong.

## File management

| Command | What it does | Example |
|---|---|---|
| `ls` | **List** files in a folder. `ls -l` shows details; `ls -a` includes hidden files. | `ls -l` |
| `pwd` | **Print working directory**: shows which folder you're in | `pwd` |
| `mv` | **Move** or **rename** a file | `mv old.txt new.txt` |
| `cp` | **Copy** a file (`cp -r` for a folder) | `cp report.txt backup.txt` |
| `rm` | **Remove** (delete) a file. `rm -r` deletes a folder and everything in it. **No Recycle Bin!** | `rm old.txt` |
| `chmod` | **Change permissions** (who can read, write, execute) | `chmod 755 script.sh` |
| `chown` | **Change owner** of a file | `chown maria report.txt` |
| `grep` | **Search inside files** for text | `grep error log.txt` |
| `find` | **Find files** by name, size, date… | `find /home -name "*.pdf"` |

**`mv` and `cp` replace existing files without asking.** If `new.txt` already exists, its old contents are gone.

**`rm -r` is permanent.** Before running it, run `pwd` and `ls` to check **where you are** and **what's there**.

**`grep` or `find`?** `find` looks for the **file**. `grep` looks for **words inside** files. Add `-i` to `grep` to ignore capital letters.

**Joining commands:** the `|` symbol (a **pipe**) sends one command's output into another. For example, `ps aux | grep firefox` lists all processes and then keeps only the lines that mention firefox.

## Permissions

Every file has an **owner** and a **group**, and three kinds of permission:

| Permission | Letter | Number | On a file | On a folder |
|---|---|---|---|---|
| **Read** | r | **4** | See the contents | List the file names |
| **Write** | w | **2** | Change it | Add or delete files in it |
| **Execute** | x | **1** | Run it as a program | Enter it |

They're set separately for the **owner**, the **group**, and **others** (everyone else).

**Reading `ls -l`:** `-rwxr-xr--` breaks into four parts:
- `-` → a normal file (`d` would be a folder)
- `rwx` → the owner can read, write, and execute
- `r-x` → the group can read and execute
- `r--` → others can only read

**Turning it into numbers:** add up each group of three. `rwx` = 4+2+1 = **7**. `r-x` = 4+1 = **5**. `r--` = **4**. So this file is **754**.

| Number | Means | Typical use |
|---|---|---|
| **755** | Owner: all. Others: read and run. | Scripts, folders |
| **644** | Owner: read and write. Others: read. | Ordinary files |
| **600** | Owner: read and write. Others: **nothing**. | Private files, such as keys |
| **777** | **Everyone can do everything** | Almost never a good idea |

> **On the job:** A backup script gives "Permission denied" when the owner runs it. `ls -l` shows `-rw-r--r--`, so nobody has **execute**. `chmod 755 backup.sh` (or `chmod +x backup.sh`) fixes it. A forum post suggested `chmod 777`, which would let **any** user rewrite a script that may run with high privileges.

## Filesystem management

| Command | What it does |
|---|---|
| `fsck` | **File system check**: finds and repairs file system errors — like Windows `chkdsk` |
| `mount` | **Attach** a drive or partition to a folder so its files can be used, e.g. `mount /dev/sdb1 /mnt/usb` |

**What "mounting" means:** plugging in a drive isn't enough for Linux to show its files. Mounting connects the drive to a folder, such as `/mnt/usb`. Desktop versions usually do this for you. `umount` (with no "n" after the u) detaches it safely.

**Never run `fsck` to repair a file system that's mounted.** Two programs changing the same disk can corrupt it. Unmount it first. For the system drive, start from a Linux USB drive.

## Administrative

| Command | What it does |
|---|---|
| `su` | **Switch user** — by default to **root**, staying root until you exit |
| `sudo` | Run **one command** as root (administrator), e.g. `sudo apt update`. Safer than staying root; your account must be allowed to use it. |

**Which password?** `sudo` normally asks for **your own** password. `su` asks for the **other account's** password. `sudo` also records who ran what, which helps when several people manage a server.

**The prompt gives you a hint:** it usually ends in `$` for a normal user and `#` for root.

## Package management

Linux installs software from **repositories**: trusted online collections of programs. A package manager downloads the program and everything it needs.

| Task | `apt` (**Debian, Ubuntu**) | `dnf` (**Fedora, Red Hat**) |
|---|---|---|
| Install | `sudo apt install nano` | `sudo dnf install nano` |
| Remove | `sudo apt remove nano` | `sudo dnf remove nano` |
| Update everything | `sudo apt update`, then `sudo apt upgrade` | `sudo dnf upgrade` |

**`apt update` doesn't update your programs.** It only refreshes the **list** of available versions. `apt upgrade` then installs them.

## Network

| Command | What it does |
|---|---|
| `ip` | Show and set network settings; `ip addr` shows IP addresses (replaces the older `ifconfig`) |
| `ping` | Test whether another device answers (on Linux it continues until you press **Ctrl+C**) |
| `curl` | **Transfer data from a URL** — e.g. download a file or test a web server |
| `dig` | Query **DNS** (like Windows `nslookup`) |
| `traceroute` | Show each router along the path (like Windows `tracert`) |

## Informational

| Command | What it does |
|---|---|
| `man` | Show the **manual** for a command: `man ls`. Press **q** to quit. |
| `cat` | Show a file's **contents**: `cat notes.txt` |
| `top` | **Live** view of running processes and CPU/memory use (like Task Manager) |
| `ps` | A **snapshot list** of running processes |
| `du` | **Disk usage**: how much space files and folders use |
| `df` | **Disk free**: free space on each mounted file system |

**`df` and `du` work as a team:** `df -h` shows **which** file system is full. `du -sh /var/*` then shows **what** is using the space. The `-h` means "human-readable," so you see 4.2G instead of a long number.

> **On the job:** A web server stops saving uploads. `df -h` shows the main drive at 100%. `du -sh /var/*` shows that `/var/log` holds 60 GB: one program has been writing errors nonstop. Fix that error first, then clear old logs. Only deleting the logs would fill the drive again within days.

## Text editor

`nano` is a simple text editor in the terminal: `nano file.txt`. Shortcuts are shown at the bottom, where `^` means **Ctrl**: **Ctrl+O** saves and **Ctrl+X** exits. To edit a system file, use `sudo nano`.

## Common configuration files

| File | Holds |
|---|---|
| `/etc/passwd` | **User account** information (names, user IDs, home folders). Despite its name, modern systems don't keep passwords here. |
| `/etc/shadow` | **Hashed passwords** (scrambled so they can't be read back) — normally readable only by root |
| `/etc/hosts` | **Name-to-IP mappings**, normally checked before DNS |
| `/etc/fstab` | File systems to **mount at startup** |
| `/etc/resolv.conf` | The **DNS servers** this computer uses |

**Make a copy before you edit:** `sudo cp /etc/fstab /etc/fstab.bak`. A mistake in `fstab` can stop the computer from starting normally.

**On many modern systems, `/etc/resolv.conf` is created automatically** by another program. If your changes keep disappearing, change DNS in the network settings instead.

> **On the job:** One Linux PC opens the wrong server when users type `intranet`, but every other PC is fine. DNS is correct for everyone else, so look for something **local**. `cat /etc/hosts` shows an old line with the previous server's address. Remove the line.

## OS components

When a Linux computer starts, these take turns:

1. **Bootloader** (often **GRUB**): loads the kernel; also lets you pick between operating systems.
2. **Kernel:** the core of the OS, which controls the hardware.
3. **systemd:** on most distributions, the first program the kernel starts. It **starts and manages services** (background programs).

| systemd command | Does |
|---|---|
| `systemctl status ssh` | Shows whether a service is running, with recent messages |
| `sudo systemctl restart ssh` | Restarts it |
| `sudo systemctl enable ssh` | Makes it start automatically with the computer |

## Root account

**root** is the all-powerful administrator (superuser) account. It can do anything, including destroying the system, and Linux won't stop it. **Best practice:** don't sign in as root; use a normal account and `sudo` when you need admin rights. Ubuntu even turns off direct root sign-in by default.

**Don't confuse three "roots":** the **root account** (administrator), the **root directory** (`/`), and root's **home folder** (`/root`).

## Exam tips and traps

- **`pwd`** shows the current **folder**. It has nothing to do with passwords (that's `passwd`).
- **`mv`** also **renames**. There's no separate rename command on the exam list.
- **`chmod`** = permissions. **`chown`** = owner.
- **`df`** = free space on drives. **`du`** = size of folders.
- **`top`** = live. **`ps`** = snapshot.
- **`grep`** = text inside files. **`find`** = files themselves.
- **`apt`** = Debian/Ubuntu. **`dnf`** = Fedora/Red Hat.
- **`dig`** for DNS; **`ip`** for addresses.
- **Passwords** are in `/etc/shadow`, not `/etc/passwd`.
- **One admin command** → `sudo`, not signing in as root.

## Key takeaways
- `ls`, `pwd`, `cd`, `mv`, `cp`, `rm`; `grep` searches inside files, `find` finds files.
- `chmod` changes permissions (r=4, w=2, x=1; owner, group, others); `chown` changes owner.
- `sudo` runs one command as root; `su` switches user.
- `apt` (Debian/Ubuntu) and `dnf` (Fedora/Red Hat) install software.
- `top`/`ps` for processes; `df` for free space; `du` for space used. Unmount before repairing with `fsck`.
- `/etc/shadow` = hashed passwords; `/etc/fstab` = mounts at boot; `/etc/resolv.conf` = DNS servers.
