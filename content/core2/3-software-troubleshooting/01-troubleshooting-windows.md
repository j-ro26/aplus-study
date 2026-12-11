---
id: core2-3-01
title: Troubleshooting Windows
objective: "3.1"
order: 1
---

Windows problems often show the same **symptoms** for different causes. A good technician matches each symptom to its likely causes and the tools that fix them. A first question that solves many problems: **"What changed recently?"** — a new update, driver, or app.

## Blue screen of death (BSOD)

A **stop error**: Windows hit a problem it couldn't recover from and halted. On recent Windows 11 versions the screen is **black** instead of blue, but it's the same thing.
- Note the **stop code** (e.g. `MEMORY_MANAGEMENT`) and look it up.
- Check **Event Viewer** and recent changes. A new **driver** is a common cause → **roll it back** in Device Manager, or boot into **Safe Mode** to remove it.
- Test **RAM** (Windows Memory Diagnostic) and check for overheating if crashes are random.
- Use **System Restore** or uninstall a recent update if the crashes started after it.

## Degraded performance

The computer is slow.
- **Task Manager / Resource Monitor:** find what's using the CPU, memory, or disk.
- Disable unneeded **startup apps**; uninstall unused programs.
- Free up **disk space** (Disk Cleanup); a nearly full drive slows everything.
- Scan for **malware**; install updates; check whether an HDD should be upgraded to an SSD or more RAM added.

## Boot issues and "No OS found"

| Symptom | What to try |
|---|---|
| **No OS found** / "Operating system not found" | Check the **boot order** in BIOS/UEFI — the PC may be trying to boot from a **USB drive** left plugged in. Confirm the drive is detected. Then repair the boot files from the recovery environment (**Startup Repair**, or `bootrec` commands). |
| **Won't finish starting** | Try **Safe Mode**, **Startup Repair** in the Windows Recovery Environment, **System Restore**, or uninstalling the latest update |

## Frequent shutdowns

The PC turns itself off unexpectedly. Common causes: **overheating** (dusty fans or vents — clean them), a failing **power supply**, or power-setting problems. Check **Event Viewer** for clues.

## Services not starting

A Windows service (e.g. the print spooler) fails to start — often with an error at startup.
- Open **Services** (`services.msc`): check that the **startup type** is correct (Automatic, Manual, Disabled) and try starting it manually.
- Check its **dependencies** — services that must run first.
- Look in **Event Viewer** for the error; reinstall the related application if needed.

## Applications crashing

- **Update** the app (and Windows); **repair or reinstall** it (Settings → Apps, or Programs and Features).
- Check **Event Viewer** (Application log) for the error.
- Check compatibility with this Windows version; try **Run as administrator**.

## Low memory warnings

Windows says it's running low on memory.
- **Close programs** or browser tabs; find the memory-hungry process in Task Manager (a **memory leak** makes an app use more and more over time — update or restart it).
- Check the **virtual memory** (page file) settings; **add more RAM** if this happens often.

## USB controller resource warnings

A message that a USB controller doesn't have enough resources. Each USB **controller** can only handle so many devices and so much bandwidth.
- **Move devices to different ports** that use another controller (e.g. ports on the other side of the PC, or the back panel).
- Reduce the number of devices on one hub; update chipset/USB drivers.

## System instability

Random freezes, errors, and crashes. Check for **overheating**, **failing RAM** or drives, **corrupt system files** (`sfc /scannow`), bad drivers, and **malware**.

## Slow profile load

Signing in takes a long time.
- Large **roaming profiles** (copied from a server at sign-in) or **slow network** connections are common causes in businesses.
- Too many **startup apps**, or a **corrupt user profile** (create a new profile and move the user's data).

## Time drift

The computer's clock slowly becomes wrong.
- Make sure it **syncs with a time server** (Settings → Time & language → **Sync now**, or `w32tm /resync`). Domain computers sync with the domain controller.
- If the clock **resets every time** the PC is unplugged, the **CMOS battery** on the motherboard is dying — replace it.
- Correct time matters: big clock differences can break **Kerberos sign-ins** and website certificate checks.

## Key takeaways
- BSOD: note the stop code, check recent drivers and updates, test RAM, use Safe Mode or System Restore.
- No OS found: check boot order and leftover USB drives, then repair boot files.
- Frequent shutdowns often mean overheating or a failing power supply.
- Services: check `services.msc`, startup type, and dependencies.
- USB resource warning: move devices to ports on another controller.
- Time drift: sync with a time server; replace the CMOS battery if time resets.
