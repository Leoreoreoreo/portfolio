export type Category = "apps" | "automation";

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category: Category;
  /** In-site live-preview URL (same-origin or a site that allows iframe embedding). Set this once deployed to enable preview. */
  liveUrl?: string;
  repoUrl?: string;
  /** Shown when there is no public repo / live version, e.g. "internal tool", "in progress". */
  note?: string;
  /** Card thumbnail (cover or real screenshot), placed under public/. */
  image?: string;
  accent?: string;
  year?: string;
}

export const categories: { key: Category; label: string; blurb: string }[] = [
  { key: "apps", label: "Apps & Full-stack", blurb: "web and desktop apps" },
  { key: "automation", label: "Automation / AI", blurb: "turning tedious work into tools" },
];

export const projects: Project[] = [
  {
    slug: "club-management",
    title: "After-School Club Management System",
    description:
      "Management system for a London after-school club, live since September 2026: bookings, daily registers, invoicing, bank-payment matching and parent/staff messaging for around 70 families. I ran discovery with the manager and finance lead and owned requirements, architecture, data-protection choices (per-role access rules in the database, UK/EU hosting) and releases. The code was written by AI coding agents under my direction; a second developer did roughly 20-25% of the build.",
    tags: ["React 19", "TypeScript", "Supabase", "Postgres RLS", "Playwright"],
    category: "apps",
    note: "Client project · live · private repo",
    accent: "#4f8cff",
    year: "2026",
  },
  {
    slug: "vegg-table",
    image: "/projects/vegg-table.png",
    title: "VEGG.TABLE",
    description:
      "Peer-to-peer marketplace for local produce — a 5-person Northcoders capstone built with Clean Architecture. I owned the Produce / User / Likes backend (controllers, services, repositories + tests), added role-based auth with BCrypt and a /health endpoint, and containerised the API and client with Docker Compose.",
    tags: ["Blazor WASM", ".NET 10", "ASP.NET Core", "Docker", "JWT"],
    category: "apps",
    repoUrl: "https://github.com/khalosmoscato/VEGG.TABLE",
    accent: "#7c6bff",
    year: "2026",
  },
  {
    slug: "record-shop",
    image: "/projects/record-shop.png",
    title: "Record Shop",
    description:
      "Full-stack Blazor app: 6 reusable components sharing state via cascading parameters, consuming a 5-endpoint REST API backed by EF Core — full CRUD across front and back end.",
    tags: ["C# .NET 8", "Blazor", "ASP.NET Core", "EF Core"],
    category: "apps",
    repoUrl: "https://github.com/Leoreoreoreo/cs-record-shop-front-end",
    accent: "#4f8cff",
    year: "2026",
  },
  {
    slug: "cleansweep",
    image: "/projects/cleansweep.png",
    title: "CleanSweep",
    description:
      "Cross-platform disk and memory cleaner for Windows & macOS. Built with .NET 10 + Avalonia and an MVVM architecture.",
    tags: ["C# .NET 10", "Avalonia", "MVVM"],
    category: "apps",
    repoUrl: "https://github.com/Leoreoreoreo/CleanSweep",
    accent: "#22d3ee",
    year: "2026",
  },
  {
    slug: "autoeditor",
    image: "/projects/autoeditor.png",
    title: "AutoEditor",
    description:
      "Audio-edit automation pipeline that turns handwritten edit marks into machine-readable cut lists, pairing Whisper.net speech recognition with custom alignment logic — 95.5% token match on hour-long audio, backed by 400+ xUnit tests.",
    tags: ["C# .NET 10", "Whisper.net", "Docker", "xUnit"],
    category: "automation",
    note: "In progress · not public",
    accent: "#22d3ee",
    year: "2026",
  },
  {
    slug: "heavy-processor",
    image: "/projects/heavy-processor.png",
    title: "Heavy Processor",
    description:
      "Internal audiobook post-production pipeline: file ingest, workflow automation, metadata handling and delivery prep. Replaced scattered manual steps; used internally for over a year, saving 2–3 hours per title.",
    tags: ["Python", "Flask", "FFmpeg", "Docker"],
    category: "automation",
    note: "Heavy Entertainment · internal tool",
    accent: "#4f8cff",
    year: "2024",
  },
  {
    slug: "heavy-check",
    image: "/projects/heavy-check.png",
    title: "HeavyCheck",
    description:
      "Internal audiobook QC tool, used daily by my team: turns master audio into text with Whisper, lines it up with the script word by word and shows every difference on the real page with click-to-play audio. In a one-book comparison it produced about 4.5 times fewer wrong differences to dismiss than the cloud service it was built to replace. Its rule: never hide a possible real error. Built with AI coding agents under my direction.",
    tags: ["Python", "FastAPI", "Whisper", "FFmpeg"],
    category: "automation",
    note: "Heavy Entertainment · internal tool",
    accent: "#7c6bff",
    year: "2026",
  },
];
