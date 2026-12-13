---
id: core2-4-08
title: Scripting Basics
objective: "4.8"
order: 8
---

A **script** is a text file of commands that a computer runs **automatically, in order**. Instead of clicking through the same steps on 100 computers, a technician writes a script once and runs it everywhere. You don't need to be a programmer for the A+ exam, but you do need to recognize script types and know what they're used for.

## How it works: scripts are instructions in a text file

You could type `net use Z: \\fileserver\shared` into Command Prompt yourself. A script just saves that command, and others, in a file. When the script runs, an **interpreter** reads it line by line and carries out each command:

| File | Interpreter that runs it |
|---|---|
| `.bat` | Command Prompt (`cmd.exe`) |
| `.ps1` | PowerShell |
| `.vbs` | Windows Script Host |
| `.sh` | A shell such as Bash |
| `.py` | Python |
| `.js` | A web browser, or Node.js |

Because scripts are plain text, you can **open and read them** in any text editor before running them. That's an important safety habit.

## Script file types

| Extension | Language | Runs on / used for |
|---|---|---|
| **.bat** | **Batch file** — Windows Command Prompt commands | Windows. The oldest and simplest Windows scripting. |
| **.ps1** | **PowerShell** | Windows (and available on macOS and Linux). Powerful, modern Windows administration. |
| **.vbs** | **VBScript** (Visual Basic Script) | Windows. Older; Microsoft has announced it's being **phased out** of Windows. |
| **.sh** | **Shell script** (e.g. Bash) | **Linux and macOS** |
| **.js** | **JavaScript** | **Web browsers** and web pages; also servers and tools (Node.js) |
| **.py** | **Python** | Works on **Windows, macOS, and Linux** — popular for automation and data tasks |

**More about each:**
- **Batch (.bat):** simple and everywhere on Windows, but limited. Good for short tasks like mapping drives.
- **PowerShell (.ps1):** works with **objects** rather than plain text, and can manage almost every part of Windows and Microsoft 365. On Windows client PCs, PowerShell's **execution policy** blocks scripts by default (the `Restricted` setting), so organizations set a policy that allows trusted scripts.
- **VBScript (.vbs):** used in old sign-in scripts. In Windows 11 version 24H2 it became an optional feature, and Microsoft plans to turn it off by default and later remove it. Rewrite old VBScripts in PowerShell.
- **Shell (.sh):** Linux and macOS automation. The file usually needs **execute permission** (`chmod +x script.sh`) before it can run as a program.
- **Python (.py):** the same script can usually run on all three operating systems, if Python is installed.
- **JavaScript (.js):** mostly runs inside **web pages**, but can also run on servers with Node.js.

## Basic building blocks

You don't need to write programs for A+, but it helps to recognize these ideas in a script:

| Idea | What it does | Example in plain words |
|---|---|---|
| **Variable** | A named place to store a value | `$pcName = "Desk-12"` |
| **Condition (if)** | Do something only when a test is true | If free space is under 10%, send an alert |
| **Loop** | Repeat for each item, or until a test is true | For each PC in the list, restart it |
| **Comment** | A note for humans; the computer ignores it | `# Map the shared drive` |

A short PowerShell example that checks free space on drive C:

```
# Get drive C and work out the free space in GB
$drive = Get-PSDrive C
$freeGB = [math]::Round($drive.Free / 1GB)
if ($freeGB -lt 20) { Write-Output "Low disk space: $freeGB GB left" }
```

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

**Running scripts on a schedule:**
- **Windows:** **Task Scheduler** runs a script at a set time, at startup, or at sign-in.
- **Linux and macOS:** **cron** runs a script on a schedule (macOS also has its own scheduler, launchd).
- **Organizations** often run sign-in scripts through **Group Policy**, or send scripts to many PCs at once with management tools.

**Why script instead of clicking?** It's **faster**, it does the job **the same way every time** (no missed steps), and the script itself **documents** exactly what was done.

> **On the job:** Every new laptop needs the same five apps, two mapped drives, and a printer. Doing it by hand takes 45 minutes, and someone always forgets the printer. A tested script does it in 10 minutes, the same way every time, and the script file becomes part of the onboarding SOP.

## Other considerations (risks)

| Risk | How it happens |
|---|---|
| **Unintentionally introducing malware** | Running a script **downloaded from an untrusted source**, which may contain malicious commands. **Read and understand a script before running it.** |
| **Inadvertently changing system settings** | A mistake in a script can change the wrong setting — on **every** computer it runs on. **Test in a safe environment first**. |
| **Browser or system crashes from mishandled resources** | A bug (like a **loop that never ends**, or using memory without releasing it) can freeze or crash the system |

### Safe scripting habits

1. **Get scripts from trusted sources**, and read every line before running it. If you don't understand a line, find out what it does.
2. **Test** on one test machine or virtual machine first, then a small group, then everyone. This follows **change management**.
3. **Run with the least privilege needed.** A script run as administrator can do much more damage.
4. **Back up** before scripts that change or delete things.
5. **Add comments**, and keep scripts in a shared, controlled place, so others know what they do.
6. **Protect credentials:** never type passwords directly into a script file. Anyone who opens the file can read them.

**One mistake, many computers:** a typo that deletes the wrong folder on one PC is a bad day. The same typo in a script sent to 500 PCs is a disaster. That's why testing matters so much.

**Watch for signs of a resource problem:** the script never finishes, the CPU stays at 100%, memory use keeps growing, or the browser tab freezes. Stop the script (**Ctrl+C** in a terminal, or end the process in Task Manager), then look for a loop with no way out.

> **On the job:** A user finds a PowerShell "speed up your PC" script on a forum and asks you to run it as administrator. Reading it, you see a line that downloads and runs **another** file from an unknown website. Don't run it. A script that downloads and runs code you can't see could install anything.

## Exam tips and traps

- **.bat** → Windows batch. **.ps1** → PowerShell. **.vbs** → VBScript (being phased out).
- **.sh** → Linux/macOS shell. **.py** → Python, cross-platform. **.js** → JavaScript, web.
- **Mapping drives at sign-in, installing apps, restarts, backups, reports, updates** → scripting use cases.
- **Script from the internet** → read it and understand it first; malware risk.
- **Script changes the wrong setting everywhere** → test first.
- **Script freezes the system** → endless loop or memory not released.
- **Run a script on a schedule** → Task Scheduler (Windows), cron (Linux/macOS).

## Key takeaways
- .bat = Windows batch; .ps1 = PowerShell; .vbs = VBScript; .sh = Linux/macOS shell; .js = JavaScript; .py = Python.
- Scripts use variables, conditions, loops, and comments; they're plain text you can read before running.
- Scripts automate repetitive tasks: restarts, drive mapping, installs, backups, data gathering, updates.
- Only run scripts you trust and understand; test before running everywhere; use least privilege; watch for endless loops and resource problems.
