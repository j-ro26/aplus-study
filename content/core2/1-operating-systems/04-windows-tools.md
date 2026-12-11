---
id: core2-1-04
title: Windows Tools
objective: "1.4"
order: 4
---

Windows has built-in tools for seeing what the computer is doing and fixing problems. Many of them can be opened by typing their **file name** (like `devmgmt.msc`) into the Run box (**Windows key + R**). Learn the names: the exam asks about them.

## Task Manager

Open it with **Ctrl+Shift+Esc**. It shows what's running right now.

| Tab | What it shows / does |
|---|---|
| **Processes** | Running apps and background processes, with their CPU, memory, disk, and network use. **End task** closes a frozen app. |
| **Performance** | Live graphs of CPU, memory, disk, network, and GPU use |
| **Users** | Who is signed in, and what each user is running |
| **Startup** (Startup apps) | Apps that start when you sign in. **Disable** ones you don't need to speed up startup. |
| **Services** | Background services: whether each is running, and start or stop them |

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

## Additional tools

| Tool | File | Used for |
|---|---|---|
| **System Information** | `msinfo32.exe` | A full report of hardware, software, and drivers (BIOS version, RAM, etc.) |
| **Resource Monitor** | `resmon.exe` | **More detail** than Task Manager: exactly which processes are using CPU, memory, disk, and network |
| **System Configuration** | `msconfig.exe` | Change **boot options** (like booting into **Safe Mode**) and turn services off for troubleshooting |
| **Disk Cleanup** | `cleanmgr.exe` | Free up space by deleting temporary files, old update files, and the Recycle Bin |
| **Disk Defragment** | `dfrgui.exe` | "Defragment and Optimize Drives": defragments **hard drives**; for **SSDs** it runs TRIM instead (SSDs shouldn't be defragmented) |
| **Registry Editor** | `regedit.exe` | Edit the **registry**, Windows' database of settings. Powerful and risky — **back up the registry before changing it**. |

## Which tool would you use?

- "Why did the app crash last night?" → **Event Viewer**
- "A new drive doesn't show up in File Explorer." → **Disk Management** (initialize and format it)
- "The webcam isn't working after an update." → **Device Manager** (roll back the driver)
- "The PC takes forever to start up." → **Task Manager → Startup**
- "Run a backup script every night at 2 a.m." → **Task Scheduler**
- "Boot into Safe Mode next restart." → **System Configuration** (`msconfig`)

## Key takeaways
- Task Manager (Ctrl+Shift+Esc): processes, performance, users, startup apps, services.
- Event Viewer = logs. Device Manager = drivers. Disk Management = partitions. Task Scheduler = automatic jobs.
- `gpedit.msc` and `lusrmgr.msc` aren't in Home editions.
- `msconfig` for boot options and Safe Mode; `regedit` is risky — back up first.
