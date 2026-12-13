---
id: core1-5-03
title: Troubleshooting Video, Projectors, and Displays
objective: "5.3"
order: 3
---

Display problems are among the most visible issues users report — literally. They also cause a lot of panic, because a black screen looks like a dead computer even when the computer is fine. Many have simple fixes, so always check the basics (power, input, cables) before assuming hardware has failed.

## Follow the signal

A picture travels through a chain, and any link can break:

**Operating system and driver → graphics card → cable → display input → display panel → backlight**

To find the broken link, **swap one part at a time** for something you know works:

| Test | If the problem **goes away** | If the problem **stays** |
|---|---|---|
| Try a **different cable** | The old cable was bad | Not the cable |
| Connect a **different monitor** | The first monitor (or its settings) is bad | The computer side is bad |
| Connect the monitor to a **different computer** | The first computer is bad | The monitor is bad |
| Open the **monitor's own menu** | — | If the menu looks wrong too, the **monitor** is bad |

That last test is quick and clever. The monitor draws its own menu, without help from the computer. If the picture flickers or has strange colors but the **menu looks perfect**, the trouble is the cable or the computer.

Another useful clue is **when** it happens. If the picture is fine during startup and in BIOS/UEFI but bad in Windows, suspect the **driver or settings**. If it's bad everywhere, suspect **hardware**.

## No picture or the wrong picture

### Incorrect input source

**Symptom:** the display is on but says **"No signal"** or shows the wrong device.

Displays have several inputs (HDMI 1, HDMI 2, DisplayPort) and show only one at a time. Press the **Input** or **Source** button and pick the port the cable is **actually plugged into**. On a laptop, also press **Windows + P** and choose **Duplicate** or **Extend**. The laptop may be set to "PC screen only."

### Physical cabling issues

Loose, damaged, or wrong cables cause no picture, flickering, missing colors, or sparkles.
- **Reseat** both ends. Tighten the thumbscrews on VGA and DVI.
- Look for **bent pins** on VGA and DVI connectors.
- Try a **known-good** cable. For high resolutions or refresh rates, the cable must support that speed.
- Remove **adapters, docks, and splitters** and connect directly. If that works, the part you removed is the problem.
- On a desktop with a graphics card, make sure the cable isn't plugged into the motherboard's port.

> **On the job:** A presenter's laptop shows nothing on the meeting room TV. The cable is in **HDMI 2**, but the TV is set to HDMI 1. Changing the input fixes it in five seconds. A small label on the cable saying "HDMI 2" prevents the next ten tickets.

## Image quality problems

### Fuzzy image

- **Monitor:** the resolution isn't set to the **native resolution** (the panel's actual number of pixels). The image is stretched and looks soft. Set it in **Settings → System → Display**, and use **Scale** to make text bigger.
- **Projector:** it's **out of focus**. Turn the focus ring, and wipe the lens with a proper lens cloth.
- **VGA:** an analog signal gets blurry over long or poor cables. Use HDMI or DisplayPort if you can.

### Distorted image

- **Trapezoid shape on a projector** (one edge wider than the other): the projector is pointing at an angle. Straighten it, or use **keystone correction**, which reshapes the image to look rectangular.
- **Stretched or squashed:** wrong resolution or aspect ratio.
- **Random blocks, lines, or strange shapes** (called **artifacts**): a graphics driver problem, or an **overheating or failing graphics card**. If artifacts also appear before Windows loads, suspect the card itself.

### Sizing issues

- **Edges cut off on a TV:** **overscan** — the TV enlarges the picture slightly. Turn it off in the TV's picture settings (often named "Just Scan," "Screen Fit," or similar).
- **Black bars:** the picture's **aspect ratio** (shape) doesn't match the screen's. That's normal for older movies. On a desktop, set the native resolution.
- **Everything huge or tiny:** check **resolution**, then **scaling**.

### Incorrect color display

| What you see | Likely cause |
|---|---|
| Whole picture has a strong **pink, green, or blue tint**; wiggling the cable changes it | Loose or damaged cable, or a bent VGA pin |
| Whole picture looks **warm or orange**, mostly in the evening | Windows **Night light**, or the monitor's low-blue-light mode. Not a fault. |
| Black and white, or inverted colors | An accessibility **color filter** was switched on by accident |
| Colors slightly different between two monitors | Different panels and settings. **Calibrate** them if accuracy matters. |

> **On the job:** A designer says their monitor "turned orange" after work hours. Night light is scheduled to switch on at sunset. Turn it off for that PC, since they need accurate colors.

### Dim image

1. Turn up the **brightness** using the laptop's keys or the monitor's buttons.
2. Check **power-saving** settings. Laptops often dim on battery.
3. Shine a **flashlight** at the screen at an angle. If you can faintly see the desktop, the panel works but its **backlight** has failed. On older laptops with CCFL backlights, the **inverter** may be the part that failed.
4. On a projector, the **lamp** is wearing out, or it's in **eco mode**.

