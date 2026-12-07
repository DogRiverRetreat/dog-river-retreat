import { photos, type Photo } from "@/lib/images";
import { prices, type Faq } from "@/lib/site";

/**
 * Town pages for the local SEO plan (PLAN.md, "City page rules").
 *
 * Drive times, distances and roads were looked up on 2026-12-07 with the
 * OpenStreetMap router (OSRM), measured from each town's center to the
 * BBB-listed address. They are free-flow estimates without traffic and
 * should be checked by the owner before launch.
 *
 * `lastLeg` names the final turns to the retreat. It is only shown when
 * `site.address.showStreet` is on, because the owner has not yet confirmed
 * that the street address can be published.
 */
export type City = {
  slug: string;
  name: string;
  /** "near" for towns within about 25 minutes, "for" for the longer drives. */
  preposition: "near" | "for";
  startPoint: string;
  minutes: string;
  minutesShort: string;
  miles: string;
  leaveBy: string;
  lead: string;
  description: string;
  routeTitle: string;
  route: string;
  lastLeg: string;
  fitTitle: string;
  fit: string[];
  tripTitle: string;
  trip: string;
  tripStats: { label: string; value: string }[];
  faqs: Faq[];
  photo: Photo;
  position: string;
};

const viaStockmar = "Turn right onto Stockmar Road, then left onto Mann Road.";
const rates = `boarding $${prices.boardingNight} per night and daycare $${prices.daycareDay} per day`;
const ratesShort = `Boarding $${prices.boardingNight} per night, daycare $${prices.daycareDay} per day`;

