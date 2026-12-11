---
id: core1-3-07
title: Setting Up Printers and Multifunction Devices
objective: "3.7"
order: 7
---

A **multifunction device (MFD)** — also called a multifunction printer (MFP) — prints, scans, copies, and often faxes. Setting one up for an office means more than plugging it in: it has to be **placed well**, use the **right driver**, be **reachable** by the right people, be **configured** with sensible defaults, and be **secure** — because an office printer handles some of the company's most sensitive paperwork.

## Unboxing and location

### Unbox properly

- **Lift safely:** printers are heavy — use **two people** (team lift) for larger ones, and lift with your legs.
- **Remove all packing materials:** tape, foam, cardboard, plastic film, and especially **shipping locks or clips inside** (often brightly colored, holding the toner cartridge, scanner head, or print carriage in place). A forgotten lock can cause **grinding noises**, errors, or damage on first power-up.
- **Acclimate:** if the printer arrived cold (e.g. from a winter delivery truck), let it reach **room temperature** before powering on, so **condensation** doesn't form on the electronics.
- Keep the box and packing materials until you're sure the device works, in case it must be returned.

### Choose the location

| Consideration | Why |
|---|---|
| **Power** | Near an outlet. Laser printers draw a lot of power when warming up — ideally don't share a circuit with other big devices, and don't plug a laser printer into a **UPS** (the power surge can overload it); a surge protector is fine. |
| **Ventilation and space** | Room for heat to escape, and to open doors, pull out trays, and clear jams |
| **Environment** | Away from direct sunlight, heat sources, dust, and **moisture** (damp paper jams) |
| **Network** | Near a network jack or with good Wi-Fi signal |
| **Access and security** | Convenient for the people who use it — but where confidential output won't be seen by visitors (e.g. **not in the lobby** for an HR printer) |

## Drivers

### What a driver does

A **driver** is software that translates what an application wants to print into commands the printer understands. Use the correct driver for the **operating system and its version**, and for its **architecture** (x64 or ARM). An x64 Windows driver won't install on ARM Windows unless the maker provides an ARM version. Get the latest from the **manufacturer's website**.

Driver options:
- **Model-specific driver:** made for that exact printer — supports every feature (trays, finishers, stapling).
- **Universal print driver:** one driver from a manufacturer that works with many of its models — easier to manage across an office, sometimes with fewer features.
- **Built-in/driverless printing:** modern printers often support standards (like IPP Everywhere, Apple **AirPrint**, or **Mopria** on Android) that let devices print without installing a manufacturer driver.

### PCL vs. PostScript

Many printers offer two kinds of driver, based on two **page description languages** — ways of describing a page to the printer:

| | **PCL** (Printer Control Language) | **PostScript** |
|---|---|---|
| Created by | HP | Adobe |
| How it works | Sends commands closely tied to the printer's own capabilities | Describes the page mathematically (shapes, curves, fonts), and the printer renders it |
| Best for | Everyday **office printing** — fast, widely supported | **Graphics and design** — precise, consistent output, especially complex graphics |
| Output | Can vary slightly between printer models | **Device-independent**: looks the same on any PostScript printer |

**Garbled output** — pages of random symbols or code — often means the **wrong driver** (or the wrong language) is installed. Reinstall the correct driver for that model.

## Firmware

**Firmware** is the software built into the printer itself. Updating it (from the manufacturer's site, or through the printer's web page) fixes bugs, adds features, improves compatibility, and patches **security** holes. Network printers are a common target for attackers, because they're often forgotten and rarely updated. **Don't power off** a printer during a firmware update.

## Connecting the device

| Connection | Notes |
|---|---|
| **USB** | Direct to one computer. Simple and plug-and-play — but only that computer can print unless it **shares** the printer. Cable length limits placement. |
| **Ethernet** | Wired network connection — the most **reliable**, and everyone on the network can use it. Give it a **static IP address or DHCP reservation**, so computers can always find it at the same address. |
| **Wireless** | Wi-Fi connection — no network cable needed; depends on good signal. Many printers also support **Wi-Fi Direct**, letting a phone or laptop connect straight to the printer without the office network. |

### Adding a network printer in Windows

