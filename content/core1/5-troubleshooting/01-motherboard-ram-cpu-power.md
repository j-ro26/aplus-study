---
id: core1-5-01
title: Troubleshooting Motherboards, RAM, CPUs, and Power
objective: "5.1"
order: 1
---

When a computer won't start, crashes, or behaves strangely, the cause is often one of four core parts: the **power supply**, the **motherboard**, the **RAM**, or the **CPU**. This lesson matches common symptoms to their most likely causes.

> **Safety first:** before opening a computer, shut it down, unplug it, and use an **ESD strap** (anti-static wrist strap). Never open a power supply — its capacitors can hold a dangerous charge even when unplugged.

## No power

**Symptom:** nothing happens when you press the power button — no lights, no fans.

Check the simple things first, in this order:
1. Is the power cable plugged in at both ends? Is the outlet or power strip working?
2. Is the power supply's own switch (on the back) turned on?
3. Is the front-panel power button cable connected to the motherboard?
4. Test the power supply with a **power supply tester**, or swap in a known-good one.

## Blank screen

**Symptom:** the computer turns on (fans spin, lights come on) but the screen stays black.

- Check the monitor: is it on, set to the right **input**, and is the cable secure?
- If the computer has a graphics card, make sure the monitor is plugged into the **graphics card**, not the motherboard's video port.
- Listen for **POST beeps** (below) — they may say what failed.
- Reseat the RAM and graphics card. A loose RAM stick is a very common cause.

## POST beeps

When a computer starts, it runs a **power-on self-test (POST)** that checks the basic hardware. If something fails before the screen works, the computer reports it with a pattern of **beeps** (some newer systems use LED lights or codes instead).

- Beep codes are **not universal** — they differ between BIOS/UEFI makers and motherboard manufacturers. Look up the pattern in the **motherboard or computer manual**.
- Memory problems are a frequent cause of POST beep errors.

## Crash screens

When the operating system hits an error it can't recover from, it stops and shows a crash screen:

| System | Crash screen |
|---|---|
| **Windows** | A **stop error** screen with a **stop code**, long known as the "blue screen of death" (BSOD). On recent Windows 11 versions it is **black** instead of blue. |
| **macOS** | A **kernel panic** — the Mac restarts and shows a message that it restarted because of a problem. |
| **Linux** | A **kernel panic** message. |

Write down the **stop code** — searching it usually points to the cause. Frequent crash screens are often caused by **bad RAM**, a **faulty driver**, or **overheating**. Windows includes a **Windows Memory Diagnostic** tool to test RAM.

## Overheating, random shutdowns, and unusual noise

| Symptom | Likely cause | What to do |
|---|---|---|
| **Overheating** | Dust-clogged fans or heat sinks, failed fan, poor airflow, dried-out **thermal paste** between CPU and cooler | Clean with compressed air, check that fans spin, replace thermal paste |
| **Random shutdowns** | Overheating (the CPU shuts down to protect itself) or a **failing power supply** | Check temperatures in BIOS/UEFI or monitoring software; test or swap the power supply |
| **Unusual noise** | A failing fan (grinding, rattling), or something touching a fan blade | Find the noisy fan and clean or replace it |
| **Sluggish performance** | Overheating (the CPU slows itself down, called **thermal throttling**), too little RAM, or failing hardware | Check temperatures and RAM usage |
| **Application crashes** | Bad RAM, overheating, or software problems | Test RAM, check temperatures |

## Burning smell and swollen capacitors

**Burning smell:** **turn the computer off and unplug it immediately.** A burning smell usually means a failing power supply or a shorted component. Find the source before powering it on again — and replace the damaged part.

**Capacitor swelling:** capacitors are small cylinders on the motherboard and inside power supplies. A failing capacitor **bulges at the top** or **leaks** fluid. Swollen capacitors cause instability, random shutdowns, and failure to start. The fix is to **replace the motherboard** (or power supply) — a technician doesn't normally replace individual capacitors.

## Inaccurate system date and time

**Symptom:** the clock resets to an old date every time the computer is unplugged, often with a message about CMOS or BIOS settings.

**Cause:** the **CMOS battery** — a coin-cell battery on the motherboard (usually a **CR2032**) — is dead. It keeps the clock running and saves BIOS/UEFI settings while the computer is off.

**Fix:** replace the CMOS battery, then set the correct date and time.

## Key takeaways
- No power → check cables, outlet, and PSU switch first, then test the power supply.
- POST beep codes vary by manufacturer — check the manual. RAM is a common cause.
- Windows crash = stop error with a stop code (now black on recent Windows 11). Mac/Linux = kernel panic.
- Overheating causes shutdowns, slowdowns, and crashes — clean fans, replace thermal paste.
- Burning smell = power off and unplug immediately. Swollen capacitors = replace the board or PSU.
- Clock keeps resetting = replace the CMOS battery.
