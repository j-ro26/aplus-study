---
id: core1-3-01
title: Display Types and Attributes
objective: "3.1"
order: 1
---

Every computer, phone, and TV uses a display, and they're not all built the same way. Knowing how the main types work helps you **recommend the right screen** for a job (a photo editor and a competitive gamer want very different monitors), **read a spec sheet**, and understand why some problems — like burn-in or a dim screen — only happen on certain kinds.

## LCD: liquid crystal displays

### How it works

An **LCD** can't make its own light. Here's what happens in each pixel:
1. A **backlight** shines white light from behind the whole panel.
2. The light passes through a **polarizing filter**, then a layer of **liquid crystals**. An electric voltage **twists** the crystals by different amounts.
3. A second polarizer on the front lets through more or less light depending on how much the crystals twisted.
4. Each pixel is split into **red, green, and blue subpixels** with color filters. Mixing their brightness creates every color.

Today the backlight is almost always made of **LEDs** — that's what "LED monitor" usually means. It's still an LCD.

Because the backlight is always on behind the crystals, LCDs can't make a **perfect black**: a little light always leaks through, so black looks dark gray in a dark room.

### The three LCD panel types

The difference is **how the crystals are arranged and move**, which creates different strengths:

| Panel | Strengths | Weaknesses | Good for |
|---|---|---|---|
| **TN** (twisted nematic) | **Fastest response**, cheapest | **Worst viewing angles** (colors shift when viewed from the side or above) and weakest color | Budget monitors, fast-paced competitive gaming |
| **IPS** (in-plane switching) | **Best color accuracy** and **wide viewing angles** — the crystals rotate flat, parallel to the screen | Weaker contrast (blacks look a bit gray); slight glow in dark scenes ("IPS glow") | Photo and video editing, design, office work, conference rooms |
| **VA** (vertical alignment) | **Best contrast** (deepest blacks) of the LCD types — typically around 3,000:1 vs. about 1,000:1 for IPS | Can **smear** or ghost in fast motion; viewing angles between TN and IPS | Movies, TVs, general use |

**Memory tip:** **T**N = **T**wo strengths: fast and cheap. **I**PS = **I**mage quality. **V**A = **V**ery dark blacks.

> **On the job:** A conference room monitor looks washed out to people sitting at the side of the table. It's a TN panel, which has poor viewing angles. Replace it with an **IPS** monitor, whose colors stay consistent from nearly any angle.

## OLED and Mini-LED

| Type | How it works | Pros | Cons |
|---|---|---|---|
| **OLED** (organic light-emitting diode) | **Each pixel makes its own light** — no backlight. A black pixel is simply **turned off**. | **Perfect blacks**, near-infinite contrast, very fast response, wide viewing angles, very thin and even flexible (foldable phones) | Can suffer **burn-in**; usually costs more; often less bright than the brightest LCDs |
| **Mini-LED** | Still an **LCD**, but the backlight has **thousands of tiny LEDs** grouped into **zones** that dim or brighten separately (**local dimming**) | Much better contrast and brightness than a normal LCD, **no burn-in risk** | Thicker and pricier than normal LCDs; bright objects on black can show a slight halo ("blooming") |

### Burn-in

**Burn-in** is a **permanent** faint ghost image left on an OLED screen. OLED pixels wear out slowly as they're used, and if the same bright image stays in one place for many hours — a taskbar, a news ticker, a game's health bar — those pixels age faster than their neighbors.

**Prevention:** auto-hide the taskbar, use dark mode, lower brightness, use a screen saver or turn the screen off when idle, and leave on the display's built-in **pixel refresh/shift** features.

LCDs can show **image persistence** (a temporary ghost image), but it fades — it's not permanent burn-in.

> **On the job:** A lobby wants a screen that shows the same company logo and menu bar all day, every day. OLED is a poor choice because of burn-in. Recommend an **LCD** (IPS or VA, or Mini-LED for better contrast).

## Touch screens and digitizers

The **digitizer** is the transparent layer that **senses touch** (or a stylus) and turns it into input. It sits on top of the display panel.

| Type | How it works | Notes |
|---|---|---|
| **Capacitive** | Senses the small electrical charge in your **finger** | Used in phones, tablets, and modern laptops. Supports **multi-touch** (pinch, zoom). Doesn't work with regular gloves or a plain plastic stylus. |
| **Resistive** | Two flexible layers are **pressed together** by any object | Works with gloves or any stylus; common on older or rugged devices like kiosks and point-of-sale terminals. Less precise; usually single touch. |

**Troubleshooting:**
- **Touch doesn't work but the picture is fine** → the **digitizer** (or its cable or driver) is the problem, not the display panel. A cracked digitizer often still shows a perfect image.
- **Touch lands in the wrong place** → **calibrate** the touch screen (Windows: **Calibrate the screen for pen or touch input** in Control Panel).
- In phones and many laptops, the glass, digitizer, and display are **fused into one assembly**, so they're replaced together.