### Flashing screen

Work from easy to hard: reseat the **cable**, set a **supported refresh rate**, update (or roll back) the **graphics driver**, then test with another monitor. In Windows, **Windows + Ctrl + Shift + B** restarts the graphics driver, which can bring back a frozen or black display. On a laptop, if the flashing changes **when you move the lid**, the internal **display cable** is probably worn at the hinge.

## Pixel problems and burn-in

| Symptom | Meaning | What to do |
|---|---|---|
| **Dead pixels** | Single dots that **stay black** no matter what's on screen | Can't usually be repaired. Check the warranty. |
| **Stuck pixels** (related) | Dots stuck on **one color** (red, green, or blue) | Sometimes a pixel-fixing tool that flashes colors can free them |
| **Display burn-in** | A faint, **permanent** ghost of something that stayed on screen a long time | Can't be reversed. Prevent it, or replace the display. |

**Is one dead pixel covered by the warranty?** Often not. Many manufacturers allow a **small number** of faulty pixels before they'll replace a display, so check that maker's **pixel policy** before promising a user a new monitor.

**Burn-in** is most common on **OLED** displays (and old plasma and CRT screens), because each OLED pixel makes its own light and dims as it wears. LCDs may show **temporary image retention**, which fades by itself.

**Preventing burn-in:** let the display turn off when idle, hide the taskbar automatically, lower the brightness, and don't leave the same image on screen for hours.

**To find bad pixels**, show plain full-screen colors one after another: white, black, red, green, and blue. A dead pixel stands out on white, and a stuck pixel stands out on black.

## Projector problems

### Burnt-out bulb

Many projectors use a **lamp** with a limited life, commonly a few thousand hours. It slowly gets **dimmer** and then fails. A **lamp warning light** or message often appears first.

To replace it:
1. Turn the projector off, **unplug it**, and let it **cool completely**. Lamps run extremely hot.
2. Fit the **exact model** the manufacturer lists. Don't touch the new bulb's glass with bare fingers; hold it by its housing.
3. **Reset the lamp hour counter** in the menu. Otherwise the warning will stay on.

**Laser and LED projectors** have no lamp to replace. Their light source is often rated for around **20,000 hours**.

### Intermittent projector shutdown

A projector that works for a while and then switches itself off is usually **overheating** and protecting itself:
- **Clean or replace the air filter** — the most common cause.
- Clear the **vents**. Don't push the projector against a wall or lay papers on it.
- Listen for the **fan**. If it's silent, it has failed.

If the filter and vents are clean, check for a loose power cable, a sleep timer, or a lamp that's near the end of its life.

> **On the job:** A classroom projector shuts off 20 minutes into every lesson, then works again after a break. The pattern "runs, stops, cools, runs again" means heat. The filter is grey with chalk dust. Clean it, and add filter cleaning to the school's regular maintenance list.

## Audio issues

**HDMI and DisplayPort carry audio** as well as video, so plugging in a display can **change where the sound goes**. If there's a picture but no sound:
1. Click the speaker icon and choose the right **playback device**: the TV or monitor, or the laptop's speakers.
2. Check **volume and mute** in three places: the app, Windows, and the display.
3. Check that the display **has speakers**. Many monitors don't, even when Windows lists them as an audio device.
4. Check the cable type. **VGA carries video only**, and DVI usually does too, so they need a **separate audio cable**.

The opposite problem is just as common: a user docks their laptop, and the sound disappears because Windows switched to a monitor with no speakers.

## Exam tips and traps

- **"No signal"** → input source first, then the cable.
- **Trapezoid image** → keystone. **Blurry projector** → focus. **Blurry LCD** → native resolution.
- **Dim projector plus a lamp light** → replace the lamp. **Projector shuts itself off** → overheating: clean the filter.
- **Very dim laptop, visible with a flashlight** → backlight, or the inverter on older CCFL screens.
- **Color tint that changes when you touch the cable** → cable or bent pin.
- **Dead pixel** = black. **Stuck pixel** = one color. **Burn-in** = permanent ghost, mostly OLED.
- **Picture but no sound** → select the right playback device.
- **Artifacts during games** → overheating graphics card or its driver.
- Try the **cable and settings** before replacing a monitor or graphics card.

## Key takeaways
- Follow the signal: driver → graphics card → cable → input → panel → backlight. Swap one part at a time.
- The monitor's own menu tells you whether the monitor or the computer side is at fault.
- Fuzzy → native resolution or projector focus. Trapezoid → keystone. Cut-off edges → overscan.
- Dead pixels stay black and may not be covered by warranty; burn-in is permanent, most common on OLED.
- Projector dims or dies → lamp (let it cool, reset the counter). Shuts off by itself → overheating.
- No sound over HDMI/DisplayPort → choose the right playback device.
