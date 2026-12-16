---
id: core1-5-05
title: Troubleshooting Network Issues
objective: "5.5"
order: 5
---

"The internet is down" can mean dozens of different problems. Exam questions on this objective test whether you can work out **how far** a problem reaches (one device or everyone, local network or internet) and tell apart symptoms that sound alike: **slow** vs. **high latency** vs. **jitter**, or **limited connectivity** vs. **authentication failure**. Each term means something specific, and each points to a different cause.

## What this lesson covers

These are the symptoms CompTIA lists for this objective. By the end of this lesson you should be able to explain what causes each one:

- **Limited connectivity** and **authentication failures**
- **Intermittent wireless connectivity** and **intermittent internet connectivity**
- **Slow network speeds**, **high latency**, and **jitter**
- **Poor Voice over Internet Protocol (VoIP) quality**
- **External interference**
- **Port flapping**

## Scope: how far does the problem reach?

The most useful first step in any network problem is finding out **who** is affected and **what** fails, because the answer rules out huge parts of the network at once:

| If… | …the problem is probably |
|---|---|
| **One device** is affected, and others nearby are fine | That device: its cable, Wi-Fi settings, driver, or account |
| **Everyone** is affected | Something shared: the router, a switch, or the internet provider |
| Only **wireless** devices fail, wired ones work | The access point, the signal, or interference |
| **Local** things work (printer, file server) but not the internet | The router, the modem, or the provider |
| **One website or app** fails | That service, not your connection |

> **Example:** One person reports "the Wi-Fi is broken." A coworker at the next desk is online, so the router and the internet connection are fine. One question has ruled out half the network.

## Testing outward from the device

A connection depends on a chain of steps, each building on the one before, so the **first step that fails** shows where the problem is:

1. **Physical link:** the cable is connected and its link light is on, or Wi-Fi is connected to the **right** network.
2. **An IP address:** `ipconfig` shows a normal address. An address starting **169.254** means the device couldn't get one.
3. **The default gateway** (the router) answers a `ping`. If not, the problem is inside the building.
4. **An internet address** answers, such as `ping 8.8.8.8`. If the gateway answers but this doesn't, it's the router, modem, or provider.
5. **A website name** works. If addresses work but names don't, it's **DNS** (the service that turns names into addresses).

| Gateway | 8.8.8.8 | Website name | Problem is probably |
|---|---|---|---|
| ✗ | ✗ | ✗ | The device, its cable or Wi-Fi, or the local network |
| ✓ | ✗ | ✗ | The router, modem, or provider |
| ✓ | ✓ | ✗ | **DNS** |
| ✓ | ✓ | ✓ | The network is fine; look at the app or website |

`tracert` (Windows) or `traceroute` shows each router along the way to a destination, and `nslookup` tests DNS lookups. One caution: some devices and firewalls **ignore ping on purpose**, so one unanswered ping doesn't prove something is down.

## Limited connectivity and authentication failures

These two both mean "connected, but it doesn't work," for different reasons.

**Limited connectivity** means the device has joined the local network but **can't reach the internet** (Windows may say "No internet"). The causes depend on what the device was given:

- **A 169.254.x.x address** (called **APIPA**, automatic private IP addressing): the device asked a **DHCP** server for an address and got no answer, so it assigned itself one that only works for talking to its immediate neighbors. One device with this has a cable or Wi-Fi problem; **many devices** with it means the DHCP server (often the router) is down or has **run out of addresses**.
- **A normal address, but no internet:** the address works locally, so the problem is further out: a wrong **default gateway** or DNS setting, or the router or modem.
- **Public Wi-Fi** (hotels, cafés): the network may be holding traffic until the user accepts terms on a **sign-in page** in a browser.

**Authentication failures** mean the device can **see** the network but is **refused** when it tries to join. Signal isn't the problem; the credentials are. Scope tells you which credentials:

- **One user:** a mistyped, changed, or **expired password**, or a locked or disabled account.
- **One device:** an **old saved password** (forgetting the network and rejoining fixes it), or a wrong **clock**, which makes security certificates look invalid.
- **Everyone at once:** the **authentication server** (such as RADIUS on company Wi-Fi) is down, or its certificate has expired.
- **An old device on a new router:** it may not support the router's security type, such as **WPA3**.

## Intermittent wireless vs. intermittent internet connectivity

**Intermittent** means the connection **comes and goes**. The two kinds are told apart by what drops.

**Intermittent wireless connectivity:** Wi-Fi devices lose their connection to the access point now and then. Radio signals get weaker with **distance**, and are blocked by **walls and metal**, so the pattern points to the cause:

| Pattern | Likely cause |
|---|---|
| Only in certain rooms | **Weak signal** (distance, walls); more or better-placed access points fix it |
| Only at certain times | **Interference**, or too many users at once |
| When the user walks around | The device stays attached to a distant access point instead of switching to a closer one |
| Only one laptop | Its Wi-Fi **driver** or power-saving setting |

A **Wi-Fi analyzer** shows signal strength and which channels nearby networks use.

**Intermittent internet connectivity:** everyone's **internet** drops, but local things (the file server, the printer) **keep working**. Since the local network is fine, the problem is between the router and the outside world: the **router**, the **modem/ONT**, its cable, or the **provider**. The modem's lights during a drop are a good clue (if its "online" light goes out, the line or provider is at fault), and a record of **when** drops happen helps the provider find the fault.

## Slow network speeds, high latency, and jitter

These three are easy to confuse, so think of a road:

- **Speed (bandwidth)** is how **wide** the road is: how much data can travel at once.
- **Latency** is how **long** the road is: the **delay** before data arrives, measured in milliseconds (ms).
- **Jitter** is how **unpredictable** the journey is: the **variation** in latency from one moment to the next.

