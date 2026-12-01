// Projects shown in "Selected work". Each slug matches the media in public/assets:
//   public/assets/<slug>.mp4          short silent loop that plays on hover (card)
//   public/assets/full/<slug>.mp4     full reel with sound (case-study player)
//   public/assets/posters/<slug>.jpg  still frame (cards, film strip, loading)
// Highlights describe what is visible in each edit. Edit them freely, and add
// `tools` or `outcome` to any project when you want those sections to appear.

export type Category = "Real estate" | "Brand" | "Story";

export type Project = {
  slug: string;
  title: string;
  category: Category;
  runtime: string;
  client: string;
  role: string;
  summary: string;
  highlights: { title: string; body: string }[];
  tools?: string[];
  outcome?: string;
  colors: [string, string];
};

const ROLE = "Editing, motion graphics";

export const projects: Project[] = [
  {
    slug: "one-percent-back",
    title: "1% Back at Closing",
    category: "Real estate",
    runtime: "0:26",
    client: "Real estate agent, listing reel",
    role: ROLE,
    summary:
      "A presenter-led home tour where big, soft-coloured type lands on each room and the reel ends on the offer: 1% back at closing.",
    highlights: [
      {
        title: "Presenter opener",
        body: "Starts on the driveway with the agent walking toward camera while the first hook words and a $13,000 figure animate in.",
      },
      {
        title: "Type tied to the room",
        body: "Large lavender type is placed in the scene and tied to what is on screen: the kitchen island, the walk-in closet, a running count of rooms.",
      },
      {
        title: "A clear call to action",
        body: "Closes on \u201c1% back at closing. Ask me how\u201d over the covered patio, so the last frame tells the viewer what to do.",
      },
    ],
    colors: ["#2b2a4a", "#4a1830"],
  },
  {
    slug: "open-to-below",
    title: "Open to Below",
    category: "Real estate",
    runtime: "0:36",
    client: "Real estate agent, listing reel",
    role: ROLE,
    summary:
      "A hook-first home tour: heavy gold type over the presenter, a motion-blur whip into drone footage, and script captions across the interiors.",
    highlights: [
      {
        title: "Hook over the presenter",
        body: "Opens with a bold gold \u201cSTOCKS\u201d headline over the agent at the front door before the home is introduced.",
      },
      {
        title: "Speed-blur transition",
        body: "A heavy motion-blur whip links the walk-up to an overhead drone shot of the property.",
      },
      {
        title: "Script callouts",
        body: "Elegant script captions mark features in the kitchen and the double-height living space, and the reel closes on an aerial of the neighbourhood.",
      },
    ],
    colors: ["#1c2a2e", "#5b3a1a"],
  },
  {
    slug: "market-is-shifting",
    title: "The Market Is Shifting",
    category: "Real estate",
    runtime: "0:24",
    client: "Real estate agent, listing reel",
    role: ROLE,
    summary:
      "A price-led hook with the agent at the entrance, bold serif callouts for each feature and a contact card to finish.",
    highlights: [
      {
        title: "Price first",
        body: "The price appears over the agent at the door in the opening seconds, then \u201cBuyers. The market is shifting\u201d sets the angle.",
      },
      {
        title: "Feature callouts",
        body: "Stacked serif captions name what you are seeing: LED-lit tray ceilings, spacious bedrooms, warm ambience.",
      },
      {
        title: "Lower-third close",
        body: "A contact card slides in over the exterior with the agent\u2019s name, brokerage and a call-or-text button.",
      },
    ],
    colors: ["#4a1830", "#2b2a4a"],
  },
  {
    slug: "b-one",
    title: "B One Men\u2019s Fashion Hub",
    category: "Brand",
    runtime: "0:52",
    client: "B One, men\u2019s fashion store",
    role: ROLE,
    summary:
      "A store tour with a presenter. Orange captions mix Hindi and English to name each category, from ethnic wear to pagdis and fabrics.",
    highlights: [
      {
        title: "Storefront bookends",
        body: "Opens and closes at the shop sign so the brand is the first and last thing the viewer sees.",
      },
      {
        title: "Category captions",
        body: "Bold orange words such as ethnic, Jodhpuri and pagdi land in sync with each rack and product the presenter shows.",
      },
      {
        title: "Branded layer",
        body: "A small brand mark stays in the top corner throughout, so the reel still works when it is shared on its own.",
      },
    ],
    colors: ["#5b3a1a", "#4a1830"],
  },
  {
    slug: "final-edit-v3",
    title: "Final Edit v3",
    category: "Brand",
    runtime: "0:38",
    client: "yourxlleo, self-promo",
    role: ROLE,
    summary:
      "A short sketch of the client chat every editor knows: a final_edit_v3 link, a one-line reaction, then a proof reel and a follow outro.",
    highlights: [
      {
        title: "Chat as the hook",
        body: "A messaging UI animates in message by message, including the file link and the \u201cSeen\u201d state, so the joke lands before any footage appears.",
      },
      {
        title: "Proof cut",
        body: "The client\u2019s reaction cuts to a food reel as evidence of the work.",
      },
      {
        title: "Profile outro",
        body: "Ends on the yourxlleo card with a Follow button: freelancer and editor, motion graphics, VFX, reels.",
      },
    ],
    colors: ["#0f3a44", "#2b2a4a"],
  },
  {
    slug: "never-win-a-slam",
    title: "Greatest to Never Win a Slam",
    category: "Story",
    runtime: "2:14",
    client: "Sports commentary, short-form",
    role: ROLE,
    summary:
      "A talking-head tennis explainer lifted by kinetic type, rounded cutaways and sharp colour changes between beats.",
    highlights: [
      {
        title: "Talking head, never static",
        body: "Bold keyword captions, with the key word in red, and a repeated top caption keep a single-camera take moving.",
      },
      {
        title: "Cutaways in a card",
        body: "Match footage drops into a rounded frame with a one-word label such as \u201cConquered\u201d.",
      },
      {
        title: "Palette shifts",
        body: "The edit cuts between the warm interview, black title cards and white cards with red type, so each beat reads at a glance.",
      },
    ],
    colors: ["#4a1830", "#0f3a44"],
  },
];
