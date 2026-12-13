---
id: core1-5-05
title: Troubleshooting Network Issues
objective: "5.5"
order: 5
---

"The internet is down" can mean dozens of different problems, from an unplugged cable to a fault at the provider. You can't fix it until you know **how big** the problem is and **where** it is. This lesson builds on the Networking lessons and shows how to narrow a network problem down step by step.

## Start with questions

| Question | What the answer tells you |
|---|---|
| **One device, or everyone?** | One → that device, its cable, or its account. Everyone → the router, switch, or provider. |
| **Wired, wireless, or both?** | Only wireless → the access point or interference. Both → something they share. |
| **One website or app, or everything?** | One → probably that service. Everything → your connection. |
| **Slow, on and off, or completely down?** | Each points to a different section below. |
| **When did it start, and what changed?** | A new router, a moved desk, or an update is often the cause. |

> **On the job:** One person says "the Wi-Fi is broken." Before touching the router, ask a coworker nearby. Theirs works, so the router and provider are fine. You've just ruled out half the network with one question.

## Testing step by step

These commands (covered fully in Core 2) are the main tools:

| Command | Use |
|---|---|
| `ipconfig` (Windows) | Shows the device's IP address, subnet mask, and default gateway |
| `ping` | Tests whether another device answers, and how long replies take |
| `tracert` (Windows) / `traceroute` | Shows each router on the way to a destination |
| `nslookup` | Tests DNS name lookups |

Work **outward** from the device. The first step that fails shows where the problem is:

1. **Physical:** is the cable in and the link light on, or Wi-Fi connected to the **right** network?
2. **Address:** run `ipconfig`. Is there a normal address, or **169.254.x.x**?
3. **Gateway:** ping the **default gateway** (the router). Failing means the problem is inside the building.
4. **Internet by number:** ping a public address such as `8.8.8.8`. Failing here but not in step 3 points to the router or provider.
5. **Internet by name:** open or ping a website **name**. Failing only here means **DNS**.

| Gateway | 8.8.8.8 | Name | Problem is probably |
|---|---|---|---|
| ✗ | ✗ | ✗ | Device, cable, Wi-Fi, or local network |
| ✓ | ✗ | ✗ | Router, modem, or provider |
| ✓ | ✓ | ✗ | **DNS** |
| ✓ | ✓ | ✓ | The network is fine; check the app or website |

**Careful:** some devices and firewalls ignore ping on purpose. One unanswered ping isn't proof that something is down.

## Connectivity problems

### Limited connectivity

The device is connected to the local network but **can't reach the internet**. Windows may show "No internet."

- **169.254.x.x address (APIPA)** → the device never got an address from **DHCP**. Check the cable or Wi-Fi, then run `ipconfig /release` and `ipconfig /renew`. If **many** devices have this, the DHCP server (often the router) is down, or it has run out of addresses.
- **Normal address, no internet** → check the **default gateway** and DNS settings, then the router and modem.
- **Public Wi-Fi** → you may need to accept terms on a **sign-in page** first. Open a browser.

### Intermittent wireless connectivity

**Intermittent** means it comes and goes.

| Clue | Likely cause | Fix |
|---|---|---|
| Only in certain rooms | **Weak signal**: distance, walls, metal | Move or add access points |
| Only at certain times | **Interference**, or too many users | Change the channel or band |
| When walking around | Device clings to a distant access point | Reconnect; improve access point placement |
| One laptop only | Its Wi-Fi **driver** or power-saving setting | Update the driver |

Use a **Wi-Fi analyzer** to check signal strength and overlapping channels.

### Intermittent internet connectivity

Everyone's **internet** drops, but local things such as the file server and printer **keep working**. So the trouble is at the **router, modem/ONT, or provider**.

1. Look at the **modem's lights** during a drop. If the online light goes out, it's the line or the provider.
2. Check for a **loose cable**, especially a coaxial one.
3. Is the router **overheating** in a closed cupboard? Does it need a firmware update?
4. Write down the **times** of each drop. A clear record helps the provider find the fault.

### Authentication failures

The device can see the network, but it's **refused**.

- **One user** → mistyped, changed, or **expired password**; locked or disabled account.
- **One device** → an **old saved password** (forget the network and rejoin), or a wrong **clock**, which makes security certificates look invalid.
- **Everyone at once** → the **authentication server** (such as RADIUS) is down or its certificate has expired.
- **Old device, new router** → it may not support the router's security type, such as **WPA3**.

> **On the job:** A user changed their Windows password this morning, and now their phone can't join the company Wi-Fi. Company Wi-Fi uses the same account, and the phone is still sending the **old** password. Forget the network on the phone and sign in again.

## Performance problems

### Slow network speeds

First compare a **speed test** with the plan the customer **pays for**. Then test again with a **cable straight into the router**:
- Wired is fast, Wi-Fi is slow → a **wireless** problem: signal, band, or channel.
- Both are slow → something is **using up the bandwidth** (backups, updates, streaming), or it's the provider.

**A useful clue: stuck at about 100 Mbps.** Gigabit Ethernet needs **all four wire pairs** in the cable, but 100 Mbps needs only **two**. One damaged wire can make a gigabit connection **drop to 100 Mbps** while still "working." Check the **link speed** in the network adapter's details. If it says 100 Mbps on gigabit equipment, replace the cable first. (Some older devices and ports only support 100 Mbps.)

