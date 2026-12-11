---
id: core1-1-01
title: Laptop Hardware and Replacement
objective: "1.1"
order: 1
---

Laptops pack a whole computer into a case a couple of centimeters thick. To make that work, manufacturers use smaller parts, custom shapes, and tight layouts — so the same job that takes five minutes on a desktop (like swapping a drive) can mean removing a dozen screws on a laptop. This lesson covers the laptop parts a technician **monitors** (checks the health of) and **replaces**, how each one works, and how to do the job without breaking anything.

## Before you open a laptop

Every repair starts the same way. Each step exists because skipping it has burned technicians before.

| Step | Why it matters |
|---|---|
| **1. Back up the user's data** | Repairs can go wrong — a drive can fail, or a part can short. If the data is backed up, a bad repair is an inconvenience instead of a disaster. |
| **2. Get the service manual for that exact model** | Laptops of the same brand can be built completely differently. The manual shows the order to remove parts, where hidden screws are, and the exact replacement part numbers. Manufacturers publish them on their support sites. |
| **3. Power off, unplug, and disconnect the battery** | A laptop with a battery attached still has live power on the motherboard even when "off." Touching a tool to the wrong spot can short it. On most modern laptops the battery is **internal**, and its cable unplugs from the motherboard as the **first** step after opening the bottom cover. |
| **4. Use ESD protection** | **Electrostatic discharge** (a static shock) too small to feel can still damage chips. Wear an **ESD wrist strap** clipped to a ground, or at least touch bare metal first. |
| **5. Track every screw** | Laptop screws come in **different lengths**. A screw that's too long, driven into the wrong hole, can punch through to the motherboard underneath and cut a trace. Use a **magnetic mat** or a tray with labeled sections, or tape screws to a sheet in the layout you removed them. |
| **6. Use plastic pry tools** | Cases are held together by plastic clips as well as screws. **Plastic pry tools** (*spudgers*) separate them without cracking the plastic or scratching the case. A metal screwdriver can crack the case — or short something. |
| **7. Photograph as you go** | A quick photo of how cables are routed saves guesswork when putting it back together. |

## Battery

### How it works

Laptops use **lithium-ion** (Li-ion) or **lithium-polymer** batteries. They hold a lot of energy for their weight, but they **wear out** chemically: every time they charge and discharge, a little capacity is permanently lost.

- **Charge cycle:** one full 100% of discharge. Two half-discharges (100% → 50%, recharge, 100% → 50%) add up to **one** cycle. Manufacturers rate batteries for a certain number of cycles.
- **Design capacity:** how much energy the battery held when new (measured in mWh — milliwatt-hours).
- **Full charge capacity:** how much it holds **now**. This number shrinks as the battery ages.

**Heat** speeds up this wear. A laptop used on a bed or couch, with its vents blocked, ages its battery faster.

### Monitoring battery health

On Windows, open a command prompt and run:

```
powercfg /batteryreport
```

This saves an HTML **battery report**. Its **Installed batteries** section shows the **design capacity**, the current **full charge capacity**, and the **cycle count**. Comparing the first two tells you how worn the battery is: a battery designed for 50,000 mWh that now holds 30,000 mWh has lost 40% of its capacity. Manufacturers differ on when to replace a battery, so check their guidance. macOS shows battery condition in **System Settings → Battery**.

### Replacing a battery

- **Removable** batteries (now rare) slide out after releasing a latch.
- **Internal** batteries (most modern laptops) are inside the case and screw or clip in; some are glued.
- Always use the **exact replacement** the manufacturer specifies. Batteries differ in voltage, connector, and shape, and cheap knock-offs may skip safety circuits.

### Swollen batteries

As lithium batteries age — especially with **heat**, physical damage, or charging problems — chemical side reactions produce **gas** inside the sealed cell, and it puffs up. Signs: the **case bulges**, the **trackpad is pushed up** and stops clicking, the bottom cover won't sit flat, or the laptop rocks on a desk.

A swollen battery is a **fire hazard**:
- **Stop using and charging** the device.
- **Never puncture, press, or bend** it.
- Replace it and **recycle it properly** (battery recycling programs, not the trash).

