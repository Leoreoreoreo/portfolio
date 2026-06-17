export type Category = "web" | "automation" | "desktop";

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
  { key: "web", label: "Web / Full-stack", blurb: "Blazor & .NET web apps" },
  { key: "automation", label: "Automation / AI", blurb: "turning tedious work into tools" },
  { key: "desktop", label: "Desktop / Tools", blurb: "cross-platform desktop apps" },
];

export const projects: Project[] = [
  {
    slug: "vegg-table",
    image: "/projects/vegg-table.png",
    title: "VEGG.TABLE",
    description:
      "Peer-to-peer marketplace for local produce — a 5-person Northcoders capstone built with Clean Architecture. I owned the Produce / User / Likes backend (controllers, services, repositories + tests), added role-based auth with BCrypt and a /health endpoint, and containerised the API and client with Docker Compose.",
    tags: ["Blazor WASM", ".NET 10", "ASP.NET Core", "Docker", "JWT"],
    category: "web",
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
    category: "web",
    repoUrl: "https://github.com/Leoreoreoreo/cs-record-shop-front-end",
    accent: "#4f8cff",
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
    title: "Heavy Check",
    description:
      "Audiobook QC workflow tool: orchestrates AWS Transcribe jobs, exports transcript documents and prepares script PDFs — the backbone of the QC process for roughly a year.",
    tags: ["Python", "AWS S3", "AWS Transcribe"],
    category: "automation",
    note: "Heavy Entertainment · internal tool",
    accent: "#7c6bff",
    year: "2023",
  },
  {
    slug: "cleansweep",
    image: "/projects/cleansweep.png",
    title: "CleanSweep",
    description:
      "Cross-platform disk and memory cleaner for Windows & macOS. Built with .NET 10 + Avalonia and an MVVM architecture.",
    tags: ["C# .NET 10", "Avalonia", "MVVM"],
    category: "desktop",
    repoUrl: "https://github.com/Leoreoreoreo/CleanSweep",
    accent: "#22d3ee",
    year: "2026",
  },
];
