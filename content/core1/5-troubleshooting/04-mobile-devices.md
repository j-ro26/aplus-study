---
id: core1-5-04
title: Troubleshooting Mobile Devices
objective: "5.4"
order: 4
---

Phones, tablets, and laptops get carried, dropped, sat on, and charged every day, so their problems are often physical — batteries, screens, and ports. They also hold people's photos, messages, and banking apps, so protecting the **data** matters as much as fixing the device. Some symptoms are safety hazards, so learn those first.

## A good order to work in

For most problems that **aren't** a safety hazard, go from quick and harmless to slow and drastic:
1. **Ask what changed:** a drop, water, a new app, an update, a new charger?
2. **Restart** the device.
3. **Check settings** and storage space.
4. **Update** the operating system and apps.
5. **Remove** a recently installed app, case, or screen protector.
6. **Back up**, then **factory reset** — only if nothing else worked, because it **erases everything**.
7. **Repair** the hardware.

**Back up early.** If a screen is cracked but still works, back up now. Without touch, you may not be able to unlock the phone later.

## Battery and charging

### Swollen battery

Phones and laptops use **lithium-ion** batteries. When one is damaged or worn out, gas can build up inside and make it **swell**. Signs: the back or screen **lifts**, the case **bulges**, a laptop **rocks** on a flat table, or a trackpad gets hard to click.

**This is a fire hazard:**
1. **Stop using it and stop charging it.** Turn it off and unplug it.
2. **Don't** press, bend, puncture, or try to flatten it.
3. Keep it away from things that burn, and contact the **manufacturer** or a qualified repair shop.
4. **Never put it in the trash or a normal recycling bin.** Take it to a battery recycling or hazardous waste collection point, and tell them it's damaged.

> **On the job:** A user asks for a new trackpad because theirs "won't click anymore." The bottom of the laptop is slightly curved. The trackpad isn't broken: a swollen battery is pushing up from underneath. Shut the laptop down, don't charge it, and arrange a safe battery replacement.

### Poor battery health

