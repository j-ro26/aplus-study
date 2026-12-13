---
id: core1-1-02
title: Mobile Accessories and Connection Methods
objective: "1.2"
order: 2
---

Phones, tablets, and laptops connect to a lot of other things — chargers, headsets, monitors, keyboards, and each other. A big part of help desk work is figuring out why one of those connections isn't working. This lesson covers the **wired and wireless ways mobile devices connect**, the **accessories** you'll set up, and the **docks** that turn a laptop into a full desk setup.

## Wired connection methods

| Connector | Shape and age | Notes |
|---|---|---|
| **USB-C** | Small, oval, **reversible** (plugs in either way up). The current standard. | Used on most phones, tablets, and laptops. One port can carry **data, charging power, and video**. |
| **microUSB** | Small, flat, tapered on one side; **not reversible** | The older standard on Android phones and small accessories (headphones, speakers, controllers) |
| **miniUSB** | Slightly larger and thicker than microUSB; not reversible | Even older: old cameras, GPS units, game controllers, MP3 players |
| **Lightning** | Apple's thin **8-pin, reversible** connector | iPhones and iPads from 2012 until the **iPhone 15 (2023)**, which switched to USB-C. Many older Apple accessories still use it. |

### USB-C: one connector, many abilities

**USB-C is a connector shape, not a speed.** What a USB-C port can do depends on the technology behind it, and on the **cable**:

