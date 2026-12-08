/**
 * Real customer reviews, quoted word for word from Dog River Retreat's public
 * Google Business Profile and Facebook page (copied 2026-12-08). The owner
 * confirmed these clients agreed to be quoted. "…" marks where a longer
 * review was shortened; no words were changed, typos included. Reviewers are
 * shown by first name and last initial only.
 *
 * None of these reviewers said which town they live in, so town pages show a
 * review without claiming it came from that town.
 */

export type Review = {
  text: string;
  who: string;
  /** Short caption under the name, e.g. the dog and the service used. */
  detail: string;
  source: "Google" | "Facebook";
};

/** Badge text: Google reviews have stars, Facebook only has recommendations. */
export function reviewBadge(review: Review): string {
  return review.source === "Google" ? "5-star Google review" : "Recommended on Facebook";
}

export const googleRating = {
  stars: 4.8,
  count: 37,
  url: "https://www.google.com/maps/place/?q=place_id:ChIJgYxTnFMr9YgRvDNvpRgSSD8",
} as const;

/** Homepage cards: one each for boarding, daycare and Atlanta pickup. */
export const homeReviews: Review[] = [
  {
    text: "Currently Luna is on about five medications. The team had no trouble meeting her medical needs. Dog River Retreat gives us peace of mind!",
    who: "Wanda T.",
    detail: "with Luna, a Siberian husky · Boarding",
    source: "Google",
  },
  {
    text: "My pup, Georgie, loves it there. She rushes out of the car to get in when I drop her off. … I especially love that Georgie gets to be outdoors so much and not cooped up in a room like a lot of daycares.",
    who: "Tammy G.",
    detail: "with Georgie · Daycare",
    source: "Google",
  },
  {
    text: "We live east of Midtown, and so we get daycare pick-up and drop-off three days a week, which is super convenient. Our pup Sammy is always so excited to jump in Cruise' car and comes home tired and happy.",
    who: "Iris Y.",
    detail: "with Sammy · Atlanta pickup",
    source: "Google",
  },
];

/** One review per town page, chosen for customers who drop off at the retreat themselves. */
export const cityReviews: Record<string, Review> = {
  "dog-boarding-villa-rica": {
    text: "Knowing that they are having fun playing with other dogs on a farm and not cooped up in a kennel means the world to me.",
    who: "Charles M.",
    detail: "Boarding for two dogs",
    source: "Google",
  },
  "dog-boarding-carrollton": {
    text: "I have a senior dog who needs a lot of hands on care and attention, and they treated him so incredibly well. I received so many pictures and updates that helped me fully relax while I was out of town…",
    who: "Nadia L.",
    detail: "Boarding for a senior dog",
    source: "Google",
  },
  "dog-boarding-winston": {
    text: "I drop them off and pick them up myself since I'm local. They are always exhausted when I pick them up... which is a good thing!",
    who: "Cynthia Q.",
    detail: "with Luna and Charlie",
    source: "Google",
  },
  "dog-boarding-lithia-springs": {
    text: "My dog was very nervous at first, but Cruise and the other staff gave him so much special attention to make him feel at ease. Now he loves it!",
    who: "Rachel P.",
    detail: "with a once-nervous pup",
    source: "Google",
  },
  "dog-boarding-temple": {
    text: "She gets real outdoor time on grass and dirt (not gross turf), fun/safe socialization, and comes home tired and relaxed.",
    who: "Carrie L.",
    detail: "with Taco · Daycare and boarding",
    source: "Google",
  },
  "dog-boarding-bremen": {
    text: "We had to travel last minute, Cruise and Eric were more than accomodating making sure our pups were well taken care of. After 5 days of staying at DRR our dogs came home worn out and happy as can be.",
    who: "Ross H.",
    detail: "Boarding for two dogs",
    source: "Facebook",
  },
};
