---
id: core2-3-01
title: Troubleshooting Windows
objective: "3.1"
order: 1
---

Windows problems often show the same **symptoms** for different causes. A good technician matches each symptom to its likely causes and the tools that fix them. A first question that solves many problems: **"What changed recently?"** — a new update, driver, or app.

## How it works: find the pattern first

Before you fix anything, ask a few questions. The answers point to the cause:

| Question | If the answer is "yes"... |
|---|---|
| Did it start after a **change**? | Undo the change: roll back, uninstall, or restore |
| Does it happen with **one** app or **everything**? | One app → the app. Everything → Windows or hardware. |
| Does it happen for **one user** or **every user**? | One user → their profile or settings |
| Is it **random**, or after **heat** or **heavy work**? | Hardware: temperature, RAM, power supply |
| Does it go away in **Safe Mode**? | A driver, a startup program, or malware |

### Your toolbox

| Tool | Use it to |
|---|---|
| **Event Viewer** (`eventvwr.msc`) | Read errors and warnings with times, especially the **System** and **Application** logs |
| **Reliability Monitor** | See crashes, updates, and installs on a **day-by-day chart**. Search for "reliability history." |
| **Task Manager** / **Resource Monitor** | See what's using CPU, memory, disk, and network right now |
| **Device Manager** | Roll back, update, or disable drivers |
| **Safe Mode** | Start Windows with only basic drivers and services |
| **System Restore** | Return system files and settings to an earlier point. Documents aren't affected. |
| **Windows Recovery Environment (WinRE)** | Repair a PC that won't start: Startup Repair, uninstall updates, System Restore, Command Prompt |
| `sfc /scannow` and `DISM` | Repair damaged Windows system files |

**Reliability Monitor is a great first stop.** A red X on the day the problems began, right next to "Successful driver installation," tells most of the story.

## Blue screen of death (BSOD)

A **stop error**: Windows hit a problem it couldn't recover from and halted. On Windows 11 (version 24H2, after a 2025 update), the screen is **black** and says the PC hit an "unexpected restart," but it's the same thing. The exam still says BSOD.
- Note the **stop code** (e.g. `MEMORY_MANAGEMENT`) and look it up.
- Check **Event Viewer** and recent changes. A new **driver** is a common cause → **roll it back** in Device Manager, or boot into **Safe Mode** to remove it.
- Test **RAM** (Windows Memory Diagnostic) and check for overheating if crashes are random.
- Use **System Restore** or uninstall a recent update if the crashes started after it.

**The stop code is a clue, not a verdict.** `MEMORY_MANAGEMENT` often means RAM, but a bad driver can cause it too. Look for a **pattern**: the same code every time points one way. Different codes on every crash suggest hardware, such as RAM or overheating.

**Can't read the screen in time?** After the restart, look in **Event Viewer** or **Reliability Monitor**. Windows usually saves a small crash report (a **minidump**) too.

> **On the job:** A PC crashes at random about twice a day. The stop codes are different each time, and nothing was installed recently. Run **Windows Memory Diagnostic** (it restarts the PC to test). It finds errors. You remove one RAM stick, and the crashes stop. Then you replace that stick.

## Degraded performance

The computer is slow.
- **Task Manager / Resource Monitor:** find what's using the CPU, memory, or disk.
- Disable unneeded **startup apps**; uninstall unused programs.
- Free up **disk space** (Disk Cleanup); a nearly full drive slows everything.
- Scan for **malware**; install updates; check whether an HDD should be upgraded to an SSD or more RAM added.

**Read Task Manager like this:**

| What's near 100% | Likely cause |
|---|---|
| **CPU** | One program (or malware) working hard, or overheating that slows the CPU down |
| **Memory** | Too many programs, or a memory leak → close them, or add RAM |
| **Disk** | An old hard drive, Windows Update, or a full drive → consider an SSD |
| **Nothing** | Check temperatures and drivers, and whether the slowness is in **one** program or website |

**Has the PC really been restarted?** With **Fast Startup** turned on, "Shut down" doesn't fully restart Windows. **Restart** does. Check **Up time** in Task Manager → Performance → CPU. If it says 23 days, start there.

## Boot issues and "No OS found"

| Symptom | What to try |
|---|---|
| **No OS found** / "Operating system not found" | Check the **boot order** in BIOS/UEFI — the PC may be trying to boot from a **USB drive** left plugged in. Confirm the drive is detected. Then repair the boot files from the recovery environment (**Startup Repair**, or `bootrec` commands). |
| **Won't finish starting** | Try **Safe Mode**, **Startup Repair** in the Windows Recovery Environment, **System Restore**, or uninstalling the latest update |

### Work through it in order

1. **Is the drive listed in BIOS/UEFI?** If not, it's a **hardware** problem: cable, connection, or a dead drive. Repair tools can't help.
2. **Is it first in the boot order?** Remove USB drives and discs, and check again.
3. **Is the boot mode right?** A Windows installation on a GPT drive needs **UEFI** mode. Changing a BIOS setting can cause "no OS found."
4. **Then repair the boot files:** **Startup Repair** first. On older systems, the `bootrec` commands (`/fixmbr`, `/fixboot`, `/rebuildbcd`) can rebuild them.

**Getting into WinRE:** if Windows fails to start several times in a row, it usually opens WinRE by itself. From a working Windows: hold **Shift** while you click **Restart**. If nothing works, start from a Windows installation USB drive and choose **Repair your computer**.