export const cities: City[] = [
  {
    slug: "dog-boarding-villa-rica",
    name: "Villa Rica",
    preposition: "near",
    startPoint: "downtown Villa Rica",
    minutes: "about 12 minutes",
    minutesShort: "12 min",
    miles: "about 5 miles",
    leaveBy: "7:15am",
    lead: "Our 18-acre retreat is in Douglas County, about 5 miles from downtown Villa Rica. That is close enough for a daycare day before work and roomy enough for a week away.",
    description: `Dog boarding and daycare about 12 minutes from downtown Villa Rica, GA. 18 acres, two fenced play fields, ${rates}. Veteran-owned since 2019.`,
    routeTitle: "North on GA-61, then east.",
    route:
      "From downtown Villa Rica, head north on GA-61 (Dallas Highway) for a little over a mile, then turn east. It is about 5 miles door to door.",
    lastLeg: viaStockmar,
    fitTitle: "Close enough for daycare. Roomy enough for a week.",
    fit: [
      "Villa Rica is one of our two closest towns, so both services work well from here. A daycare day is a short hop each way, and boarders get the same fields with an indoor stall at night.",
      "Scheduled transportation is only for Atlanta neighborhoods. From Villa Rica you drop off and pick up at the retreat, by appointment.",
    ],
    tripTitle: "Flying out of Hartsfield-Jackson?",
    trip: "The retreat is a short detour from the drive between Villa Rica and the airport. Dropping your dog with us first adds roughly 15 minutes.",
    tripStats: [
      { label: "Villa Rica to the airport, direct", value: "About 50 min" },
      { label: "With a stop at the retreat", value: "About 65 min" },
    ],
    faqs: [
      {
        q: "How far is Dog River Retreat from Villa Rica?",
        a: "About 5 miles, or roughly 12 minutes from downtown Villa Rica, heading north on GA-61 and then east. Times are estimates without traffic.",
      },
      {
        q: "Is the retreat actually in Villa Rica?",
        a: "No. The retreat is in Douglas County with a Douglasville mailing address, between Villa Rica and Winston. From downtown Villa Rica it is a shorter drive than from downtown Douglasville.",
      },
      {
        q: "Can I drop off for daycare before work?",
        a: "Yes. Drop-off opens at 7:30am, by appointment. Leaving downtown Villa Rica around 7:15am gets you here as we open, and pickup runs until 7:30pm.",
      },
      {
        q: "Does the Atlanta pickup service cover Villa Rica?",
        a: "No. Scheduled transportation is for select Atlanta neighborhoods. Villa Rica customers drop off and pick up at the retreat, which is about 12 minutes away.",
      },
    ],
    photo: photos.doodleAndLab,
    position: "50% 30%",
  },
  {
    slug: "dog-boarding-carrollton",
    name: "Carrollton",
    preposition: "for",
    startPoint: "Adamson Square",
    minutes: "35 to 40 minutes",
    minutesShort: "37 min",
    miles: "about 21 miles",
    leaveBy: "6:50am",
    lead: "Carrollton is our longest local drive: about 21 miles up GA-61 through Villa Rica. For a boarding stay with 18 acres to run on, we think it is worth it.",
    description: `Dog boarding for Carrollton, GA dogs on an 18-acre retreat 35 to 40 minutes away via GA-61. ${ratesShort}, two fenced play fields. Veteran-owned since 2019.`,
    routeTitle: "GA-61 all the way through Villa Rica.",
    route:
      "From Adamson Square, take Bankhead Highway north-east out of town. It becomes GA-61 (Carrollton-Villa Rica Highway), which you follow for about 8 miles into Villa Rica. Keep following GA-61 north past the roundabout, then turn east.",
    lastLeg: viaStockmar,
    fitTitle: "Best for boarding stays.",
    fit: [
      "At around 40 minutes each way, the retreat makes most sense from Carrollton for overnight and longer boarding stays: one drive out, one drive back.",
      "Daycare is open to Carrollton dogs too, and the 10-day pack applies, if the drive fits your day.",
    ],
    tripTitle: "On the way to the airport.",
    trip: "Heading from Carrollton to Hartsfield-Jackson? Dropping your dog at the retreat first adds roughly 20 minutes to the trip.",
    tripStats: [
      { label: "Carrollton to the airport, direct", value: "About 70 min" },
      { label: "With a stop at the retreat", value: "About 90 min" },
    ],
    faqs: [
      {
        q: "How far is Dog River Retreat from Carrollton?",
        a: "About 21 miles, or 35 to 40 minutes from Adamson Square, on GA-61 through Villa Rica. Times are estimates without traffic.",
      },
      {
        q: "Is that too far for daycare?",
        a: `That depends on your day. Daycare is $${prices.daycareDay} per day, or $${prices.daycarePack} for a ${prices.daycarePackDays}-day pack, with drop-off and pickup between 7:30am and 7:30pm by appointment. At roughly 40 minutes each way, most people will find boarding stays the easier fit.`,
      },
      {
        q: "When should I drop off for a boarding stay?",
        a: `Any appointment time between 7:30am and 7:30pm. Leaving Carrollton by about 6:50am gets you here as we open. Pickup on your return day is in the afternoon, and the $${prices.returnDayFee} return-day fee covers that day of daycare.`,
      },
      {
        q: "What happens if my dog needs a vet while I am away?",
        a: "We contact you, your listed veterinarian and your emergency contact first. After hours, at weekends and on holidays we use the emergency room at Carroll County Animal Hospital. If we need to drive your dog there, the charge is $25 per trip.",
      },
    ],
    photo: photos.goldenWalking,
    position: "50% 40%",
  },
  {
    slug: "dog-boarding-winston",
    name: "Winston",
    preposition: "near",
    startPoint: "the center of Winston",
    minutes: "under 10 minutes",
    minutesShort: "9 min",
    miles: "under 4 miles",
    leaveBy: "7:20am",
    lead: "Winston is our nearest neighbor. The retreat is under 4 miles north-west of the center of Winston, less than 10 minutes door to door.",
    description: `Dog boarding and daycare under 10 minutes from Winston, GA. 18 acres, two fenced play fields, ${rates}. About 4 miles from I-20 at Post Road.`,
    routeTitle: "One road, north-west out of Winston.",
    route:
      "From the center of Winston, head north-west toward Villa Rica. It is a single road almost the whole way, and under 4 miles.",
    lastLeg: "Follow Mann Road out of Winston for about 3 miles, keeping left at the fork.",
    fitTitle: "Daycare on your way to work.",
    fit: [
      "Being this close makes daycare easy on a workday. Drop-off opens at 7:30am, and the I-20 interchange at Post Road is about 4 miles from the retreat, so you can drop off and be on the interstate in around 10 minutes.",
      "Boarders from Winston get the same fields by day and an indoor stall at night, a few minutes from home.",
    ],
    tripTitle: "Heading to the airport?",
    trip: "From Winston, dropping your dog at the retreat before a flight adds roughly 15 minutes to the drive to Hartsfield-Jackson.",
    tripStats: [
      { label: "Winston to the airport, direct", value: "About 45 min" },
      { label: "With a stop at the retreat", value: "About 60 min" },
    ],
    faqs: [
      {
        q: "How far is Dog River Retreat from Winston?",
        a: "Under 4 miles, or less than 10 minutes from the center of Winston. Times are estimates without traffic.",
      },
      {
        q: "Is the retreat in Winston or Douglasville?",
        a: "The mailing address is Douglasville, but the retreat is on the Winston side of Douglas County: north-west of the center of Winston and east of Villa Rica.",
      },
      {
        q: "Can I drop off before my commute?",
        a: "Yes. Drop-off opens at 7:30am, by appointment. The I-20 interchange at Post Road is about 4 miles from the retreat, so you can drop off and be on the interstate in around 10 minutes. Pickup runs until 7:30pm.",
      },
      {
        q: "Do I need to book ahead when I live this close?",
        a: "Yes. Every visit, drop-off and pickup is by appointment only, however near you are.",
      },
    ],
    photo: photos.doodleTrot,
    position: "50% 55%",
  },
  {
    slug: "dog-boarding-lithia-springs",
    name: "Lithia Springs",
    preposition: "near",
    startPoint: "Lithia Springs",
    minutes: "about 25 minutes",
    minutesShort: "25 min",
    miles: "about 17 miles",
    leaveBy: "7:05am",
    lead: "From Lithia Springs the retreat is a straight run west on I-20: about 17 miles and 25 minutes, most of it on the interstate.",
    description: `Dog boarding and daycare about 25 minutes west of Lithia Springs, GA on I-20. 18 acres, two fenced play fields, ${rates}. Veteran-owned since 2019.`,
    routeTitle: "West on I-20 to Post Road.",
    route:
      "Join I-20 west at Lee Road and stay on it for about 10 miles to the Post Road exit. Turn north on Post Road toward Winston, and the retreat is about 4 miles from the interstate.",
    lastLeg: "Post Road becomes Mann Road. Follow it for about 3 miles, keeping left at the fork.",
    fitTitle: "A country day out, half an hour from home.",
    fit: [
      "Lithia Springs is on the east side of Douglas County and we are on the west, so the drive is nearly all interstate. In the morning you are heading west, away from Atlanta rather than toward it.",
      "Both boarding and daycare are open to Lithia Springs dogs. Scheduled transportation covers select Atlanta neighborhoods rather than Lithia Springs, so you drop off and pick up at the retreat.",
    ],
    tripTitle: "The airport is the other way.",
    trip: "Hartsfield-Jackson is south-east of Lithia Springs and the retreat is west, so plan the drop-off as its own trip rather than a stop on the way to a flight.",
    tripStats: [
      { label: "Lithia Springs to the retreat and back", value: "About 50 min" },
      { label: "Lithia Springs to the airport", value: "About 35 min" },
    ],
    faqs: [
      {
        q: "How far is Dog River Retreat from Lithia Springs?",
        a: "About 17 miles, or roughly 25 minutes, heading west on I-20 to the Post Road exit. Times are estimates without traffic.",
      },
      {
        q: "I fly out of Hartsfield-Jackson. Is the retreat on my way?",
        a: "No. The airport is about 35 minutes south-east of Lithia Springs and the retreat is about 25 minutes west. Plan the drop-off as a separate trip of about 50 minutes there and back.",
      },
      {
        q: "Can I use the Atlanta pickup service from Lithia Springs?",
        a: "No. Scheduled transportation covers select Atlanta neighborhoods, such as Vinings and Smyrna, and not Lithia Springs. Lithia Springs customers drop off and pick up at the retreat.",
      },
      {
        q: "What time would I need to leave for a 7:30am drop-off?",
        a: "Leaving Lithia Springs around 7:05am gets you here as drop-off opens at 7:30am. Drop-off and pickup are by appointment, and pickup runs until 7:30pm.",
      },
    ],
    photo: photos.spottedDog,
    position: "50% 35%",
  },
  {
    slug: "dog-boarding-temple",
    name: "Temple",
    preposition: "near",
    startPoint: "downtown Temple",
    minutes: "20 to 25 minutes",
    minutesShort: "22 min",
    miles: "about 12 miles",
    leaveBy: "7:05am",
    lead: "Temple to the retreat is about 12 miles east along US-78 and around the edge of Villa Rica: 20 to 25 minutes from downtown.",
    description: `Dog boarding and daycare 20 to 25 minutes east of Temple, GA via US-78. 18 acres, two fenced play fields, ${rates}. Veteran-owned since 2019.`,
    routeTitle: "East on US-78 to Villa Rica.",
    route:
      "From downtown Temple, pick up US-78 and follow it east for about 5 miles. Before downtown Villa Rica, turn left onto Industrial Boulevard (GA-61) and follow GA-61 north past the roundabout, then turn east.",
    lastLeg: viaStockmar,
    fitTitle: "An easy stop on the way east.",
    fit: [
      "From Temple the retreat is to the east, the same direction as Villa Rica, Douglasville and Atlanta. That makes it a short detour on any trip that way.",
      "Both boarding and daycare are open to Temple dogs, with drop-off and pickup at the retreat by appointment.",
    ],
    tripTitle: "Heading to the airport?",
    trip: "Driving from Temple to Hartsfield-Jackson takes just under an hour without traffic. Stopping at the retreat first makes it about an hour and a quarter.",
    tripStats: [
      { label: "Temple to the airport, direct", value: "Just under 1 hr" },
      { label: "With a stop at the retreat", value: "About 75 min" },
    ],
    faqs: [
      {
        q: "How far is Dog River Retreat from Temple?",
        a: "About 12 miles, or 20 to 25 minutes from downtown Temple, heading east on US-78 and north on GA-61 around Villa Rica. Times are estimates without traffic.",
      },
      {
        q: "Is the retreat on the way to Atlanta from Temple?",
        a: "It is a short detour. Stopping at the retreat on the way to Hartsfield-Jackson adds roughly 15 minutes to the drive from Temple.",
      },
      {
        q: "What time would I need to leave for a 7:30am daycare drop-off?",
        a: "Leaving downtown Temple around 7:05am gets you here as drop-off opens at 7:30am. Pickup runs until 7:30pm, and both are by appointment.",
      },
      {
        q: "Do you take dogs from west of Villa Rica?",
        a: "Yes. Temple and Bremen are both in our local service area, for boarding and for daycare.",
      },
    ],
    photo: photos.sniffingPair,
    position: "50% 45%",
  },
  {
    slug: "dog-boarding-bremen",
    name: "Bremen",
    preposition: "for",
    startPoint: "downtown Bremen",
    minutes: "30 to 35 minutes",
    minutesShort: "32 min",
    miles: "about 19 miles",
    leaveBy: "6:55am",
    lead: "Bremen is the western edge of our local service area: about 19 miles east along US-78, or 30 to 35 minutes from downtown.",
    description: `Dog boarding for Bremen, GA dogs on an 18-acre retreat 30 to 35 minutes east via US-78. ${ratesShort}, two fenced play fields. Veteran-owned since 2019.`,
    routeTitle: "East on US-78 through Temple.",
    route:
      "From downtown Bremen, follow US-78 (Pacific Avenue) east for about 12 miles, through Temple. Before downtown Villa Rica, turn left onto Industrial Boulevard (GA-61) and follow GA-61 north past the roundabout, then turn east.",
    lastLeg: viaStockmar,
    fitTitle: "Worth it for a stay. Handy when you are heading east.",
    fit: [
      "With about half an hour each way, Bremen dogs mostly suit boarding stays: one trip out before you travel, one trip back when you return.",
      "Daycare is open to Bremen dogs as well. It works best on a day when you are already driving east toward Douglasville or Atlanta.",
    ],
    tripTitle: "Catching a flight?",
    trip: "The retreat is a short detour from the drive between Bremen and Hartsfield-Jackson. Dropping your dog with us first adds roughly 15 minutes.",
    tripStats: [
      { label: "Bremen to the airport, direct", value: "65 to 70 min" },
      { label: "With a stop at the retreat", value: "About 85 min" },
    ],
    faqs: [
      {
        q: "How far is Dog River Retreat from Bremen?",
        a: "About 19 miles, or 30 to 35 minutes from downtown Bremen, heading east on US-78 through Temple. Times are estimates without traffic.",
      },
      {
        q: "Is Bremen too far for daycare?",
        a: `Daycare is open to Bremen dogs at $${prices.daycareDay} per day. With about half an hour each way, it suits a day when you are already heading east, toward Douglasville or Atlanta.`,
      },
      {
        q: "When do I collect my dog after a boarding stay?",
        a: `Pickup on your return day is in the afternoon, by appointment, and you are back in Bremen about half an hour later. The $${prices.returnDayFee} return-day fee covers that day of daycare.`,
      },
      {
        q: "What time would I need to leave for a 7:30am drop-off?",
        a: "Leaving downtown Bremen by about 6:55am gets you here as drop-off opens at 7:30am.",
      },
    ],
    photo: photos.bunnyEars,
    position: "50% 40%",
  },
];

export function cityBySlug(slug: string): City {
  const city = cities.find((item) => item.slug === slug);
  if (!city) throw new Error(`Unknown city page: ${slug}`);
  return city;
}

/** "Dog Boarding near Villa Rica, GA" for titles, or sentence case for headings. */
export function cityTitle(city: City, sentenceCase = false) {
  return `Dog ${sentenceCase ? "boarding" : "Boarding"} ${city.preposition} ${city.name}, GA`;
}
