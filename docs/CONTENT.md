# Changing the content

Everything visitors read lives in `src/data/`. Edit a file, run `npm run build`, upload. Pages for new items are
created automatically.

| To change | Edit | Notes |
| --- | --- | --- |
| Phone, email, address, hours, sign-in links | `site.ts` | Used in header, footer, contact page, search |
| Menu and mega-menu cards | `site.ts` → `nav` | |
| A programme (professional or children's) | `programmes.ts` | `track: 'professional' \| 'young'`; modules, outcomes, tools, project |
| Short courses / bootcamps | `programmes.ts` → `shortCourses` | |
| A product (Pearl Schools, Virtual Lab…) | `products.ts` | `ping` = address checked for the "Online now" dot |
| A service | `services.ts` | |
| A case study, client site or school | `work.ts` | `kind: 'system' \| 'website' \| 'training'`; schools list for logos |
| An insight (news / how-to) | `posts.ts` | `body` is simple HTML |
| An advert / promotion | `promos.ts` | see below |

## Adverts (promotions)

`promos.ts` holds Pearl's own adverts. Each has a `placement`:

- `bar`: the one-line announcement above the menu (the first live one is shown)
- `hero`: a slide in the home page carousel (video `clip` or image `img`)
- `tile`: an offer card in the home page "What's new" row

Give `start` and `end` dates (`YYYY-MM-DD`) to run an advert for a period. Expired adverts are left out of the
build and are also hidden in the visitor's browser, so an advert ends on time even without a new upload.
`sponsored: true` labels a paid partner placement "Sponsored".

## Rules for content

- Real photos and videos only (TikTok @pearl_tech_hub, the team, schools with permission). No stock people.
- Numbers only when they can be shown: systems live, websites live, programmes, schools.
- Fees and dates per intake are given on request until fixed prices are agreed.
