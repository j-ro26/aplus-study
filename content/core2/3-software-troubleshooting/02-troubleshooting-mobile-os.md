---
id: core2-3-02
title: Troubleshooting Mobile OS and Apps
objective: "3.2"
order: 2
---

Phone and tablet problems usually have quick fixes. Try the **least disruptive** fix first, and work up from there:

1. **Close and reopen** the app (force stop).
2. **Restart** the device.
3. **Update** the app and the OS.
4. **Clear the app's cache** (Android) or **offload/reinstall** the app (iPhone and Android).
5. **Reset settings** (e.g. network settings).
6. **Factory reset** — last resort; **back up first**, because it erases everything.

## How it works: what each step really does

| Step | What it clears | What you lose |
|---|---|---|
| **Force stop** | The app's running state | Unsaved work in that app |
| **Restart** | Everything in memory | Nothing |
| **Update** | Bugs fixed by the developer | Nothing (but needs storage and a connection) |
| **Clear cache** (Android) | Temporary files | Nothing important |
| **Clear storage/data** (Android) | The app's settings, saved data, and sign-in | **Its local data**, and you have to sign in again |
| **Offload** (iPhone) | The app itself | Nothing: **documents and data are kept** |
| **Delete and reinstall** | The app and its data | **Its local data** (unless it's backed up or in the cloud) |
| **Reset network settings** | Wi-Fi networks, passwords, Bluetooth pairings, VPN settings | Those settings only |
| **Factory reset** | **Everything** | Everything not backed up |

**Before deleting an app's data, ask:** is it saved anywhere else? A notes app or a two-factor authenticator might keep data **only** on the phone. Losing authenticator codes can lock someone out of their accounts.

**Ask useful questions:** Did it start after an **update**? Is it **one app** or **every app**? Is it on **Wi-Fi**, mobile data, or both? Does it happen to **coworkers** with the same app? If everyone has it, the problem is probably the app's service, not the phone.

## App problems

| Symptom | What to try |
|---|---|
| **App fails to launch** | Force stop and reopen; restart the device; update the app; clear its cache/data (Android); reinstall it |
| **App fails to close / crashes** | Force stop it; update the app and OS; clear cache; reinstall. Check the app is compatible with this OS version. |
| **App fails to update** | Check **free storage space** and the **internet connection** (some updates wait for Wi-Fi); make sure the OS version is still supported; sign out and in to the app store |
| **App fails to install** | Not enough **storage**; app not **compatible** with the device or OS; app-store or account restrictions (e.g. MDM blocks it) |
| **Slow to respond** | Close background apps; restart; free up storage; update the OS; check for a misbehaving app |

**Force stopping:** on Android, **Settings → Apps → (the app) → Force stop**. On an iPhone, open the app switcher and **swipe the app up**.

**Crashes after an update?** The new version might have a bug. Check the store's reviews: if many people report the same thing, wait for the next update. Meanwhile, look for a **web version** of the service.

**Company phone and the app won't install?** The company's **MDM** may only allow approved apps. That's not something to work around. Ask the person who manages the devices.

> **On the job:** A sales rep's expense app crashes the moment it opens. Restarting doesn't help. Before you delete it, you check: the receipts are stored in the company's cloud, so reinstalling is safe. On Android, you try **Clear cache** first, then **Clear storage**. The app opens and asks the rep to sign in again. Problem solved, nothing lost.

## OS fails to update

- **Not enough storage space** (the most common cause) — free some up.
- No Wi-Fi or a weak connection; battery too low (connect the charger).
- The device is **too old** — the manufacturer no longer supports new versions.

**Updates need extra space** while they install, often several gigabytes more than the update's size. **Freeing space:** look in **Settings → Storage** (Android) or **Settings → General → iPhone Storage**. Big videos and old downloads are the usual culprits, and **offloading unused apps** frees space without losing their data.

**Company devices** might also have updates **delayed** on purpose by MDM while IT tests them.

## Battery life issues

- Check the **battery usage** screen in Settings to find the app using the most power.
- Lower **screen brightness**, shorten the screen timeout, limit **background activity** and location use.
- Weak signal makes the phone use more power searching for a network.
- Check **battery health**; batteries wear out over time. Replace an old or **swollen** battery (stop using a swollen one immediately).

| Pattern | Likely cause |
|---|---|
| Suddenly worse, after an app or update | **One app** working in the background |
| Gradually worse over a year or two | **Battery wear** |
| Worse in one building | **Weak signal** |
| A day or two after a major OS update | The phone may still be **indexing** and optimizing. Give it a couple of days. |

**A swollen battery is dangerous.** Signs: the screen lifts, the case bulges, or the phone rocks on a table. **Don't charge it, press on it, or puncture it.** Power it off and get the battery replaced by a qualified repair shop.

**Phone gets very hot while charging?** Remove a thick case, stop heavy use while charging, and try the original charger and cable.

## Random reboots

- **Overheating** (heavy use, hot car, direct sun).
- A **faulty app** — try **safe mode** (Android) to see if a downloaded app is the cause.
- A **failing battery**, or a damaged device. Update the OS; factory reset if it continues.

**How Android safe mode helps:** it starts the phone **without the apps you downloaded**. If the reboots stop in safe mode, one of those apps is responsible. Remove recent apps one at a time. (The way to enter safe mode varies by model. Usually you press and hold **Power off** on the screen.)

**Reboots only when the battery is low,** or when you open the camera? A worn battery can't deliver enough power for a sudden demand, so the phone shuts off. That points to the **battery**, not the software.

## Connectivity issues

| Connection | What to try |
|---|---|
| **Wi-Fi** | Turn Wi-Fi off and on; toggle **airplane mode**; **forget the network** and reconnect; check the password; restart the router; **reset network settings** |
| **Bluetooth** | Turn Bluetooth off and on; make sure the other device is in **pairing mode** and in range; **unpair (forget) and pair again**; check it's not connected to another device |
| **NFC** (near-field communication, e.g. tap-to-pay) | Make sure **NFC is turned on**; hold the phone **very close** (a few centimeters); unlock the phone; a thick or metal **case** can block it; check the payment app is set as default |

**Is it the phone or the network?** Try **another device** on the same Wi-Fi, and try the phone on **another network**. If only this phone fails on only this network, forget and rejoin it. If every device fails, look at the router.

**Connected to Wi-Fi, but nothing loads?** You might be on a hotel or café network that wants you to accept terms first. Open a browser to see the **sign-in page**. Also check whether a **VPN** app is on.

**Company Wi-Fi rejects the phone?** Some networks allow only known devices. Phones can use a **private (random) Wi-Fi address**, which might not match the list. Turn it off for that network only, if your company asks you to.

**Reset network settings removes all saved Wi-Fi passwords and Bluetooth pairings.** Warn the user before you do it.

> **On the job:** A user's earbuds connect to their phone but play no sound. Bluetooth shows them as connected. Check the **audio output**: sound is still going to a car's speakers that the phone remembers. If that's fine, forget the earbuds on the phone, put them back in **pairing mode** (see their manual), and pair again.

## Screen does not autorotate

- **Rotation lock** (portrait orientation lock) is on — turn it off in quick settings / Control Center.
- The **app doesn't support** rotation (many home screens and some apps stay in portrait).
- Restart the device; if it still fails, the **motion sensor** (accelerometer/gyroscope) may be faulty.

**Test it in an app that always rotates**, such as a video in full screen or the calculator on some phones. That shows whether the problem is the setting, the app, or the sensor.

## Exam tips and traps

- **Least disruptive first.** Factory reset is never the first answer.
- **Back up before** a factory reset.
- **Update fails** → storage first, then connection, battery, and device support.
- **App won't install on a company phone** → MDM restriction or incompatibility.
- **Battery drains suddenly** → check battery usage per app. **Gradually** → battery wear.
- **Swollen battery** → stop using it.
- **Random reboots on Android** → safe mode to test downloaded apps.
- **NFC payment fails** → NFC on, phone unlocked, very close, no thick case.
- **No autorotate** → rotation lock.
- **Wi-Fi password changed** → forget the network and reconnect.

## Key takeaways
- Work from least to most disruptive: force stop → restart → update → clear cache/reinstall → reset settings → factory reset (after backup).
- Know what each step erases; clearing app data or reinstalling can lose local data.
- Update failures: check storage, connection, battery, and device support.
- Battery drain: check battery usage per app, brightness, background activity, battery health.
- Connectivity: toggle, airplane mode, forget and reconnect, reset network settings. NFC needs to be on and very close.
- No autorotate: check rotation lock first.
