---
id: core1-5-04
title: Troubleshooting Mobile Devices
objective: "5.4"
order: 4
---

Mobile devices get carried, dropped, soaked, and charged every day, so most of their problems are **physical**: batteries, screens, and ports. Exam questions about them test three things: recognizing the **safety hazards** (a swollen battery, liquid), telling apart parts that produce similar symptoms (the touch layer vs. the display, the cable vs. the port), and knowing that drastic steps like a **factory reset** come **last**, after a backup.

## What this lesson covers

These are the symptoms CompTIA lists for this objective. By the end of this lesson you should be able to explain what causes each one:

- **Poor battery health**, **swollen battery**, **improper charging**, and **overheating**
- **Broken screen**, **digitizer issues**, **cursor drift/touch calibration**, and **stylus does not work**
- **Liquid damage** and **physically damaged ports**
- **Poor/no connectivity**
- **Unable to install new applications**, **degraded performance**, and **malware**

## Why mobile devices fail the way they do

A phone packs a battery, a touch screen, radios, and a charging port into a sealed case that lives in a pocket. That explains most of its problems:

- **Lithium-ion batteries** wear out with use and can be dangerous when damaged.
- **The screen is also the main input**, so screen damage often means the device can't be used at all.
- **The charging port is open to the world**, so it collects lint and wears from daily plugging.
- **Everything is sealed and compact**, so heat has few ways to escape, and liquid that gets in is hard to get out.

And because these devices hold people's photos, messages, and accounts, **protecting the data** matters as much as fixing the hardware. A cracked screen that still works is the moment to back up: once touch stops working, the user may not be able to unlock the phone at all.

## Battery problems

### Swollen battery

When a **lithium-ion** battery is damaged or worn out, chemical reactions inside can produce **gas**, and the battery **swells**. You see it as a **bulging case**, a **screen or back that lifts**, a laptop that **rocks** on a flat table, or a trackpad that's suddenly hard to click (the battery is pushing up from underneath).

A swollen battery is a **fire hazard**, so the exam's answers follow from that:

- **Stop using it and stop charging it.** Power the device off and unplug it.
- **Never press, bend, or puncture it.** Damaging the cells can start a fire.
- **Have it replaced** by the manufacturer or a qualified repair shop.
- **Dispose of it properly** at a battery recycling or hazardous waste collection point, never in the trash or a regular recycling bin.

### Poor battery health

Every battery loses capacity with age and **charge cycles**. One cycle means using 100% of the battery's capacity, even if it's spread over several days. For example, Apple says iPhone 14 and earlier batteries are designed to keep about **80%** of their original capacity after **500** cycles, and iPhone 15 batteries after **1,000**.

A worn battery needs charging more often, or shuts down while still showing some charge, because it can't deliver enough power when the phone suddenly needs more. Some phones **slow themselves down** to prevent those shutdowns. Phones show **battery health** in their settings; on a Windows laptop, **`powercfg /batteryreport`** compares the **full charge capacity** today with the **design capacity** when new.

Fast draining isn't always the battery's fault: one misbehaving **app** can drain a healthy battery, and **battery use by app** in settings shows it.

### Improper charging

Charging needs a working outlet, charger, cable, port, and battery, and the common failures are the cheap parts. **Cables** fail far more often than phones. A charger that's **too weak** (a small phone charger on a laptop, for instance) may charge very slowly or not at all. And a port packed with **pocket lint** stops the plug from going in fully, so it connects only at an angle or not at all. (It's removed with the device off, using a **non-metal** tool.)

So the logical order is to try a **known-good cable and charger**, then look in the **port**. A useful clue: if **wireless charging works** but a cable doesn't, the battery is fine and the **port** is the problem.

### Overheating

Phones heat up when they work hard (gaming, navigation) or charge, and a sealed case gives that heat nowhere to go, especially in a **hot car**, **direct sun**, or a thick case. Apple, for example, designs iPhones for surroundings of **0–35 °C (32–95 °F)**. When too hot, a phone protects itself: it **dims the screen, slows down, stops charging**, or shows a temperature warning.

The fix is to **let it cool gradually**: out of the sun, unplugged, case off. **Never put it in a freezer or fridge**, because the sudden cold can make moisture condense inside. A phone that's hot while **doing nothing** points to something working in the background: a runaway app, **malware**, or a failing battery.

## Screen and touch problems

A phone's front is made of layers, and knowing what each does tells you which one failed:

- **Glass** protects everything.
- The **digitizer** is a transparent layer that **senses touch**.
- The **display** (LCD or OLED) makes the **picture**.

| Picture | Touch | Layer that failed |
|---|---|---|
| Fine | Dead in places, or everywhere | **Digitizer** |
| Black, or lines and blotches | Still works (the phone buzzes and makes sounds) | **Display** |
| Fine, but the glass is cracked | Works | **Glass**, for now |

On most phones these layers are **fused together**, so a repair replaces the **whole screen assembly**.

**Broken screen:** besides the repair, a cracked screen cuts fingers and lets moisture in. The right steps are to **back up while it still works**, cover the crack (clear tape), and replace the assembly.

**Digitizer issues** show up as areas that don't respond, or **ghost touches**: taps nobody made. The digitizer senses touch electrically, so anything that disturbs that sensing causes problems: **water or dirt**, a thick or bubbled **screen protector**, gloves, or electrical noise from a **poor-quality charger**. That's why cleaning, removing the protector, unplugging the charger, and restarting come before replacing the screen.

