---
id: core1-5-03
title: Troubleshooting Video, Projectors, and Displays
objective: "5.3"
order: 3
---

Display problems are among the most visible issues users report — literally. Many have simple fixes, so always check the basics (power, input, cables) before assuming hardware has failed.

## No picture or the wrong picture

| Symptom | Likely cause | Fix |
|---|---|---|
| **Incorrect input source** | The monitor, TV, or projector is set to the wrong input (e.g. HDMI 1 instead of HDMI 2), so it shows "no signal" | Select the correct input with the display's buttons or remote |
| **Physical cabling issues** | Loose, damaged, or wrong cable; bent pins on older VGA/DVI connectors | Reseat or replace the cable; inspect connectors for bent pins |

## Image quality problems

| Symptom | Likely cause | Fix |
|---|---|---|
| **Fuzzy image** | Resolution not set to the display's **native resolution**; projector **out of focus** | Set the native resolution; adjust the projector's focus |
| **Distorted image** | Wrong resolution or refresh rate, bad video driver, or (on a projector) the image is **trapezoid-shaped** because it's at an angle | Correct the settings; update the driver; use the projector's **keystone** correction |
| **Sizing issues** | Image doesn't fill the screen or edges are cut off: wrong resolution, **aspect ratio**, scaling, or the TV's **overscan** setting | Adjust resolution and scaling in the OS; turn off overscan on the TV/display |
| **Incorrect color display** | Loose or damaged cable (a missing color often means a bad VGA pin), wrong color settings or color profile | Reseat or replace the cable; reset the display's color settings |
| **Dim image** | Brightness turned down or power-saving mode; on laptops, a failing **backlight** (or, in older laptops with CCFL backlights, a failing **inverter**); on projectors, an aging bulb | Check brightness settings; replace the backlight/inverter or bulb |
| **Flashing screen** | Loose cable, wrong refresh rate, failing video driver, or failing backlight | Reseat the cable, set a supported refresh rate, update the driver |

## Pixel problems and burn-in

| Symptom | Meaning |
|---|---|
| **Dead pixels** | Single pixels that **stay black** (or unlit) no matter what's on screen. They usually can't be repaired — replace the display if there are too many (check the warranty's dead-pixel policy). |
| **Stuck pixels** (related) | Pixels stuck on **one color**. Sometimes pixel-fixing tools that flash colors can unstick them. |
| **Display burn-in** | A faint, **permanent** ghost of an image that stayed on screen a long time (a logo, taskbar). Most common on **OLED** displays (and old plasma/CRT screens). |

**Preventing burn-in:** use screen savers or turn off the display when idle, auto-hide static elements like the taskbar, and avoid leaving the same image on screen for hours. Short-term "image retention" on LCDs usually fades on its own; true burn-in does not.

## Projector problems

| Symptom | Likely cause | Fix |
|---|---|---|
| **Burnt-out bulb** | Projector lamps have a limited life. The image gets dim, then disappears; a **lamp warning light** may come on. | Replace the bulb with the correct model — let the projector **cool down** first, and don't touch the new bulb's glass with bare fingers. |
| **Intermittent projector shutdown** | **Overheating**: a clogged air filter, blocked vents, or a failing fan. Projectors shut down to protect themselves. | Clean or replace the air filter, clear the vents, check the fan |

## Audio issues

**HDMI and DisplayPort carry audio** as well as video. If there's picture but no sound:
- Check that the right **playback device** is selected in the OS (for example, the monitor/TV instead of the laptop speakers).
- Check the display's volume and mute.
- Make sure the cable and port support audio (VGA and DVI usually carry **video only**).

## Key takeaways
- "No signal" → check the input source and cables first.
- Fuzzy → native resolution / projector focus. Trapezoid image → keystone correction. Cut-off edges → scaling/overscan.
- Dead pixels stay black; burn-in is permanent ghosting, most common on OLED.
- Projector dims/dies → bulb. Projector shuts off by itself → overheating (filter, vents, fan).
- No sound over HDMI/DisplayPort → select the right playback device.
