// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

// Your main app's name. Change it here and it updates everywhere it appears.
export const MAIN_PROJECT_NAME = "WaitLess";

export type ProjectStatus = "Launching Soon" | "Prototype" | "Lesson learned" | "In Development" | "Live";

export type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  status: ProjectStatus;
  // Optional link to the live app, repo, or demo. Leave undefined to hide.
  href?: string;
  // Optional screenshot in /public/projects (e.g. "/projects/waitless.png").
  // Until you add one, a clean placeholder frame is shown.
  image?: string;
  // Optional logo in /public/issues, shown on smaller project cards.
  logo?: string;
  // Optional label for the link button (defaults to "Try the demo").
  linkLabel?: string;
  // Optional one-line timeline note, e.g. "Built as an MVP in spring 2026".
  note?: string;
  // "feature" = the cover story. Use it for one project only.
  size: "feature" | "standard";
  // Paragraphs for the feature story. Optional.
  story?: string[];
  // Build tracker on the feature story: the stages, and the index of the one you're on now.
  progress?: { stages: string[]; current: number };
};

export const site = {
  name: "Brandon Zeller",
  url: "https://brandonzeller.co",
  email: "brandonzeller01@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/brandon-z-701502390/",
    github: "https://github.com/bzells11",
  },
  resumePath: "/Brandon_Zeller_Resume.pdf",
  headshot: {
    alt: "Brandon Zeller in a grey suit in a brick colonnade at Fisher Hall, Ohio State's Fisher College of Business",
    width: 944,
    height: 1104,
  },

  seo: {
    title: "Brandon Zeller",
    description:
      "Founder and builder studying Business Administration at Ohio State's Fisher College of Business. Building real products with AI.",
  },

  hero: {
    tagline: "Founder. Builder. Fisher '30.",
    location: "Columbus, OH",
  },

  // The site is laid out like a magazine issue. Bump these whenever you like.
  issue: { number: "01", season: "Fall 2026" },

  // "Every issue" shelf on the back page: past, current, and upcoming. Each issue is one project, and its cover shows that
  // project's icon and wordmark (put the files in /public/issues; either one is optional). When you ship your next big project,
  // add it here as a new issue. "story" is the id of the section on this page that tells its story ("Read the story");
  // "archive" is the id of the project whose write-up opens from its "Learn more" popup instead.
  issues: [
    { number: "00", season: "Spring 2026", headline: "The pilot issue", lead: "REW AI", story: "", icon: "", logo: "/issues/rewai.webp", href: "https://rewai-demo.vercel.app", archive: "rew-ai" },
    { number: "01", season: "Fall 2026", headline: "The founder issue", lead: "WaitLess", story: "waitless", icon: "/issues/waitless-icon.webp", logo: "/issues/waitless-wordmark.webp", href: "", archive: "" },
    { number: "02", season: "Nov 2026", headline: "The undo issue", lead: "Backstep", story: "backstep", icon: "/issues/backstep.webp", logo: "", href: "https://getbackstep.com", archive: "" },
    { number: "03", season: "Coming soon", headline: "The next issue", lead: "Next project", story: "", icon: "", logo: "", href: "", archive: "" },
  ],

  // Links work here: [text](https://example.com)
  about: [
    "I grew up in Syosset, Long Island, and I'm studying Business Administration at Ohio State's Fisher College of Business.",
    "I taught myself to code as a kid by building a game in Unity with C#. Now I design and ship full products using AI tools like Claude Code.",
    "I design websites too. My latest is the new site for [XZellerate](https://www.xzellerate.com), my dad's media company.",
    "Right now I'm most interested in where business and technology overlap, and in entrepreneurship.",
  ],

  // Quick facts shown next to the intro.
  facts: [
    { label: "Hometown", value: "Syosset, Long Island" },
    { label: "School", value: "Ohio State, Fisher College of Business" },
    { label: "Class of", value: "2030" },
    { label: "Based in", value: "Columbus, OH" },
  ],

  projects: [
    {
      id: "main-project",
      name: MAIN_PROJECT_NAME,
      description:
        "An iOS app that aggregates real-time urgent care wait times so people can find the fastest care nearby.",
      tags: ["React Native", "Expo", "Node.js", "Supabase", "Google Places API", "Claude AI"],
      status: "Launching Soon",
      size: "feature",
      // Update "current" as WaitLess moves along (0 = Idea … 4 = App Store).
      progress: { stages: ["Idea", "Design", "Build", "Beta", "App Store"], current: 3 },
      story: [
        "Urgent care wait times are scattered across clinic websites, if they're even posted at all. WaitLess pulls them into one list and sorts the clinics near you by how long you'd actually wait.",
        "It's an iOS app built with React Native and Expo, with a Node.js and Supabase backend and the Google Places API for finding clinics nearby.",
      ],
    },
    {
      id: "rew-ai",
      name: "REW AI",
      description:
        "AI acquisitions agent for real estate wholesalers: texts motivated sellers, qualifies leads through AI conversation, and flags hot deals on a dashboard. It never made it past the prototype. A discovery call with a working real estate agent showed I was solving a problem they didn't have, so I shelved it. Big lesson for me: talk to the people you're building for before you build anything.",
      tags: ["Claude API", "Twilio", "Railway"],
      status: "Lesson learned",
      note: "No. 00 · The pilot issue · Built as an MVP in spring 2026",
      href: "https://rewai-demo.vercel.app",
      logo: "/issues/rewai.webp",
      size: "standard",
    },
    {
      id: "backstep",
      name: "Backstep",
      description: "Undo for everything your AI touches.",
      tags: [],
      story: [
        "Backstep saves a copy of your files and data before an AI coding tool like Claude Code, Cursor, or Claude Desktop makes a change. If something goes wrong, press Ctrl+U and everything goes back to how it was.",
        "It covers project files, commands, and database data and tables in Supabase, Firebase, or Postgres. It's out now, with a free plan that doesn't need a card or an account.",
      ],
      status: "Live",
      note: "No. 02 · The undo issue · Out now and still building",
      href: "https://getbackstep.com",
      linkLabel: "Visit Backstep",
      logo: "/issues/backstep.webp",
      size: "standard",
    },
  ] as Project[],

  experience: [
    {
      role: "Game Master",
      org: "RYCO's Escape Room & Lounge",
      location: "Westbury, NY",
      dates: "Apr 2026 – Present",
      summary:
        "Run live escape room sessions from a control room, monitoring camera feeds and giving players real-time hints.",
    },
    {
      role: "IT Technician",
      org: "Syosset High School IT Department",
      location: "Syosset, NY",
      dates: "Sep 2025 – Jun 2026",
      summary:
        "Diagnosed and repaired student and staff Chromebooks in a daily customer-facing support role.",
    },
    {
      role: "Video & Audio Technician",
      org: "Temple Or Elohim",
      location: "Jericho, NY",
      dates: "Oct 2024 – Jun 2026",
      summary: "Ran the weekly livestream, handling camera work and the audio mix.",
    },
    {
      role: "Junior Counselor",
      org: "Kenwal Day Camp",
      location: "Melville, NY",
      dates: "Summers 2024 & 2026",
      summary:
        "Mentored campers ages 6–9, including one-on-one support for a camper with special needs.",
    },
    {
      role: "Marketing Intern",
      org: "XZellerate Media",
      location: "Syosset, NY",
      dates: "Jun – Aug 2024",
      summary: "Helped run digital marketing campaigns and tracked how they performed.",
    },
  ],

  involvement: [
    { org: "Builders", logo: "/logos/builders.png", detail: "Ohio State", role: "Member", dates: "2026 – Present" },
    { org: "BuckeyeThon", logo: "/logos/buckeyethon.png", logoHeight: "h-9", detail: "Ohio State", role: "Member", dates: "2026 – Present" },
    { org: "Artificial Intelligence Club", detail: "Ohio State", role: "Member", dates: "2026 – Present" },
    { org: "Jewish Buckeyes in Business", detail: "Ohio State", role: "Member", dates: "2026 – Present" },
    { org: "Entrepreneurship Club", detail: "Syosset High School", role: "Treasurer (2025–26) · Member", dates: "2022 – 2026" },
  ],

  honors: [
    { name: "Certificate of Excellence in Business Communications", issuer: "Syosset High School · Spring 2026" },
    { name: "Business Honors Society", issuer: "Syosset High School" },
    { name: "Claude Code 101", issuer: "Anthropic" },
    { name: "Business Management Certification", issuer: "YouScience" },
  ],

  beyond: {
    music: {
      title: "Music",
      body: "I produce music and play guitar. It's how I unwind and stay creative.",
      // Paste a Spotify or SoundCloud *embed* URL here to show a player, e.g.
      // "https://open.spotify.com/embed/track/XXXXXXXX" or
      // "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/you/track"
      embedUrl: "",
    },
    fitness: {
      title: "Fitness",
      body: "The gym keeps me disciplined. Same mindset I bring to building.",
    },
  },

  contact: {
    heading: "Get in touch.",
    copyright: "© 2026 Brandon Zeller",
  },
};
