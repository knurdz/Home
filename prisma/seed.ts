import fs from "fs";
import path from "path";
import matter from "gray-matter";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { projects } from "../src/data/projects";
import { members } from "../src/data/members";
import { teamRoles } from "../src/data/team";
import { bannerSlides } from "../src/data/banners";
import {
  vision,
  mission,
  alwaysBuildingLine,
  protocols,
  communityStats,
  communityValues,
  teamCounts,
} from "../src/data/community";
import { strategicPartner } from "../src/data/strategic-partner";
import partnersData from "../src/data/partners.json";
import {
  deepRewriteMediaJson,
  rewriteMediaPath,
  rewriteMediaPathsInText,
} from "../src/lib/media-paths";

const prisma = new PrismaClient();

function mediaPath(value: string): string {
  return rewriteMediaPath(value) ?? value;
}

function mediaPathOptional(value: unknown): string | null {
  if (value == null || value === "") return null;
  return rewriteMediaPath(String(value)) ?? String(value);
}
const ROOT = process.cwd();

function jsonField(value: unknown) {
  if (value == null) return undefined;
  return JSON.parse(JSON.stringify(value));
}

function mediaJsonField(value: unknown) {
  return jsonField(deepRewriteMediaJson(value));
}

function readMarkdownDir(dir: string): { slug: string; data: Record<string, unknown>; content: string }[] {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf-8");
      const { data, content } = matter(raw);
      return { slug: f.replace(/\.md$/, ""), data, content };
    });
}

function parseDate(value: string | Date): Date {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    throw new Error(`Invalid date: ${value}`);
  }
  return d;
}

