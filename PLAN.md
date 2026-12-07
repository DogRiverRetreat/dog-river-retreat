# Dog River Retreat: local SEO rebuild plan

Site: https://dogriverretreat.com
Business: Dog River Retreat, LLC. Dog boarding and daycare on 18 acres in Douglasville, GA.
Plan written: 2026-12-07

## Goal

Rank in the map pack and organic results for dog boarding and dog daycare searches in:

- Douglasville, GA (primary)
- Villa Rica, GA (primary)
- Carrollton, GA (organic only; too far for a reliable map-pack spot)
- Winston, Lithia Springs, Temple, Bremen (secondary)

Success is measured in boarding and daycare enquiries, not rankings alone.

## Business facts (confirm with the owner before publishing)

| Item | Value | Source |
| --- | --- | --- |
| Name | Dog River Retreat, LLC | BBB |
| Address | 1171 Mann Rd, Douglasville, GA 30134 | BBB, Care.com (not on the site) |
| Phone | 404-242-0969 | Site contact page |
| Email | Cruise@dogriverretreat.com | Site contact page |
| Daycare hours | 7:30am to 7:30pm, appointment only | Site homepage |
| Boarding | $60/night, additional sibling $30 | Site pricing page |
| Daycare | $35/day, additional sibling $30, 10-day package $300 | Site pricing page |
| Private leash walk | $15 per 20-minute walk | Site pricing page |
| Return-day fee | $30 | Site pricing page |
| Discount | 10% for veterans and first responders | Site pricing page |
| Payment | Venmo, PayPal, cash, check | Site pricing page |
| Differentiators | 18 acres, veteran-owned, since 2019, Atlanta pickup and drop-off | Site |

## Audit of the current site (Dec 2026)

Platform: GoDaddy Website Builder.

| Problem | Detail |
| --- | --- |
| No address on the site | Not on the homepage, service-areas page or contact page. No map embed, no business hours. |
| Thin pages | Boarding page about 150 words, service areas about 250, pricing about 200, homepage about 450. |
| No city pages | Villa Rica, Carrollton, Winston, Lithia Springs, Temple and Bremen are only names in a list. |
| Weak title tags | "Pricing", "Service Areas", "Dog Boarding Douglasville". Homepage title is stuffed ("Near Me & In Douglasville & Villa Rica"). |
| Wrong meta descriptions | Boarding page meta describes daycare. Pricing meta says $40/day; the page says $35/day. |
| No structured data | No LocalBusiness schema found. |
| No reviews on the site | No testimonials, no link to Google reviews. |
| Poor conversion path | No contact form, no online request flow. Three PDFs to download and send back. |
| Missing alt text | Hero image has empty alt text. |
| No internal links in body copy | Only nav and footer links. |
| Brand search is crowded | "Dog River Retreat Douglasville GA" returns the county's Dog River park, the reservoir and vacation rentals. |
| Directory mix-up | Care.com shows "Hawkeye Training" at 1171 Mann Rd with Dog River Retreat's description. |

Not yet checked: the Google Business Profile (categories, review count, photos, whether the address is shown) and the live map pack for each target search. Both need a manual look.

## Competitive picture

Organic results for "dog boarding" plus Douglasville, Villa Rica and Carrollton are mostly directories and marketplaces: Rover, Care.com, Wag, BBB, Yellow Pages. Local facility sites barely appear. A real site with real city pages can outrank them.

Map-pack competitors to benchmark (review count, rating, categories, photos):

- Douglasville: Kritters Country Club, Beechwood Trails Pet Lodge, Kingdom K9, Southern Tails Academy
- Winston: Kritter Country Lane Kennels
- Temple: WaterDog Kennels
- Villa Rica: Atlanta West Veterinary Hospital (boarding)
- Carrollton: Critter Care Plus, Karol's Board 'n' Bath, B & J Kennel

## Workstreams

### 1. Google Business Profile (highest impact, owner action)

- [ ] Confirm who owns the profile and get manager access
- [ ] Primary category: the boarding category. Secondary: dog day care
- [ ] Show the street address if the owner agrees (hidden-address profiles rank worse in the pack)
- [ ] Add services with prices, hours, booking link, business description
- [ ] Upload 30+ real photos: land, play areas, sleeping areas, dogs, owner
- [ ] Set up a review request sent by text at every pickup
- [ ] Target: pass the top Douglasville competitor's review count
- [ ] Reply to every review
- [ ] Post an update at least twice a month

### 2. Site rebuild

Proposed stack: Next.js on Vercel, statically generated. Confirm before building.

Sitewide:

