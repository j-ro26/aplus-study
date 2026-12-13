---
id: core1-5-01
title: Troubleshooting Motherboards, RAM, CPUs, and Power
objective: "5.1"
order: 1
---

When a computer won't start, crashes, or behaves strangely, the cause is often one of four core parts: the **power supply**, the **motherboard**, the **RAM**, or the **CPU**. The same symptom can have several causes, so a good technician doesn't guess and swap parts at random. This lesson shows how to read the clues, test the cheapest and most likely cause first, and change **one thing at a time**.

> **Safety first:** before opening a computer, shut it down, unplug it, and use an **ESD strap** (anti-static wrist strap). Never open a power supply — its capacitors can hold a dangerous charge even when unplugged.

## How a computer starts (and why it matters)

Knowing the startup order tells you **where** it got stuck:

1. **Power:** you press the button, and the power supply sends steady power to the motherboard.
2. **POST (power-on self-test):** the BIOS/UEFI firmware checks the basic hardware: CPU, RAM, then graphics.
3. **Boot:** the firmware finds a drive with an operating system and hands over control.
4. **Operating system loads:** Windows (or macOS, or Linux) starts, loads its drivers, and shows the sign-in screen.

| Where it stops | What you see | Suspect first |
|---|---|---|
| **Step 1** | No lights, no fans, no sound | Outlet, cable, power supply, power button cable |
| **Step 2** | Fans and lights, but a black screen, beeps, or an error light | RAM, graphics card, CPU, motherboard |
| **Step 3** | A message such as "Bootable device not found" | Drive or boot order (next lesson) |
| **Step 4** | Logo appears, then a crash screen or restart | Driver, RAM, drive, overheating |

## No power

**Symptom:** nothing happens when you press the power button — no lights, no fans.