## Inverters (older LCDs)

Older LCDs were lit by **CCFL** (cold cathode fluorescent lamp) tubes instead of LEDs. CCFLs need **high-voltage AC** power, but a computer supplies **DC**, so these screens contain an **inverter** board that converts DC to AC.

A failed inverter (or CCFL) gives a **very dim or dark screen** — but if you shine a **flashlight** at the screen at an angle, you can faintly see the picture. That proves the LCD is working and only the **backlight** has failed. LED-backlit displays **don't use an inverter**, though their LED backlight or its driver can still fail with the same symptom.

## Display attributes

### Screen resolution

**Resolution** is how many pixels the display has: **width × height**.

| Name | Resolution |
|---|---|
| HD (720p) | 1280 × 720 |
| Full HD (1080p) | **1920 × 1080** |
| QHD (1440p) | 2560 × 1440 |
| 4K UHD (2160p) | **3840 × 2160** |

Every LCD and OLED has a fixed **native resolution** — the actual number of physical pixels. Always set it to its native resolution for the sharpest image; a lower setting has to be stretched across the physical pixels and looks **blurry**. On high-resolution screens, use **scaling** (Windows: **Settings → System → Display → Scale**) to make text bigger instead of lowering the resolution.

**Aspect ratio** is the shape: width compared to height. **16:9** is the standard widescreen; **16:10** is common on laptops (a bit taller); **21:9** is ultrawide.

### Pixel density

**Pixel density** is how tightly pixels are packed, in **pixels per inch (PPI)**. The same resolution on a smaller screen means higher pixel density, which looks sharper.

| Screen | Resolution | Approximate PPI |
|---|---|---|
| 24-inch monitor | 1920 × 1080 | about 92 |
| 15.6-inch laptop | 1920 × 1080 | about 141 |
| 27-inch monitor | 2560 × 1440 | about 109 |

### Refresh rate and response time

- **Refresh rate:** how many times per second the screen **redraws** the image, in **hertz (Hz)**. **60 Hz** is standard; **120, 144, 240 Hz** and higher make motion look smoother — prized for gaming. The graphics card and cable must support the rate too, and it must be selected in **Display settings → Advanced display**.
- **Response time:** how quickly a pixel can **change color**, in **milliseconds** (lower is better). Slow response causes blur or ghosting behind moving objects.
- **Adaptive sync** (**AMD FreeSync**, **NVIDIA G-SYNC**): the monitor changes its refresh rate to match the graphics card's frame rate, which prevents **screen tearing** (a horizontal "split" in the image during fast motion).

> **On the job:** A gamer bought a 144 Hz monitor but says it "doesn't feel any smoother." Windows is still running it at 60 Hz. Set the refresh rate in **Advanced display** settings, and check the cable — an older HDMI cable or port may not support 144 Hz at that resolution (DisplayPort usually does).

### Color gamut, brightness, and contrast

- **Color gamut:** the **range of colors** a display can show, usually given as a percentage of a standard color space — **sRGB** (the standard for the web and most content), **Adobe RGB** (print work), or **DCI-P3** (film and HDR video). Wider gamut = more vivid colors. Designers also **calibrate** their monitors with a hardware **colorimeter** so colors are accurate.
- **Brightness:** measured in **nits** (candelas per square meter). About 250–350 nits is typical for an office monitor; **HDR** (high dynamic range) content looks best on displays that can get much brighter.
- **Contrast ratio:** the difference between the brightest white and the darkest black (e.g. 1,000:1). Higher = deeper blacks and more "pop."

## Exam tips and traps

- **Best color and viewing angles** → IPS. **Fastest and cheapest** → TN. **Best LCD contrast** → VA.
- **Perfect blacks, no backlight** → OLED. **Burn-in** → OLED. **Local dimming zones without burn-in** → Mini-LED.
- **"LED monitor" is still an LCD** with an LED backlight.
- **Dim screen; picture faintly visible with a flashlight** → backlight or **inverter** (on CCFL screens).
- **Touch fails but the picture is fine** → digitizer.
- **Smoother motion** → higher **refresh rate** (Hz). **Range of colors** → **color gamut**. **Sharper at the same resolution** → higher **pixel density** (smaller screen).
- **Blurry image** on an LCD → check it's set to its **native resolution**.

## Key takeaways
- LCDs use a backlight shining through liquid crystals: TN = fast and cheap, IPS = best color and viewing angles, VA = best contrast.
- OLED pixels light themselves: perfect blacks but burn-in risk. Mini-LED = LCD with many local-dimming zones.
- The digitizer senses touch (capacitive = fingers and multi-touch; resistive = pressure). An inverter powers old CCFL backlights.
- Resolution = pixel count (use native); pixel density = PPI; refresh rate = Hz (smoothness); response time = ms (blur); color gamut = range of colors (sRGB, DCI-P3).
