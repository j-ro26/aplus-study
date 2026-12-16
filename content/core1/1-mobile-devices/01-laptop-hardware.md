---
id: core1-1-01
title: Laptop Hardware and Replacement
objective: "1.1"
order: 1
---

Laptops fit a whole computer into a case a couple of centimeters thick, using smaller parts, custom shapes, and tight layouts. That changes what can be upgraded and how parts are replaced. Exam questions on this objective test whether you know **how each laptop part works**, how its **health is checked**, what **can and can't be replaced** (soldered RAM is a favorite), and the **precautions** that keep a repair from causing new damage.

## What this lesson covers

These are the components CompTIA lists for this objective. By the end of this lesson you should be able to explain how each one works, how to check it, and how it's replaced:

- **Battery**
- **Keyboard/keys**
- **Random-access memory (RAM)**
- **Hard disk drive (HDD)/solid-state drive (SSD)**
- **Wireless cards** and **Wi-Fi antenna connector/placement**
- **Camera/webcam** and **microphone**
- **Physical privacy and security components:** **biometrics** and **near-field scanner features**

## Why laptop repairs need extra care

Every precaution in a laptop repair exists because of how laptops are built:

| Precaution | The reason behind it |
|---|---|
| **Back up the user's data first** | A repair can go wrong. With a backup, a failed repair is an inconvenience instead of a disaster. |
| **Get the service manual for the exact model** | Laptops from the same brand can be built completely differently. The manual shows the order to remove parts, hidden screws, and exact part numbers. |
| **Power off, unplug, and disconnect the battery** | A laptop with its battery attached still has live power on the motherboard, even when "off." Most batteries are now **internal**, so disconnecting the battery cable is the **first step after opening** the case. |
| **Use ESD protection** | **Electrostatic discharge** (static) too small to feel can still damage chips. An **ESD wrist strap**, or at least touching bare metal, prevents it. |
| **Track every screw** | Laptop screws come in **different lengths**. A long screw in the wrong hole can pierce the motherboard underneath. A magnetic mat or labeled tray keeps them in order. |
| **Use plastic pry tools** | Cases are held together by plastic clips. **Plastic pry tools** (spudgers) open them without cracking plastic or shorting anything, which a metal screwdriver can do. |
| **Photograph as you go** | Cable routing, especially through the hinge, must be put back exactly as it was. |

## Battery

Laptops use **lithium-ion** or **lithium-polymer** batteries. They store a lot of energy for their weight, but they **wear out chemically**: every charge and discharge permanently loses a little capacity, and **heat** speeds that up (a laptop used on a bed or couch, with blocked vents, ages its battery faster).

Three terms describe a battery's health:

- **Charge cycle:** one full 100% of discharge. Two half-discharges add up to **one** cycle.
- **Design capacity:** how much energy it held when new (in mWh, milliwatt-hours).
- **Full charge capacity:** how much it holds **now**. This number shrinks with age.

**Monitoring:** on Windows, **`powercfg /batteryreport`** saves a report showing the design capacity, full charge capacity, and **cycle count**. A battery designed for 50,000 mWh that now holds 30,000 mWh has lost 40% of its capacity. On macOS, battery condition is in **System Settings → Battery**.

**Replacement:** most modern batteries are **internal** (screwed, clipped, or sometimes glued in); removable ones are now rare. The replacement should be the **exact part** the manufacturer specifies, because batteries differ in voltage, connector, and shape, and cheap copies may skip safety circuits.

**Swollen batteries:** as a lithium battery ages or is damaged, chemical side reactions produce **gas** inside the sealed cell, and it swells. Signs are a **bulging case**, a **trackpad pushed up** so it stops clicking, a bottom cover that won't sit flat, or a laptop that **rocks** on a desk. It's a **fire hazard**: stop using and charging it, **never puncture or press it**, replace it, and **recycle** it through a battery program, not the trash.

## Keyboard/keys

Most laptop keyboards use **scissor switches**: a small plastic "X" under each key keeps it level as it's pressed, and the key presses on a **membrane** that completes a circuit. The keyboard connects to the motherboard with a thin **ribbon cable** that locks into a **ZIF connector** (zero insertion force): a small latch is flipped up to release the cable, rather than pulling it.

What that means for problems:

- **A single key that fell off** can often be clipped back onto its scissor mechanism.
- **Sticky keys** are usually dirt or a spill.
- **Several dead keys or random characters** suggest liquid damage or a loose ribbon cable.

On many laptops, the keyboard is **riveted or glued into the top cover** (the palmrest), so it's replaced **together with** that cover. A quick test separates keyboard problems from everything else: if a **USB keyboard** works normally, the laptop is fine and the built-in keyboard or its cable is at fault.

## Random-access memory (RAM)

Laptops use **SODIMMs** (small outline DIMMs), about half the length of desktop memory. As with desktop RAM, each DDR generation has its **notch** in a different place, so the wrong generation physically won't fit. A SODIMM goes into its slot **at an angle**, then is pressed down until the side clips lock it.

The big exam point: many thin laptops have RAM **soldered** directly to the motherboard. Soldered RAM **can't be upgraded**: the amount bought is the amount kept. Some laptops have soldered RAM **plus** one empty slot. A newer module type, **CAMM2** (standardized in late 2023), lies flat and screws down, giving thin laptops replaceable memory again.

