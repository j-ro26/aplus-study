---
id: core1-5-06
title: Troubleshooting Printers
objective: "5.6"
order: 6
---

Printers are famous for causing help desk tickets. Most problems fall into four groups: **print quality**, **paper handling**, **print queue**, and **connectivity**. Knowing whether the printer is a **laser** or **inkjet** printer helps, because the parts differ.

**Quick refresher:**
- **Laser printers** use **toner** (a fine powder). An **imaging drum** holds the image, the toner sticks to it, it's transferred to the paper, and the **fuser** melts it on with heat and pressure. In many printers, the toner cartridge includes the drum.
- **Inkjet printers** spray liquid **ink** through tiny **nozzles** in the print head.

> **Safety:** a laser printer's **fuser gets very hot** — let it cool before reaching inside. Turn off and unplug a printer before opening it for repairs.

## Print quality problems

| Symptom | Likely cause | Fix |
|---|---|---|
| **Lines down the printed pages** | **Laser:** a scratched or dirty imaging drum, or debris in the paper path. **Inkjet:** clogged nozzles. | **Laser:** replace the toner cartridge/drum, clean the paper path. **Inkjet:** run the **print head cleaning** utility. |
| **Faded prints** | Low toner or ink; **toner/ink-saving** ("economy" or "draft") mode turned on; on inkjets, partly clogged nozzles | Replace the toner/ink; turn off economy mode; clean the print heads |
| **Speckling on printed pages** | Loose toner inside the printer — a leaking toner cartridge, or a dirty drum | Clean out loose toner (with a toner vacuum, not a regular vacuum); replace the leaking cartridge |
| **Double/echo images** ("ghosting") | A faint second copy of the image repeats lower on the page. Usually the **imaging drum** or its cleaning blade isn't cleaning off old toner, low toner, or a worn **fuser**. | Replace the toner cartridge/drum; if it continues, check the fuser |
| **Garbled print** | Pages of random symbols or nonsense text: the **wrong or corrupted printer driver**, or a corrupted print job | Install the correct driver from the manufacturer; clear the queue and print again |
| **Incorrect page orientation** | Portrait/landscape set wrong in the application or the driver settings | Change the orientation in the print dialog or printer preferences |

## Paper handling problems

| Symptom | Likely cause | Fix |
|---|---|---|
| **Paper jams** | Wrong paper type or weight, damp or wrinkled paper, overfilled tray, worn rollers, or something stuck in the paper path | Follow the printer's directions to remove the jam **gently** (pull in the paper's direction of travel); use the right paper; check for torn scraps |
| **Paper not feeding** | Worn or dirty **pickup rollers**, wrong tray selected, tray not pushed in fully | Clean or replace the pickup rollers; check tray settings |
| **Multipage misfeed** | Several sheets pulled in at once: worn **separation pad**, paper stuck together (humidity, static), overfilled tray | **Fan** the paper before loading; don't overfill; replace the separation pad |
| **Tray not recognized** | Tray not seated properly, or the optional tray isn't enabled in the printer driver's **device settings** | Reseat the tray; enable the installed tray in the driver's device/installable-options settings |
| **Grinding noise** | Worn or broken **gears**, often in the fuser or drive assembly, or an object caught in the mechanism | Stop printing; check for foreign objects; replace the worn part (often the fuser or a gear) |

### Finishing issues

Some office printers **finish** documents by stapling or hole-punching them.
- **Staple jams:** clear the jammed staple from the stapler unit following the manufacturer's instructions, and refill with the correct staple cartridge.
- **Hole punch problems:** empty the hole-punch waste bin (a full bin often stops punching) and check that the paper type supports punching.

## Print queue problems

| Symptom | Likely cause | Fix |
|---|---|---|
| **Multiple prints pending in queue** / **frozen print queue** | A stuck job at the front blocks everything behind it, or the **Print Spooler** service has stopped responding | Cancel the stuck job. If it won't clear, **restart the Print Spooler service** (Windows Services), then print again. |

## Connectivity issues

| Symptom | Likely cause | Fix |
|---|---|---|
| Printer shows **offline** or nobody can print to it | Printer off or asleep, loose cable, Wi-Fi disconnected, or the **printer's IP address changed** | Check power and cables; print the printer's **configuration page** to confirm its IP; give the printer a **static IP or DHCP reservation** so it doesn't change |

## Key takeaways
- Lines on laser prints → drum. Lines or gaps on inkjet prints → clean the print heads.
- Faded → low toner/ink or economy mode. Speckles → loose toner. Ghosting → drum/cleaning blade or fuser.
- Garbled text → wrong driver. Paper won't feed → pickup rollers. Several sheets at once → separation pad, fan the paper.
- Stuck queue → cancel the job, restart the Print Spooler.
- Printer offline after working fine → its IP likely changed; use a static IP or DHCP reservation.