**Cursor drift/touch calibration:** touches **land in the wrong place**, or a laptop's pointer **moves by itself**. On a touch screen, the device's idea of where the screen is has drifted: the cures are cleaning, updating, and running **calibration** (Windows has **Calibrate the screen for pen or touch input**). On a laptop, the trackpad may be dirty or need a driver update. Laptops with a small **pointing stick** in the keyboard re-center it when you let go of it for a few seconds.

**Stylus does not work:** simple rubber-tipped styluses just act like a finger. **Active styluses** contain electronics, need **power** (a battery or charge), often **Bluetooth pairing**, and work **only with devices they're designed for**. That gives a neat rule:
- A **brand-new** stylus that has **never** worked → probably **not compatible** with that model.
- One that **used to work** → its **battery**, **pairing**, or a worn **tip**.

## Liquid damage and physically damaged ports

**Liquid damage:** liquid conducts electricity, so with power on it causes **short circuits**, and over time it **corrodes** the metal contacts. The right response follows from that:

- **Power off immediately** and **don't charge it**, even if it seems to work.
- Let it **dry with moving air**, ports facing down. Apple notes a wet connector can take up to **24 hours** to dry.
- **Don't use rice, a hair dryer, or compressed air.** Apple specifically warns that rice can leave particles inside, and heat or air pressure can push liquid further in or cause damage.

Many devices have **liquid contact indicators**: small stickers that change color when they get wet. Repair shops check them, and standard warranties often don't cover liquid damage. **"Water resistant" isn't "waterproof,"** and the seals weaken with age.

**Physically damaged ports** cause a **loose plug**, charging only at a certain **angle**, or visibly bent pins. Because a bad cable or lint can look exactly the same, those are ruled out first. A damaged port needs repair; wireless charging, if the device has it, keeps it usable meanwhile.

## Poor/no connectivity

A device connects through several radios (**Wi-Fi**, **cellular**, **Bluetooth**), each with its own on/off switch, and each failure has a different scope:

- **Nothing connects at all** → probably a setting: **airplane mode** is on, or the radio is switched off.
- **One place fails** (only at home, only at work) → that **network**: other devices fail there too. For Wi-Fi, a changed password is common; **forgetting** the network and rejoining fixes a stale saved password.
- **Fails everywhere** → the **device or carrier**: for cellular, the **SIM or eSIM** may not be active, or the data plan may be used up.
- **Bluetooth** accessories need to be charged, close by, and **not still connected to another device**.

**Reset network settings** is a later step. Warn the user first: it **erases saved Wi-Fi passwords and Bluetooth pairings**, though not photos or apps.

## Unable to install new applications, degraded performance, and malware

**Unable to install new applications** — the error message usually names the cause:

| Message or clue | Cause |
|---|---|
| "Not enough storage" | The device is full |
| "Not compatible with your device" | The OS is too old, or the model isn't supported |
| "Blocked by your organization" | **MDM** (mobile device management) rules on a work device; the IT administrator decides |
| The download never starts | No internet connection, a wrong date and time, or an app store account problem |

**Degraded performance** has a short list of causes: **storage nearly full** (the system needs free space to work), a long time since a **restart**, missing **updates**, one badly behaved **app**, **heat** (the phone slows itself down), and **poor battery health** (same reason). An older phone may also simply struggle with newer software.

**Malware** on a phone shows up as **pop-up ads outside the browser**, apps the user didn't install, unusually high **data use**, fast battery drain, and heat. It usually arrives through apps installed from outside the official store (**sideloading**) or on **jailbroken/rooted** devices, which have had their built-in protections removed.

Dealing with it means cutting it off (disconnecting from networks), finding the app responsible, and removing it. **Android's safe mode** helps: it runs only the preinstalled apps, so if the problem disappears in safe mode, an app the user installed is to blame. **Google Play Protect** scans for and removes harmful apps. Passwords should be changed **from a different, clean device**. If the infection keeps coming back, the final step is to back up personal files and **factory reset**.

> **Example:** After installing a "free flashlight" app from a website, a user's phone shows ads on its home screen. In safe mode the ads stop, which proves a downloaded app is responsible. Uninstalling it and running a Play Protect scan fixes it.

## How the exam asks about this

- **"What should the technician do first?"** Safety first: a **swollen battery** (stop using and charging it) or a **wet device** (power off, don't charge). Otherwise, the quick, harmless steps come before drastic ones: restart, settings, updates, removing an app, and only then **back up and factory reset**.
- **"What is the most likely cause?"** Watch for clue words: *bulging* or *trackpad won't click* (swollen battery), *works with wireless charging* (port), *picture fine but no touch* (digitizer), *black screen but still makes sounds* (display), *new stylus never worked* (compatibility), *blocked by your organization* (MDM), *ads on the home screen* (malware).

**Common mix-ups:**
- **Rice** is a wrong answer for liquid damage.
- **Freezing** an overheated phone is a wrong answer.
- **Reset network settings** erases Wi-Fi passwords and pairings, not personal data. A **factory reset** erases everything.
- **Fast battery drain** can be an app, not a worn battery.
- A swollen battery goes to **battery recycling**, never the trash.

## Key takeaways
- Mobile problems are mostly physical: batteries, screens, and ports. Back up early, especially if the screen is cracked.
- Swollen battery = gas inside a damaged lithium-ion battery = fire hazard. Stop, don't puncture, replace, recycle properly.
- Liquid = short circuits and corrosion. Power off, don't charge, dry with airflow; no rice or heat.
- Charging problems: cables and chargers fail most; lint blocks ports; wireless charging working points to the port.
- Digitizer = the touch layer; display = the picture. A new active stylus that never worked is probably incompatible.
- Can't install apps → storage, OS version, or MDM. Slow → storage, updates, apps, heat, battery. Pop-ups and unknown apps → malware; Android's safe mode finds the cause. Factory reset is last, after a backup.