> **On the job:** A user says their trackpad "stopped clicking" and the laptop wobbles on the desk. That's not a trackpad problem — the battery underneath has swollen and is pushing the trackpad up. Power the laptop down, stop charging it, and replace the battery.

## Keyboard and keys

### How it works

Most laptop keyboards use **scissor switches**: a small plastic "X" under each key keeps it level as you press. Pressing the key pushes on a **membrane** sheet underneath, which completes a circuit. The whole keyboard connects to the motherboard with a thin, flat **ribbon cable** that locks into a **ZIF connector** (zero insertion force) — flip up the small latch to release the cable; never just pull it.

### Repairs

| Problem | What to do |
|---|---|
| **One key fell off** | Often the keycap can be clipped back onto its scissor mechanism. If a clip is broken, a replacement key kit may exist for that model. |
| **Sticky keys** | Usually dirt or a spill. Clean with compressed air or isopropyl alcohol (power off first). |
| **Several keys dead, or random characters** | Often liquid damage or a loose ribbon cable. Reseat the cable; otherwise replace the keyboard. |

On many laptops the keyboard is **riveted or glued into the top cover (palmrest)**, so the keyboard is replaced **together with** that top cover.

> **On the job:** Before replacing a keyboard, plug in a **USB keyboard**. If it types fine, the laptop itself works and the built-in keyboard (or its cable) is the problem. If the USB keyboard also misbehaves, suspect software or the motherboard instead.

## RAM

### How it works

Laptops use **SODIMMs** (small outline DIMMs) — about half the length of desktop memory. Like desktop RAM, each DDR generation has its notch in a different place, so the wrong generation won't fit.

Many thin laptops have RAM **soldered** directly to the motherboard. It **can't be upgraded** — the amount you buy is the amount you keep. Some laptops have soldered RAM **plus** one empty SODIMM slot.

A newer type of laptop memory module called **CAMM2** (standardized in late 2023) is starting to appear. It lies flat against the motherboard and is held by screws, giving thin laptops replaceable memory again.

### Upgrading laptop RAM