A connection can be wide (fast downloads) and still long (high latency), like satellite internet.

**Slow network speeds:** first compare a speed test with what the customer's plan provides, then test with a **cable straight into the router**. If wired is fast but Wi-Fi is slow, it's a **wireless** problem (signal, band, or channel). If both are slow, something is **using up the bandwidth** (backups, updates, streaming), or it's the provider.

A classic clue is a connection **stuck at about 100 Mbps** on gigabit equipment. Gigabit Ethernet uses **all four wire pairs** in the cable, but 100 Mbps needs only **two**, so a single damaged wire makes the connection quietly **drop to 100 Mbps** instead of failing. The network adapter's **link speed** shows it, and the fix is a new cable. (Some older devices only support 100 Mbps.)

**Bits vs. bytes:** internet speeds are given in **megabits** per second (Mbps), while downloads often show **megabytes** (MB/s). There are 8 bits in a byte, so a 100 Mbps line downloads at about **12.5 MB per second**. That's not a fault.

**High latency** comes from **distance** (a far-away server, satellite links), weak Wi-Fi, or a **congested** connection: when someone uploads a huge file, everyone else's data waits in line. If `ping` to the gateway is already slow, the delay is **local** (often Wi-Fi). If the gateway is quick, `tracert` shows where delay begins. One slow router in the middle doesn't matter if later ones are quick, because routers often answer these tests at low priority.

**Jitter:** replies of 40, 41, 40, 42 ms are steady (low jitter). Replies of 20, 180, 35, 300 ms are uneven (high jitter), even though some are faster. Web pages and downloads hide jitter, because the data just arrives and gets used. Live voice and video can't wait, so jitter makes them stutter.

## Poor VoIP quality

**VoIP** (Voice over Internet Protocol) sends phone calls over a network. A call needs very little bandwidth, but it needs data to arrive **quickly and steadily**, so it suffers from latency, jitter, and lost data long before downloads do. Common targets for good call quality:

| Measurement | Aim for |
|---|---|
| **Latency** (one way) | Under about **150 ms** |
| **Jitter** | Under about **30 ms** |
| **Packet loss** (data that never arrives) | Under about **1%** |

| What callers hear | Most likely cause |
|---|---|
| Choppy or robotic voices, missing words | **Jitter** or **packet loss** |
| People talking over each other, long pauses | **High latency** |
| Problems only during big uploads or backups | **Congestion** |

The fixes make voice traffic steady: **wired** connections, **QoS** (quality of service), which lets voice go ahead of other traffic, scheduling backups for quiet hours, and a separate **VLAN** for phones. QoS **shares the line better**; it doesn't make it bigger or fix a bad cable.

## External interference

**External interference** means something else is disturbing the radio frequencies Wi-Fi uses. The **2.4 GHz** band is the most crowded: **microwave ovens**, some cordless phones and baby monitors, **Bluetooth**, and neighbors' networks all use it. That's why "drops when the microwave runs" is a classic exam clue. Moving devices to **5 or 6 GHz**, choosing a less crowded channel (1, 6, or 11 on 2.4 GHz, the three that don't overlap), or moving the access point reduces it.

**Cables can suffer too.** Copper network cable running next to motors, elevators, or fluorescent lights can pick up **EMI** (electromagnetic interference), causing errors. **Shielded cable** or **fiber** (which carries light, not electricity) avoids it.

## Port flapping

**Port flapping** means a switch port **repeatedly goes up and down**, so the connected device keeps dropping and reconnecting. It happens when the physical link is unreliable: a **damaged or poor-quality cable** or loose connector, a failing **network card**, a faulty fiber module, or **speed/duplex settings that don't match** on the two ends (**duplex** is whether a device sends and receives at the same time).

The cause is found by swapping one thing at a time. After the cable, the key test is moving the device to another switch port: if the problem **stays with the old port**, the port is bad; if it **follows the device**, the device or its network card is bad. The switch's log records which port flapped and when. Some managed switches **shut down** a flapping port to protect the network, so it may need an administrator to turn it back on after the fix.

## How the exam asks about this

- **"What is the most likely cause?"** Use scope first: one user or everyone, wired or wireless, local or internet. Then the clue words: *169.254* (DHCP), *works by IP but not by name* (DNS), *refused* or *password changed* (authentication), *microwave* (interference on 2.4 GHz), *robotic voices* (jitter), *up and down* (port flapping), *stuck at 100 Mbps* (cable).
- **"What should the technician do first?"** Find the scope, and check the simplest physical things (cable, link light, right network) before replacing equipment or calling the provider.

**Common mix-ups:**
- **Latency** = delay. **Jitter** = variation in delay. **Bandwidth** = capacity.
- A **fast speed test with bad calls** is not fixed by buying more bandwidth; QoS and wired connections are.
- **Limited connectivity** = connected locally, no internet. **Authentication failure** = refused before joining.
- **APIPA (169.254.x.x)** means DHCP failed, not that the internet is down.

## Key takeaways
- Scope first: one device or everyone? Wired or wireless? Local or internet?
- Test outward: link → IP address → gateway → internet by number → internet by name. The first failure shows where.
- 169.254.x.x = no answer from DHCP. Can see the network but refused = authentication.
- Intermittent wireless = signal, interference, or driver. Intermittent internet with local working = router, modem, or provider.
- Bandwidth = width, latency = delay, jitter = uneven delay. VoIP needs low latency and jitter more than bandwidth; QoS helps.
- Interference is worst on 2.4 GHz. Port flapping = a link going up and down; swap the cable, then the port, to see if it follows the device.
