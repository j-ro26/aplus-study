---
id: core1-5-06
title: Troubleshooting Printers
objective: "5.6"
order: 6
---

Printer questions are some of the most predictable on the exam, because a bad printout is **evidence**: what's wrong with the page points to the part that caused it. Smears, ghost images, garbled symbols, and sheets feeding two at a time each have a specific cause. Learn how a printer puts an image on paper, and the symptoms explain themselves. The rest of the objective covers paper handling, the **print queue**, and connectivity.

## What this lesson covers

These are the symptoms CompTIA lists for this objective. By the end of this lesson you should be able to explain what causes each one:

- **Lines down the printed pages**, **faded prints**, **speckling on printed pages**, and **double/echo images on the print**
- **Garbled print** and **incorrect page orientation**
- **Paper jams**, **paper not feeding**, **multipage misfeed**, and **grinding noise**
- **Tray not recognized** and **finishing issues** (staple jams, hole punch)
- **Multiple prints pending in queue** and **frozen print queue**
- **Connectivity issues**

## How a laser printer puts an image on paper

A laser printer uses **toner**, a fine plastic powder, and a light-sensitive **imaging drum**. Each page goes through the same seven steps (covered in detail in the Hardware lesson on printer maintenance):

1. **Processing:** the printer builds an image of the whole page in its memory.
2. **Charging:** the drum's surface is given an even electrical charge.
3. **Exposing:** a laser removes the charge wherever the image should be, "drawing" the page on the drum.
4. **Developing:** toner sticks to the areas the laser drew on.
5. **Transferring:** the toner is pulled off the drum onto the paper.
6. **Fusing:** the **fuser** melts the toner into the paper with **heat and pressure**. (That's why pages come out warm, and why the fuser is dangerously hot.)
7. **Cleaning:** leftover toner is wiped off the drum, ready for the next turn.

Each step's failure leaves its own mark, which is why so many print quality questions are really asking "which step went wrong?" In many printers the drum is built into the toner cartridge, so replacing the cartridge also replaces the drum.

**Inkjet printers** work differently: they spray liquid **ink** through thousands of tiny **nozzles** in a **print head**, so their quality problems are mostly about nozzles drying out and clogging.

## The first clue: printer or computer?

A printer can print a **test or configuration page from its own control panel**, with no computer involved. That separates the two halves of the problem:

| Printer's own page | Page from the computer | The problem is in |
|---|---|---|
| **Bad** | Bad | The **printer**: toner, drum, fuser, rollers |
| **Good** | Bad, or nothing prints | The **computer side**: driver, queue, settings, network |

Scope helps too: one user or everyone, one document or all of them.

## Print quality symptoms

**Lines down the printed pages:** a line that runs the length of the page comes from something that touches every part of the page as it goes past.

- **Dark lines on a laser printer:** a scratched or dirty **drum** (or a dirty charging part) holds toner in the same spot all the way down.
- **White lines on a laser printer:** something is **blocking the laser** (dust or toner on its glass), or the drum is damaged, so that strip never gets drawn.
- **Gaps or streaks on an inkjet:** **clogged nozzles**. The printer's **print head cleaning** routine clears them.
- **Lines only on copies**, not printouts: dirt on the scanner's narrow feeder glass.

A related clue: marks that **repeat at an equal distance** down the page come from a **round part** with a damaged spot, which leaves a mark once per turn. Each roller has a different size, so measuring the gap and checking the service manual identifies which one.

**Faded prints:** not enough toner or ink is reaching the page. Usually the **toner or ink is low**, or an **economy / toner-save / draft mode** or a light **density** setting is deliberately using less. On other printer types, the equivalent is a dirty heating element (thermal) or a worn ribbon (impact).

**Speckling on printed pages:** random dots come from **loose toner** inside the printer, from a leaking cartridge or a worn drum. Spilled toner must be cleaned with a **toner vacuum**, never a regular vacuum, which can blow the fine powder into the air.

**Double/echo images on the print** (ghosting): a faint copy of the image appears again further down the page. Toner left on the drum wasn't fully removed during **cleaning**, so it printed again on the next turn. The usual cause is a **drum or toner cartridge near the end of its life**, then a worn **fuser**, or paper too thick for the paper type setting.

**Smeared toner that rubs off** (closely related): the **fusing** step failed to melt the toner into the paper. A paper type setting that doesn't match the paper (thick paper needs more heat) or a worn **fuser** is the cause.

**Garbled print:** pages of random symbols and code mean the printer received instructions it **doesn't understand**. That's a communication problem, not a hardware one: the **wrong or corrupted driver**, or a damaged print job. If only one document prints garbled, the document is the problem; if everything does, reinstalling the correct driver for the **exact printer model** fixes it.

**Incorrect page orientation:** pages print sideways or cut off because of **portrait/landscape** settings in the application or printer preferences, or a **paper size** setting that doesn't match the paper in the tray.

## Paper handling symptoms

Paper moves through the printer on rollers, and two parts in each tray decide how many sheets go in:

- The **pickup roller** grabs the top sheet from the tray.
- The **separation pad** (or roller) holds back the sheets underneath, so only one goes through.

Rollers are rubber, and over time they become **smooth and lose their grip**. That explains two symptoms:

- **Paper not feeding** (the tray has paper, but nothing goes in): the **pickup roller** can't grip. It also happens when the tray isn't pushed fully in or its guides are too tight.
- **Multipage misfeed** (several sheets at once): the **separation pad** is worn, or the paper is sticking together because it's **damp** or wasn't **fanned**.

An easy way to remember it: **no sheets → pickup roller; too many sheets → separation pad.**

**Paper jams:** **where** a jam happens points to why.

| Where it jams | Likely cause |
|---|---|
| Right at the **tray** | Worn pickup rollers, an overfilled tray, damp or curled paper |
| In the **middle** | Torn scraps left from an earlier jam, worn rollers |
| At the **fuser or exit** | A worn fuser, or the wrong type of paper or labels |
| In the **duplexer** (two-sided printing) | Paper too thick for it |

Jams that **keep coming back** right after being cleared usually mean a **torn scrap** is still inside. Paper is pulled out slowly, in the direction it normally travels, with the printer off (and the fuser allowed to cool).

**Grinding noise:** grinding means something mechanical is struggling: worn **gears** or rollers, a worn **fuser**, a badly seated cartridge, or an **object** inside. On a **brand-new** printer, the classic cause is **packing tape or shipping locks** that weren't removed.

Many laser printers need a **maintenance kit** (a new fuser and rollers) after a set number of pages. An old printer that jams often and grabs extra sheets is usually overdue for one. Its page counter is reset afterward.

## Tray not recognized and finishing issues

**Tray not recognized:** there are two different places a tray has to be "known":

- **The printer itself** must detect it. If it doesn't, the tray isn't fully inserted or its connector is faulty.
- **The driver on each computer** must know the tray is installed. If the printer detects it but **users can't choose it**, it hasn't been enabled in the driver's **device settings** (often called installable options).

A tray that asks for a **different paper size** has the wrong size or type set.

**Finishing issues:** larger office printers have a **finisher** that staples and punches pages.

- **Staple jams:** bent staples block the stapler unit, usually from the wrong staple type or stapling more pages than its rated limit.
- **Hole punch:** the tiny paper circles collect in a **waste bin**. When it's **full**, many machines stop punching. If the manual says so, the bin is emptied with the printer **on**, so the machine notices.
- **Finishing options missing** from the print window: like a new tray, the finisher hasn't been enabled in the driver's device settings.

## Multiple prints pending in queue and frozen print queue

The **print queue** is the line of jobs waiting to print. In Windows, the **Print Spooler** service manages it: it saves each job to disk and sends them to the printer **in order**. That design explains the symptoms: if the job at the front is damaged or stuck, **everything behind it waits**, so one bad file can stop a whole office from printing.

Before blaming the queue, it's worth checking the printer is on, online, **not paused**, and free of paper or toner errors. Then the fixes go from gentle to forceful:

1. **Cancel the stuck job** (usually the first one in the queue).
2. If it won't clear, **restart the Print Spooler** service.
3. If it's still stuck, **stop** the Print Spooler, **delete the files** in `C:\Windows\System32\spool\PRINTERS`, and **start** it again. This needs administrator rights and **deletes every waiting job**, so users must print again.

On a **print server**, this affects **everyone** who uses it, so users should be warned first.

## Connectivity issues

A network printer is just another device with an **IP address**, and most connectivity problems come back to that address:

- **Offline for everyone:** power, cable, or Wi-Fi, or the printer has a **new IP address**. With ordinary DHCP, a printer can get a different address after a restart, while every computer keeps sending jobs to the old one. The permanent fix is a **static IP** or a **DHCP reservation**. Comparing the IP on the printer's **configuration page** with the one the computers use confirms it.
- **Offline for one PC:** that PC's printer port, driver, or connection, or **Use Printer Offline** is turned on.
- **Stopped after the router was replaced:** a Wi-Fi printer still has the old network name and password saved.
- **USB printer not found:** the cable, port, or driver.

A `ping` to the printer's IP address separates the possibilities: a reply means the network works, so the problem is the driver, port, or queue; no reply means a network problem.

## How the exam asks about this

- **"What is the most likely cause?"** Match the page to the part: *smears or rubs off* (fuser), *ghost image* (drum or cartridge), *speckles* (loose toner), *faded* (low toner or economy mode), *inkjet gaps* (clogged nozzles), *random symbols* (driver), *no paper feeds* (pickup roller), *several sheets* (separation pad), *new printer grinding* (packing material).
- **"What should the technician do first?"** Print the printer's **own test page** to decide between printer and computer. For a stuck queue, **cancel the job and restart the Print Spooler** before reinstalling anything.

**Common mix-ups:**
- **Garbled** = driver; **smeared** = fuser.
- **Pickup roller** (no sheets) vs. **separation pad** (too many sheets).
- A new tray or finisher the printer detects but users can't choose → **driver device settings**, not hardware.
- Spilled toner → **toner vacuum**, never a regular one.
- Printer offline after a power cut → its **IP address changed**; a reservation prevents it.

## Key takeaways
- Laser printing: processing → charging → exposing → developing → transferring → fusing → cleaning. Each failed step leaves its own mark.
- The printer's own test page separates printer faults from computer faults.
- Lines: drum or blocked laser (laser), clogged nozzles (inkjet). Repeating marks: a damaged roller. Faded: low toner or economy mode. Speckles: loose toner. Ghosting: drum or cartridge. Smears: fuser.
- Garbled print: wrong driver. Orientation: application and paper size settings.
- No sheets: pickup roller. Too many sheets: separation pad or damp paper. Repeated jams: a torn scrap or worn rollers.
- Queue stuck: one bad job blocks everything; cancel it, restart the Print Spooler, then clear its folder.
- Offline printer: usually a changed IP address; use a static IP or DHCP reservation.
