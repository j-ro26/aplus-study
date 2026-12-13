---
id: core2-1-04
title: Windows Tools
objective: "1.4"
order: 4
---

Windows has built-in tools for seeing what the computer is doing and fixing problems. Good technicians aren't guessing; they know **which tool answers which question**. Many tools can be opened by typing their **file name** (like `devmgmt.msc`) into the Run box (**Windows key + R**). Learn the names: the exam asks about them.

**Shortcut:** right-click the **Start** button (or press **Windows key + X**) for a menu with Device Manager, Disk Management, Event Viewer, and more.

## Task Manager

Open it with **Ctrl+Shift+Esc**. It shows what's running right now.

| Tab | What it shows / does |
|---|---|
| **Processes** | Running apps and background processes, with their CPU, memory, disk, and network use. **End task** closes a frozen app. |
| **Performance** | Live graphs of CPU, memory, disk, network, and GPU use |
| **Users** | Who is signed in, and what each user is running |
| **Startup** (Startup apps) | Apps that start when you sign in. **Disable** ones you don't need to speed up startup. |
| **Services** | Background services: whether each is running, and start or stop them |

**What's a process? What's a service?** A **process** is a running program. A **service** is a program that runs in the background without a window, often before anyone signs in. The Print Spooler and Windows Update are services.

### Reading Task Manager on a slow PC

Click a **column heading** to sort by it, and see which resource is close to 100%:

| Near 100% | Usually means |
|---|---|
| **CPU** | One program is working hard or stuck. Sort by CPU to find it. |
| **Memory** | Too many things are open, or the PC needs more RAM |
| **Disk** | Common on old hard drives; also updates, antivirus scans, or a failing drive |
| **Network** | A large download, update, or cloud sync |

**Careful with End task:** unsaved work in that app is lost. Don't end Windows processes you don't recognize; look up the name first.

> **On the job:** A laptop is slow every morning for ten minutes. Task Manager's Startup apps list shows 14 programs, including three chat apps and a game launcher. Disabling the ones the user doesn't need fixes it. **Disabling doesn't uninstall them**; they can still be opened normally.

## Microsoft Management Console (MMC) snap-ins

The **MMC** is a frame that holds admin tools called **snap-ins**. Each `.msc` file opens one:

| Tool | File | Used for |
|---|---|---|
| **Event Viewer** | `eventvwr.msc` | **Logs** of errors, warnings, and events — the first place to look for *why* something failed |
| **Disk Management** | `diskmgmt.msc` | Create, delete, format, and resize **partitions**; assign drive letters; initialize new drives |
| **Task Scheduler** | `taskschd.msc` | Run programs or scripts **automatically** at set times or events |
| **Device Manager** | `devmgmt.msc` | See all hardware; **update, roll back, or disable drivers**. A yellow warning icon means a device has a problem. |
| **Certificate Manager** | `certmgr.msc` | View and manage the current user's **digital certificates** |
| **Local Users and Groups** | `lusrmgr.msc` | Create and manage **local** user accounts and groups (not in Home editions) |
| **Performance Monitor** | `perfmon.msc` | Track performance **over time** with counters, and log data for later |
| **Group Policy Editor** | `gpedit.msc` | Set **local policies** (e.g. password rules, blocking features). Not in Home editions. |

### Event Viewer in practice

Windows keeps several logs. The main ones are:

| Log | Records |
|---|---|
| **Application** | Problems and messages from apps |
| **System** | Windows itself, drivers, and services |
| **Security** | Sign-ins and access to files, if auditing is on |
| **Setup** | Installation activity |

Each entry has a **level**: Critical, Error, Warning, or Information. **Every healthy PC has some errors and warnings**, so don't try to fix them all. Instead:
1. Ask the user **when** the problem happened.
2. Look for errors **at that exact time**.
3. Note the **source** and **event ID**, and search for them.

> **On the job:** A PC restarted at 3:15 a.m., and the user is worried about a virus. The System log around 3:15 shows Windows Update restarting the PC to finish an update. No virus, and an answer in two minutes.

### Device Manager in practice

| What you see | What it means |
|---|---|
| **Yellow warning triangle** | A problem, often a missing or bad driver |
| **Down arrow** | The device is **disabled**. Right-click and choose Enable. |
| **"Unknown device"** | Windows has no driver for it. Get one from the computer maker's website. |

Open a device's **Properties → Driver** tab to **Update**, **Roll Back** (return to the previous driver), **Disable**, or **Uninstall** it. Roll Back is greyed out if there's no previous driver to return to.

### Disk Management in practice

Besides preparing new drives, it can **shrink** a partition to make room for another, or **extend** one into free space. Two limits catch people out: you can normally only extend into unallocated space **directly to the right** of the partition, and **deleting a volume erases its files**.

### Task Scheduler in practice