1. **Settings → Bluetooth & devices → Printers & scanners → Add device.**
2. Pick the printer from the list — or choose **"The printer that I want isn't listed"** and add it by **IP address** or hostname.
3. Install the correct driver if Windows doesn't choose one automatically.
4. **Print a test page** (from the printer's properties) to confirm it works.

**Printing preferences vs. printer properties:** *printing preferences* set a user's **defaults** for their jobs (duplex, color, quality). *Printer properties* configure the **printer itself** for everyone (ports, sharing, installed trays, drivers, security).

## Public and shared devices

| Method | How it works | Pros and cons |
|---|---|---|
| **Printer share** | A computer with a printer connected (often by USB) **shares** it over the network, e.g. through Windows sharing. Others print through that computer. | Cheap and simple, but the host computer **must stay on**, and its performance is affected. Fine for a home or tiny office. |
| **Print server** | A dedicated server (or a feature built into the printer or cloud service) manages **print queues, drivers, and permissions** for many printers and users. | Central control: drivers are **pushed** to clients automatically, admins control who can print, and jobs are tracked. Best for offices. |

> **On the job:** Five people in a small office can print only when the manager's PC is on — the printer is plugged into it by USB and shared. Connect the printer directly to the network by **Ethernet** with a **DHCP reservation**, and add it to each PC by IP address. Now it works whether the manager is in or not.

## Configuration settings

| Setting | What it does |
|---|---|
| **Duplex** | Print on **both sides** of the paper. Saves paper; many offices make it the **default**. Requires a duplexing unit. |
| **Orientation** | **Portrait** (tall) or **landscape** (wide) |
| **Tray settings** | Which tray to use, the **paper size and type** in each tray (e.g. letter, legal, envelopes, labels, heavy cardstock), and which **optional trays** are installed. If the tray settings don't match the paper loaded, the printer may stop and ask for paper, or print on the wrong size. |
| **Quality** | Resolution in **DPI** (dots per inch) — higher is sharper but slower — and modes like **draft/economy** (saves toner or ink) vs. high quality (photos) |

Other common settings: **color vs. grayscale** (grayscale saves expensive color supplies), **collation** (printing multiple copies in page order 1-2-3, 1-2-3), and stapling or hole-punching on devices with a **finisher**.

## Security

Office MFDs often store copies of documents, connect to email and file shares, and sit in shared spaces. Security features:

| Feature | What it does |
|---|---|
| **User authentication** | Users must **log in** (username/password, PIN, or network account) to use the device. Can limit who may print in color, scan, or fax. |
| **Badging** | Users **tap an ID badge** (NFC/RFID) on the device to log in — fast and convenient |
| **Audit logs** | Records **who printed, copied, scanned, or faxed what, and when** — useful for investigations, cost tracking, and compliance |
| **Secured prints** | The job is **held** until the user is at the printer and releases it with a **PIN or badge** — so confidential pages aren't left sitting in the tray. Also called **pull printing** or follow-me printing. |

**More good practices:**
- Change the device's **default admin password** for its web settings page.
- Keep **firmware updated**, and disable features and protocols you don't use.
- Many MFDs have an internal **hard drive or storage** that keeps images of documents. **Wipe or destroy it** before the device is returned at the end of a lease, sold, or recycled.

## Network scan services

MFDs can scan straight to:
- **Email:** sends the scan as an attachment. The device needs the **mail server (SMTP)** settings — server name, port, and often a login. Watch the attachment **size limits** of the mail system.
- **SMB:** saves the scan to a **shared network folder** (e.g. `\\fileserver\scans`). The device needs the **share path** and an account with **permission to write** there. Older devices that only support the outdated **SMBv1** may fail to connect to modern Windows, which disables it for security — update the firmware.
- **Cloud services:** saves to cloud storage such as OneDrive, Google Drive, or SharePoint, often through an app on the device.

> **On the job:** After a password change for the account the copier uses, every "scan to folder" job fails. The device still has the **old password** saved for the SMB share. Update it in the device's address book or scan settings.

## ADF vs. flatbed scanner

- **ADF** (automatic document feeder): feeds a **stack of pages** through automatically — great for multi-page documents. A **duplex ADF** scans **both sides** of each page. Remove **staples and paper clips** first, or the pages will jam or the feeder can be damaged.
- **Flatbed:** a glass surface for **one page at a time** — use it for **books, photos, receipts, fragile, or odd-sized** items that can't go through the feeder.

**Streaks or lines on every page scanned through the ADF** (but not on the flatbed) usually mean dirt or a smudge on the **ADF scanning glass strip**. Clean it with a soft, lint-free cloth.

## Exam tips and traps

- **Grinding noise or errors on a brand-new printer** → shipping locks or packing materials still inside.
- **Garbled output (random symbols)** → wrong driver.
- **PCL** = fast, everyday office printing. **PostScript** = precise, device-independent graphics.
- **Only prints when one coworker's PC is on** → printer share. **Central queues and drivers** → print server.
- **Confidential pages left in the tray** → secured prints (held until released by PIN or badge). **Who printed what** → audit logs. **Tap a badge to log in** → badging.
- **Scan to email fails** → SMTP settings. **Scan to folder fails** → SMB share path or permissions/password.
- **ADF** for stacks; **flatbed** for books and photos.
- Give network printers a **static IP or DHCP reservation**.

## Key takeaways
- Remove all packing materials and shipping locks; place the device with power, ventilation, network access, and security in mind.
- Use the right driver for the OS version and architecture. PCL = fast office printing; PostScript = precise, device-independent graphics. Wrong driver → garbled output.
- Keep firmware updated. USB for one PC, Ethernet for reliable shared use, wireless/Wi-Fi Direct for flexibility. Printer shares need the host PC on; print servers manage queues and drivers centrally.
- Configure duplex, orientation, tray paper sizes/types, and quality defaults.
- Secure MFDs with authentication, badging, audit logs, secured prints, changed admin passwords, and wiped storage at end of life.
- Scan to email (SMTP), SMB folders (path and permissions), or cloud. ADF for stacks, flatbed for books and photos.
