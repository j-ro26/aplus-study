---
id: core2-4-08
title: Scripting Basics
objective: "4.8"
order: 8
---

A **script** is a text file of commands that a computer runs **automatically, in order**. Instead of clicking through the same steps on 100 computers, a technician writes a script once and runs it everywhere. You don't need to be a programmer for the A+ exam, but you do need to recognize script types and know what they're used for.

## Script file types

| Extension | Language | Runs on / used for |
|---|---|---|
| **.bat** | **Batch file** — Windows Command Prompt commands | Windows. The oldest and simplest Windows scripting. |
| **.ps1** | **PowerShell** | Windows (and available on macOS and Linux). Powerful, modern Windows administration. |
| **.vbs** | **VBScript** (Visual Basic Script) | Windows. Older; Microsoft has announced it's being **phased out** of Windows. |
| **.sh** | **Shell script** (e.g. Bash) | **Linux and macOS** |
| **.js** | **JavaScript** | **Web browsers** and web pages; also servers and tools (Node.js) |
| **.py** | **Python** | Works on **Windows, macOS, and Linux** — popular for automation and data tasks |

## Use cases for scripting

| Use | Example |
|---|---|
| **Basic automation** | Any repetitive task done the same way each time |
| **Restarting machines** | Reboot computers after updates, outside work hours |
| **Remapping network drives** | Connect users' drive letters (e.g. `Z:`) to shares at sign-in |
| **Installation of applications** | Install software silently on many computers |
| **Automated backups** | Copy files to a backup location every night (with Task Scheduler or cron) |
| **Gathering of information/data** | Collect computer names, disk space, installed software for a report |
| **Initiating updates** | Start OS or app updates on many systems |

A tiny example — a Windows batch file that maps a drive:

```
net use Z: \\fileserver\shared
```

## Other considerations (risks)

| Risk | How it happens |
|---|---|
| **Unintentionally introducing malware** | Running a script **downloaded from an untrusted source**, which may contain malicious commands. **Read and understand a script before running it.** |
| **Inadvertently changing system settings** | A mistake in a script can change the wrong setting — on **every** computer it runs on. **Test in a safe environment first**. |
| **Browser or system crashes from mishandled resources** | A bug (like a **loop that never ends**, or using memory without releasing it) can freeze or crash the system |

## Key takeaways
- .bat = Windows batch; .ps1 = PowerShell; .vbs = VBScript; .sh = Linux/macOS shell; .js = JavaScript; .py = Python.
- Scripts automate repetitive tasks: restarts, drive mapping, installs, backups, data gathering, updates.
- Only run scripts you trust and understand; test before running everywhere; watch for endless loops and resource problems.