Each task has a **trigger** (when: a time, at sign-in, or on an event) and an **action** (what: run a program or script). If a task "didn't run," check whether the PC was asleep, whether the account's password has changed, and the task's **last run result**.

### Certificate Manager in practice

A **digital certificate** is like an ID card that proves who a website, person, or device is. `certmgr.msc` shows the ones for the **current user**. You'd open it to check whether a company certificate is installed or has **expired**, for example when secure company Wi-Fi refuses a laptop.

## Additional tools

| Tool | File | Used for |
|---|---|---|
| **System Information** | `msinfo32.exe` | A full report of hardware, software, and drivers (BIOS version, RAM, etc.) |
| **Resource Monitor** | `resmon.exe` | **More detail** than Task Manager: exactly which processes are using CPU, memory, disk, and network |
| **System Configuration** | `msconfig.exe` | Change **boot options** (like booting into **Safe Mode**) and turn services off for troubleshooting |
| **Disk Cleanup** | `cleanmgr.exe` | Free up space by deleting temporary files, old update files, and the Recycle Bin |
| **Disk Defragment** | `dfrgui.exe` | "Defragment and Optimize Drives": defragments **hard drives**; for **SSDs** it runs TRIM instead (SSDs shouldn't be defragmented) |
| **Registry Editor** | `regedit.exe` | Edit the **registry**, Windows' database of settings. Powerful and risky — **back up the registry before changing it**. |

### System Configuration: Safe Mode and clean boot

- **Safe Mode** starts Windows with only basic drivers and services. On the **Boot** tab, tick **Safe boot**. If the problem disappears there, an added driver or program is likely the cause.
- **Clean boot** starts Windows normally, but without non-Microsoft services and startup apps. On the **Services** tab, tick **Hide all Microsoft services** first, then disable the rest. Turn them back on in groups to find the troublemaker.

**Trap:** the Safe boot setting **stays on** until you turn it off. If a PC keeps starting in Safe Mode, open `msconfig` and **clear** the Safe boot box.

### Registry Editor: work safely

1. Right-click the key you're about to change and choose **Export** to save a copy.
2. Consider creating a **restore point** too.
3. Change **one** value, exactly as a trusted guide says.
4. If it goes wrong, use **File → Import** to bring back the exported copy.

There's no Save button and no warning: changes apply **right away**.

## Task Manager, Resource Monitor, or Performance Monitor?

These three are easy to confuse:

| Question | Tool |
|---|---|
| "What's slowing this PC down **right now**?" | **Task Manager** |
| "**Exactly which file or connection** is that process using?" | **Resource Monitor** |
| "The server slows down at random. What happened **over the last 24 hours**?" | **Performance Monitor** |

> **On the job:** A file server gets slow at unpredictable times, and it's always fine when you look. Watching Task Manager all day isn't realistic. Set up Performance Monitor to record CPU, memory, and disk use. The next morning, the log shows the disk maxed out at 2 a.m. and 2 p.m., exactly when a backup job runs.

## Which tool would you use?

- "Why did the app crash last night?" → **Event Viewer**
- "A new drive doesn't show up in File Explorer." → **Disk Management** (initialize and format it)
- "The webcam isn't working after an update." → **Device Manager** (roll back the driver)
- "The PC takes forever to start up." → **Task Manager → Startup**
- "Run a backup script every night at 2 a.m." → **Task Scheduler**
- "Boot into Safe Mode next restart." → **System Configuration** (`msconfig`)
- "Which BIOS version does this PC have?" → **System Information**
- "The C: drive is almost full." → **Disk Cleanup**

## Exam tips and traps

- **`msconfig` vs. `msinfo32`:** msconfig **changes** startup. msinfo32 only **shows information**.
- **`certmgr.msc` vs. `certlm.msc`:** certmgr shows the **user's** certificates (this one is on the exam); certlm shows the **computer's**.
- **`lusrmgr.msc` and `gpedit.msc`** don't work on **Home**.
- **Never defragment an SSD.** Windows' Optimize Drives handles it correctly by itself.
- **Startup apps** are managed in **Task Manager**, not msconfig (msconfig only links to it).
- **Over time, log, counters** → Performance Monitor. **Why did it happen** → Event Viewer.
- **`.msc`** files are MMC snap-ins; **`.exe`** files are ordinary programs.

## Key takeaways
- Task Manager (Ctrl+Shift+Esc): processes, performance, users, startup apps, services.
- Event Viewer = logs; match the time of the problem. Device Manager = drivers. Disk Management = partitions. Task Scheduler = automatic jobs.
- Resource Monitor = more detail now. Performance Monitor = recording over time.
- `gpedit.msc` and `lusrmgr.msc` aren't in Home editions.
- `msconfig` for Safe Mode and clean boot — remember to turn Safe boot off again.
- `regedit` is risky: export the key first.