- [ ] Name, address, phone in the footer of every page, matching the Business Profile exactly
- [ ] Click-to-call phone in the header on mobile
- [ ] LocalBusiness JSON-LD on every page: name, address, geo, phone, hours, price range, area served, sameAs links
- [ ] FAQ and Service JSON-LD where the content supports it
- [ ] Boarding and daycare request form that replaces the PDFs (dog details, dates, vaccine upload)
- [ ] Real reviews shown on the homepage and service pages, with a link to leave one
- [ ] Embedded Google map on the contact and location pages
- [ ] Descriptive alt text on every image
- [ ] XML sitemap, robots.txt, canonical tags
- [ ] 301 redirects from every current URL
- [ ] Google Search Console property and analytics
- [ ] llms.txt and clear, quotable facts (price, address, hours) for AI search

Pages:

| URL | Target search | Notes |
| --- | --- | --- |
| / | dog boarding Douglasville GA | 18 acres, veteran-owned, reviews, prices, request form |
| /dog-boarding-douglasville | dog boarding Douglasville | Keep URL. 800+ words: daily schedule, sleeping, requirements, holidays, FAQ |
| /dog-daycare-douglasville | dog daycare Douglasville | Keep URL. 800+ words, packages, FAQ |
| /dog-boarding-villa-rica | dog boarding Villa Rica GA | New |
| /dog-boarding-carrollton | dog boarding Carrollton GA | New |
| /dog-boarding-winston | dog boarding Winston GA | New |
| /dog-boarding-lithia-springs | dog boarding Lithia Springs GA | New |
| /dog-boarding-temple | dog boarding Temple GA | New |
| /dog-boarding-bremen | dog boarding Bremen GA | New |
| /atlanta-transportation | dog boarding pickup Atlanta | Keep URL. List the pickup neighborhoods |
| /pricing | dog boarding cost Douglasville | Keep URL. Full price table, policies |
| /where-they-sleep | (supporting) | Keep URL |
| /about-us | (supporting, brand) | Keep URL. Owner story, veteran-owned |
| /photo-gallery | (supporting) | Keep URL |
| /contact-us | (brand, directions) | Keep URL. Address, map, hours, form |
| /service-areas | (hub) | Keep URL. Links to every city page |

City page rules. Each page must have content that is true only for that town:

- Drive time and the usual route from that town to the facility
- Reviews from customers who live there
- Local FAQs (drop-off windows that suit that commute, nearest landmarks)
- Prices and a request form
- No template with the city name swapped

Other URLs on the current site to keep or redirect: /now-hiring-dog-trainer.

### 3. Citations

- [ ] Fix the Care.com listing (Hawkeye Training shown at the Mann Rd address)
- [ ] Claim and correct: BBB, Yelp, Apple Business Connect, Bing Places, Nextdoor, Facebook, Yellow Pages
- [ ] Same name, address and phone everywhere
- [ ] Keep the Sniffspot listing and link it to the site if allowed

### 4. Local links

- [ ] Vets, groomers and trainers in Douglas and Carroll counties (referral partners)
- [ ] Douglas County and Carroll County chambers of commerce
- [ ] Veteran-owned business directories
- [ ] Local rescues and shelters (sponsor or partner)

### 5. Content for search and AI answers

- [ ] How much does dog boarding cost in Douglasville, GA
- [ ] Holiday dog boarding near Douglasville (Thanksgiving, Christmas, spring break, July 4)
- [ ] Dog boarding near the Atlanta airport for travelers
- [ ] Boarding facility versus in-home sitter
- [ ] What to pack and vaccine requirements

### 6. Measurement

- [ ] Baseline before launch: map-pack position for each target search, organic position, review count, monthly enquiries
- [ ] Search Console and Business Profile insights reviewed monthly
- [ ] Local rank grid for Douglasville and Villa Rica
- [ ] Track form submissions and calls

## Order of work

1. Owner answers the open questions below
2. Business Profile fixes and review requests start (no build needed)
3. Site rebuild: sitewide pieces, then service pages, then city pages
4. Launch with redirects, submit sitemap
5. Citations and local links
6. Content pieces
7. Monthly review

## Open questions for the owner

1. Is 1171 Mann Rd the public address, and can it be shown on Google and the site?
2. Who has access to the Google Business Profile, the domain and the GoDaddy account?
3. What are the real business hours and holiday policy?
4. What are the vaccine requirements and capacity limits?
5. Is "Hawkeye Training" a related business at the same address?
6. Can he supply photos and permission to quote customer reviews?
7. Does he want an online request form or to keep phone and email only?