**Bits vs. bytes:** internet speeds are in **megabits** (Mb), but downloads often show **megabytes** (MB). 8 bits = 1 byte, so a 100 Mbps line downloads at about **12.5 MB per second**. That isn't a fault.

> **On the job:** One PC downloads at 94 Mbps while its neighbors get 900. Its link speed shows 100 Mbps. A chair has been rolling over its network cable and damaged a wire. A new cable brings the full speed back.

### High latency

**Latency** is the **delay** before data arrives, measured in milliseconds (ms). You can have plenty of speed and still have high latency, like a wide road that's very long.

**Causes:** a distant server, satellite internet, weak Wi-Fi, or a **full connection**. When someone uploads a huge file, other people's data has to wait in line, and everything feels slow.

**Check:** `ping` the gateway. High there means the trouble is **local** (often Wi-Fi). If the gateway is quick, `tracert` can show where the delay **begins**. One slow hop in the middle isn't a problem if later hops are quick, because routers often give low priority to answering these tests.

### Jitter

**Jitter** is **variation** in latency. Compare two connections:

- **Steady:** 40, 41, 40, 42 ms → low jitter. Calls sound fine.
- **Uneven:** 20, 180, 35, 300 ms → high jitter. Calls sound choppy, even though some replies are faster.

Web pages and downloads hide jitter. Live voice and video can't.

### Poor VoIP quality

**VoIP** (Voice over IP) means phone calls over a network. Voice doesn't need much speed — it needs a **steady, quick** stream. Common targets for good calls are:

| Measurement | Aim for |
|---|---|
| **Latency**, one way | Under about **150 ms** |
| **Jitter** | Under about **30 ms** |
| **Packet loss** (data that never arrives) | Under about **1%** |

| What people hear | Likely cause |
|---|---|
| Choppy or robotic voices, missing words | **Jitter** or **packet loss** |
| People talk over each other | **High latency** |
| Bad only during big uploads or backups | **Congestion** |

**Fixes:** use a **wired** connection, turn on **QoS** (quality of service) so voice goes ahead of other traffic, schedule backups for night, and put phones on their own **VLAN**. QoS **shares the line better**, but it doesn't make it bigger or repair a bad cable.

### External interference

Something else is using or disturbing the same radio frequencies. On **2.4 GHz** the usual suspects are **microwave ovens**, some cordless phones and baby monitors, **Bluetooth**, and neighbors' Wi-Fi.

**Fix:** move devices to **5 or 6 GHz**, choose a less crowded channel (1, 6, or 11 on 2.4 GHz), or move the access point.

**Cables suffer too.** Copper network cable next to motors, elevators, or fluorescent lights can pick up **EMI** (electromagnetic interference). Reroute it, or use shielded cable or fiber.

## Port flapping

**Port flapping** means a switch port **repeatedly goes up and down**. Users see their connection drop and return over and over.

**Common causes:** a **damaged or poor-quality cable** or loose connector, a failing **network card**, a faulty fiber module, or **speed/duplex settings that don't match** on the two ends. (**Duplex** is whether a device can send and receive at the same time.)

**Find the cause by swapping one thing at a time:**
1. Check the **switch's log** for the port number and times.
2. Replace the **cable** with a known-good one.
3. Move the device to a **different switch port**. If the trouble **stays at the old port**, the port is bad. If it **follows the device**, the device or its network card is bad.
4. Set both ends to **automatic** speed and duplex.

Some managed switches **shut down** a flapping port to protect the network, so a port that's completely dead may need to be **turned back on** by an administrator after the cause is fixed.

> **On the job:** A camera goes offline every few minutes, and the switch log shows its port going up and down. A new cable doesn't help, and on another port the camera **still** drops. The problem follows the camera, so it's the camera, not the switch.

## Exam tips and traps

- **One user affected** → that user's device or account. **Everyone** → shared equipment or the provider.
- **169.254.x.x** → DHCP. **Works by IP but not by name** → DNS.
- **Local works, internet doesn't** → router, modem, or provider.
- **Choppy or robotic calls** → jitter (or packet loss). **Long pauses** → latency. **Fix for voice** → QoS.
- **Fast speed test but bad calls** → don't choose "buy more bandwidth."
- **Port up, down, up, down** → port flapping: check the **cable** first.
- **Drops when the microwave runs** → external interference on 2.4 GHz.
- **Stuck at 100 Mbps on gigabit equipment** → damaged cable.
- **Can see the Wi-Fi but is refused** → authentication, not signal.

## Key takeaways
- First ask: one device or everyone? Wired or wireless? Slow, on and off, or down?
- Test outward: cable → IP address → gateway → internet by number → internet by name.
- 169.254.x.x = DHCP failed. Local works but no internet = router, modem, or provider.
- Latency = delay. Jitter = uneven delay. Both ruin VoIP calls — use wired connections and QoS.
- Interference is worst on 2.4 GHz (microwaves, cordless phones, Bluetooth).
- Port flapping = a switch port going up and down — swap the cable, then the port, to find the cause.
