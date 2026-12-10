
export const HERO = {
  name: "mazeen chawdhury",
  location: "new york city",
  role: "fullstack engineer",
  bio2: "When I'm not developing, I'm probably asleep, going on trips around the city, or binge watching a show I love.",
  currentRole: "Cliniq",
};

export const EXPERIENCE = [
  {
    company: "Cliniq",
    url: "#",
    role: "Founder",
    period: "August 2026 · Present",
    description: "Creating a new and improved system to help hospital staff deal with less paperwork and help more patients.",
    active: true,
  },
  {
    company: "Payly",
    url: "#",
    role: "Founder",
    period: "August 2026 · Present",
    description: "Building a payment platform for small businesses: invoices, online receipts, and one time, recurring and automatic payments in one place.",
    active: true,
  },
];

export type Project = {
  id: number;
  slug: string;
  title: string;
  label: string;
  description: string;
  tags: string[];
  year: string;
  /** Live link. Leave empty to show the card without a "Visit live site" link. */
  url?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 2,
    slug: "payly",
    title: "Payly",
    label: "Payments for small businesses",
    description:
      "Lets businesses generate invoices, send online receipts, and take one time, recurring and automatic payments.",
    tags: ["fintech", "payments", "invoicing"],
    year: "2026",
  },
  {
    id: 3,
    slug: "exam-solver",
    title: "Exam Solver",
    label: "Two models agree, or a third decides",
    description:
      "Students snap homework or exam questions, even at odd angles. ChatGPT and Gemini both answer; if they match, that's the answer, and if they don't, Claude makes the final call.",
    tags: ["edtech", "openai", "gemini", "claude"],
    year: "2026",
  },
];

export const TOOLS = [
  "Figma",
  "Framer",
  "Next.js",
  "Prisma",
  "PostgreSQL",
  "Supabase",
  "Clerk",
  "Blender",
  "Notion",
  "Linear",
  "Python",
  "Tailwind CSS",
];

export const SOCIAL_LINKS = [
  { label: "LinkedIn",  url: "https://www.linkedin.com/in/mazeenc/" },
  { label: "Resume",   url: "/MCResume.pdf" },
  { label: "Email",     url: "mailto:mazeencdev@gmail.com" },
];

