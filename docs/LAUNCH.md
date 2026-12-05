# Launch checklist: the standard for every website we build

Each item is either built into this site already or needs an account set up once.
Codes go in `.env` (never committed) and the site is rebuilt. Nothing is added while a code is empty.

```
PUBLIC_GOOGLE_SITE_VERIFICATION=   # only if Search Console asks for the HTML tag method
PUBLIC_BING_SITE_VERIFICATION=     # msvalidate.01 code, only if not importing from Search Console
PUBLIC_CLARITY_ID=                 # Microsoft Clarity project ID; turns on the Accept / Only necessary banner
```

| Item | State on pearltechhub.com | Where |
|---|---|---|
| Google Search Console | Verified for the whole domain by a DNS TXT record. It stays valid after the switch | DNS |
| robots.txt | `User-agent: *` / `Allow: /`, blocks `/api/` and `/verify/`, points to the sitemap | `public/robots.txt` |
| sitemap.xml | Built automatically from every page. Old `wp-sitemap*.xml` redirects to it | `src/pages/sitemap.xml.ts` |
| Bing Webmaster Tools | Not yet verified | see below |
| Microsoft Clarity | Code is ready. It loads only after the visitor taps Accept | `PUBLIC_CLARITY_ID` |
| Google Business Profile | Business details on every page (JSON-LD) match the profile. Link not added yet | `site.googleBusiness` |
| A landing page per service | `/services/<service>/`, titled "<Service> in Kampala, Uganda", with Service schema | `src/data/services.ts` |
| PageSpeed Insights | Desktop is good. Mobile is held back by the motion effects (see "Speed") | pagespeed.web.dev |
| Reviews everywhere | The footer asks for reviews once the profile links are added | `site.reviews` |
| Privacy policy | Includes cookies, Clarity, children's data (DPPA 2019 s.8), translation, providers | `/privacy/` |
| Children and personal data | Section `/privacy/#children` | `src/pages/privacy.astro` |
| Cookie banner | Plain notice now. Becomes Accept / Only necessary once Clarity is on | `Base.astro` |
| Cloudflare | Only Turnstile on the forms. DNS is still at GoDaddy | see below |

## How to finish each open item

**Bing Webmaster Tools.** Sign in at bing.com/webmasters with the Microsoft account the company uses.
Choose "Import from Google Search Console". Bing then reads the verified site and the sitemap, with no code needed.
If importing is not possible, choose "HTML meta tag" and put the code in `PUBLIC_BING_SITE_VERIFICATION`.

**Microsoft Clarity.** Go to clarity.microsoft.com, create a project for www.pearltechhub.com, and copy the project ID
from Settings > Setup. Put it in `PUBLIC_CLARITY_ID` and rebuild. In Clarity settings, turn on "Mask sensitive content".
The privacy page and the banner switch to the consent wording on their own.

**Google Business Profile.**
1. Claim or create the profile at business.google.com: "Pearl Tech Hub", Plot 6, Naguru 3A Vale Road, Kampala.
   Use exactly the same phone number as the site, and the hours Mon–Fri 09:00–18:00.
2. Category: "Software company". Add "Computer training school" and "Website designer".
3. Add the services from `/services/`, photos of the office, classes and robots, and the website link.
4. Once it is verified, copy the share link into `site.googleBusiness` and the review link into `site.reviews.google`.

**Reviews.** Google is the one that counts for local search. Facebook and Trustpilot help as well.
Yelp has almost no reach in Uganda, so skip it unless the client is abroad.
1. Ask every finished project and every graduating class for a review. Send the short link on WhatsApp.
2. Reply to every review.
3. Add each profile's link to `site.reviews` (google, facebook, trustpilot). The footer line appears by itself.
Never write reviews ourselves or pay for them: Google removes them and can suspend the profile.

**Cloudflare (DNS, CDN, SSL, firewall).**
1. Create a free Cloudflare account and add the site `pearltechhub.com`. Cloudflare copies the existing DNS records.
2. Before changing anything, check that these records were copied exactly:
   - MX and SPF for Outlook mail;
   - the Brevo DKIM/brevo-code TXT records;
   - the Google site-verification TXT record;
   - every subdomain: sms, schools, the apps.
3. Leave mail records "DNS only" (grey cloud). Website records can be proxied (orange cloud).
4. Change the nameservers at GoDaddy to the two Cloudflare gives. The change spreads within a few hours.
5. In Cloudflare, set:
   - SSL/TLS to **Full (strict)**;
   - Always Use HTTPS on;
   - Brotli on;
   - a cache rule for `/_astro/*` and `/media/*`.
6. Test email both ways and the contact form straight after the switch.

## Speed (PageSpeed Insights)

Lighthouse on mobile, 5 December 2026, with the new hero:

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 43–50 | 92 | 100 | 100 |
| A service page | 59–64 | 96–100 | 100 | 100 |
| A programme page | 65 | 100 | 100 | 100 |

Desktop is fine. On a slow phone the cost is the motion engine:
- GSAP scroll scenes set up on load;
- split headline letters;
- smooth scrolling;
- the WebGL background.

What is done:
- CSS inlined;
- the WebGL background starts after load;
- the logo images are small files;
- hero text shows without waiting for scripts;
- videos load only when they play;
- off-screen sections are skipped on phones.

Next step, if a higher mobile score matters: phones get a lighter motion set (no split letters, fewer scroll scenes,
no smooth-scroll loop), set up in small pieces after the first paint.
