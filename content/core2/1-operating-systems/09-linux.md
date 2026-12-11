---
id: core2-1-09
title: Linux Features and Commands
objective: "1.9"
order: 9
---

**Linux** runs most of the world's servers, plus many desktops and devices. Technicians mostly use it through the **command line** (a terminal), so this lesson focuses on commands. Linux is **case-sensitive**: `File.txt` and `file.txt` are different files.

## File management

| Command | What it does | Example |
|---|---|---|
| `ls` | **List** files in a folder. `ls -l` shows details (permissions, owner, size). | `ls -l` |
| `pwd` | **Print working directory**: shows which folder you're in | `pwd` |
| `mv` | **Move** or **rename** a file | `mv old.txt new.txt` |
| `cp` | **Copy** a file | `cp report.txt backup.txt` |
| `rm` | **Remove** (delete) a file. `rm -r` deletes a folder and everything in it. **No Recycle Bin!** | `rm old.txt` |
| `chmod` | **Change permissions** (who can read, write, execute) | `chmod 755 script.sh` |
| `chown` | **Change owner** of a file | `chown maria report.txt` |
| `grep` | **Search inside files** for text | `grep error log.txt` |
| `find` | **Find files** by name, size, date… | `find /home -name "*.pdf"` |

**Permissions in short:** each file has permissions for the **owner**, the **group**, and **others**: **r**ead (4), **w**rite (2), e**x**ecute (1). Add them up for each: `chmod 755` = owner 7 (rwx), group 5 (r-x), others 5 (r-x).

## Filesystem management

| Command | What it does |
|---|---|
| `fsck` | **File system check**: finds and repairs file system errors (run on an **unmounted** file system) — like Windows `chkdsk` |
| `mount` | **Attach** a drive or partition to a folder so its files can be used, e.g. `mount /dev/sdb1 /mnt/usb` |

## Administrative

| Command | What it does |
|---|---|
| `su` | **Switch user** — by default to **root**, staying root until you exit |
| `sudo` | Run **one command** as root (administrator), e.g. `sudo apt update`. Safer than staying root; your account must be allowed to use it. |

## Package management

Linux installs software from **repositories** using a package manager:
- `apt` — **Debian and Ubuntu**: `sudo apt install nano`
- `dnf` — **Fedora and Red Hat**: `sudo dnf install nano`

## Network

| Command | What it does |
|---|---|
| `ip` | Show and set network settings; `ip addr` shows IP addresses (replaces the older `ifconfig`) |
| `ping` | Test whether another device answers |
| `curl` | **Transfer data from a URL** — e.g. download a file or test a web server |
| `dig` | Query **DNS** (like Windows `nslookup`) |
| `traceroute` | Show each router along the path (like Windows `tracert`) |

## Informational

| Command | What it does |
|---|---|
| `man` | Show the **manual** for a command: `man ls` |
| `cat` | Show a file's **contents**: `cat notes.txt` |
| `top` | **Live** view of running processes and CPU/memory use (like Task Manager) |
| `ps` | A **snapshot list** of running processes |
| `du` | **Disk usage**: how much space files and folders use |
| `df` | **Disk free**: free space on each mounted file system |

## Text editor

`nano` is a simple text editor in the terminal: `nano file.txt`. Shortcuts are shown at the bottom (**Ctrl+O** saves, **Ctrl+X** exits).

## Common configuration files

| File | Holds |
|---|---|
| `/etc/passwd` | **User account** information (names, user IDs, home folders) |
| `/etc/shadow` | **Hashed passwords** — readable only by root |
| `/etc/hosts` | **Name-to-IP mappings** checked before DNS |
| `/etc/fstab` | File systems to **mount at startup** |
| `/etc/resolv.conf` | The **DNS servers** this computer uses |

## OS components

- **Kernel:** the core of the OS that controls the hardware.
- **Bootloader** (often **GRUB**): starts the kernel when the computer boots; also lets you pick between operating systems.
- **systemd:** the first program the kernel starts. It **starts and manages services** (`systemctl status`, `systemctl restart`).

## Root account

**root** is the all-powerful administrator (superuser) account. It can do anything, including destroying the system. **Best practice:** don't sign in as root; use a normal account and `sudo` when you need admin rights.

## Key takeaways
- `ls`, `pwd`, `cd`, `mv`, `cp`, `rm`; `grep` searches inside files, `find` finds files.
- `chmod` changes permissions (r=4, w=2, x=1); `chown` changes owner.
- `sudo` runs one command as root; `su` switches user.
- `apt` (Debian/Ubuntu) and `dnf` (Fedora/Red Hat) install software.
- `top`/`ps` for processes; `df` for free space; `du` for space used.
- `/etc/shadow` = hashed passwords; `/etc/fstab` = mounts at boot; `/etc/resolv.conf` = DNS servers.
