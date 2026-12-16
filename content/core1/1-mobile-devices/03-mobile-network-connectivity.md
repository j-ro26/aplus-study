---
id: core1-1-03
title: Mobile Network Connectivity
objective: "1.3"
order: 3
---

Phones and tablets switch between cellular, Wi-Fi, and Bluetooth all day. Exam questions on this part of objective 1.3 describe a user's situation ("no data on the drive home," "the headset won't pair," "the map can't find me") and ask which setting or step is involved. Knowing **how each connection works** tells you which switch controls it and what can block it. (The second half of the objective, mobile device management and synchronization, is the next lesson.)

## What this lesson covers

These are the items CompTIA lists for this part of the objective:

- **Wireless/cellular data network (enable/disable):** **3G/4G/5G**, **hotspot**, **Wi-Fi**, and **Subscriber Identity Module (SIM)/eSIM**
- **Bluetooth:** **enable Bluetooth**, **enable pairing**, **find a device for pairing**, **enter the appropriate personal identification number (PIN) code**, and **test connectivity**
- **Location services:** **global positioning system (GPS) services** and **cellular location services**

## Cellular data

### How it works

A **cellular** network is a grid of carrier **towers**, each covering an area called a **cell**. Your phone talks to the nearest tower and is **handed off** to the next tower as you move, without dropping the call or download. The carrier connects those towers to the internet.

Each new **generation** ("G") brought faster speeds and new uses:

| Generation | What to know |
|---|---|
| **3G** | Old and slow. In the US, carriers **shut down their 3G networks by the end of 2022**. 3G-only phones (and devices like old alarm systems or car modems) no longer connect there. |
| **4G (LTE)** | The widespread standard for years — fast enough for video and most apps. Still the backup when 5G isn't available. |
| **5G** | The newest generation: faster speeds and **lower latency** (less delay). Speed depends a lot on which kind of 5G signal the phone gets (see below). |

### Not all 5G is the same

5G uses different radio **frequency bands**, which trade speed for range:

| Band | Range | Speed |
|---|---|---|
| **Low-band** | Very long — covers large rural areas and goes through walls well | Only a bit faster than 4G |
| **Mid-band** (including **C-band**) | Medium — a balance | Much faster; the "sweet spot" most carriers rely on |
| **mmWave** (millimeter wave, high-band) | **Very short** — about a city block — and blocked by walls, windows, even trees | **Fastest** |

That's why a phone might show "5G" but feel no faster than 4G: it's probably on low-band 5G. mmWave mostly appears in dense places like stadiums and downtown areas.

### Enabling and disabling cellular data

