import { photos, type Photo } from "@/lib/images";
import { prices, type Faq } from "@/lib/site";

/**
 * Atlanta neighborhood pages for boarding with pickup and drop-off.
 *
 * Drive times and roads were looked up on 2026-12-09 with the OpenStreetMap
 * router (OSRM), from each neighborhood's center to the retreat on Mann Road.
 * They are free-flow estimates without traffic; morning rush adds time.
 *
 * Schedule facts come from the owner (2026-12-09): pickups and returns run
 * Monday to Friday only, pickups 7:00 to 8:30am, returns 1:15 to 3:00pm, no
 * transport on weekends or holidays (owners can drive out themselves), and
 * home access is by gate code, building access, garage code, hidden key or
 * lockbox.
 */
export type Neighborhood = {
  slug: string;
  name: string;
  /** Short name for buttons and chips. */
  short: string;
  /** Other confirmed route areas this page also covers. */
  alsoCovers?: string;
  description: string;
  lead: string;
  minutes: string;
  miles: string;
  routeTitle: string;
  route: string;
  accessTitle: string;
  access: string[];
  whyTitle: string;
  why: string[];
  faqs: Faq[];
  photo: Photo;
  position: string;
};

const transportLine =
  prices.atlantaTransport === 0
    ? "pickup and drop-off included"
    : `pickup and drop-off $${prices.atlantaTransport} round trip`;

const scheduleFaq = (name: string): Faq => ({
  q: `Which days do you pick up in ${name}?`,
  a: "Monday through Friday. Pickups run between 7:00 and 8:30am and returns between 1:15 and 3:00pm. Times are estimates and shift with traffic and the route.",
});