export const SKILL_GROUPS = [
  { title: "Frontend", blurb: "Interfaces that feel calm and fast.", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer"] },
  { title: "Backend & data", blurb: "Auth, databases and APIs that hold up.", items: ["PostgreSQL", "Prisma", "Supabase", "Clerk", "Python"] },
  { title: "Design", blurb: "From first sketch to final pixel.", items: ["Figma", "Framer", "Blender"] },
  { title: "AI & workflow", blurb: "LLMs wired into real products, shipped on schedule.", items: ["OpenAI", "Gemini", "Claude", "Linear", "Notion"] },
];

export const MISSION =
  "I build software that removes friction from everyday life, from hospital paperwork to dealership lots and small business payments, and I make sure it looks as good as it works.";

export const ABOUT = {
  school: "Computer Science student at Manhattan University",
  location: "New York City",
};

export const NAV_LINKS     = [];
export const BRANDS        = [{ name: "Cliniq", label: "Cliniq" }, { name: "Synk", label: "Synk" }];
export const POSTS         = [];
export const FAQS          = [];
export const FOOTER_COLUMNS = [];

export const MILEAGE = {
  slug: "mileage",
  title: "Mileage",
  tagline: "Every dollar, further.",
  kicker: "A budgeting app I built for myself",
  story:
    "I wanted a second car but couldn't answer a simple question: what would it actually cost me each month, given how I really spend? So I built a native Mac app to find out.",
  repo: "https://github.com/mazeencdev/mileage",
  video: "/mileage/demo.mp4",
  poster: "/mileage/poster.jpg",
  platform: "macOS 14+",
  stickers: ["Swift", "SwiftUI", "Swift Charts", "made for me", "0 dependencies"],
  markers: [
    { title: "Weekly spending money", body: "Income minus bills and savings, turned into one number with a daily pace." },
    { title: "Read only bank sync", body: "SimpleFIN pulls transactions in and sorts them into categories, learning from my corrections." },
    { title: "Second car planner", body: "Loan, insurance, gas and upkeep, with a live verdict on what I can comfortably afford." },
    { title: "Always within reach", body: "A menu bar item and a desktop widget showing what's left this week." },
  ],
};

export const SNAPNAMER = {
  slug: "snapnamer",
  title: "SnapNamer",
  tagline: "Every screenshot, named.",
  story:
    "A tiny background app for macOS. Every screenshot I take is copied to my clipboard, read on my Mac with Apple's Vision framework, and filed with a name that says what it is.",
  repo: "https://github.com/mazeencdev/snapnamer",
  video: "/snapnamer/demo.mp4",
  poster: "/snapnamer/poster.jpg",
  platform: "macOS 13+",
  stack: ["Swift", "AppKit", "Vision", "Dispatch", "launchd"],
  // Fictional examples in SnapNamer's real naming format.
  renames: [
    { before: "Screenshot 2026-11-26 at 8.09.19 PM.png", stamp: "2026-11-26 at 20.09.19", app: "Safari", text: "Quarterly Sales Report - Revenue grew 24" },
    { before: "Screenshot 2026-11-25 at 11.42.07 AM.png", stamp: "2026-11-25 at 11.42.07", app: "Figma", text: "Onboarding Flow v3" },
    { before: "Screenshot 2026-11-24 at 3.15.52 PM.png", stamp: "2026-11-24 at 15.15.52", app: "Xcode", text: "Build Succeeded" },
    { before: "Screenshot 2026-11-22 at 9.03.30 PM.png", stamp: "2026-11-22 at 21.03.30", app: "Notes", text: "Trip ideas - Lisbon" },
  ],
  features: [
    { title: "Instant clipboard", body: "Copied the moment you take it, ready to paste." },
    { title: "OCR on your Mac", body: "Vision reads the text. Nothing leaves your Mac." },
    { title: "Names that say what it is", body: "Timestamp, the app you were in, and the biggest text." },
    { title: "Searchable index", body: "A running _index.md plus Spotlight comments." },
    { title: "Invisible", body: "A login agent. No Dock icon, no menu bar clutter." },
  ],
};

export const HAZE = {
  slug: "haze",
  title: "haze",
  tagline: "Your calendar,",
  taglineSoft: "but calmer.",
  story:
    "A native macOS calendar and to-do app with a soft, frosted glass design. It syncs both ways with Apple Calendar and Reminders, so every account on my Mac just shows up.",
  repo: "https://github.com/mazeencdev/haze",
  video: "/haze/demo.mp4",
  poster: "/haze/poster.jpg",
  icon: "/haze/icon.png",
  platform: "macOS 15+",
  stack: ["Swift", "SwiftUI", "EventKit", "MapKit"],
  upNext: [
    { title: "Send Q4 budget to Sarah", tag: "Work", minutes: 24 },
    { title: "Coffee with Ana", tag: "Personal", minutes: 52 },
    { title: "Design review", tag: "Design", minutes: 95 },
  ],
  typing: { text: "Coffee with Ana tomorrow 9am", when: "Tomorrow", time: "9:00 AM", title: "Coffee with Ana" },
  agenda: [
    { time: "08:00", title: "Four ways to see your time", body: "Week, Month, Agenda and Places views, with a live now line and a focus mode.", tone: "sky" },
    { time: "09:30", title: "Sync both ways", body: "Built on EventKit, so iCloud, Google and Exchange calendars sync on their own.", tone: "peach" },
    { time: "11:00", title: "Drag to reschedule", body: "Events snap to 15-minute steps, with trackpad haptics and undo.", tone: "lilac" },
    { time: "13:15", title: "Type it like you'd say it", body: "“Coffee with Ana tomorrow 9am” fills in the date and time for you.", tone: "sage" },
    { time: "15:00", title: "Places that go somewhere", body: "Place search, map previews and one click directions in Apple or Google Maps.", tone: "sky" },
    { time: "17:45", title: "A sky that lives", body: "The background drifts and shifts colour with the time of day.", tone: "peach" },
  ],
};

export type StowClip = {
  id: string;
  kind: "image" | "text" | "link" | "code" | "secret";
  text: string;
  source: string;
  age: string;
  /** Words this clip is "about", used by the meaning search demo. */
  meaning?: string[];
  transform?: { label: string; result: string; note: string };
};

export const STOW = {
  slug: "stow",
  title: "Stow",
  repo: "https://github.com/mazeencdev/stow",
  video: "/stow/demo.mp4",
  poster: "/stow/poster.jpg",
  platform: "macOS 14+",
  tagline: "Everything you copy, one keystroke away.",
  story:
    "A fast, private clipboard manager I built for my Mac. It remembers the text, links, files and screenshots I copy, and ⌘⇧V brings any of them back without stealing focus from the app I'm typing in.",
  clips: [
    {
      id: "pass",
      kind: "image",
      text: "BOARDING PASS · Lisbon (LIS) → San Francisco (SFO) · Flight TP 237",
      source: "Preview · text read from the image",
      age: "3m",
      meaning: ["plane", "ticket", "flight", "travel", "trip", "airport", "boarding"],
    },
    {
      id: "flight",
      kind: "text",
      text: "My flight to Lisbon departs at 7:15am from gate B22",
      source: "Notes",
      age: "27m",
      meaning: ["plane", "ticket", "flight", "travel", "trip", "airport"],
    },
    {
      id: "link",
      kind: "link",
      text: "https://blog.acme.dev/launch-week?utm_source=newsletter&utm_medium=email&id=42",
      source: "Safari",
      age: "1h",
      meaning: ["article", "blog", "launch", "read"],
      transform: { label: "Strip tracking", result: "https://blog.acme.dev/launch-week?id=42", note: "Removed 2 tracking parameters, kept id" },
    },
    {
      id: "json",
      kind: "code",
      text: '{"app":"stow","clips":100000,"private":true}',
      source: "Xcode",
      age: "2h",
      meaning: ["code", "config", "data"],
      transform: {
        label: "Pretty print JSON",
        result: '{\n  "app": "stow",\n  "clips": 100000,\n  "private": true\n}',
        note: "Formatted without reordering keys",
      },
    },
    { id: "secret", kind: "secret", text: "sk_live_51Hx9QaLzT4vR8wP2mK", source: "Terminal", age: "now" },
    {
      id: "k8s",
      kind: "text",
      text: "The kubernetes cluster is back up",
      source: "Slack",
      age: "4h",
      meaning: ["server", "deploy", "infrastructure", "outage"],
    },
    {
      id: "dinner",
      kind: "text",
      text: "Dinner reservation for four at Nopa, Saturday 8pm",
      source: "Messages",
      age: "1d",
      meaning: ["food", "restaurant", "dinner", "weekend", "plans", "eat"],
    },
    {
      id: "parse",
      kind: "code",
      text: "const data = JSON.parse(response.body)",
      source: "VS Code",
      age: "2d",
      meaning: ["code", "javascript", "data"],
    },
  ] as StowClip[],
  tries: [
    { query: "kbrnts", note: "typo tolerant" },
    { query: "jso par", note: "prefix match" },
    { query: "lisbon", note: "text inside a screenshot" },
    { query: "plane ticket", note: "by meaning", semantic: true },
  ],
  features: [
    {
      keys: ["⌘", "⇧", "V"],
      title: "A history you can actually use",
      body: "A floating panel opens over whatever you're in. Your app keeps focus, and return pastes straight into it. Text, rich text, links, files and screenshots are all kept.",
    },
    {
      keys: ["⇥"],
      title: "Find anything",
      body: "Fuzzy search as you type, the words inside screenshots through Apple's text recognition, and a Tab away, search by meaning. All of it on your Mac.",
    },
    {
      keys: ["⌘", "K"],
      title: "Clean it up before you paste",
      body: "Strip tracking from links, pretty print or minify JSON, turn HTML into Markdown, or pull every URL and email out of a block of text.",
    },
    {
      keys: ["⌘", "P"],
      title: "Pins and quick paste",
      body: "Pin the clips you reuse so they stay on top and never get trimmed. ⌘1 to ⌘9 pastes any of the first nine rows instantly.",
    },
  ],
  queue: [
    { field: "Name", value: "Ada Lovelace" },
    { field: "Email", value: "ada@analytical.dev" },
    { field: "Role", value: "Lead Engineer" },
  ],
  secrets: [
    "API keys and tokens from AWS, Stripe, GitHub, OpenAI and more are caught automatically",
    "Shown masked and left out of search",
    "Copying one back asks for Touch ID",
    "Erased after 60 seconds, encrypted in memory until then",
  ],
  stats: [
    { value: "100,000", label: "clips searched in about 10 ms" },
    { value: "0", label: "network connections, no accounts" },
    { value: "60s", label: "before a copied secret is erased" },
  ],
  stack: ["Swift", "AppKit", "SQLite", "Vision", "runs on device"],
};

export const CITY_WORLD = {
  title: "City World Inspections",
  tagline: "Every inspection report, one search away.",
  summary:
    "The vehicle inspection library I built for City World. Staff upload state inspection reports, the app files them by car, and anyone on the team can pull one up in seconds. It is in daily use at City World Ford, Toyota and Hyundai.",
  stores: ["Ford", "Toyota", "Hyundai"],
  video: "/city-world/inspections.mp4",
  poster: "/city-world/poster.jpg",
  duration: 31.6,
  chapters: [
    {
      start: 3.6,
      label: "Batch upload",
      title: "Drop in a stack of scans, get every car filed",
      body: "AI reads the VIN on each page and pulls the stock number from the vAuto export, so a pile of paper becomes searchable records without anyone typing.",
    },
    {
      start: 10.2,
      label: "Search",
      title: "Find any inspection in seconds",
      body: "Search by stock number, VIN, make or model, or scan a VIN with a phone camera right on the lot.",
    },
    {
      start: 16.2,
      label: "Sold tracking",
      title: "Sold cars archive themselves",
      body: "Every morning it checks cityworldford.com by stock number and moves delisted cars into a 30 day sold archive.",
    },
    {
      start: 21.8,
      label: "New inspections",
      title: "Always the latest report",
      body: "Upload a newer inspection and it replaces the old one. The latest date wins, and notes and share links carry over.",
    },
  ],
  benefits: [
    {
      who: "Sales desk",
      title: "Answers while the customer waits",
      body: "When a buyer asks for a car's inspection, the desk pulls it up by stock number or VIN in seconds.",
    },
    {
      who: "On the lot",
      title: "Paper stops piling up",
      body: "Reports are scanned in batches and filed automatically, so nobody sorts or retypes them by hand.",
    },
    {
      who: "Managers",
      title: "Records that match the website",
      body: "Sold cars leave the active list on their own, so what is on file matches what is listed for sale.",
    },
    {
      who: "Everyone",
      title: "One version of every report",
      body: "A newer inspection replaces the old one automatically, so nobody hands out an outdated report.",
    },
  ],
  report: { vin: "1FMUK8DH3TGA20944", stock: "26F1560", car: "2026 Ford Explorer", date: "Nov 4, 2026" },
  stack: ["Next.js", "Supabase", "Prisma", "OpenAI"],
};
