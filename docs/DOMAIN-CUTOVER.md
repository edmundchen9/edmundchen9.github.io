# Moving edmundchen.xyz from Framer to GitHub Pages

The domain is registered and managed at Porkbun. Today it points at Framer:

- `edmundchen.xyz` (apex) has A records `35.71.142.77` and `52.223.52.2`
- `www.edmundchen.xyz` is a CNAME to `sites.framer.app`
- The apex TXT record `v=spf1 include:_spf.porkbun.com ~all` is email-related. **Leave it alone.**

`public/CNAME` already contains `edmundchen.xyz`, so every deploy publishes the custom domain.

Do these steps in order. Nothing breaks until step 4.

## 1. Deploy and verify on github.io first

1. Push to `main`.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Wait for the workflow in the **Actions** tab to go green.
4. Open the deployed site and check every page. Before the domain is attached, the site is at `https://edmundchen9.github.io/`.

The site uses root-relative paths and the repo is a user site, so it works at that URL exactly as it will on the real domain. `public/CNAME` is ignored by Actions deployments; the custom domain is set in repo settings (step 5).

## 2. Make sure the images are safe

Run `npm run backup-framer` (or confirm `originals-backup/` is complete) and copy that folder somewhere outside the repo, such as an external drive or cloud storage. It is git-ignored on purpose because it is large. Once Framer is cancelled, those files are the only copy of anything not already in `src/assets`.

Also export anything not in the backup that you care about, such as the Framer CMS content or custom fonts.

## 3. Lower the TTL (optional, a day ahead)

In Porkbun DNS, edit the existing apex and `www` records and set the TTL to the lowest allowed value (about 10 minutes) a day before switching. This makes a rollback quick.

## 4. Change DNS at Porkbun

Porkbun → Domain Management → `edmundchen.xyz` → **DNS**.

Delete:

- The two apex A records (`35.71.142.77`, `52.223.52.2`)
- The `www` CNAME to `sites.framer.app`
- Any other Framer records, such as a `framer-domain-verification` TXT record or Framer-specific `_framer` records

Add:

| Type | Host | Answer |
| --- | --- | --- |
| A | (blank, apex) | `185.199.108.153` |
| A | (blank, apex) | `185.199.109.153` |
| A | (blank, apex) | `185.199.110.153` |
| A | (blank, apex) | `185.199.111.153` |
| CNAME | `www` | `edmundchen9.github.io` |

Optionally add four AAAA records for IPv6: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` and `2606:50c0:8003::153`.

Keep the SPF TXT record and any MX records.

Check propagation:

```sh
dig +short A edmundchen.xyz
dig +short CNAME www.edmundchen.xyz
```

## 5. Attach the domain in GitHub

1. Repo **Settings → Pages → Custom domain**: enter `edmundchen.xyz` and save. GitHub checks DNS, which can take a few minutes up to an hour.
2. When the check passes, tick **Enforce HTTPS**. The certificate can take up to an hour to be issued.
3. `www.edmundchen.xyz` automatically redirects to the apex once the `www` CNAME is in place.

Set the custom domain only after step 4. Setting it earlier makes GitHub report a DNS error and is harmless but noisy.

## 6. Verify

- `https://edmundchen.xyz/` loads with a valid certificate
- `https://www.edmundchen.xyz/` redirects to the apex
- Old Framer URLs redirect to the new pages:
  - `/casestudies` → `/work/`
  - `/casestudies/ati`, `/courselect`, `/partsasist`, `/yelp` → `/work/<same>/`
  - `/casestudies/tacogram` → `/work/tacograms/`
  - `/resumeandskills` → `/resume/`
  - `/contactme` → `/contact/`
  - `/hobbycorner` → `/hobby-corner/`
- Light and dark themes, mobile menu, Photography and Fashion lightbox
- Email sent to `edmundchendesign@gmail.com` still works. This is a Gmail address, so it is unaffected by DNS.
- Share a link in a chat app and confirm the preview image (`og.png`) appears
- Submit `https://edmundchen.xyz/sitemap-index.xml` in Google Search Console if you use it

If something is badly wrong, restore the Framer records from step 4 (the TTL from step 3 makes this fast). Framer keeps serving until you cancel.

## 7. Cancel Framer

Only after step 6 passes and the image backup is stored outside the repo.

- [ ] Backup of `originals-backup/` copied off this machine
- [ ] Real images added for Photography and Fashion series, or placeholders accepted for now
- [ ] In Framer, disconnect the custom domain from each of the three sites
- [ ] Unpublish `edmundchenfashion.framer.website` and `edmundchenphoto.framer.website`. They are separate URLs and will remain public otherwise
- [ ] Cancel or downgrade the plan for each project under Framer **Account → Billing**. If you had one plan per site, cancel all three
- [ ] Save the confirmation emails
- [ ] Update external links that point to the old sites, such as LinkedIn, Instagram bio, résumé PDF and any applications. `edmundchenfashion.framer.website` and `edmundchenphoto.framer.website` should become `https://edmundchen.xyz/fashion/` and `https://edmundchen.xyz/photography/`