- **Cellular (mobile) data** can be turned off in settings — to save data or battery, or to avoid charges when **roaming** (using another carrier's network, often abroad).
- Phones can also **block cellular data for individual apps** (e.g. a video app that should only download on Wi-Fi).
- **Airplane mode** turns off **all** radios: cellular, Wi-Fi, and Bluetooth. Wi-Fi and Bluetooth can usually be turned back on while airplane mode stays on (handy on flights with Wi-Fi).

So when a phone works on Wi-Fi but has **no data away from Wi-Fi**, the possible blocks are: **cellular data** switched off, the app **not allowed** to use cellular data, a **data cap** reached (the carrier slows or cuts data), or simply **no signal**.

## Wi-Fi and hotspot

- Phones **prefer Wi-Fi** when a known network is available: it's often faster and doesn't use the cellular data plan.
- Many phones support **Wi-Fi calling**, which sends calls over Wi-Fi in buildings with poor cell signal.
- A **hotspot** turns the phone into a Wi-Fi access point that shares its cellular connection with other devices. Set a **strong password** (WPA2 or WPA3), and remember that it uses cellular data and drains the battery.
- If a phone won't join a Wi-Fi network: check the password, **forget the network and rejoin**, turn Wi-Fi off and on, and make sure the network isn't a 5 GHz/6 GHz network an older phone doesn't support.

## SIM and eSIM

A **SIM** (subscriber identity module) holds the information that identifies the subscriber to the carrier: it links the phone to a **phone number and plan**.

| Type | How it works |
|---|---|
| **SIM card** | A small **physical card** in a tray (opened with a pin tool). Moving the card to another unlocked phone moves the service with it. Modern phones use the tiny **nano-SIM** size. |
| **eSIM** (embedded SIM) | A **chip built into the phone**. The carrier's profile is **downloaded**, often by scanning a **QR code** or through the carrier's app. A phone can store several eSIM profiles, which makes switching carriers or adding a second line (e.g. a work number) easy. Some newer phones, such as US iPhones since the iPhone 14, have **no physical SIM tray at all**. |

### SIM problems

| Symptom | What it means |
|---|---|
| **"No SIM" / "Invalid SIM"** | The phone can't read the card: often it's **not seated** properly (reseating fixes it). Trying the SIM in another phone shows whether the card or the phone is at fault. |
| **"SIM not provisioned"** | The card is fine, but the carrier hasn't **activated** the line |
| **eSIM missing after a reset** | Erasing a phone can remove its eSIM; the carrier must **reissue or transfer** the profile |
| **"SIM locked" / asks for a PUK** | A SIM can have its own **PIN**. After **three wrong PINs**, the SIM locks and needs a **PUK** (PIN unlock key) from the carrier. Too many wrong PUK attempts **permanently disables** the SIM, and the carrier must replace it. Never guess a PUK. |

**Carrier lock** is different: a phone sold by a carrier may be **locked** to that carrier's network until it's paid off. A SIM from another carrier won't work until the original carrier **unlocks** the phone.

## Bluetooth

### Pairing step by step

**Pairing** creates a trusted connection between two Bluetooth devices. After it, they reconnect automatically. CompTIA lists the steps in this order, and the order matters:

1. **Enable Bluetooth** on the phone or computer.
2. **Enable pairing** on the accessory: put it in **pairing mode** (often by holding a button until a light flashes) so it can be discovered.
3. **Find the device for pairing** in the phone's Bluetooth list and select it.
4. **Enter or confirm the PIN code.** Devices with screens (phones, cars, computers) usually show **the same 6-digit number on both screens** — confirm only if they match, which proves you're pairing with the right device. Simple accessories without a screen may use a default PIN such as **0000** or **1234** (check the manual).
5. **Test connectivity**: play audio, type a few keys, or make a test call.

### When Bluetooth won't connect

Each pairing step is also a place it can fail: Bluetooth may be **off**, or the accessory may be **dead**, **out of range** (about 10 m, less through walls), or **not in pairing mode**. A very common cause is that the accessory is **still connected to another device**, such as the user's laptop: most accessories connect to only one device at a time. When a saved pairing has gone wrong, **forgetting the device** and pairing again from scratch fixes most stubborn problems.

## Location services

Phones work out where they are in several ways and combine them:

| Method | How it works | Accuracy |
|---|---|---|
| **GPS** (global positioning system) | Receives timing signals from **satellites** and calculates position. Works anywhere with a view of the sky — even with **no cell service** — but poorly **indoors**. | **High**: within a few meters outdoors |
| **Cellular location services** | Estimates position from which **cell towers** are nearby and how strong their signals are | **Lower**: works indoors, but less precise |
| **Wi-Fi positioning** | Compares nearby Wi-Fi networks to a database of known locations | Good in cities and indoors |

Phones also use the cellular network to help GPS start faster (**assisted GPS**): it downloads satellite information over the data connection instead of waiting to receive it from the satellites.

### Privacy and permissions

Location is **sensitive personal data**. Users control:
- Whether **location services** are on at all.
- **Which apps** can use location, and **when** (always, only while using the app, or never).
- Whether an app gets the **precise** location or only an **approximate** one.

> **Example:** A delivery driver's map app can't find their location, but other apps can. Location services are on, so the problem is that **one app's permission**, probably set to "Never" or "Approximate."

## How the exam asks about this

- **"Which setting should be changed?"** Match the scope: *all radios off* (airplane mode), *only mobile data* (cellular data), *one app can't use data or location* (that app's permission).
- **"What should the technician do next?"** For Bluetooth, follow the pairing order: enable Bluetooth → enable pairing → find the device → enter the PIN → test connectivity. Matching numbers on both screens → confirm.
- **"What is the most likely cause?"** Watch for clue words: *works on Wi-Fi only* (cellular data off, an app restriction, or a data cap), *GPS works outdoors but not inside* (GPS needs a view of the sky), *asks for a PUK* (three wrong SIM PINs), *an old device stopped connecting* (3G shutdown), *shows 5G but isn't fast* (low-band 5G).

**Common mix-ups:**
- **Airplane mode** turns off **all** radios; turning off **cellular data** affects only mobile data.
- **GPS works without cell service** (it uses satellites) but poorly **indoors**. Cellular location needs towers but works indoors.
- **SIM** = physical card; **eSIM** = built-in chip with a downloaded profile. "Add a second line without a card" → eSIM.
- A **SIM lock** (wrong PINs → PUK) is different from a **carrier lock** (the phone only works on one carrier's network).
- **"No SIM"** → reseat the card. **"Not provisioned"** → the carrier must activate it. Never guess a PUK.

## Key takeaways
- Phones hand off between cell towers. 3G is shut down in the US; 4G LTE and 5G are current. 5G bands trade range (low-band) for speed (mmWave).
- No mobile data? Check cellular data, airplane mode, per-app data permissions, and data caps.
- SIM cards move service between phones; eSIMs are downloaded profiles. Three wrong SIM PINs → PUK from the carrier.
- Bluetooth pairing: enable → pairing mode → find → PIN/confirm → test. If stuck, forget the device and pair again.
- GPS (satellites) is precise outdoors; cellular and Wi-Fi location work indoors. Apps need location permission.
