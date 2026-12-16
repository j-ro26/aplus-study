---
id: core1-5-01
title: Troubleshooting Motherboards, RAM, CPUs, and Power
objective: "5.1"
order: 1
---

Exam objective 5.1 is about **reading symptoms**. A question describes what a computer is doing, such as beeping, shutting off, or showing the wrong date, and asks for the **most likely cause** or the **best thing to check first**. You can't memorize every possible scenario, but you don't need to. If you understand what each core part does, each symptom points to the part responsible, and you can reason your way to the answer.

## What this lesson covers

These are the symptoms this objective is about. By the end of this lesson you should be able to explain what causes each one:

- **POST beeps** and error lights
- **Proprietary crash screens:** the Windows "blue screen" and macOS/Linux kernel panics (and why the Mac **pinwheel** is not one)
- **Black screen** and **no power**
- **Sluggish performance**, **overheating**, and **intermittent shutdowns**
- **Application crashes** and **unusual noises**
- **Burning smell** and **capacitor swelling**
- **Inaccurate system date and time**

## The four core parts and how they fail

Almost every symptom in this lesson traces back to one of four parts. Learn what each one *does*, and its failure symptoms follow naturally.

| Part | Its job | What failure looks like |
|---|---|---|
| **Power supply (PSU)** | Converts the wall's AC power into the steady, low DC voltages the parts use (12 V, 5 V, and 3.3 V) | Nothing at all happens; or the PC shuts off or restarts when it's working hard; burning smell |
| **Motherboard** | Connects every part, delivers power to them, and holds the startup firmware (BIOS/UEFI) | Won't start; error lights; swollen capacitors; odd problems that come and go |
| **RAM** | Fast, temporary working memory for whatever is running | Won't start (memory error light or beeps); random crashes with different error codes; many different apps crashing |
| **CPU** | Runs every instruction, and produces a lot of heat while doing it | Won't start (CPU error light); slows down when hot; shuts off when very hot |

## Startup is a chain

A computer starts in four stages, and **each stage depends on the one before it**. So the last stage that worked tells you which part of the chain broke.

1. **Power:** the power supply turns on and powers the motherboard.
2. **POST (power-on self-test):** the BIOS/UEFI firmware checks the essential hardware: CPU, RAM, and graphics.
3. **Boot:** the firmware finds a drive with an operating system and hands control to it.
4. **Operating system:** Windows, macOS, or Linux loads its drivers and reaches the sign-in screen.

| Where it stops | What you see | Where the problem is |
|---|---|---|
| **Power** | No lights, no fans, no sound | Power reaching the PC, or the power supply |
| **POST** | Fans and lights, but a black screen, beeps, or an error light | RAM, graphics, CPU, or motherboard |
| **Boot** | A message such as "Bootable device not found" | The drive or the boot order (next lesson) |
| **Operating system** | The logo appears, then a crash screen or a restart | Drivers, RAM, the drive, or heat |

## No power vs. a black screen

These two sound alike, but they point to different stages of the chain.

**No power** means *nothing* happens: no fans, no lights. Power isn't reaching the motherboard at all. The cause is somewhere along the path the power travels: the **outlet or power strip**, the **power cable**, the switch on the back of the power supply, the small **cable from the case's power button** to the motherboard, or the **power supply itself**. A power supply can be checked with a **power supply tester** or by swapping in a known-good one.

**A black screen** means the PC *does* turn on (the fans spin and lights glow) but nothing appears on the screen. Power is fine, so either POST failed or the picture isn't reaching the monitor. Common causes:

- **The monitor side:** the monitor is off, on the wrong input, or its cable is loose.
- **The wrong video port:** when a graphics card is installed, the monitor must plug into the **card**. The motherboard's own video ports are often disabled when a card is present, and many CPUs have no built-in graphics at all.
- **A loose part:** a RAM stick or graphics card that has worked loose, especially after the PC was moved. **Reseating** it (removing it and pushing it back in firmly) is a classic fix.
- **A failed part:** bad RAM, graphics card, CPU, or motherboard.

