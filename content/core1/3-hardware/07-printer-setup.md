---
id: core1-3-07
title: Setting Up Printers and Multifunction Devices
objective: "3.7"
order: 7
---

A **multifunction device (MFD)** prints, scans, copies, and often faxes. Setting one up for an office means more than plugging it in: it has to be placed well, reachable by the right people, and secure.

## Unboxing and location

- **Unbox properly:** printers are heavy — use two people (team lift) for larger ones. Remove **all** packing tape, foam, and shipping locks or clips inside (they can block moving parts). If the printer arrived cold, let it reach room temperature before powering on so condensation doesn't form inside.
- **Choose the location:** near a power outlet (ideally not shared with other big devices), with good **ventilation** and room to open doors and trays, away from direct sunlight and moisture, near a network connection, and **physically secure** if it prints confidential documents.

## Drivers

A **driver** tells the operating system how to talk to the printer. Use the correct driver for the **operating system and its version** (and for its architecture, such as x64 or ARM). The manufacturer's website has the latest.

Many printers offer two kinds of driver, based on two **page description languages**:

| | **PCL** (Printer Control Language) | **PostScript** |
|---|---|---|
| Created by | HP | Adobe |
| Best for | Everyday office printing — fast, widely supported | **Graphics and design** — precise, consistent output |
| Output | Can vary slightly between printer models | **Device-independent**: looks the same on any PostScript printer |

## Firmware

**Firmware** is the software built into the printer itself. Updating it (from the manufacturer) fixes bugs, adds features, and patches **security** problems — network printers are a common target.

## Connecting the device

| Connection | Notes |
|---|---|
| **USB** | Direct to one computer. Simple, but only that computer can print unless it shares the printer. |
| **Ethernet** | Wired network connection — reliable, and everyone on the network can use it. Give it a **static IP or DHCP reservation**. |
| **Wireless** | Wi-Fi connection — no network cable needed. Depends on good signal. |

## Public and shared devices

- **Printer share:** a computer that has a printer connected **shares** it over the network (e.g. through Windows). Others print through that computer, so it **must stay on**.
- **Print server:** a dedicated server (or a feature built into the printer) manages **print queues and drivers** for many printers and users. Better for offices.

## Configuration settings

| Setting | What it does |
|---|---|
| **Duplex** | Print on **both sides** of the paper (saves paper) |
| **Orientation** | **Portrait** (tall) or **landscape** (wide) |
| **Tray settings** | Which tray to use, the paper size and type in each tray, and installed optional trays |
| **Quality** | Resolution (**DPI**, dots per inch) and modes like draft (saves toner/ink) vs. high quality |

## Security

| Feature | What it does |
|---|---|
| **User authentication** | Users must **log in** (username/password or PIN) to use the device |
| **Badging** | Users **tap an ID badge** on the device to log in |
| **Audit logs** | Records **who printed, copied, scanned, or faxed what, and when** |
| **Secured prints** | The job is **held** until the user is at the printer and releases it with a PIN or badge — so confidential pages aren't left sitting in the tray |

## Network scan services

MFDs can scan straight to:
- **Email:** sends the scan as an attachment. The device needs the **mail server (SMTP)** settings.
- **SMB:** saves the scan to a **shared network folder**. The device needs the share path and permission to write to it.
- **Cloud services:** saves to cloud storage such as OneDrive or Google Drive.

## ADF vs. flatbed scanner

- **ADF** (automatic document feeder): feeds a **stack of pages** through automatically. A duplex ADF scans both sides.
- **Flatbed:** a glass surface for **one page at a time** — use it for **books, photos, fragile, or odd-sized** items that can't go through the feeder.

## Key takeaways
- Remove all packing materials; place the device with power, ventilation, network access, and security in mind.
- Use the right driver for the OS. PCL = fast office printing; PostScript = precise, device-independent graphics.
- Keep firmware updated. Printer share needs the host PC on; a print server is better for offices.
- Secured prints hold jobs until the user releases them at the device. Audit logs record who did what.
- Scan to email needs SMTP settings; scan to SMB needs a shared folder. ADF for stacks, flatbed for books and photos.
