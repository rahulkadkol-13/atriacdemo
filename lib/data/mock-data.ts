import type { Announcement, BlogPost, Event, GalleryImage, TeamMember } from "@prisma/client";

export const mockEvents: Event[] = [
  {
    id: "cm1event001",
    title: "Intro to AI Agents",
    description: "Hands-on workshop covering autonomous agents, tool use, and planning strategies.",
    type: "WORKSHOP",
    imageUrl: null,
    date: new Date("2026-04-10T10:00:00.000Z"),
    registerUrl: "https://example.com/register/agents",
    status: "UPCOMING",
    createdAt: new Date("2026-03-01T00:00:00.000Z"),
  },
  {
    id: "cm1event002",
    title: "Atriathon 2026",
    description: "Campus-wide AI hackathon focused on practical, ethical, and impactful products.",
    type: "HACKATHON",
    imageUrl: null,
    date: new Date("2026-05-02T09:00:00.000Z"),
    registerUrl: "https://example.com/register/atriathon",
    status: "UPCOMING",
    createdAt: new Date("2026-03-05T00:00:00.000Z"),
  },
  {
    id: "cm1event003",
    title: "State of LLMs Talk",
    description: "Expert speaker session on multimodal models, retrieval systems, and deployment tradeoffs.",
    type: "TALK",
    imageUrl: null,
    date: new Date("2025-11-12T15:00:00.000Z"),
    registerUrl: null,
    status: "PAST",
    createdAt: new Date("2025-10-22T00:00:00.000Z"),
  },
];

export const mockAnnouncements: Announcement[] = [
  {
    id: "cm1ann001",
    tag: "NOTICE",
    title: "Membership applications for 2026 are now open",
    link: "#",
    createdAt: new Date("2026-03-12T00:00:00.000Z"),
  },
  {
    id: "cm1ann002",
    tag: "RESULT",
    title: "Atriathon pre-qualifier results published",
    link: "#",
    createdAt: new Date("2026-03-10T00:00:00.000Z"),
  },
  {
    id: "cm1ann003",
    tag: "WORKSHOP",
    title: "Agentic AI workshop seats increased to 120",
    link: "#",
    createdAt: new Date("2026-03-08T00:00:00.000Z"),
  },
  {
    id: "cm1ann004",
    tag: "COMMUNITY",
    title: "Weekly build sprint starts this Friday",
    link: "#",
    createdAt: new Date("2026-03-06T00:00:00.000Z"),
  },
];

export const mockTeam: TeamMember[] = [
  {
    id: "cm1team001",
    name: "Aadya Raman",
    role: "President",
    imageUrl: null,
    order: 1,
    isActive: true,
  },
  {
    id: "cm1team002",
    name: "Karthik Narain",
    role: "Technical Lead",
    imageUrl: null,
    order: 2,
    isActive: true,
  },
  {
    id: "cm1team003",
    name: "Meera Swaminathan",
    role: "Design Lead",
    imageUrl: null,
    order: 3,
    isActive: true,
  },
];

export const mockGallery: GalleryImage[] = [
  { id: "cm1gal001", url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f", caption: "Workshop", createdAt: new Date() },
  { id: "cm1gal002", url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952", caption: "Hackathon", createdAt: new Date() },
  { id: "cm1gal003", url: "https://images.unsplash.com/photo-1552664730-d307ca884978", caption: "Talk", createdAt: new Date() },
  { id: "cm1gal004", url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6", caption: "Build Sprint", createdAt: new Date() },
  { id: "cm1gal005", url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b", caption: "Demo Day", createdAt: new Date() },
  { id: "cm1gal006", url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", caption: "Community", createdAt: new Date() },
];

export const mockBlogs: BlogPost[] = [
  {
    id: "cm1blog001",
    title: "How ATRIAC Teams Build AI Products",
    slug: "how-atriac-builds-ai-products",
    excerpt: "A practical look at our product workflow from problem framing to model deployment.",
    content: "ATRIAC teams start from user pain-points, then iterate with rapid prototypes and measurable outcomes.",
    imageUrl: null,
    publishedAt: new Date("2026-03-01T00:00:00.000Z"),
    published: true,
  },
];