When the cause isn't obvious, technicians use a **minimum configuration**: start the PC with only what it needs (power supply, motherboard, CPU and cooler, one RAM stick), then add parts back one by one until the problem returns. The last part added is the suspect.

**The exam's rule of thumb:** when several answers could be right, choose the **simplest, cheapest, and least invasive** thing to check first. Checking the outlet beats replacing the power supply; checking the monitor input beats replacing the motherboard.

## POST beeps and error lights

During POST, the graphics may not be working yet, so the firmware can't show an error on the screen. It needs another way to report a problem.

**Beep codes** are patterns of short and long beeps. They are **not universal**: each firmware maker and computer brand uses its own patterns. The exam expects you to **look the pattern up in the manufacturer's documentation**, not to memorize patterns.

**Error lights (debug LEDs)** are common on newer motherboards: often four lights labeled **CPU, DRAM, VGA,** and **BOOT**. Each lights up as POST checks that stage, then goes out. If one **stays lit**, startup stopped there:

| Light that stays on | Points to |
|---|---|
| **CPU** | The processor, or its power cable |
| **DRAM** | The memory |
| **VGA** | The graphics card, or its power |
| **BOOT** | The startup drive or boot order |

Some boards show a two-digit code instead. Either way, the light shows **where startup stopped**, which isn't always the part that failed. A CPU light, for example, can also be caused by a motherboard problem.

## Crash screens

An operating system stops completely when it hits an error it can't safely recover from. Carrying on could corrupt your files, so halting is the safer choice.

| System | What it's called |
|---|---|
| **Windows** | A **stop error** with a **stop code**, long known as the **"blue screen of death" (BSOD)**. Recent Windows 11 versions show it in **black**. |
| **macOS** | A **kernel panic**: the Mac restarts and reports that it restarted because of a problem. |
| **Linux** | A **kernel panic** message. |

The **kernel** is the core of the operating system. Ordinary apps run in a protected space, so when one crashes, only that app closes. **Drivers** (the software that runs hardware) work much closer to the kernel, so a faulty driver can bring down the whole system. That's why Microsoft finds that **most stop errors are caused by drivers**, with faulty **hardware** in second place.

The **pinwheel** (the spinning colored wheel on a Mac) is **not a crash**. It means an app, or the system, is busy and not responding right now. It's a common distractor on the exam.

### Reading the pattern

- **The same stop code during the same activity** (always while gaming, or always when printing) points to the **driver** for that device, or to heat.
- **Different stop codes at random** point to **RAM**. Faulty memory corrupts whatever data happens to be stored in the bad spot, so the crash looks different each time.
- **A crash right after a change** (a new driver, update, or device) points to that change.

Useful tools: **Windows Memory Diagnostic** tests RAM, and **Event Viewer** keeps Windows' error logs.

## Heat: throttling, then shutdown

Every chip turns electricity into heat, and the **heat sink**, **fans**, and **thermal paste** carry it away. Thermal paste fills the tiny gaps between the CPU and its cooler; without it, those gaps hold air, which carries heat poorly.

When cooling can't keep up, a CPU protects itself in two stages:

1. **Thermal throttling:** it slows itself down to make less heat. The user notices **sluggish performance**, mainly during heavy work.
2. **Emergency shutdown:** if slowing down isn't enough, it switches off to avoid damage. The user notices **sudden shutdowns**.

Many modern CPUs have a limit around **95–100 °C**, but it varies by model; the manufacturer lists the exact figure. A brief spike under heavy work can be normal. High temperatures **while idle** are not.

The usual causes are **dust** clogging fans and heat sinks, a **failed or unplugged fan**, **blocked vents** (a PC on carpet or in a closed cabinet), and **dried-out thermal paste** or a loose cooler.

## Intermittent shutdowns: heat or power?

Both overheating and a weak power supply can make a PC switch off without warning. The difference is **why**:

- **Overheating** builds up gradually, so the shutdown comes **after a while** of heavy use, and temperatures are high.
- **A power supply** must deliver more power the moment a heavy job starts (a game launching, for example). A weak or failing one can't keep its voltages steady under that sudden demand, so the PC shuts off **right away**, with normal temperatures.