1. Check the **maximum RAM** and the **supported type and speed** in the manual (or the manufacturer's memory finder).
2. Find out whether the RAM is **soldered**, in **slots**, or both — the service manual shows this.
3. To install a SODIMM: insert it at an angle (about 30°) into the slot, then **press down** until the side clips snap into place.
4. Check the new amount in **System Information** or **Task Manager → Performance → Memory**.

## Storage: HDD and SSD

### Form factors

| Type | What to know |
|---|---|
| **2.5-inch drive** | The standard laptop drive size, for HDDs and SATA SSDs. Usually **7 mm** thick (thin laptops) or **9.5 mm**. |
| **M.2** | A small card that plugs straight into the motherboard. Sizes are named by **width and length in mm**: **2280** = 22 mm wide, 80 mm long (most common); **2242** and **2230** are shorter. The laptop must have room for that length. |
| **M.2 SATA vs. NVMe** | An M.2 drive can use the **SATA** interface or the much faster **NVMe** (PCIe) interface. They can look alike, so check what the **slot supports** before buying. |

### Upgrading HDD to SSD

Replacing a laptop's hard drive with an SSD is one of the **biggest speed improvements** you can make: faster startup, faster app loading, less power, and no moving parts to break when the laptop is dropped.

To move the user's system over, you can **clone** the old drive onto the new one with cloning software (connecting the new drive through a USB adapter), or do a **clean install** of the OS and copy the user's files back.

> **On the job:** A user's three-year-old laptop takes four minutes to start. Task Manager shows the disk at 100% while the CPU is mostly idle. The laptop still has a spinning hard drive — cloning it to an SSD will make the biggest difference for the money.

## Wireless cards

Wi-Fi and Bluetooth usually come together on one small **M.2 card** (often size **2230**, using an **E key** slot) in the laptop. It connects to the antennas with tiny **snap-on coaxial connectors**.

When replacing one:
- **Photograph which antenna wire goes to which connector** before unplugging them. They're usually labeled **main** and **aux** (auxiliary). Swapping them or leaving one off weakens the signal.
- Press the connectors straight down until they **snap**; they're fragile.
- Some laptops only work with **specific wireless cards**. For example, some Intel cards (*CNVi* models) depend on the laptop's Intel chipset and won't work in other laptops. Check compatibility in the manual.
- Install the new card's **drivers** (from the laptop or card maker).

## Wi-Fi antennas: connectors and placement

The antennas are thin wires that run **up the sides and top of the screen**. The top of an open lid is the highest point of the laptop and isn't blocked by the metal base or the user's lap, so it gets the best signal. The wires pass **through the hinge** down to the wireless card.

- **Weak Wi-Fi after a screen or wireless card replacement?** An antenna wire is probably **loose, swapped, or pinched** in the hinge. Check this first.
- Route the wires **exactly** as they were, through the same channels, so the hinge doesn't crush them as the lid opens and closes.

## Camera, webcam, and microphone

The **webcam** and **microphones** usually sit in the **top bezel** (the frame around the screen). Replacing them means opening the display assembly, and their cables run through the hinge alongside the antennas.

Before replacing hardware for a camera or mic problem, check the **software**:
1. Is there a **physical privacy shutter** covering the lens, or a **camera/mic kill switch or function key** turned off?
2. Do the app and the OS have **permission**? (Windows: **Settings → Privacy & security → Camera / Microphone**.)
3. Is the device listed and working in **Device Manager**? Try updating or reinstalling its driver.
4. Is the right **input device** chosen in the app or in Sound settings?

> **On the job:** "My camera stopped working" turns out, most of the time, to be a privacy shutter slid closed, an app without camera permission, or another app already using the camera. Check these before ordering a part.

## Physical privacy and security components

| Feature | How it works and why it's used |
|---|---|
| **Fingerprint reader** | A sensor (often built into the power button) reads your fingerprint. Used with **Windows Hello** to sign in without typing a password. |
| **Facial recognition** | An **infrared (IR) camera** maps your face in 3D, so a photo can't fool it. Also used with Windows Hello. |
| **Near-field scanner (NFC reader)** | Lets users sign in or authenticate by **tapping an NFC badge or smart card** on the laptop — common in businesses that already use badges for doors. |
| **Webcam privacy shutter** | A physical slide over the lens, so the camera can't see you no matter what software does. |
| **Camera/mic kill switch and indicator light** | Some laptops cut power to the camera or mic with a switch or key, and show a light when the camera is on. |

Biometrics are convenient, but they're **one factor** of sign-in. Windows Hello still requires a **PIN as a backup**, in case the sensor fails or the user's finger is injured.

## Exam tips and traps

- **"Laptop RAM can always be upgraded"** — false. Soldered RAM can't be. The exam may describe a thin laptop and ask why the RAM can't be added: it's soldered.
- **Weak Wi-Fi right after a screen replacement** → the antenna wires (loose or pinched), not the wireless card or the router.
- **Bulging case or raised trackpad** → swollen battery. The answer is to stop using it and replace it — never to puncture or "flatten" it.
- **The first thing to do inside a laptop** is disconnect the battery. **The first thing before opening it** is back up data and get the service manual.
- **M.2 SATA vs. NVMe:** a drive that fits but isn't detected was probably the wrong interface for the slot.
- **Biometrics and NFC readers** are "physical security components"; **privacy shutters and kill switches** protect privacy. Read which one the question is asking about.

## Key takeaways
- Prepare first: back up, get the service manual, disconnect the battery, use ESD protection, track screws, and use plastic pry tools.
- Batteries wear out with cycles and heat. Check health with `powercfg /batteryreport` (design vs. full charge capacity). A swollen battery is a fire hazard — stop using it and replace it.
- Keyboards connect with a ribbon cable in a ZIF connector, and are often part of the palmrest. Test with a USB keyboard first.
- Laptops use SODIMMs (or newer CAMM2 modules); much laptop RAM is soldered and can't be upgraded.
- Drives are 2.5-inch or M.2 (2280, 2242, 2230). Check SATA vs. NVMe support. HDD → SSD is the best upgrade for a slow laptop.
- Wireless cards are small M.2 cards; reconnect the main/aux antenna wires carefully. Antennas run around the screen through the hinge.
- Check privacy shutters, permissions, and drivers before replacing a camera or mic.
