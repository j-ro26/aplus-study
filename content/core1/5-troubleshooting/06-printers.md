---
id: core1-5-06
title: Troubleshooting Printers
objective: "5.6"
order: 6
---

Printers are famous for causing help desk tickets. They combine moving parts, heat, chemicals, software, and networking, so a lot can go wrong. The good news is that a bad page is **evidence**: what's wrong with it usually points straight to the part that caused it. Most problems fall into four groups: **print quality**, **paper handling**, **print queue**, and **connectivity**.

**Quick refresher:**
- **Laser printers** use **toner** (a fine powder). A laser draws the page on a light-sensitive **imaging drum**, toner sticks to it and moves to the paper, and the **fuser** melts it on with heat and pressure. In many printers, the toner cartridge includes the drum.
- **Inkjet printers** spray liquid **ink** through tiny **nozzles** in the print head.

> **Safety:** a laser printer's **fuser gets very hot** — let it cool before reaching inside. Turn off and unplug a printer before opening it for repairs.

## First question: printer or computer?

Print a **test or configuration page from the printer's own control panel**. This doesn't involve the computer at all:

| Printer's own page | Page from the computer | The problem is |
|---|---|---|
| **Bad** | Bad | The **printer**: toner, drum, rollers, fuser |
| **Good** | Bad, or nothing prints | The **computer side**: driver, queue, settings, network |

Then ask: does it fail for **one user or everyone**, and for **one document or all** of them?

> **On the job:** A user says the printer is broken because their report prints as nonsense. The printer's own test page is perfect, and coworkers print normally. So the hardware is fine. Reinstalling the driver on that one PC fixes it.

## Print quality problems

### Lines down the printed pages

| Printer and line | Likely cause | Fix |
|---|---|---|
| **Laser, dark lines** | Scratched or dirty **drum**, or a dirty charging wire or roller | Follow the maker's cleaning steps; replace the drum or cartridge |
| **Laser, white lines** | Something **blocking the laser light** (dust or toner on the glass), a worn cartridge, or a scratched drum | Clean the laser glass as the manual shows; replace the cartridge |
| **Inkjet, gaps or streaks** | **Clogged nozzles** | Run **print head cleaning**, then print a nozzle check |
| **Copies only**, not prints | Dirt on the scanner's narrow **feeder glass** | Clean the glass strip |

Paper with **staples or paper clips** left in it can scratch a drum, so check pages before they're reused or copied.

### Marks that repeat down the page

If the same spot appears again and again at an **equal distance**, a **round part** is damaged. It leaves a mark once per turn, and each roller has its own size. **Measure the gap** and compare it with the chart in the service manual to find which roller, drum, or fuser part to replace.

### Faded prints

1. Is **toner or ink** low? Gently rock a laser cartridge side to side to get a few more pages until a new one arrives.
2. Is **economy, toner-save, or draft mode** on?
3. Is the **print density** set too light?
4. Inkjet: clean the print heads. Thermal: clean the heating element. Impact: replace the ribbon.

### Speckling on printed pages

Random dots mean **loose toner** inside, from a leaking cartridge or a worn drum. Clean it with a **toner vacuum** (a normal vacuum can blow the fine powder into the air), replace the leaking cartridge, and print a few blank pages.

### Double or echo images (ghosting)

A faint second copy appears lower on the page. Toner from the first image wasn't fully removed or fused, so it printed again on the next turn. Check:
- The **drum** or toner cartridge near the **end of its life** — the usual answer.
- A worn **fuser**.
- **Paper type**: paper that's too thick, or a paper setting that doesn't match what's loaded.

### Toner that smears or rubs off

The **fuser** isn't melting the toner properly. Check that the **paper type setting** matches the paper (thick paper needs more heat), then replace the fuser.

### Garbled print

Pages of random symbols or code mean the printer received instructions it doesn't understand: the **wrong or corrupted driver**, or a damaged job.
1. Cancel the job and restart the printer.
2. Try a **different document**. If only one file is garbled, the file is the problem.
3. Remove the driver, then install the correct one for the **exact model** and operating system.

### Incorrect page orientation

The page prints sideways or gets cut off. Check **portrait or landscape** in the **application** first, then in the **printer preferences**. Also check that the **paper size** in the document matches the tray.

## Paper handling problems

### Paper jams

**Where** it jams tells you why:

| Location | Suspect |
|---|---|
| At the **tray** | Worn pickup rollers, overfilled tray, damp or curled paper |
| In the **middle** | Torn scraps, worn rollers |
| At the **fuser or exit** | Worn fuser, or the wrong paper or label type |
| In the **duplexer** | Paper too thick for two-sided printing |

**Clear it properly:** turn the printer off, open the doors the manual shows, and pull the paper **slowly, in the direction it normally travels**. Check for **torn scraps**, because one small piece causes jam after jam.

**Prevent it:** store paper sealed and dry, use the right weight, don't fill past the line, and set the tray guides snugly against the paper.

### Paper not feeding

The printer says the tray is empty, but it isn't, or it tries and fails. Clean or replace the **pickup rollers** — they become smooth and lose their grip. Also check that the tray is pushed in, the guides aren't too tight, and the right tray is selected.

### Multipage misfeed

Several sheets go through at once. Each tray has a **separation pad** (or roller) that holds back the second sheet. Fix the paper first: **fan** it, and replace **damp** sheets. Then replace a worn **separation pad**.