Every battery wears out with age and **charge cycles** (one cycle = using 100% of the battery's capacity, even if spread over several days). For example, Apple says iPhone 14 and earlier batteries are designed to keep about **80%** of their capacity after **500** cycles, and iPhone 15 batteries after **1,000**.

**Symptoms:** it needs charging more often, or shuts off while still showing some charge. Some phones also **slow themselves down** to avoid sudden shutdowns.

**What to do:**
- Check **battery health** in the phone's settings. On Windows laptops, run `powercfg /batteryreport` and compare the **full charge capacity** with the **design capacity**.
- Check **battery use by app**. One misbehaving app can drain a perfectly healthy battery.
- If the battery is badly worn, **replace it**.

### Improper charging

Test in this order, because it goes from free to expensive:
1. Try a different **outlet**.
2. Try a **known-good cable**. Cables fail more often than phones.
3. Try a **known-good charger** with enough power. A small phone charger may charge a laptop very slowly or not at all.
4. Look inside the **port** with a light. Packed **pocket lint** stops the plug from going in fully. With the device off, remove it gently using a **non-metal** tool, following the manufacturer's advice.
5. Still not charging? Suspect a **damaged port** or battery. If **wireless charging** works but the cable doesn't, the port is the problem.

### Overheating

Normal causes: charging while gaming, navigating in a hot car, a thick case, or direct sun. Apple, for example, designs iPhones for surroundings of **0–35 °C (32–95 °F)**. A phone that's too hot may dim its screen, slow down, stop charging, or show a temperature warning.

**Fix:** take it out of the sun, unplug it, remove the case, close heavy apps, and let it cool **slowly**. **Never put it in a freezer or fridge:** sudden cold can cause moisture to form inside.

If it gets hot while **doing nothing**, look for an app running in the background, **malware**, or a failing battery.

## Screens and touch

A phone's front has layers: protective **glass**, the **digitizer** that senses touch, and the **display** that makes the picture. Work out which layer failed:

| Picture | Touch | Likely problem |
|---|---|---|
| Good | Doesn't work in places, or at all | **Digitizer** |
| Black, or lines and blotches | Works (it still buzzes or makes sounds) | **Display** |
| Good, glass cracked | Works | **Glass** only, for now |

On most phones these layers are **fused together**, so they're replaced as **one assembly**.

### Broken screen

Back up first, cover the crack with clear tape to protect fingers, then have the screen assembly replaced.

### Digitizer issues

Damage makes parts of the screen unresponsive or causes **ghost touches** — taps nobody made. Before replacing anything: **clean and dry** the screen, remove the **screen protector**, take off gloves, unplug the **charger** (a poor-quality one can disturb touch), and restart.

### Cursor drift and touch calibration

**Touches land in the wrong place**, or a laptop's pointer moves by itself.
- **Touch screen:** clean it, remove the protector, restart, and update. If the device offers **calibration**, run it. Windows has one called **Calibrate the screen for pen or touch input**.
- **Laptop pointer:** clean the trackpad, update its driver, and unplug any mouse. On laptops with a small **pointing stick** in the keyboard, let go of it for a few seconds so it can re-center.

### Stylus doesn't work

Simple rubber-tipped styluses act like a finger. **Active** styluses contain electronics and work only with certain devices.
1. Is the **battery** charged?
2. Is it **paired**? Turn Bluetooth off and on, forget the stylus, and pair it again.
3. Is it **compatible** with this exact model? This is the usual answer when a **brand-new** stylus never worked.
4. Is the **tip** worn or loose? Does it work without the screen protector?

> **On the job:** A user bought an active stylus made for a different brand of tablet. It's charged, and the tablet's touch works with a finger. It isn't broken, just not compatible. Check the tablet maker's list of supported pens.

## Damage and ports

### Liquid damage

1. **Power it off immediately** and **unplug it**. Electricity plus liquid causes **short circuits** and corrosion.
2. **Don't charge it**, even if it seems fine.
3. Wipe it, remove the case, and let liquid drain out with the port facing **down**.
4. Let it dry in a place with **moving air**. Apple says a wet connector can take up to **24 hours** to dry.
5. If the whole device was soaked, have it opened and checked by a repair shop.

**Don't use rice, a hair dryer, or compressed air.** Apple specifically warns that rice can leave small particles inside, and heat or air pressure can make things worse.

Many devices have **liquid contact indicators**, small stickers that change color when wet. Repair shops check them, and the standard warranty often doesn't cover liquid damage. **"Water resistant" isn't "waterproof,"** and the protection weakens with age.

### Physically damaged ports

**Symptoms:** the plug is loose, it charges only at a certain angle, or pins look bent. Never force a connector. First rule out the **cable** and **lint**, then send it for **port repair**. Wireless charging can keep the device usable until then.

## Connectivity, apps, and performance

### Poor or no connectivity

1. Is **airplane mode** on? Is Wi-Fi, Bluetooth, or mobile data switched off?
2. **Where** does it fail? Only at home suggests that network. Everywhere suggests the device or carrier.
3. **Wi-Fi:** do other devices work? **Forget** the network and join again with the correct password.
4. **Cellular:** check signal bars, data limits, and whether the **SIM or eSIM** is active. Try toggling airplane mode.
5. **Bluetooth:** is the accessory charged, close, and not still connected to another device?
6. Later step: **reset network settings**. Warn the user first that this **erases saved Wi-Fi passwords** and Bluetooth pairings, but not their photos or apps.

### Unable to install new applications

| Clue | Cause |
|---|---|
| "Not enough storage" | Free up space: large videos, unused apps |
| "Not compatible with your device" | The OS is too old, or the model isn't supported. Update the OS. |
| "Blocked by your organization" | **MDM** (mobile device management) rules on a work phone. Contact the IT administrator. |
| Download never starts | No internet, a wrong date, or a sign-in or payment problem with the app store |

### Degraded performance

Check in this order: **storage** almost full, too long since a **restart**, pending **updates**, one badly behaved **app**, **heat**, and **battery health**. A phone that's several years old may simply struggle with newer software.

### Malware

**Signs:** pop-up ads outside the browser, apps you didn't install, unusually high **data use**, fast battery drain, and heat.

**What to do:**
1. **Disconnect** from Wi-Fi and mobile data.
2. Remove **unknown or recent apps**. On Android, restart in **safe mode**, which runs only the preinstalled apps. If the problem disappears there, an app you installed is the cause, and you can uninstall it from safe mode.
3. **Scan.** Android's built-in **Google Play Protect** checks apps and can remove harmful ones.
4. **Update** the OS, and change important passwords **from a different, clean device**.
5. If it keeps coming back, back up personal files and **factory reset**.

**Prevention:** install apps only from the **official store**, and don't **sideload** (install from elsewhere) or **jailbreak/root** the device, because that removes built-in protections.

> **On the job:** After installing a free flashlight app from a website, a user's phone shows ads on the home screen. In safe mode the ads stop, which proves a downloaded app is responsible. Uninstall it, run a Play Protect scan, and explain why to use only the official store.

## Exam tips and traps

- **Bulging case or lifting screen** → swollen battery: stop using and charging it. Never puncture it or put it in the trash.
- **Wet device** → power off, don't charge. **Rice is a wrong answer.**
- **Won't charge** → cable and charger first, then port debris, then repair.
- **Perfect picture, no touch** → digitizer. **Black screen that still makes sounds** → display.
- **New stylus never worked** → compatibility. **It used to work** → battery or pairing.
- **"Blocked by organization"** → MDM, not storage.
- **Factory reset** is a **last resort**, and only **after a backup**.
- **Reset network settings** erases saved Wi-Fi passwords; it doesn't erase personal data.

## Key takeaways
- Work from harmless to drastic: restart, settings, updates, remove apps, then back up and reset. Back up early.
- Swollen battery = fire hazard: stop, don't puncture, replace, and recycle properly.
- Liquid damage = power off, don't charge, dry with airflow. No rice, no heat.
- Charging problems → known-good cable and charger, then lint in the port.
- Digitizer = the touch layer. Clean it, remove the protector, and restart before replacing parts.
- Can't install apps → storage, OS version, or MDM. Pop-ups and unknown apps → malware; Android's safe mode helps find the cause.