**BitLocker:** if the drive is encrypted, have the **recovery key** ready before using recovery tools.

## Frequent shutdowns

The PC turns itself off unexpectedly. Common causes: **overheating** (dusty fans or vents — clean them), a failing **power supply**, or power-setting problems. Check **Event Viewer** for clues.

**Shutdown or crash?** In Event Viewer, **Event ID 41 (Kernel-Power)** means Windows restarted without shutting down cleanly. If it includes a stop code, it was a crash. If there's **no** stop code, the power simply disappeared, which points to the **power supply**, overheating, or the power outlet.

| Pattern | Suspect |
|---|---|
| Under heavy load, case feels hot | **Overheating** |
| Random, even when idle | **Power supply**, or a loose power connection |
| At the same time every day | A **scheduled task** or power setting |

## Services not starting

A Windows service (e.g. the print spooler) fails to start — often with an error at startup.
- Open **Services** (`services.msc`): check that the **startup type** is correct (Automatic, Manual, Disabled) and try starting it manually.
- Check its **dependencies** — services that must run first.
- Look in **Event Viewer** for the error; reinstall the related application if needed.

**Also check the Log On tab.** Some services run under a specific **account**. If that account's password changed, the service can't start. And remember to check that the service doesn't stop again a minute later. If it does, find the reason in Event Viewer.

## Applications crashing

- **Update** the app (and Windows); **repair or reinstall** it (Settings → Apps, or Programs and Features).
- Check **Event Viewer** (Application log) for the error.
- Check compatibility with this Windows version; try **Run as administrator**.

**Narrow it down:** does it crash for **another user** on the same PC? If not, the problem is in this user's **profile or settings**. Does it crash with **one file** only? Then the file may be damaged.

## Low memory warnings

Windows says it's running low on memory.
- **Close programs** or browser tabs; find the memory-hungry process in Task Manager (a **memory leak** makes an app use more and more over time — update or restart it).
- Check the **virtual memory** (page file) settings; **add more RAM** if this happens often.

**Virtual memory** is space on the drive that Windows uses as extra memory. It's far slower than RAM. It helps prevent errors, but it doesn't make a PC with too little RAM fast.

## USB controller resource warnings

A message that a USB controller doesn't have enough resources. Each USB **controller** can only handle so many devices and so much bandwidth.
- **Move devices to different ports** that use another controller (e.g. ports on the other side of the PC, or the back panel).
- Reduce the number of devices on one hub; update chipset/USB drivers.

**Why does one webcam cause this when ten USB sticks didn't?** The limit is really on **endpoints**, the communication channels each device uses. A webcam, headset, or game controller can use many. Plugging into a hub doesn't add resources, because the hub still shares one controller.

## System instability

Random freezes, errors, and crashes. Check for **overheating**, **failing RAM** or drives, **corrupt system files** (`sfc /scannow`), bad drivers, and **malware**.

**Repairing system files:** run Command Prompt **as administrator**, then:
1. `sfc /scannow` checks Windows system files and replaces damaged ones.
2. If it says it **couldn't fix** some files, run `DISM /Online /Cleanup-Image /RestoreHealth`. This repairs the store that SFC copies from.
3. Restart, and run `sfc /scannow` again.

## Slow profile load

Signing in takes a long time.
- Large **roaming profiles** (copied from a server at sign-in) or **slow network** connections are common causes in businesses.
- Too many **startup apps**, or a **corrupt user profile** (create a new profile and move the user's data).

**Test with another account.** If a different user signs in quickly on the same PC, the problem is in the first user's **profile**. If everyone is slow, look at the PC, the network, or Group Policy. A message saying "We can't sign in to your account" and a **temporary profile** also point to a damaged profile.

## Time drift

The computer's clock slowly becomes wrong.
- Make sure it **syncs with a time server** (Settings → Time & language → **Sync now**, or `w32tm /resync`). Domain computers sync with the domain controller.
- If the clock **resets every time** the PC is unplugged, the **CMOS battery** on the motherboard is dying — replace it.
- Correct time matters: big clock differences can break **Kerberos sign-ins** and website certificate checks.

**Check the time zone too.** A clock that's exactly one or more **whole hours** wrong usually has the wrong time zone, not a sync problem.

## Exam tips and traps

- **Problems started after a driver update** → roll back the driver.
- **Random crashes with different stop codes** → test RAM and temperatures.
- **"No OS found" with a USB drive plugged in** → boot order.
- **Shuts off under heavy load** → overheating. **Shuts off at random** → power supply.
- **Service won't start** → startup type, dependencies, log-on account.
- **Too many USB devices** → spread them across controllers.
- **One user signs in slowly** → profile. **Everyone** → network or PC.
- **Clock resets after unplugging** → CMOS battery. **Wrong by whole hours** → time zone.
- **SFC can't repair** → DISM RestoreHealth, then SFC again.

## Key takeaways
- Ask what changed, and check Event Viewer and Reliability Monitor first.
- BSOD: note the stop code, check recent drivers and updates, test RAM, use Safe Mode or System Restore.
- No OS found: check that the drive is detected, then boot order and leftover USB drives, then repair boot files.
- Frequent shutdowns often mean overheating or a failing power supply (Event ID 41 helps tell them apart).
- Services: check `services.msc`, startup type, and dependencies.
- USB resource warning: move devices to ports on another controller.
- Time drift: sync with a time server; replace the CMOS battery if time resets.
