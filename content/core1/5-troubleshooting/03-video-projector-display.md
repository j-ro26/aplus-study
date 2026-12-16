---
id: core1-5-03
title: Troubleshooting Video, Projectors, and Displays
objective: "5.3"
order: 3
---

Display questions describe what a user **sees** (or hears) and ask what's causing it. The trick is that many display problems look serious, such as a black screen, a strange tint, or a projector that keeps switching off, when the cause is simple: a setting, a cable, a dirty filter. So the exam rewards answers that check **settings and cables before replacing hardware**, and that match each symptom to the part of the system that produces it.

## What this lesson covers

These are the symptoms CompTIA lists for this objective. By the end of this lesson you should be able to explain what causes each one:

- **Incorrect input source** and **physical cabling issues**
- **Fuzzy image**, **distorted image**, and **sizing issues**
- **Incorrect color display**, **dim image**, and **flashing screen**
- **Dead pixels** and **display burn-in**
- **Burnt-out bulb** and **intermittent projector shutdown**
- **Audio issues**

## The path a picture takes

A picture passes through a chain of parts, and each symptom comes from a particular link:

**Operating system and graphics driver → graphics card → cable → display's input → display panel → backlight (or projector lamp)**

| Link | What it does | Typical symptoms when it goes wrong |
|---|---|---|
| **Settings and driver** | Decide the resolution, refresh rate, color, and where sound goes | Fuzzy or wrongly sized image, tinted colors, flashing, no sound |
| **Graphics card** | Produces the image | Artifacts (strange blocks and lines), crashes, often from overheating |
| **Cable** | Carries the signal | No signal, flickering, a color tint that changes when the cable moves |
| **Display input** | Chooses which port to show | "No signal" while the cable is fine |
| **Panel** | Turns the signal into pixels | Dead pixels, burn-in, cracks |
| **Backlight or lamp** | Provides the light | Dim image, or a very dark picture |

Two clues narrow it down quickly:

- **The monitor's own menu.** The monitor draws its on-screen menu by itself, without the computer. If the picture flickers or has wrong colors but **the menu looks perfect**, the monitor is fine, and the problem is the cable or the computer.
- **When it happens.** A picture that looks right during startup and in BIOS/UEFI but wrong in Windows points to the **driver or settings**. A problem everywhere, from the first screen, points to **hardware**.

## Incorrect input source and physical cabling issues

A display has several inputs (HDMI 1, HDMI 2, DisplayPort) but shows only one at a time. If it's set to a different input from the one the cable is plugged into, it shows **"No signal"**, even though the computer and cable work perfectly. That's why **checking the input source** is a classic first answer. On a laptop, the equivalent is the projection mode (**Windows + P**): if it's set to "PC screen only," nothing goes to the external display.

**Physical cabling issues** cause no picture, flickering, sparkles, or missing colors. The causes are a loose connector, **bent pins** (on VGA and DVI connectors), a damaged cable, or a cable too slow for the resolution and refresh rate being sent. **Adapters, docks, and splitters** add more links that can fail. On a desktop, plugging the monitor into the **motherboard's video port** instead of the graphics card is another common cabling mistake.

> **Example:** A meeting room TV shows "No signal" with a laptop connected. The cable is in HDMI 2, but the TV is set to HDMI 1. Changing the input fixes it instantly.

## Fuzzy image, distorted image, and sizing issues

These are mostly about **settings and alignment**, not broken parts.

**Fuzzy image:**
- On an LCD or OLED monitor, the resolution isn't set to its **native resolution** (the panel's actual number of pixels). The image has to be stretched to fit, which makes it soft. Text size is changed with **scaling**, not by lowering the resolution.
- On a projector, the lens is **out of focus** or dirty.
- With **VGA**, the signal is **analog**, so it gets blurry over long or poor-quality cables. Digital connections (HDMI, DisplayPort) don't have this problem.

**Distorted image:**
- A **trapezoid** shape from a projector (one edge wider than the other) means it's pointed at the screen at an angle. **Keystone correction** reshapes the image to look rectangular again.
- A **stretched or squashed** picture means the wrong resolution or aspect ratio.
- **Artifacts** (random blocks, lines, or odd shapes) point to the **graphics driver**, or an **overheating or failing graphics card**. If artifacts appear even before Windows loads, the card itself is the suspect.

**Sizing issues:**
- **Edges cut off on a TV** are caused by **overscan**: the TV enlarges the picture slightly, a habit from old broadcast TV. Turning it off in the TV's picture settings fixes it.
- **Black bars** mean the image's **aspect ratio** (its shape) doesn't match the screen's.
- Everything **too large or too small** comes from the **resolution** or **scaling** settings.

## Incorrect color display, dim image, and flashing screen

**Incorrect color display** has a few causes, and the pattern tells you which:

| What the user sees | Most likely cause |
|---|---|
| A strong **pink, green, or blue tint** that changes when the cable is moved | A loose or damaged cable, or a bent VGA pin (one color's signal isn't arriving) |
| A **warm, orange** look, especially in the evening | **Night light** in Windows, or the monitor's low-blue-light mode. Not a fault. |
| Grayscale or inverted colors | An accessibility **color filter** switched on by accident |
| Slight differences between two monitors | Different panels; **calibration** matches them |

