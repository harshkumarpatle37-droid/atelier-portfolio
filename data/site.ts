// Edit this file to update the site copy.

export const site = {
  name: "yourxlleo",
  tagline: "Turning ideas into visual stories.",
  intro:
    "Freelance video editor making reels with kinetic type, motion graphics and VFX for real estate agents, retail brands and creators.",
  // TODO: add your contact email here. While it is empty the email line is hidden.
  email: "",
  location: "Freelance, remote. DM for projects.",
  disciplines: [
    {
      title: "Video editing",
      text: "Professional, story-first cuts for reels that have to hold attention from the first second.",
    },
    {
      title: "Visual stories",
      text: "Turning ideas into visuals: a hook, a rhythm and a payoff, usually in under a minute.",
    },
    {
      title: "Motion graphics",
      text: "Kinetic type, VFX and reel-ready transitions that move with the story.",
    },
  ],
};

export type Social = {
  id: string;
  name: string;
  handle: string;
  url: string;
  preview: {
    title: string;
    meta: string;
    from: string;
    to: string;
  };
};

// Hover or focus a link to see its preview card.
// TODO: confirm the handle and URL below match your real profile.
export const socials: Social[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@notyour.ashuu",
    url: "https://www.instagram.com/notyour.ashuu?jplx=OXhudGd5dGRtNTEy",
    preview: {
      title: "@notyour.ashuu",
      meta: "Motion graphics, VFX and reels. DM for projects.",
      from: "#2b2a4a",
      to: "#0f3a44",
    },
  },
];
