export type Category = "web" | "automation" | "desktop";

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category: Category;
  /** 站内实时预览地址（同源或允许被 iframe 嵌入的站点）。部署上线后填这里即可启用预览。 */
  liveUrl?: string;
  repoUrl?: string;
  /** 没有公开仓库/线上版本时的说明，如「内部工具」「进行中」。 */
  note?: string;
  /** 卡片缩略图（封面或真实截图），放在 public/ 下。 */
  image?: string;
  accent?: string;
  year?: string;
}

export const categories: { key: Category; label: string; blurb: string }[] = [
  { key: "web", label: "Web / 全栈", blurb: "Blazor / .NET 全栈应用" },
  { key: "automation", label: "自动化 / AI", blurb: "把繁琐流程做成工具" },
  { key: "desktop", label: "桌面 / 工具", blurb: "跨平台桌面应用" },
];

export const projects: Project[] = [
  {
    slug: "vegg-table",
    image: "/projects/vegg-table.png",
    title: "VEGG.TABLE",
    description:
      "本地农产品 P2P 市场，5 人 Northcoders 毕业项目，采用 Clean Architecture。我负责 Produce / User / Likes 后端，实现基于角色的鉴权、BCrypt 加密、/health 端点，并用 Docker Compose 容器化前后端。",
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
      "全栈 Blazor 唱片店：6 个可复用组件经级联参数共享状态，对接基于 EF Core 的 5 端点 REST API，前后端完整 CRUD。",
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
      "音频剪辑自动化流水线：把手写剪辑标记转成机器可读的剪切清单，结合 Whisper.net 语音识别与自定义对齐逻辑，小时级音频对齐准确率 95.5%，400+ xUnit 测试。",
    tags: ["C# .NET 10", "Whisper.net", "Docker", "xUnit"],
    category: "automation",
    note: "进行中 · 暂未公开",
    accent: "#22d3ee",
    year: "2026",
  },
  {
    slug: "heavy-processor",
    image: "/projects/heavy-processor.png",
    title: "Heavy Processor",
    description:
      "有声书后期处理内部工具：文件接入、流程自动化、元数据处理、交付准备。替代零散的手工流程，内部使用一年多，每部作品节省 2–3 小时。",
    tags: ["Python", "Flask", "FFmpeg", "Docker"],
    category: "automation",
    note: "Heavy Entertainment 内部工具",
    accent: "#4f8cff",
    year: "2024",
  },
  {
    slug: "heavy-check",
    image: "/projects/heavy-check.png",
    title: "Heavy Check",
    description:
      "有声书 QC 流程工具：编排 AWS Transcribe 任务、导出转写文档、准备脚本 PDF，支撑约一年的质检流程。",
    tags: ["Python", "AWS S3", "AWS Transcribe"],
    category: "automation",
    note: "Heavy Entertainment 内部工具",
    accent: "#7c6bff",
    year: "2023",
  },
  {
    slug: "cleansweep",
    image: "/projects/cleansweep.png",
    title: "CleanSweep",
    description:
      "跨平台磁盘与内存清理工具（Windows & macOS），.NET 10 + Avalonia，MVVM 架构。",
    tags: ["C# .NET 10", "Avalonia", "MVVM"],
    category: "desktop",
    repoUrl: "https://github.com/Leoreoreoreo/CleanSweep",
    accent: "#22d3ee",
    year: "2026",
  },
];