const weekendFaq: Faq = {
  q: "What about weekends and holidays?",
  a: "The route does not run on weekends or holidays. If waiting until Monday does not work for your trip, you are welcome to drive out to the retreat in Douglasville yourself, by appointment.",
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "dog-boarding-buckhead",
    name: "Buckhead",
    short: "Buckhead",
    alsoCovers: "Chastain Park",
    description: `Dog boarding for Buckhead and Chastain Park with weekday door-to-door pickup. 18 fenced countryside acres in Douglasville, $${prices.boardingNight} per night, ${transportLine}. Veteran-owned.`,
    lead: "Your dog trades the high-rise for 18 acres of fenced fields, and you never have to drive out to Douglasville. We pick up from your home in Buckhead or around Chastain Park on weekday mornings and bring your dog back on the afternoon you choose.",
    minutes: "about 45 minutes",
    miles: "about 35 miles",
    routeTitle: "I-75, then out I-20 West.",
    route:
      "From Buckhead Village the drive heads down Peachtree and I-75 through Midtown, then west on I-20 to Douglas County, about 35 miles in all. From Chastain Park we usually take I-285 around the west side instead. Your dog rides with us straight to the retreat with no stops at a kennel on the way.",
    accessTitle: "Condos, concierges and gated streets.",
    access: [
      "If you live in a condo tower or apartment building, tell us how the building works, whether that is the concierge, a front desk, a fob or a call box, and we will follow it every time.",
      "Around Chastain Park and the gated streets nearby, a gate code plus a garage code, hidden key or lockbox is all we need. You do not have to be home. If you do not have a lockbox, we can supply one for $10.",
    ],
    whyTitle: "City dog, country stay.",
    why: [
      "Many in-town boarding options keep dogs mostly indoors. At the retreat, dogs spend their days outside in two large fenced grass fields, then sleep in indoor stalls that are heated in winter and cooled in summer.",
      "It suits the dog who has energy to burn after a week of leash walks, and the family who wants a real break from city kennels without adding a drive to Douglasville to every trip.",
    ],
    faqs: [
      scheduleFaq("Buckhead"),
      {
        q: "Can you pick up from a condo building with a concierge?",
        a: "Yes. Tell us how your building handles access, such as the concierge, front desk, a fob or a call box, and we will follow the same steps at pickup and return.",
      },
      {
        q: "Do I need to be home?",
        a: "No. We ask for a gate code, garage code, hidden key or lockbox. If you do not have a lockbox, we can supply one for $10.",
      },
      weekendFaq,
      {
        q: "How long is the ride?",
        a: "About 45 minutes from Buckhead Village without traffic, and a little longer from Chastain Park. Morning rush can add time, which is why pickup windows are estimates.",
      },
    ],
    photo: photos.doodlePair,
    position: "50% 45%",
  },
  {
    slug: "dog-boarding-sandy-springs",
    name: "Sandy Springs",
    short: "Sandy Springs",
    description: `Dog boarding for Sandy Springs with weekday door-to-door pickup. 18 fenced countryside acres in Douglasville, $${prices.boardingNight} per night, ${transportLine}. Veteran-owned.`,
    lead: "Book a countryside stay for your dog without adding a drive across the metro. We collect from your Sandy Springs home on a weekday morning, take the I-285 loop to our 18-acre retreat, and bring your dog home on the afternoon you choose.",
    minutes: "about 45 minutes",
    miles: "about 37 miles",
    routeTitle: "Around the Perimeter, then I-20 West.",
    route:
      "From the City Springs area we take I-285 around the west side of the Perimeter and pick up I-20 West to Douglas County, about 37 miles door to door. Pickups run early, between 7:00 and 8:30am, to stay ahead of the worst of the Perimeter traffic.",
    accessTitle: "Gates, garages and long driveways.",
    access: [
      "Whether you are in a gated neighborhood, a townhome community or a house with a garage keypad, a gate code and a garage code are usually all we need.",
      "No garage code? A hidden key or a lockbox works just as well, and we can supply a lockbox for $10. You do not need to be home for pickup or return.",
    ],
    whyTitle: "A real yard, at a real scale.",
    why: [
      "Plenty of Sandy Springs dogs have a backyard. Ours is 18 acres, with two large fenced grass fields for group play and indoor stalls, heated and cooled, for sleeping.",
      "Pickup on a weekday morning means you can leave for the airport or a work trip without first driving the other way to Douglasville.",
    ],
    faqs: [
      scheduleFaq("Sandy Springs"),
      {
        q: "Do I need to be home for pickup?",
        a: "No. A gate code plus a garage code, hidden key or lockbox is all we need. We can supply a lockbox for $10.",
      },
      weekendFaq,
      {
        q: "How long is the drive to the retreat?",
        a: "About 45 minutes from the City Springs area without traffic, mostly on I-285 and I-20. Rush hour can add time, so pickup windows are estimates.",
      },
      {
        q: "Can my dog do daycare from Sandy Springs?",
        a: "Daycare transportation is limited and only offered when it fits our existing boarding routes. Ask when you request, and we will tell you what is possible.",
      },
    ],
    photo: photos.goldenWalking,
    position: "50% 40%",
  },
  {
    slug: "dog-boarding-brookhaven",
    name: "Brookhaven",
    short: "Brookhaven",
    description: `Dog boarding for Brookhaven with weekday door-to-door pickup. 18 fenced countryside acres in Douglasville, $${prices.boardingNight} per night, ${transportLine}. Veteran-owned.`,
    lead: "Brookhaven is one of the farthest stops on our route, which is exactly why we come to you. We pick up from your home on a weekday morning and bring your dog back on the afternoon you choose, so an 18-acre country stay never means a long drive west.",
    minutes: "45 to 50 minutes",
    miles: "about 38 miles",
    routeTitle: "Across town on I-85, then I-20 West.",
    route:
      "From Brookhaven we head across town toward the Downtown Connector, then west on I-20 to Douglas County, about 38 miles in all. It is a long haul in traffic, and it is the drive we take so you do not have to.",
    accessTitle: "Townhomes, apartments and garage codes.",
    access: [
      "Townhome, apartment building or single-family home with a garage keypad: send us the gate or building instructions once and we will follow them each time.",
      "A garage code, hidden key or lockbox lets us collect without you being home. We can supply a lockbox for $10.",
    ],
    whyTitle: "Room to run, a long way from Peachtree.",
    why: [
      "Your dog spends the stay playing outside in two large fenced grass fields and sleeps in an indoor stall that is heated in winter and cooled in summer.",
      "For Brookhaven families, weekday pickup is the difference between a countryside stay being practical and being a 100-mile round trip twice per visit.",
    ],
    faqs: [
      scheduleFaq("Brookhaven"),
      weekendFaq,
      {
        q: "Do I need to be home?",
        a: "No. A gate or building code plus a garage code, hidden key or lockbox is all we need. We can supply a lockbox for $10.",
      },
      {
        q: "How long will my dog be in the car?",
        a: "About 45 to 50 minutes from Brookhaven without traffic. Rush hour can add time, which is why pickup and return windows are estimates.",
      },
      {
        q: "What should I do before pickup?",
        a: "Please make sure your dog has been fed and has had a chance to go to the bathroom before we arrive.",
      },
    ],
    photo: photos.labsSmiling,
    position: "50% 40%",
  },
  {
    slug: "dog-boarding-vinings",
    name: "Vinings",
    short: "Vinings & Smyrna",
    alsoCovers: "Smyrna",
    description: `Dog boarding for Vinings and Smyrna with weekday door-to-door pickup. 18 fenced countryside acres in Douglasville, about 35 minutes away, $${prices.boardingNight} per night, ${transportLine}. Veteran-owned.`,
    lead: "Vinings and Smyrna are the closest stops on our Atlanta route, about 35 minutes from the retreat. We pick up from your home on a weekday morning and bring your dog back on the afternoon you choose.",
    minutes: "about 35 minutes",
    miles: "about 30 miles",
    routeTitle: "Down I-285, then I-20 West.",
    route:
      "From Vinings or Smyrna we drop down I-285 on the west side and pick up I-20 West to Douglas County, about 30 miles door to door. It is the shortest ride on the Atlanta route.",
    accessTitle: "Apartment gates and call boxes.",
    access: [
      "If you live in an apartment community or townhome with a gate code or call box, send us the instructions once and we will follow them every time.",
      "For houses, a garage code, hidden key or lockbox works well. You do not need to be home, and we can supply a lockbox for $10.",
    ],
    whyTitle: "Thirty-five minutes to 18 acres.",
    why: [
      "Your dog gets two large fenced grass fields for group play and an indoor stall, heated and cooled, for sleeping.",
      "Because Vinings and Smyrna are so close, you can also drive out yourself on a weekend, by appointment.",
    ],
    faqs: [
      scheduleFaq("Vinings and Smyrna"),
      weekendFaq,
      {
        q: "Do you pick up in Smyrna as well as Vinings?",
        a: "Yes. Both are on our scheduled weekday route.",
      },
      {
        q: "Do I need to be home?",
        a: "No. An apartment gate code or call box instructions plus a hidden key, garage code or lockbox is all we need. We can supply a lockbox for $10.",
      },
      {
        q: "How long is the drive?",
        a: "About 35 minutes without traffic, mostly on I-285 and I-20.",
      },
    ],
    photo: photos.doodleAndLab,
    position: "50% 30%",
  },
];

export function neighborhoodBySlug(slug: string): Neighborhood {
  const area = neighborhoods.find((item) => item.slug === slug);
  if (!area) throw new Error(`Unknown neighborhood page: ${slug}`);
  return area;
}

export function neighborhoodTitle(area: Neighborhood) {
  const place = area.alsoCovers ? `${area.name} & ${area.alsoCovers}` : area.name;
  return `Dog Boarding for ${place} with Pickup`;
}