| Clue | Overheating | Power supply |
|---|---|---|
| **Temperatures** | High just before shutting off | Normal |
| **Timing** | After several minutes of heavy use | The instant a heavy load starts, or at random |
| **Other signs** | Loud fans, dust, a hot case | A burning smell, buzzing, a recent graphics card upgrade |

In Windows Event Viewer, **Event ID 41 (Kernel-Power)** only records that the PC **lost power or restarted without shutting down properly**. It tells you *that* it happened, not *why*.

> **Example:** A PC shuts off the moment a game starts. Temperatures are normal, and a more powerful graphics card was installed last week. The power supply can't deliver what the new card needs; the fix is a power supply that meets the card maker's recommended wattage.

## Other symptoms

**Sluggish performance** usually has one of three causes: **throttling** from heat, **too little RAM** (Windows moves data out to the much slower drive), or a **slow or failing drive**. Task Manager shows which resource is maxed out.

**Application crashes** need one question: is it one app, or many?

- **One app** crashing points to **that app**: update or reinstall it.
- **Many unrelated apps** crashing points to something they all share: **RAM** or **overheating**.

**Unusual noises** such as grinding or rattling usually come from a **fan**: a worn-out bearing, or a cable touching the blades. (Clicking from a hard drive is covered in the next lesson.)

## Burning smell and swollen capacitors

**A burning smell** usually means a failing power supply or a **short circuit** (electricity flowing where it shouldn't). This is a **safety** problem first: the correct first step is always to **power off and unplug**, before any troubleshooting.

**Capacitors** are small cylinders on the motherboard and in the power supply. They store and release charge to **smooth out the power**. As a capacitor fails, gas builds up inside it, so its top **bulges** or it **leaks**. The power becomes unsteady, and the PC crashes, shuts off, or won't start. The fix is to **replace the motherboard or power supply**; technicians don't replace individual capacitors.

## Inaccurate date and time

The motherboard has a small **real-time clock** that keeps time even while the PC is off. When the PC is unplugged, the clock runs on a coin-cell **CMOS battery** (usually a **CR2032**), which on many boards also preserves the BIOS/UEFI settings. When the battery dies, **the clock resets every time the PC loses power**, often with a message about CMOS or BIOS settings. The fix is to replace the battery, then set the time and settings again.

A wrong clock causes problems that look unrelated. Security certificates are only valid between certain dates, so a PC that thinks it's years in the past rejects them: **secure websites fail with certificate errors**, and company sign-ins can fail too.

**Don't confuse this with a wrong time zone.** A clock that's off by exactly a few hours, but keeps time correctly, is a **Windows time zone setting**, not the battery.

## How the exam asks about this

- **"What is the most likely cause?"** Match the symptom to the part whose job it affects, and watch for clue words: *after moving the PC* (something worked loose), *after installing* (the new part or driver), *only under load* (heat or power), *when unplugged* (CMOS battery), *different stop codes* (RAM).
- **"What should the technician do first?"** Safety comes before anything (a burning smell means power off). After that, choose the simplest and least invasive check.
- **Beep codes** → the answer is to check the **manufacturer's documentation**.

**Common mix-ups:**
- The Mac **pinwheel** is an unresponsive app, not a crash. A **kernel panic** is a crash.
- An **error light** shows where startup stopped, not always which part failed.
- **Event ID 41** says the PC lost power unexpectedly, not why.
- **Swollen capacitors** → replace the board or power supply, never just the capacitor.

## Key takeaways
- Know each core part's job, and its failure symptoms follow: power supply → no power or shutdowns under load; RAM → POST failures and random crashes; CPU → heat; motherboard → POST failures, swollen capacitors.
- Startup is a chain (power → POST → boot → operating system). The last stage that worked shows where to look.
- No power at all = the power path. Power but a black screen = POST or video.
- Beep codes and error lights vary by manufacturer; check the documentation.
- Most stop errors come from drivers. Random, changing stop codes suggest RAM. The pinwheel is not a crash.
- Heat causes throttling, then shutdowns after a while. A weak power supply causes instant shutdowns under load with normal temperatures.
- Burning smell = power off and unplug first. Clock resets when unplugged = CMOS battery.