| Ability | What it means |
|---|---|
| **Data** | Speed depends on the USB version: from USB 2.0 speeds up to **USB4** (up to 40 Gbps, or 80 Gbps with the newer USB4 Version 2.0). **Thunderbolt** (Intel's high-speed technology) also uses the USB-C connector. |
| **Power** | **USB Power Delivery (USB PD)** lets a charger and device agree on how much power to send — enough to charge a phone quickly, or a whole laptop (up to **240 W** with the newest version). |
| **Video** | Through **DisplayPort Alt Mode** (or Thunderbolt), a USB-C port can drive a monitor directly — if the device supports it. Often marked with a DisplayPort or lightning-bolt (Thunderbolt) symbol next to the port. |

**USB-C cables aren't all the same.** A cheap cable that came with a phone may only support **slow data and low power**: it charges fine but won't run a monitor or charge a laptop quickly. Check the cable's rated speed and wattage.

> **On the job:** A user's new USB-C monitor shows "No signal" when connected to their laptop. The laptop's port works fine for charging. Check two things: does that **laptop port support video** (look for the DisplayPort or Thunderbolt symbol, or the manual), and is the **cable** rated for video? Swapping to the cable that came with the monitor often fixes it.

## Wireless connection methods

| Method | Range | How it connects | Used for |
|---|---|---|---|
| **NFC** (near-field communication) | About **4 cm** (1.5 inches) — a tap | No pairing; works when held together | Contactless **payments**, tap-to-pair, door badges, transit cards |
| **Bluetooth** | Typically about **10 m (33 ft)** for phone and laptop accessories | **Paired** one time, then reconnects automatically | Headsets, speakers, keyboards, mice, smartwatches, car audio |
| **Tethering** | Depends on the method | USB cable, Bluetooth, or Wi-Fi | Sharing a phone's **cellular internet** with **one** device |
| **Hotspot** | Wi-Fi range | The phone becomes a **Wi-Fi access point** | Sharing a phone's cellular internet with **several** devices |

### How NFC works

NFC uses a radio signal (at 13.56 MHz) that only works at very short distances. That short range is a **security feature**: someone across the room can't secretly read it, and a payment only happens when the user deliberately taps. Some NFC "tags" (like stickers or badges) have **no battery** at all — they're powered by the radio signal from the reader when it comes close.

NFC is also used to **start** other connections: tapping a phone on an NFC-enabled speaker can set up the Bluetooth pairing automatically.

### Bluetooth pairing in brief

**Pairing** is a one-time introduction between two devices: after it, they trust each other and **reconnect automatically** whenever both are on and in range. The accessory must be in **pairing mode** (discoverable) to be found by a new device. The next lesson walks through the pairing steps in detail.

Most Bluetooth accessories can only be **actively connected to one device at a time**. If headphones are still connected to the user's laptop, they may not connect to their phone until disconnected.

### Tethering vs. hotspot

Both share a phone's **cellular data** connection:
- **Tethering** usually means connecting **one** device to the phone, often with a **USB cable** (which also charges the phone) or Bluetooth.
- A **mobile hotspot** turns the phone into a small **Wi-Fi router** that several devices can join, with its own network name and password.

Both use the phone's **cellular data**: they may count against a **data cap**, and some phone plans **limit or charge extra** for hotspot use. Hotspots also **drain the phone's battery quickly**. Always protect a hotspot with a strong password (WPA2 or WPA3).

> **On the job:** A sales rep at a client site needs internet on their laptop, and their phone has a hotspot. Have them turn on the hotspot, connect the laptop to its Wi-Fi name, and plug the phone into the laptop's USB port so the phone keeps charging. Remind them that it uses their mobile data.

## Accessories

| Accessory | How it works and what to know |
|---|---|
| **Stylus** | A pen for touch screens. A **passive** stylus is just a conductive tip that works like a fingertip — no setup. An **active** stylus has electronics for **pressure sensitivity**, **palm rejection**, and buttons. Active styluses need **charging or a battery**, often pair over **Bluetooth**, and only work with **compatible** devices (e.g. an Apple Pencil only works with supported iPads). |
| **Headsets** | Headphones with a **microphone**. Connect with a **3.5 mm audio jack**, **USB / USB-C**, or **Bluetooth**. Many phones no longer have a 3.5 mm jack, so wired headsets need a USB-C adapter. |
| **Speakers** | External speakers, usually **Bluetooth** for mobile devices. |
| **Webcam** | An external camera, usually **USB**, for better video quality than a built-in camera — or for devices with none. |
| **Trackpad / touchpad** | A touch-sensitive surface that moves the pointer. Built into laptops, and also sold as a separate accessory. Supports **gestures** (two-finger scroll, pinch to zoom). |
| **Drawing pad** | Also called a **graphics tablet**: a flat surface used with a special pen for drawing, used by artists and designers. Usually connects with USB or Bluetooth and needs the maker's **driver** to support pen pressure. |
| **Track point** | A small rubber **pointing stick** in the middle of some laptop keyboards (between the **G, H, and B** keys). Pushing it moves the pointer. Common on business laptops. |

## Docking station vs. port replicator

Many workers use a laptop at a desk with **monitors, a full keyboard, a mouse, a wired network, and a charger**. Plugging in five cables every morning is a hassle, so docks connect all of it through **one** connection.

| | **Port replicator** | **Docking station** |
|---|---|---|
| What it does | **Copies (replicates) the laptop's existing ports** — USB, video, network, audio — in one box | Provides those ports **plus extra features**, like **more video outputs** than the laptop has, **charging**, and sometimes **expansion slots** or **drive bays** |
| Size and cost | Smaller and cheaper | Larger and more expensive |
| Typical use | Travel, or a simple desk setup | A full desk setup with multiple monitors |

**How they connect:**
- Most modern docks connect with a **single USB-C or Thunderbolt cable**, which also **charges** the laptop. These usually work with many laptop brands, as long as the laptop's port supports what the dock needs (video and enough charging power).
- Older docks use a **proprietary connector** on the bottom or side of the laptop. These only work with the **exact laptop models** they were made for.

> **On the job:** An office is buying docks for 50 laptops. Check that each laptop's USB-C port supports **video output** and **USB Power Delivery** at enough wattage to charge it, and how many monitors each dock (and laptop) can drive. A dock that only supplies 60 W won't keep up with a laptop that needs 100 W.

## Exam tips and traps

- **USB-C is the connector shape** — speed, charging power, and video support depend on the port and cable. If a monitor doesn't work over USB-C, suspect **port support or the cable**.
- **Lightning** = older Apple devices (8-pin, reversible). **microUSB** = older Android (not reversible). **miniUSB** = even older.
- **NFC = centimeters, no pairing** (payments, badges). **Bluetooth = about 10 m, with pairing** (accessories). A question about contactless payments is NFC.
- **One device sharing a phone's data** → tethering. **Several devices** → hotspot. Both use **cellular data**.
- **Bluetooth won't connect:** check that it's on, the accessory is in **pairing mode**, it's in range, and it isn't still connected to another device.
- **Active stylus stopped working but finger touch works** → charge or replace its battery, or re-pair it.
- **Port replicator = copy of the laptop's ports.** **Docking station = ports plus more** (extra video, charging, expansion).

## Key takeaways
- USB-C is the modern, reversible connector for data, power (USB PD, up to 240 W), and video (Alt Mode, Thunderbolt) — but not every port or cable supports everything.
- microUSB and miniUSB are older and not reversible. Lightning is Apple's older 8-pin connector.
- NFC works at about 4 cm without pairing. Bluetooth works at about 10 m and pairs once: on → pairing mode → search → PIN → test.
- Tethering shares cellular data with one device; a hotspot shares it over Wi-Fi with several. Watch data caps and battery.
- Active styluses need power and pairing. Track points sit between G, H, and B. Drawing pads need drivers.
- Port replicators copy ports; docking stations add features. Modern docks use one USB-C/Thunderbolt cable that also charges.
