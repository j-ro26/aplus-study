---
id: core2-2-11
title: Browser Security
objective: "2.11"
order: 11
---

The web browser is the app people use most — and a main way attacks arrive. A technician should know how to install browsers safely and configure their security settings.

## Downloading and installing a browser

- **Trusted sources:** download only from the **official vendor site** (or the OS's app store).
- **Hashing:** vendors often publish a **hash** (a fingerprint, e.g. a **SHA-256** value) of the download. Calculate the hash of your downloaded file — for example with PowerShell's `Get-FileHash` — and compare. **If they match, the file is genuine and unchanged.** If not, don't install it.
- **Untrusted sources:** third-party download sites may bundle **adware or malware** with the installer. Avoid them.

## Browser patching

Keep browsers **updated**. Modern browsers update themselves automatically, but they may need a **restart** to finish. Old versions have known, exploitable flaws.

## Extensions and plug-ins

Add-ons that add features — but they can read pages you visit and your data.
- **Trusted sources:** install only from the browser's **official extension store**, from known developers, with good reviews.
- **Untrusted sources:** extensions from elsewhere may steal data or inject ads.
- Remove extensions you don't use.

## Password managers

Browsers have **built-in password managers** that save and fill passwords and can suggest strong ones. Dedicated password managers also work across browsers and devices. Protect them with a strong master password and MFA.

## Secure connections: valid certificates

**HTTPS** encrypts traffic between the browser and the site. The site proves its identity with a **digital certificate**.
- A valid certificate means the connection is encrypted and the site is who it claims to be (the browser shows a padlock or similar icon).
- A **certificate warning** (expired, wrong name, untrusted issuer) can mean an **on-path attack** or a fake site. **Don't click past it** on sites where you enter sign-ins or personal data.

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
| **Secure DNS** | Encrypts DNS lookups (**DNS over HTTPS**) so others on the network can't see or tamper with which sites you look up |

## Browser feature management

Browsers let you **enable or disable** plug-ins, extensions, and features (like JavaScript, camera access, location, or notifications) — for all sites or **per site**. Organizations can enforce these settings with **Group Policy** or MDM.

## Key takeaways
- Download browsers from trusted sources; compare hashes to verify files.
- Keep browsers patched; install extensions only from official stores.
- Never ignore certificate warnings on sensitive sites.
- Clear the cache to fix stale pages; private browsing doesn't make you anonymous.
- Pop-up blockers, ad blockers, and secure DNS improve safety.