async function main() {
  await prisma.$transaction([
    prisma.galleryItem.deleteMany(),
    prisma.bannerSlide.deleteMany(),
    prisma.teamRole.deleteMany(),
    prisma.member.deleteMany(),
    prisma.partner.deleteMany(),
    prisma.strategicPartner.deleteMany(),
    prisma.project.deleteMany(),
    prisma.event.deleteMany(),
    prisma.achievement.deleteMany(),
    prisma.blogPost.deleteMany(),
    prisma.siteSetting.deleteMany(),
  ]);

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@knurdz.org";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "KnurdzAdmin123!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    create: { email: adminEmail, passwordHash },
    update: { passwordHash },
  });

  await prisma.siteSetting.createMany({
    data: [
      {
        key: "community",
        value: JSON.parse(
          JSON.stringify({
            vision,
            mission,
            alwaysBuildingLine,
            protocols,
            communityStats,
            communityValues,
            teamCounts,
          }),
        ),
      },
      {
        key: "home",
        value: {
          heroTitle: ["Build.", "Innovate.", "Together."],
          heroSubtitle:
            "From code to silicon and social impact — Knurdz is where students ship real software, hardware, and community projects.",
          introVideoId: "tovb5B7Ha_U",
        },
      },
      {
        key: "joinUs",
        value: {
          intakeOpen: false,
          headline: "Applications are closed for now",
          body: "We're not taking new join requests through the site at the moment. Follow our channels for the next intake window.",
        },
      },
      {
        key: "contact",
        value: {
          email: "hello@knurdz.org",
          social: {
            linkedin: "https://www.linkedin.com/company/knurdz/",
            github: "https://github.com/knurdz",
            x: "https://x.com/knurdz_org",
            instagram: "https://www.instagram.com/knurdz_org/",
            facebook: "https://www.facebook.com/knurdz.org/",
            tiktok: "https://www.tiktok.com/@knurdz_org",
            youtube: "https://www.youtube.com/@knurdz_org",
            whatsapp: "https://whatsapp.com/channel/0029Vb6kF0yInlQZJ8qJvX0h",
          },
        },
      },
    ],
  });

  await prisma.bannerSlide.createMany({
    data: bannerSlides.map((slide, index) => ({
      id: slide.id,
      image: mediaPath(slide.image),
      title: slide.title,
      description: slide.description,
      badge: slide.badge,
      objectPosition: slide.objectPosition ?? null,
      sortOrder: index,
    })),
  });

  const gallery = JSON.parse(
    fs.readFileSync(path.join(ROOT, "src/data/gallery.json"), "utf-8"),
  ) as {
    events: Array<Record<string, unknown>>;
    projects: Array<Record<string, unknown>>;
    team: Array<Record<string, unknown>>;
  };

  const galleryRows: {
    id: string;
    section: string;
    title: string;
    description: string;
    src: string;
    alt: string;
    date: Date;
    category: string;
    tags: string[];
    sortOrder: number;
  }[] = [];

  let sort = 0;
  for (const section of ["events", "projects", "team"] as const) {
    for (const item of gallery[section] ?? []) {
      galleryRows.push({
        id: String(item.id),
        section,
        title: String(item.title),
        description: String(item.description ?? ""),
        src: mediaPath(String(item.src)),
        alt: String(item.alt ?? item.title),
        date: parseDate(String(item.date)),
        category: String(item.category ?? section),
        tags: Array.isArray(item.tags) ? (item.tags as string[]) : [],
        sortOrder: sort++,
      });
    }
  }
  await prisma.galleryItem.createMany({ data: galleryRows });

  await prisma.strategicPartner.create({
    data: {
      id: "default",
      name: strategicPartner.name,
      logo: mediaPath(strategicPartner.logo),
    },
  });

  await prisma.partner.createMany({
    data: (partnersData as Array<Record<string, unknown>>).map((p, i) => ({
      name: String(p.name),
      logo: mediaPath(String(p.logo)),
      logoLight: mediaPathOptional(p.logoLight),
      logoClassName: p.logoClassName ? String(p.logoClassName) : null,
      website: String(p.website),
      description: String(p.description),
      type: p.type ? String(p.type) : null,
      projects: jsonField(p.projects) ?? [],
      sortOrder: i,
    })),
  });

  await prisma.member.createMany({
    data: members.map((m, i) => ({
      id: m.name.toLowerCase().replace(/\s+/g, "-"),
      name: m.name,
      nickname: m.nickname ?? null,
      role: m.role,
      bio: m.bio,
      image: mediaPath(m.image),
      imageVersion: m.imageVersion ?? null,
      github: m.github ?? null,
      linkedin: m.linkedin ?? null,
      sortOrder: i,
    })),
  });

  await prisma.teamRole.createMany({
    data: teamRoles.map((r, i) => ({
      id: r.id,
      title: r.title,
      memberGithub: r.memberGithub,
      level: r.level,
      sortOrder: i,
    })),
  });

  const mdProjects = readMarkdownDir("src/content/projects");
  const mdBySlug = new Map(mdProjects.map((p) => [p.slug, p]));

  await prisma.project.createMany({
    data: projects.map((p, i) => {
      const md = mdBySlug.get(p.slug);
      const fm = (md?.data ?? {}) as Record<string, unknown>;
      return {
        slug: p.slug,
        name: p.name,
        title: String(fm.title ?? p.name),
        description: String(fm.description ?? p.description),
        tags: (fm.tags as string[]) ?? p.tags,
        branch: String(fm.branch ?? p.branch),
        commit: String(fm.commit ?? p.commit),
        license: fm.license ? String(fm.license) : null,
        upcoming: p.upcoming,
        banner: mediaPath(String(fm.banner ?? "/logo/knurdz-icon.png")),
        bannerLight: mediaPathOptional(fm.bannerLight),
        bodyMarkdown: rewriteMediaPathsInText(md?.content ?? ""),
        sortOrder: i,
      };
    }),
  });

  for (const { slug, data, content } of readMarkdownDir("src/content/events")) {
    const d = data as Record<string, unknown>;
    await prisma.event.create({
      data: {
        slug,
        orderNum: Number(d.order),
        name: String(d.name),
        tagline: String(d.tagline),
        summary: String(d.summary),
        description: String(d.description),
        url: d.url ? String(d.url) : null,
        role: String(d.role),
        client: String(d.client),
        eventOrganizers: jsonField(d.eventOrganizers) ?? [],
        eventOrganizersNote: String(d.eventOrganizersNote),
        image: mediaPath(String(d.image)),
        logo: mediaPath(String(d.logo)),
        secondaryLogo: mediaPathOptional(d.secondaryLogo),
        tags: jsonField(d.tags) ?? [],
        showPlatformDetails: Boolean(d.showPlatformDetails),
        platformIntro: d.platformIntro ? String(d.platformIntro) : null,
        problem: d.problem ? String(d.problem) : null,
        publicExperienceIntro: d.publicExperienceIntro
          ? String(d.publicExperienceIntro)
          : null,
        publicPlatformFeatures: jsonField(d.publicPlatformFeatures),
        organizerIntro: d.organizerIntro ? String(d.organizerIntro) : null,
        organizerModules: mediaJsonField(d.organizerModules),
        infrastructure: d.infrastructure ? String(d.infrastructure) : null,
        collaboration: jsonField(d.collaboration),
        plannedHighlights: jsonField(d.plannedHighlights),
        programPhases: jsonField(d.programPhases),
        statusNote: String(d.statusNote),
        partnershipQuote: d.partnershipQuote ? String(d.partnershipQuote) : null,
        partnershipQuoteAttribution: d.partnershipQuoteAttribution
          ? String(d.partnershipQuoteAttribution)
          : null,
        status: String(d.status),
        gallery: mediaJsonField(d.gallery),
        gallerySections: mediaJsonField(d.gallerySections),
        bodyMarkdown: rewriteMediaPathsInText(content),
      },
    });
  }

  for (const { slug, data, content } of readMarkdownDir("src/content/achievements")) {
    const d = data as Record<string, unknown>;
    await prisma.achievement.create({
      data: {
        slug,
        title: String(d.title),
        date: parseDate(String(d.date)),
        description: String(d.description),
        image: mediaPathOptional(d.image),
        category: d.category ? String(d.category) : null,
        orderNum: Number(d.order),
        gallery: mediaJsonField(d.gallery),
        imagePosition: d.imagePosition ? String(d.imagePosition) : null,
        imageObjectPosition: d.imageObjectPosition
          ? String(d.imageObjectPosition)
          : null,
        imageFit: d.imageFit ? String(d.imageFit) : null,
        imageWidth: d.imageWidth ? Number(d.imageWidth) : null,
        imageHeight: d.imageHeight ? Number(d.imageHeight) : null,
        bodyMarkdown: rewriteMediaPathsInText(content),
      },
    });
  }

  for (const { slug, data, content } of readMarkdownDir("src/content/blog")) {
    const d = data as Record<string, unknown>;
    await prisma.blogPost.create({
      data: {
        slug,
        title: String(d.title),
        date: parseDate(String(d.date)),
        description: String(d.description),
        author: String(d.author),
        authorImage: mediaPathOptional(d.authorImage),
        orderNum: d.order != null ? Number(d.order) : null,
        image: mediaPathOptional(d.image),
        tags: jsonField(d.tags),
        sourceUrl: d.sourceUrl ? String(d.sourceUrl) : null,
        readTime: d.readTime ? String(d.readTime) : null,
        imagePosition: d.imagePosition ? String(d.imagePosition) : null,
        imageObjectPosition: d.imageObjectPosition
          ? String(d.imageObjectPosition)
          : null,
        imageFit: d.imageFit ? String(d.imageFit) : null,
        imageWidth: d.imageWidth ? Number(d.imageWidth) : null,
        imageHeight: d.imageHeight ? Number(d.imageHeight) : null,
        bodyMarkdown: rewriteMediaPathsInText(content),
        published: true,
      },
    });
  }

  console.log("Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());