Check the simple things first, in this order:
1. Is the **outlet** or power strip working? Plug in a lamp or phone charger to test it.
2. Is the **power cable** plugged in firmly at both ends? Try another cable.
3. Is the **power supply's own switch** (on the back) turned on?
4. If it has a manual **voltage switch**, is it set correctly for your country?
5. Is the small **power button cable** from the case connected to the motherboard's front-panel pins?
6. Are the **24-pin** motherboard and **CPU power** connectors pushed in fully?
7. Test the power supply with a **power supply tester**, or swap in a **known-good** one (a part you're sure works).

> **On the job:** A PC is "completely dead" the morning after the office was cleaned. The power strip under the desk had been switched off. Checking the outlet first saved an hour of taking the computer apart.

## Blank screen

**Symptom:** the computer turns on (fans spin, lights come on) but the screen stays black.

1. Check the **monitor**: is it on, set to the right **input**, and is the cable secure at both ends?
2. If the computer has a graphics card, plug the monitor into the **graphics card**, not the motherboard's video port.
3. Listen for **POST beeps** and look for lit **error lights** on the motherboard (next section).
4. **Reseat** the RAM (take it out and push it back in firmly) and the graphics card. A loose RAM stick is a very common cause, especially after a computer has been moved.
5. Try **one RAM stick at a time**. If the PC starts with one stick but not the other, you've found the bad stick. If every stick fails in the same slot but works in another, the **slot** is bad.
6. **Minimum configuration:** disconnect everything the PC doesn't need (extra drives, expansion cards, USB devices) and start with just the power supply, motherboard, CPU and cooler, and one RAM stick. If it starts, add parts back one at a time until the problem returns. The last part you added is the suspect.

**Was something just changed?** If the problem began right after an upgrade, check that work first: a part not pushed in, a cable knocked loose, or a part the motherboard doesn't support.

## POST beeps and error lights

If something fails before the screen works, the computer needs another way to tell you.

**Beep codes** are patterns of short and long beeps. They are **not universal** — they differ between firmware makers and computer brands — so look up the pattern in the **motherboard or computer manual**. Don't try to memorize them.

**Error lights** are common on newer motherboards. Many have four small lights, often labeled **CPU, DRAM, VGA,** and **BOOT**. During startup each one lights and then goes out. If one **stays lit**, startup stopped at that stage:

| Light that stays on | Points to | First things to try |
|---|---|---|
| **CPU** | Processor | Check the CPU power cable; check that the CPU is seated and its pins aren't bent |
| **DRAM** | Memory | Reseat the RAM; try one stick at a time |
| **VGA** | Graphics | Reseat the graphics card and its power cables; check the monitor cable |
| **BOOT** | Startup drive | Check the drive's cables and the boot order |

Some boards use a two-digit code display or a blinking light instead. Either way, the **manual** explains it. The light shows **where startup stopped**, which isn't always the part that failed.

> **On the job:** A technician moves a desktop to a new office, and now it shows a black screen with the DRAM light lit. Nothing is broken: the bumpy ride loosened a RAM stick. Reseating it fixes the problem.

## Crash screens

When the operating system hits an error it can't safely recover from, it stops everything to protect your data and shows a crash screen:

| System | Crash screen |
|---|---|
| **Windows** | A **stop error** screen with a **stop code**, long known as the **"blue screen of death" (BSOD)**. On recent Windows 11 versions it is **black** instead of blue. |
| **macOS** | A **kernel panic** — the Mac restarts and shows a message that it restarted because of a problem. (The spinning **pinwheel** is different: it means an app or the system is busy or not responding, not that the Mac has crashed.) |
| **Linux** | A **kernel panic** message. |

The **kernel** is the core of an operating system. A kernel panic means that core hit an error it couldn't handle.

### Finding the cause

Microsoft's own analysis says most Windows stop errors come from **drivers**, and a smaller share from faulty **hardware**. So work like this:

1. Write down the **stop code** (for example `MEMORY_MANAGEMENT`) and search for it on Microsoft's site.
2. Ask **what changed**: a new driver, update, or device? Undo it — roll back the driver or unplug the device.
3. Look for a **pattern**. Always during the same game suggests the graphics driver or heat. Completely random suggests RAM or power.
4. Test the RAM with **Windows Memory Diagnostic** (built in). It restarts the PC and reports any errors.
5. Check **Event Viewer**, which keeps Windows' error logs.

> **On the job:** A PC shows random stop errors with a different code each time. No driver was changed. Different codes with no pattern often mean bad memory. Windows Memory Diagnostic reports errors, and testing each stick alone shows which one to replace.

## Overheating

Chips turn electricity into heat. A heat sink and fan carry that heat away. If they can't keep up, the CPU protects itself in two stages:

1. **Thermal throttling:** it slows itself down to make less heat. The user notices **sluggish performance**, usually during heavy work.
2. **Emergency shutdown:** if slowing down isn't enough, it switches off to prevent damage. The user notices **sudden shutdowns**.

Many modern CPUs have a limit somewhere around **95–100 °C**, though it varies by model. Check the manufacturer's page for the exact figure. Briefly touching a high temperature under heavy work can be normal. High temperatures **while idle** are not.

**Causes and fixes:**
- **Dust** in fans and heat sinks → clean with compressed air, holding the fan blades still.
- **Failed or disconnected fan** → check that every fan spins; replace dead ones.
- **Blocked vents** → move the PC off carpet or out of a closed cabinet.
- **Old or missing thermal paste**, or a loose cooler → clean off the old paste, apply new, and mount the cooler evenly.

Read temperatures in BIOS/UEFI or with monitoring software.

## Random shutdowns: heat or power?

Both overheating and a failing power supply can switch a PC off without warning. This comparison helps you tell them apart:

| Clue | Points to overheating | Points to the power supply |
|---|---|---|
| **Temperatures** | High just before it shuts off | Normal |
| **Timing** | After several minutes of heavy use | The instant a heavy load starts, or at random |
| **Restarting** | May shut off again quickly until it cools | May need the power switched off and on again |
| **Other signs** | Loud fans, dust, hot case | Burning smell, buzzing, a recent graphics card upgrade |

These are clues, not proof. Confirm by checking temperatures, then testing or swapping the power supply. In Windows, **Event ID 41 (Kernel-Power)** in Event Viewer only tells you the PC **lost power or restarted without shutting down properly**. It doesn't tell you why.

> **On the job:** A PC shuts off the moment a game starts. CPU and graphics temperatures are normal, and a stronger graphics card was added last week. The old power supply can't deliver enough power. Replace it with one that meets the card maker's recommended wattage.

## Other symptoms

| Symptom | Likely cause | What to do |
|---|---|---|
| **Unusual noise** | Grinding or rattling: a worn fan bearing, or a cable touching the blades. Clicking: a failing hard drive (next lesson). | Power off and move loose cables; replace a noisy fan |
| **Sluggish performance** | Throttling from heat, too little RAM, a failing or slow drive | Check temperatures, then CPU, memory, and disk use in **Task Manager** |
| **Application crashes** | One app crashing: usually that app. **Many different apps** crashing: bad RAM or overheating. | Update or reinstall the app; if it's many apps, test the RAM and check temperatures |

## Burning smell and swollen capacitors

**Burning smell:** **turn the computer off and unplug it immediately.** A burning smell usually means a failing power supply or a **short circuit** (electricity flowing where it shouldn't). Find the source before powering it on again — and replace the damaged part. Don't turn it back on "just to see."

**Capacitor swelling:** capacitors are small cylinders on the motherboard and inside power supplies that smooth out the power. A failing capacitor **bulges at the top** or **leaks** fluid. The power becomes unsteady, so the PC crashes, shuts down, or won't start. The fix is to **replace the motherboard** (or power supply) — a technician doesn't normally replace individual capacitors.

## Inaccurate system date and time

**Symptom:** the clock resets to an old date every time the computer is **unplugged**, often with a message about CMOS or BIOS settings.

**Cause:** the **CMOS battery** — a coin-cell battery on the motherboard (usually a **CR2032**) — is dead. It keeps the clock running and can preserve BIOS/UEFI settings while the computer has no power.

**Fix:** replace the battery, then set the date, time, and any custom BIOS/UEFI settings again.

A wrong date also causes problems that look unrelated: websites show **certificate errors**, and company logins can fail. If secure websites all fail on just one PC, look at its clock.

> **On the job:** Every Monday a user can't open any secure website, and the PC's clock shows a date years ago. The office turns off its power strips each weekend. While unplugged, the PC relies on its CMOS battery, which is dead. A new battery fixes both problems.

## Exam tips and traps

- **No lights or fans** → power: outlet, cable, and switch first, then the power supply. **Fans spin but no picture** → monitor input, then RAM and graphics card.
- **Beep codes aren't universal** → check the manufacturer's documentation.
- **Burning smell** → shut down and unplug **before** any troubleshooting.
- **Swollen capacitors** → replace the whole motherboard or power supply, not the capacitor.
- **Clock resets when unplugged** → CMOS battery. If only the **time zone** is wrong, it's a Windows setting instead.
- **Shuts down under load, high temperature** → cooling. **Same symptom, normal temperature** → power supply.
- **BSOD or kernel panic** → note the code, then undo the **most recent change**.
- When two answers could work, choose the one that's **quickest, cheapest, and least invasive** to try first.

## Key takeaways
- The startup order (power → POST → boot → operating system) shows where the problem is.
- No power → check the outlet, cable, and switches first, then test the power supply.
- Beep codes and error lights vary by manufacturer — check the manual. Reseat RAM and try one stick at a time.
- Windows crash = stop error with a stop code (black on recent Windows 11). Mac/Linux = kernel panic. Drivers are the most common cause; random, changing codes suggest RAM.
- Overheating causes throttling, then shutdowns — clean fans, replace thermal paste.
- Burning smell = power off and unplug immediately. Swollen capacitors = replace the board or power supply.
- Clock keeps resetting = replace the CMOS battery.