Before an upgrade, the manual (or the manufacturer's memory finder) tells you the **maximum RAM**, the **supported type and speed**, and whether the RAM is soldered, socketed, or both. Afterward, **System Information** or **Task Manager** confirms the new amount.

## Hard disk drive (HDD)/solid-state drive (SSD)

Laptop drives come in two shapes:

| Form factor | What to know |
|---|---|
| **2.5-inch drive** | The standard laptop drive size, for HDDs and SATA SSDs. Usually **7 mm** thick (thin laptops) or **9.5 mm**. |
| **M.2** | A small card that plugs straight into the motherboard. Sizes are named by **width and length in mm**: **2280** = 22 × 80 mm (most common); **2242** and **2230** are shorter. The laptop must have room for that length. |

An M.2 drive can use the **SATA** interface or the much faster **NVMe** (PCIe) interface. They can look alike, and not every slot supports both, so a drive that fits but **isn't detected** was probably the wrong interface for the slot.

**Replacing an HDD with an SSD** is one of the biggest improvements for an older laptop: much faster startup and app loading, lower power use, and no moving parts to damage if the laptop is dropped. The user's system is moved over either by **cloning** the old drive to the new one, or with a **clean install** and copying the files back.

## Wireless cards and Wi-Fi antenna connector/placement

Wi-Fi and Bluetooth usually share one small **M.2 card** (often size **2230**, in an **E-key** slot). It connects to the antennas with tiny **snap-on coaxial connectors**, usually labeled **main** and **aux** (auxiliary). Swapping them or leaving one loose weakens the signal. Some laptops only accept **specific cards**; for example, Intel's **CNVi** cards depend on the laptop's Intel chipset and won't work in other laptops. A new card also needs its **drivers**.

**Antenna placement:** the antenna wires run **up the sides and across the top of the screen**. The top of the open lid is the highest point of the laptop, away from the metal base and the user's lap, so it gets the best reception. From there, the wires pass **through the hinge** down to the wireless card. That explains a classic exam scenario: **weak Wi-Fi right after a screen or wireless card replacement** means an antenna wire is **loose, swapped, or pinched** in the hinge, not a bad card or router.

## Camera/webcam and microphone

The **webcam** and **microphones** usually sit in the **top bezel** around the screen, with their cables running through the hinge alongside the antennas. Replacing them means opening the display assembly.

Most "broken camera" or "broken mic" reports aren't hardware failures, so software and switches are checked first:

- A **physical privacy shutter** slid over the lens, or a camera or mic **kill switch / function key** turned off.
- **Privacy permissions:** Windows controls which apps may use them in **Settings → Privacy & security → Camera / Microphone**.
- The **driver**, shown in Device Manager.
- The wrong **input device** chosen in the app or in Sound settings, or another app already using the camera.

## Physical privacy and security components

| Component | How it works and why it's used |
|---|---|
| **Biometrics: fingerprint reader** | A sensor (often in the power button) reads a fingerprint, used with **Windows Hello** to sign in without typing a password. |
| **Biometrics: facial recognition** | An **infrared (IR) camera** maps the face in 3D, so a photo can't fool it. Also used with Windows Hello. |
| **Near-field scanner features (NFC reader)** | Lets users authenticate by **tapping an NFC badge or smart card** on the laptop, common in workplaces that already use badges for doors. |
| **Webcam privacy shutter** | A physical cover over the lens: the camera can't see anything, whatever software does. |
| **Camera/mic kill switch and indicator light** | Cuts power to the camera or mic, and shows when the camera is on. |

Biometrics are convenient, but Windows Hello still requires a **PIN as a backup**, in case the sensor fails or the user's finger is injured.

## How the exam asks about this

- **"Why can't this laptop's RAM be upgraded?"** It's **soldered** to the motherboard.
- **"What should the technician do first?"** Before opening: **back up** and get the **service manual**. After opening: **disconnect the battery**.
- **"What is the most likely cause?"** Watch for clue words: *weak Wi-Fi after a screen replacement* (antenna wires), *trackpad won't click and the laptop rocks* (swollen battery), *new M.2 drive not detected* (SATA vs. NVMe), *camera stopped working* (shutter, permissions, or driver before hardware).

**Common mix-ups:**
- **Laptop RAM can't always be upgraded.** Soldered RAM is permanent.
- **M.2 is a shape, not a speed.** An M.2 drive can be SATA or NVMe.
- A swollen battery is **never punctured or flattened**; it's replaced and recycled.
- **Biometrics and NFC readers** are security components (they verify identity); **shutters and kill switches** protect privacy.

## Key takeaways
- Precautions all have reasons: back up, use the service manual, disconnect the battery, use ESD protection, track screw lengths, and use plastic pry tools.
- Batteries wear with cycles and heat. `powercfg /batteryreport` compares design and full charge capacity. Swollen = fire hazard: stop, replace, recycle.
- Keyboards connect by a ribbon cable in a ZIF connector and are often part of the palmrest. A working USB keyboard isolates the fault.
- Laptops use SODIMMs (or newer CAMM2 modules); soldered RAM can't be upgraded.
- Drives are 2.5-inch or M.2 (2280, 2242, 2230). Check SATA vs. NVMe. HDD → SSD is the best upgrade for a slow laptop.
- Wireless cards are small M.2 cards with main and aux antenna wires. Antennas run around the screen and through the hinge, so weak Wi-Fi after screen work means a pinched or loose wire.
- Camera or mic problems: shutter, kill switch, permissions, and driver before hardware. Biometrics and NFC readers verify identity; Windows Hello keeps a PIN as backup.
