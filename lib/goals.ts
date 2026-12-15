/**
 * "What we help with" pages. Written only from what the site already says
 * (one-on-one coaching in Saskatoon, the free 30-minute session, working with
 * your body not through pain, trainer not a medical professional). No prices,
 * results, credentials or medical claims. DRAFT: Diana to approve the wording.
 */
export type Goal = {
  slug: string;
  name: string;
  /** Page <title> and H1. */
  title: string;
  description: string;
  lead: string;
  /** One line for the photo cards. */
  short: string;
  image: string;
  forYou: string[];
  weWork: string[];
};

export const GOALS: Goal[] = [
  {
    slug: "getting-stronger",
    name: "Getting stronger",
    title: "Strength training in Saskatoon",
    description:
      "One-on-one strength coaching in Saskatoon with Diana Kovalenko. Start with a free 30-minute session and a plan built around you.",
    lead: "You want to feel stronger in the gym, at home and in everyday life, and you want a plan that fits where you are today.",
    short: "A clear plan for the gym, home and everyday life.",
    image: "/images/goal-strength.webp",
    forYou: [
      "You are new to lifting and not sure where to start.",
      "You have trained before and want a clear plan again.",
      "You want to feel more confident in how you move.",
    ],
    weWork: [
      "A starting point based on how you move today, not a generic program.",
      "Steady steps up, at a pace that feels good for you.",
      "Coaching on technique, so you know what you are doing and why.",
    ],
  },
  {
    slug: "returning-to-training",
    name: "Returning to training",
    title: "Returning to training after time off or injury",
    description:
      "Coaching in Saskatoon for getting back to training after time off or an injury, alongside the guidance of your doctor or physiotherapist.",
    lead: "You have been away from training, or you are coming back after an injury, and you want to rebuild strength and trust in your body.",
    short: "Rebuild after time off or an injury, step by step.",
    image: "/images/goal-return.webp",
    forYou: [
      "You are a youth athlete who wants to get back to your sport.",
      "You are an adult who stopped training and wants to start again.",
      "You are cleared to exercise and want someone to guide the way back.",
    ],
    weWork: [
      "Working with your body, never through pain.",
      "Rebuilding strength and movement quality step by step.",
      "Training alongside your doctor's or physiotherapist's guidance.",
    ],
  },
  {
    slug: "stiff-or-achy-body",
    name: "Stiff or achy body",
    title: "Mobility and gentle strength coaching in Saskatoon",
    description:
      "Gentle one-on-one mobility and strength coaching in Saskatoon for people who feel stiff and want to move more freely.",
    lead: "Everyday movement feels tight or tiring, and you would like to move more freely and feel steadier.",
    short: "Move more freely with gentle strength and mobility.",
    image: "/images/goal-mobility.webp",
    forYou: [
      "You feel stiff after sitting, or when you first get moving.",
      "You want to do more without feeling held back.",
      "You want gentle strength work that suits you.",
    ],
    weWork: [
      "Mobility and strength built together, at your level.",
      "Movements that feel good, adjusted as you go.",
      "A first four-week outline you can follow.",
    ],
  },
];

export const NOT_MEDICAL =
  "Diana is a personal trainer, not a medical professional. She does not diagnose injuries or provide treatment, and training does not replace the care of your doctor or physiotherapist. If you have a diagnosed condition or are under someone's care, check with them first.";
