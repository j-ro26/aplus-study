---
id: core2-2-11
title: Browser Security
objective: "2.11"
order: 11
---

The web browser is the app people use most — and a main way attacks arrive. A technician should know how to install browsers safely and configure their security settings.

## How it works: why the browser is a target

Every time you open a page, your browser downloads and runs **code from strangers**. It keeps that code in a closed area called a **sandbox**, so a page can't simply read your files. Attackers therefore look for a way around it:

| Way in | What stops it |
|---|---|
| A hole in an **old browser** | Updates |
| A harmful **extension** you installed | Official store, few extensions |
| A **fake website** that asks for your password | Checking the address, password manager, MFA |
| A **download** you open yourself | Trusted sources, antivirus |
| Someone **in the middle** of the connection | HTTPS and certificate warnings |

## Downloading and installing a browser

- **Trusted sources:** download only from the **official vendor site** (or the OS's app store).
- **Hashing:** vendors often publish a **hash** (a fingerprint, e.g. a **SHA-256** value) of the download. Calculate the hash of your downloaded file — for example with PowerShell's `Get-FileHash` — and compare. **If they match, your file is identical to the one the vendor published.** If not, don't install it.
- **Untrusted sources:** third-party download sites may bundle **adware or malware** with the installer. Avoid them.

### More about hashes

A hash is calculated from **every part** of the file. Change a single character, and the result looks completely different. In PowerShell:

`Get-FileHash .\setup.exe`

**What a hash can't tell you:** it shows that the file is **unchanged**, not that it's **safe**. If you get the file **and** its hash from the same fake website, they'll match perfectly. Take the hash from the vendor's official page.

**Search ads can be traps.** Criminals pay for ads that appear above the real result. Type the vendor's address yourself.

## Browser patching

Keep browsers **updated**. Modern browsers update themselves automatically, but they may need a **restart** to finish. Old versions have known, exploitable flaws.

**The usual problem:** a user keeps 60 tabs open for a month, so the update is downloaded but never installed. Look for an "Update" message near the menu, or open the browser's **About** page. It shows the version and checks for updates.

## Extensions and plug-ins

Add-ons that add features — but many can read pages you visit and your data.
- **Trusted sources:** install only from the browser's **official extension store**, from known developers, with good reviews.
- **Untrusted sources:** extensions from elsewhere may steal data or inject ads.
- Remove extensions you don't use.

**Extension or plug-in?** An **extension** adds features to the browser itself, such as an ad blocker. A **plug-in** was an older kind of add-on that displayed special content, such as Flash. Modern browsers have mostly dropped plug-ins. If a website tells you to "install Flash," close it: it's outdated or a trick.

**Read the permission message.** "Read and change all your data on all websites" includes your email and your bank. An ad blocker may need that. A color picker probably doesn't. A good extension can also **turn bad** later, if it's sold to someone else, so check the list from time to time.

> **On the job:** A user's searches keep jumping to a strange search page, but **only in one browser**. That's a clue: the problem is in the browser, not in Windows. Open a private window, where extensions are normally turned off. If the problem is gone, an **extension** is the cause. Turn them all off, and then back on one by one to find it.

## Password managers

Browsers have **built-in password managers** that save and fill passwords and can suggest strong ones. Dedicated password managers also work across browsers and devices. Protect them with a strong master password and MFA.

**On a shared computer**, never let the browser save your password. The next person could sign in as you.

## Secure connections: valid certificates

**HTTPS** encrypts traffic between the browser and the site. The site proves its identity with a **digital certificate**.
- A valid certificate means the connection is encrypted, and you're really connected to the **address shown** in the address bar.
- A **certificate warning** (expired, wrong name, untrusted issuer) can mean an **on-path attack** or a fake site. **Don't click past it** on sites where you enter sign-ins or personal data.

**HTTPS doesn't mean the site is honest.** Criminals can get a valid certificate for **their own** address, such as `mybank-login.example`. The connection to the thief is then nicely encrypted. **Always read the address**, not only the symbol beside it.

### Finding the cause of a certificate warning

| Where does it appear? | Likely cause |
|---|---|
| On **every** HTTPS site, on **one** PC | The PC's **date and time** are wrong |
| On **one** site, for **everyone** | The site's certificate has expired. The owner must renew it. |
| On many sites, only on **one network** | The Wi-Fi sign-in page, a company filter, or an **attacker** |
| On an **internal** company site | The company's own certificate isn't installed on that PC |

**Why does the clock matter?** A certificate is valid between two dates. If your PC thinks it's 2019, today's certificates "aren't valid yet."

> **On the job:** After sitting in a closet for two years, a laptop shows warnings on every website. The clock is set to a date in the past. Correct the date, time, and time zone, and the warnings stop. If the clock is wrong again tomorrow, replace the **CMOS battery**.

## Settings

| Setting | What it does |
|---|---|
| **Pop-up blocker** | Stops sites from opening unwanted pop-up windows |
| **Clearing browsing data** | Deletes history, cookies, saved data — for privacy, or to fix sign-in problems |
| **Clearing cache** | Deletes **stored copies** of web pages and images. Fixes pages that load **old or broken** content. |
| **Private-browsing mode** | Doesn't save history, cookies, or form data **after the window closes** (InPrivate, Incognito). It does **not** make you anonymous — your employer, school, or internet provider can still see traffic. |
| **Sign-in / browser data synchronization** | Signing in to the browser syncs bookmarks, passwords, and history across devices. Convenient — but anyone with that account gets the data too. |
| **Ad blockers** | Block ads, including **malicious ads** (malvertising) |
| **Proxy** | Send browser traffic through a proxy server (often set by the organization) |
| **Secure DNS** | Encrypts DNS lookups (**DNS over HTTPS**) so others on the network can't read or tamper with them |

### Cache or cookies?

| | **Cache** | **Cookies** |
|---|---|---|
| **What is it?** | Saved copies of images and pages | Small notes from a website, such as "this user is signed in" |
| **Clear it when** | A page looks old or broken | Sign-in fails or loops |
| **Side effect** | Pages load more slowly the first time | You're **signed out** of websites |

**Warn the user first.** Choosing "clear everything" might also delete **saved passwords**. Check each box before you click. You can also clear the data for **one** website only.

**Quick test:** open the page in a **private window**. It starts without the old cookies and cache. If the page works there, clearing that site's data will probably fix it.

### Pop-up blocked... but needed

Some real websites, such as banks and training systems, open reports in a pop-up. If "nothing happens" when a user clicks, look for a small blocked pop-up icon in the address bar, and **allow it for that site only**. Don't turn the blocker off everywhere.

**Notifications are the new pop-ups.** If ads appear in the corner of the screen, the user probably clicked **Allow** on some website. Remove that site in the browser's **notification** settings.

### Sync: think about both directions

If an employee signs in to the work browser with a **personal** account, work passwords may travel to their home PC. If someone steals that account, they get every synced password. Use a **work account or work profile** for work, and protect it with MFA.

### What secure DNS doesn't hide

It hides the **lookup** ("where is example.com?"). Your provider can still see which **IP addresses** you connect to, and often the site's name in other ways. It isn't a VPN. In a company, secure DNS may also bypass the company's content filter or fail to find internal sites, so IT may turn it off.

> **On the job:** One PC can't open the internal page `intranet.corp`, but every other PC can. `nslookup intranet.corp` works in the Command Prompt. So Windows can find it, but the **browser** can't. The user had turned on secure DNS with a public provider, which has never heard of the company's internal names. Turn it off on this PC.

## Browser feature management

Browsers let you **enable or disable** plug-ins, extensions, and features (like JavaScript, camera access, location, or notifications) — for all sites or **per site**. Organizations can enforce these settings with **Group Policy** or MDM. The browser then shows a message such as "**Managed by your organization**."

**Seeing that message on a home PC** is a warning sign. Some malware uses the same policies to lock its own extension or search page in place. Scan the PC.

## Exam tips and traps

- **Verify a download** → compare the **hash** with the vendor's.
- **Old version of a page** → clear the **cache**. **Sign-in trouble** → clear **cookies**.
- **Private browsing** hides history on that PC, **not** from the network.
- **Certificate warnings everywhere on one PC** → check the **date and time**.
- **Ads or redirects after installing an add-on** → remove the **extension**.
- **Encrypt name lookups** → secure DNS.
- **Same bookmarks on all devices** → browser sync.
- **A needed window doesn't open** → allow pop-ups for **that site**.

## Key takeaways
- Download browsers from trusted sources; compare hashes to verify that files are unchanged.
- Keep browsers patched; install extensions only from official stores.
- Never ignore certificate warnings on sensitive sites. HTTPS protects the connection, but always read the address.
- Clear the cache to fix stale pages; clearing cookies signs you out. Private browsing doesn't make you anonymous.
- Pop-up blockers, ad blockers, and secure DNS improve safety.
- Companies control browser settings with Group Policy or MDM.