**Dim image:** first, the simple causes: **brightness** turned down, or **power saving** dimming a laptop on battery. If the screen is extremely dark but you can faintly see the desktop when you shine a **flashlight** at it, the panel is working but its **backlight** has failed: an LCD makes no light of its own, so without the backlight the image is there but unlit. On older laptops with **CCFL** (fluorescent tube) backlights, the **inverter** that powers the tube is a common failure. On a projector, a dim image means the **lamp is wearing out**, or it's in **eco mode**.

**Flashing screen:** a flickering picture can come from a **loose cable**, a **refresh rate** the display doesn't support, or a **graphics driver** problem (fixed by updating or rolling back the driver). In Windows, **Windows + Ctrl + Shift + B** restarts the graphics driver, which can bring back a frozen or black display. On a laptop, flickering that changes **when the lid moves** points to the internal display cable, worn where it passes through the hinge.

## Dead pixels and display burn-in

| Symptom | What's happening | Can it be fixed? |
|---|---|---|
| **Dead pixel** | A single dot that **stays black**, whatever is on screen | Usually not |
| **Stuck pixel** (related) | A dot stuck on **one color** (red, green, or blue) | Sometimes, with a tool that flashes colors rapidly |
| **Display burn-in** | A faint, **permanent** ghost of something that stayed on screen for a long time | No; prevention only |

**Showing plain full-screen colors** reveals bad pixels: a dead pixel stands out on white, a stuck pixel on black.

A single dead pixel often **isn't covered by warranty**. Many manufacturers allow a small number of faulty pixels before they'll replace a display, so the right answer is to **check the maker's pixel policy** before promising a replacement.

**Burn-in** happens mostly on **OLED** displays (and older plasma and CRT screens). Each OLED pixel makes its own light and **dims as it ages**, so pixels that showed the same bright image for hours wear out faster than their neighbors, leaving a ghost. LCDs can show **temporary image retention**, which fades by itself. Burn-in is prevented by letting the screen **turn off when idle**, lowering brightness, and hiding fixed elements like the taskbar.

## Burnt-out bulb and intermittent projector shutdown

Many projectors use a **lamp** with a limited life, commonly a few thousand hours. It gets gradually **dimmer**, a **lamp warning** often appears, and eventually it **burns out**, leaving no picture. Lamps run extremely hot, so a replacement needs the projector **unplugged and fully cooled** first, the **exact lamp model** the manufacturer specifies, and the **lamp hour counter reset** afterwards (otherwise the warning stays on). **Laser and LED projectors** have no lamp to replace; their light source is often rated for around **20,000 hours**.

**Intermittent projector shutdown** is a projector that runs for a while, switches itself off, and works again after a rest. That pattern (**runs, stops, cools down, runs again**) means **overheating**: the projector is protecting itself. The usual cause is a **clogged air filter**, followed by **blocked vents** (pushed against a wall, papers on top) or a **failed fan**. Less often, it's a loose power cable, a sleep timer, or a lamp near the end of its life.

## Audio issues

**HDMI and DisplayPort carry sound as well as video**, so connecting a display can change where the sound goes. If there's a picture but no sound, the most likely cause is that Windows is sending audio to the **wrong playback device**. Other causes are **mute or volume** (in the app, in Windows, or on the display), a monitor with **no speakers** (many don't, even when Windows lists them), or a cable that doesn't carry audio: **VGA carries video only**, and DVI usually does too, so they need a separate audio cable.

The reverse happens too: a user docks a laptop, and the sound disappears because Windows switched to a monitor without speakers.

## How the exam asks about this

- **"What should the technician check first?"** The input source, the cable, and settings (resolution, brightness, playback device) come before replacing a monitor, graphics card, or projector.
- **"What is the most likely cause?"** Watch for clue words: *No signal* (input source), *trapezoid* (keystone), *blurry projector* (focus), *blurry monitor* (native resolution), *edges cut off* (overscan), *orange in the evening* (Night light), *visible with a flashlight* (backlight), *shuts off after a while* (projector overheating: filter), *lamp warning* (bulb), *picture but no sound* (playback device).

**Common mix-ups:**
- **Dead pixel** = always black. **Stuck pixel** = stuck on one color. **Burn-in** = a permanent ghost image, mostly on OLED.
- A **dim** projector is the lamp; a projector that **shuts off** is heat.
- **Keystone** fixes the shape; **focus** fixes the sharpness.
- **Artifacts** point to the graphics card or driver, not the monitor.
- **VGA** carries no audio.

## Key takeaways
- A picture travels: settings and driver → graphics card → cable → input → panel → backlight. Each symptom comes from one link.
- The monitor's own menu separates monitor problems from computer and cable problems.
- No signal → input source, then cable. Fuzzy → native resolution or focus. Trapezoid → keystone. Cut-off edges → overscan.
- Tint that changes with cable movement → cable or pin. Orange in the evening → Night light. Very dark but visible with a flashlight → backlight.
- Dead pixels stay black and may not be covered by warranty. Burn-in is permanent and mostly affects OLED.
- Dim projector → lamp. Projector shuts off after a while → overheating, usually a clogged filter.
- Picture but no sound → choose the right playback device; VGA carries no audio.
