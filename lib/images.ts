/**
 * The retreat's own photos, taken from the current dogriverretreat.com.
 * Resized to 1600px on the long edge with metadata stripped.
 * Owner permission for reuse is open question 6 in PLAN.md.
 */

export type Photo = { src: string; alt: string; width: number; height: number };

const portrait = { width: 1200, height: 1600 };

export const photos = {
  pack: {
    src: "/images/pack-looking-up.jpg",
    alt: "A group of dogs gathered on the grass at Dog River Retreat, all looking up at the camera",
    width: 1086,
    height: 1448,
  },
  doodleTrot: {
    src: "/images/doodle-trot.jpg",
    alt: "A curly-coated doodle trotting across the play field, with the barn and tractor behind",
    ...portrait,
  },
  doodleShade: {
    src: "/images/doodle-shade.jpg",
    alt: "A golden doodle standing in the fenced play field under the trees",
    ...portrait,
  },
  sniffingPair: {
    src: "/images/sniffing-pair.jpg",
    alt: "A fluffy black-and-white dog and a red dog sniffing around the play field together",
    ...portrait,
  },
  doodlePair: {
    src: "/images/doodle-pair.jpg",
    alt: "Two fluffy doodles in the play yard, one sitting and one standing",
    ...portrait,
  },
  spottedDog: {
    src: "/images/spotted-dog.jpg",
    alt: "A black-and-white spotted dog standing in the play field with its tongue out",
    ...portrait,
  },
  labsSmiling: {
    src: "/images/labs-smiling.jpg",
    alt: "A yellow lab and a golden retriever smiling at the camera, with other dogs playing behind them",
    ...portrait,
  },
  sunRoll: {
    src: "/images/sun-roll.jpg",
    alt: "A yellow lab rolling on its back in the sun",
    ...portrait,
  },
  poodle: {
    src: "/images/poodle-profile.jpg",
    alt: "A curly-coated poodle with a red collar and its tongue out",
    ...portrait,
  },
  doodleAndLab: {
    src: "/images/doodle-and-lab.jpg",
    alt: "A curly tan doodle and a smiling yellow lab standing side by side",
    ...portrait,
  },
  goldenWalking: {
    src: "/images/golden-walking.jpg",
    alt: "A cream golden retriever walking toward the camera with two black dogs behind",
    ...portrait,
  },
  bunnyEars: {
    src: "/images/bunny-ears.jpg",
    alt: "A black lab and a yellow lab sitting on the grass wearing bunny ears",
    ...portrait,
  },
  pointer: {
    src: "/images/pointer-smile.jpg",
    alt: "A brown-and-white pointer grinning on the sand, with a grey dog behind",
    ...portrait,
  },
  stallDoors: {
    src: "/images/stall-doors.jpg",
    alt: "Custom-built wooden stall doors in the sleeping quarters",
    ...portrait,
  },
  sleepingQuarters: {
    src: "/images/sleeping-quarters.jpg",
    alt: "Inside the sleeping quarters: a wide indoor aisle lined with wooden stalls",
    width: 1600,
    height: 1200,
  },
  stallWithLab: {
    src: "/images/stall-with-lab.jpg",
    alt: "A yellow lab sitting on a raised bed inside one of the wooden stalls",
    ...portrait,
  },
} satisfies Record<string, Photo>;