**Easy way to remember it:** **no** sheets → **pickup roller**. **Too many** sheets → **separation pad**.

### Tray not recognized

- The printer **itself** doesn't see it → slide it fully in, check its connector, and restart.
- The printer sees it, but **users can't choose it** → turn on the tray in the **driver's device settings** (installable options).
- It asks for a **different paper size** → correct the tray's size and type settings.

### Grinding noise

Stop printing. The usual causes are worn **gears** or rollers, a worn **fuser**, a badly seated **cartridge**, or a small **object** inside. On a **brand-new** printer, look for **packing tape or shipping locks** that weren't removed.

> **On the job:** An eight-year-old office printer jams daily and often grabs two sheets. It has passed the page count for its **maintenance kit**. Fitting the kit (fuser and rollers) solves both problems. Afterward, reset the page counter.

### Finishing issues

Larger office printers have a **finisher** that staples and punches pages.
- **Staple jams:** open the stapler unit, remove the bent staples from the cartridge, and put it back until it clicks. Use the correct staple type, and don't staple more pages than the rated limit.
- **Hole punch:** the tiny paper circles collect in a **waste bin**. When it's **full**, many machines stop punching. Empty it with the printer switched **on**, if the manual says to, so the machine notices. Push it fully back in.
- **Option missing in the print window:** the finisher isn't turned on in the driver's device settings.

## Print queue problems

The **print queue** is the waiting line of jobs. In Windows, the **Print Spooler** service manages it: it saves each job to disk and sends it to the printer in order. If the job at the front is damaged, **everything behind it waits**. That's why one bad file can stop a whole office from printing.

**For multiple prints pending or a frozen queue:**
1. Check the printer: is it on, online, **not paused**, and free of paper or toner errors?
2. Open the queue and **cancel the stuck job** (usually the first one).
3. If it won't go away, **restart the Print Spooler** in the Services app.
4. Still stuck? **Stop** the Print Spooler, delete the files inside `C:\Windows\System32\spool\PRINTERS`, then **start** it again. You need administrator rights, and this **deletes all waiting jobs**, so tell users to print again.

If this happens on a **print server**, it affects **everyone** who uses it, so warn people first.

> **On the job:** Forty people can't print, and the print server's queue shows 63 jobs. The first is a huge, damaged PDF stuck on "Deleting." Stop the spooler, clear its folder, and start it again. Then ask the owner of the PDF to save it again before reprinting.

## Connectivity issues

| Symptom | Likely cause | Fix |
|---|---|---|
| **Offline for everyone** | Power, cable, Wi-Fi, or a **changed IP address** | Print the **configuration page** and compare its IP address with the one the computers use |
| **Offline for one PC** | That PC's port, driver, or connection, or **Use Printer Offline** is ticked | Remove the printer and add it again |
| Stopped after the **router was replaced** | The printer still has the old Wi-Fi name and password | Reconnect it to the new network |
| Wi-Fi printer keeps dropping | Weak signal | Move it closer, or use Ethernet |
| **USB printer** not found | Cable, port, or driver | Try another cable and port |

**Why does the address change?** With normal DHCP, the printer can receive a **different IP address** after being switched off, but the computers keep sending jobs to the old one. A **static IP or DHCP reservation** solves it for good. If you type a static address into the printer, pick one outside the DHCP scope.

**Quick test:** `ping` the printer's IP address from the PC. A reply means the network path works, so look at the driver, port, or queue. No reply suggests a network problem.

## Symptom to part

| You see | Think |
|---|---|
| Smears or rubs off | **Fuser** |
| Repeating marks, ghosting | **Drum** (or fuser) |
| Speckles | **Loose toner** |
| Faded | **Low toner** or economy mode |
| Gaps on an inkjet | **Clogged nozzles** |
| Random symbols | **Driver** |
| No paper feeds | **Pickup roller** |
| Several sheets feed | **Separation pad** |
| Nothing prints, many jobs waiting | **Print Spooler** |

## Exam tips and traps

- **Printer's own test page is fine** → the hardware works. Look at the driver, queue, or network.
- **Garbled** → driver. **Smears** → fuser. Don't mix these up.
- **Ghosting** → drum or cartridge first, then the fuser.
- **Lines on an inkjet** → clean the print heads. **Lines on a laser** → drum or cartridge.
- **Queue won't clear** → restart the Print Spooler. Reinstalling the driver isn't the first step.
- **New tray or finisher not offered to users** → enable it in the driver's device settings.
- **Printer offline after a power cut** → its IP address probably changed. Use a reservation.
- **Toner spill** → toner vacuum, never a regular one.
- **Jams keep returning after you clear them** → torn scraps, or worn rollers.

## Key takeaways
- Print a page from the printer's own panel first: it separates printer faults from computer faults.
- Laser lines → drum, cartridge, or blocked laser glass. Inkjet gaps → clean the print heads. Equal spacing → a damaged roller or drum.
- Faded → low toner/ink or economy mode. Speckles → loose toner. Ghosting → drum, then fuser. Smears → fuser.
- Garbled text → wrong driver. No paper feeds → pickup rollers. Several sheets at once → separation pad, fan the paper.
- Stuck queue → cancel the job, restart the Print Spooler, then clear its folder.
- Printer offline after working fine → its IP likely changed; use a static IP or DHCP reservation.
