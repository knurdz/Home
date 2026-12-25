"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { assertAdmin } from "@/lib/admin/guard";
import { revalidatePublicContent } from "@/lib/admin/revalidate";
import { slugify, uniqueSlug } from "@/lib/admin/slug";

function tagsFromInput(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function linesFromInput(raw: string): string[] {
  return raw
    .split(/\n|,/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw?.trim()) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function jsonField(value: unknown) {
  return JSON.parse(JSON.stringify(value ?? null));
}

const DEFAULT_EVENT = {
  role: "Organizer",
  client: "Knurdz",
  eventOrganizers: [] as string[],
  eventOrganizersNote: "",
  logo: "/logo/knurdz-icon.png",
  tags: [] as string[],
  showPlatformDetails: false,
  statusNote: "",
  status: "upcoming",
  gallery: [] as string[],
  gallerySections: [] as string[],
  bodyMarkdown: "",
};

// —— Projects ——
export async function createProject(formData: FormData) {
  await assertAdmin();
  const title = String(formData.get("title") ?? formData.get("name") ?? "New project");
  const slug = await uniqueSlug(
    String(formData.get("slug") ?? title),
    async (s) => Boolean(await prisma.project.findUnique({ where: { slug: s } })),
  );
  await prisma.project.create({
    data: {
      slug,
      name: String(formData.get("name") ?? title),
      title,
      description: String(formData.get("description") ?? ""),
      tags: [],
      branch: "main",
      commit: "0000000",
      upcoming: false,
      banner: String(formData.get("banner") ?? "/logo/knurdz-icon.png"),
      bodyMarkdown: "",
      sortOrder: Number(formData.get("sortOrder") ?? 99),
    },
  });
  revalidatePublicContent();
  redirect(`/admin/projects/${slug}`);
}

export async function deleteProject(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  await prisma.project.delete({ where: { slug } });
  revalidatePublicContent();
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function saveProject(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  await prisma.project.update({
    where: { slug },
    data: {
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? ""),
      branch: String(formData.get("branch") ?? "main"),
      commit: String(formData.get("commit") ?? ""),
      tags: tagsFromInput(String(formData.get("tags") ?? "")),
      upcoming: formData.get("upcoming") === "on",
      banner: String(formData.get("banner") ?? ""),
      bannerLight: String(formData.get("bannerLight") ?? "") || null,
      license: String(formData.get("license") ?? "") || null,
      title: String(formData.get("title") ?? ""),
      bodyMarkdown: String(formData.get("bodyMarkdown") ?? ""),
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    },
  });
  revalidatePublicContent();
  revalidatePath(`/admin/projects/${slug}`);
  revalidatePath(`/projects/${slug}`);
}

// —— Blog ——
export async function createBlogPost(formData: FormData) {
  await assertAdmin();
  const title = String(formData.get("title") ?? "New post");
  const slug = await uniqueSlug(
    String(formData.get("slug") ?? title),
    async (s) => Boolean(await prisma.blogPost.findUnique({ where: { slug: s } })),
  );
  await prisma.blogPost.create({
    data: {
      slug,
      title,
      date: new Date(),
      description: "",
      author: "Knurdz",
      bodyMarkdown: "",
      published: false,
    },
  });
  revalidatePublicContent();
  redirect(`/admin/blog/${slug}`);
}

export async function deleteBlogPost(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  await prisma.blogPost.delete({ where: { slug } });
  revalidatePublicContent();
  redirect("/admin/blog");
}

export async function saveBlogPost(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  await prisma.blogPost.update({
    where: { slug },
    data: {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      author: String(formData.get("author") ?? ""),
      published: formData.get("published") === "on",
      bodyMarkdown: String(formData.get("bodyMarkdown") ?? ""),
      image: String(formData.get("image") ?? "") || null,
      authorImage: String(formData.get("authorImage") ?? "") || null,
      tags: tagsFromInput(String(formData.get("tags") ?? "")),
      orderNum: Number(formData.get("orderNum") ?? 0),
      date: new Date(String(formData.get("date"))),
      sourceUrl: String(formData.get("sourceUrl") ?? "") || null,
      readTime: String(formData.get("readTime") ?? "") || null,
      imagePosition: String(formData.get("imagePosition") ?? "") || null,
      imageObjectPosition: String(formData.get("imageObjectPosition") ?? "") || null,
      imageFit: String(formData.get("imageFit") ?? "") || null,
    },
  });
  revalidatePublicContent();
  revalidatePath(`/admin/blog/${slug}`);
  revalidatePath(`/blog/${slug}`);
}

// —— Achievements ——
export async function createAchievement(formData: FormData) {
  await assertAdmin();
  const title = String(formData.get("title") ?? "New achievement");
  const slug = await uniqueSlug(
    String(formData.get("slug") ?? title),
    async (s) => Boolean(await prisma.achievement.findUnique({ where: { slug: s } })),
  );
  const maxOrder = await prisma.achievement.aggregate({ _max: { orderNum: true } });
  await prisma.achievement.create({
    data: {
      slug,
      title,
      date: new Date(),
      description: "",
      orderNum: (maxOrder._max.orderNum ?? 0) + 1,
      bodyMarkdown: "",
    },
  });
  revalidatePublicContent();
  redirect(`/admin/achievements/${slug}`);
}

export async function deleteAchievement(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  await prisma.achievement.delete({ where: { slug } });
  revalidatePublicContent();
  redirect("/admin/achievements");
}

export async function saveAchievement(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  const gallery = parseJson(String(formData.get("galleryJson")), []);
  await prisma.achievement.update({
    where: { slug },
    data: {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      image: String(formData.get("image") ?? "") || null,
      category: String(formData.get("category") ?? "") || null,
      bodyMarkdown: String(formData.get("bodyMarkdown") ?? ""),
      orderNum: Number(formData.get("orderNum") ?? 0),
      date: new Date(String(formData.get("date"))),
      gallery: jsonField(gallery),
      imagePosition: String(formData.get("imagePosition") ?? "") || null,
      imageObjectPosition: String(formData.get("imageObjectPosition") ?? "") || null,
      imageFit: String(formData.get("imageFit") ?? "") || null,
      imageWidth: formData.get("imageWidth")
        ? Number(formData.get("imageWidth"))
        : null,
      imageHeight: formData.get("imageHeight")
        ? Number(formData.get("imageHeight"))
        : null,
    },
  });
  revalidatePublicContent();
  revalidatePath(`/admin/achievements/${slug}`);
  revalidatePath(`/achievements/${slug}`);
}

// —— Events ——
export async function createEvent(formData: FormData) {
  await assertAdmin();
  const name = String(formData.get("name") ?? "New event");
  const slug = await uniqueSlug(
    String(formData.get("slug") ?? name),
    async (s) => Boolean(await prisma.event.findUnique({ where: { slug: s } })),
  );
  const maxOrder = await prisma.event.aggregate({ _max: { orderNum: true } });
  await prisma.event.create({
    data: {
      slug,
      orderNum: (maxOrder._max.orderNum ?? 0) + 1,
      name,
      tagline: "",
      summary: "",
      description: "",
      role: DEFAULT_EVENT.role,
      client: DEFAULT_EVENT.client,
      eventOrganizers: jsonField(DEFAULT_EVENT.eventOrganizers),
      eventOrganizersNote: DEFAULT_EVENT.eventOrganizersNote,
      image: "/logo/knurdz-icon.png",
      logo: DEFAULT_EVENT.logo,
      tags: jsonField(DEFAULT_EVENT.tags),
      showPlatformDetails: DEFAULT_EVENT.showPlatformDetails,
      statusNote: DEFAULT_EVENT.statusNote,
      status: DEFAULT_EVENT.status,
      gallery: jsonField([]),
      gallerySections: jsonField([]),
      bodyMarkdown: DEFAULT_EVENT.bodyMarkdown,
    },
  });
  revalidatePublicContent();
  redirect(`/admin/events/${slug}`);
}

export async function deleteEvent(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  await prisma.event.delete({ where: { slug } });
  revalidatePublicContent();
  redirect("/admin/events");
}

export async function saveEvent(formData: FormData) {
  await assertAdmin();
  const slug = String(formData.get("slug"));
  const gallery = parseJson(String(formData.get("galleryJson")), []);
  const programPhases = parseJson(String(formData.get("programPhasesJson")), []);
  const organizerModules = parseJson(String(formData.get("organizerModulesJson")), []);

  await prisma.event.update({
    where: { slug },
    data: {
      name: String(formData.get("name") ?? ""),
      tagline: String(formData.get("tagline") ?? ""),
      summary: String(formData.get("summary") ?? ""),
      description: String(formData.get("description") ?? ""),
      url: String(formData.get("url") ?? "") || null,
      role: String(formData.get("role") ?? ""),
      client: String(formData.get("client") ?? ""),
      eventOrganizers: linesFromInput(String(formData.get("eventOrganizers") ?? "")),
      eventOrganizersNote: String(formData.get("eventOrganizersNote") ?? ""),
      image: String(formData.get("image") ?? ""),
      logo: String(formData.get("logo") ?? ""),
      secondaryLogo: String(formData.get("secondaryLogo") ?? "") || null,
      tags: tagsFromInput(String(formData.get("tags") ?? "")),
      showPlatformDetails: formData.get("showPlatformDetails") === "on",
      platformIntro: String(formData.get("platformIntro") ?? "") || null,
      problem: String(formData.get("problem") ?? "") || null,
      publicExperienceIntro:
        String(formData.get("publicExperienceIntro") ?? "") || null,
      publicPlatformFeatures: linesFromInput(
        String(formData.get("publicPlatformFeatures") ?? ""),
      ),
      organizerIntro: String(formData.get("organizerIntro") ?? "") || null,
      organizerModules: jsonField(organizerModules),
      infrastructure: String(formData.get("infrastructure") ?? "") || null,
      collaboration: linesFromInput(String(formData.get("collaboration") ?? "")),
      plannedHighlights: linesFromInput(
        String(formData.get("plannedHighlights") ?? ""),
      ),
      programPhases: jsonField(programPhases),
      statusNote: String(formData.get("statusNote") ?? ""),
      partnershipQuote: String(formData.get("partnershipQuote") ?? "") || null,
      partnershipQuoteAttribution:
        String(formData.get("partnershipQuoteAttribution") ?? "") || null,
      status: String(formData.get("status") ?? "concluded"),
      gallery: jsonField(gallery),
      bodyMarkdown: String(formData.get("bodyMarkdown") ?? ""),
      orderNum: Number(formData.get("orderNum") ?? 0),
    },
  });
  revalidatePublicContent();
  revalidatePath(`/admin/events/${slug}`);
  revalidatePath(`/events/${slug}`);
}

// —— Team ——
export async function createMember(formData: FormData) {
  await assertAdmin();
  const name = String(formData.get("name") ?? "New member");
  const id = slugify(name) || `member-${Date.now()}`;
  const existing = await prisma.member.findUnique({ where: { id } });
  const finalId = existing ? `${id}-${Date.now()}` : id;
  const maxOrder = await prisma.member.aggregate({ _max: { sortOrder: true } });
  await prisma.member.create({
    data: {
      id: finalId,
      name,
      role: String(formData.get("role") ?? "Member"),
      bio: "",
      image: "/team/placeholder.jpg",
      sortOrder: (maxOrder._max.sortOrder ?? 0) + 1,
    },
  });
  revalidatePublicContent();
  redirect("/admin/team");
}

export async function deleteMember(formData: FormData) {
  await assertAdmin();
  await prisma.member.delete({ where: { id: String(formData.get("id")) } });
  revalidatePublicContent();
  redirect("/admin/team");
}

export async function createTeamRole(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? `role-${Date.now()}`);
  await prisma.teamRole.create({
    data: {
      id,
      title: String(formData.get("title") ?? "New role"),
      memberGithub: String(formData.get("memberGithub") ?? ""),
      level: Number(formData.get("level") ?? 3),
      sortOrder: Number(formData.get("sortOrder") ?? 99),
    },
  });
  revalidatePublicContent();
  redirect("/admin/team");
}

export async function deleteTeamRole(formData: FormData) {
  await assertAdmin();
  await prisma.teamRole.delete({ where: { id: String(formData.get("id")) } });
  revalidatePublicContent();
  redirect("/admin/team");
}

export async function saveMember(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id"));
  await prisma.member.update({
    where: { id },
    data: {
      name: String(formData.get("name") ?? ""),
      nickname: String(formData.get("nickname") ?? "") || null,
      role: String(formData.get("role") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      image: String(formData.get("image") ?? ""),
      github: String(formData.get("github") ?? "") || null,
      linkedin: String(formData.get("linkedin") ?? "") || null,
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/team");
}

export async function saveTeamRole(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id"));
  await prisma.teamRole.update({
    where: { id },
    data: {
      title: String(formData.get("title") ?? ""),
      memberGithub: String(formData.get("memberGithub") ?? ""),
      level: Number(formData.get("level") ?? 1),
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/team");
}

// —— Partners ——
export async function createPartner(formData: FormData) {
  await assertAdmin();
  const maxOrder = await prisma.partner.aggregate({ _max: { sortOrder: true } });
  await prisma.partner.create({
    data: {
      name: String(formData.get("name") ?? "New partner"),
      logo: String(formData.get("logo") ?? "/partner-logos/placeholder.png"),
      website: String(formData.get("website") ?? "https://"),
      description: "",
      projects: [],
      sortOrder: (maxOrder._max.sortOrder ?? 0) + 1,
    },
  });
  revalidatePublicContent();
  redirect("/admin/partners");
}

export async function deletePartner(formData: FormData) {
  await assertAdmin();
  await prisma.partner.delete({ where: { id: String(formData.get("id")) } });
  revalidatePublicContent();
  redirect("/admin/partners");
}

export async function savePartner(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id"));
  const projects = parseJson(String(formData.get("projectsJson")), []);
  await prisma.partner.update({
    where: { id },
    data: {
      name: String(formData.get("name") ?? ""),
      logo: String(formData.get("logo") ?? ""),
      logoLight: String(formData.get("logoLight") ?? "") || null,
      logoClassName: String(formData.get("logoClassName") ?? "") || null,
      website: String(formData.get("website") ?? ""),
      description: String(formData.get("description") ?? ""),
      type: String(formData.get("type") ?? "") || null,
      projects: jsonField(projects),
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/partners");
}

export async function saveStrategicPartner(formData: FormData) {
  await assertAdmin();
  await prisma.strategicPartner.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      name: String(formData.get("name") ?? ""),
      logo: String(formData.get("logo") ?? ""),
    },
    update: {
      name: String(formData.get("name") ?? ""),
      logo: String(formData.get("logo") ?? ""),
    },
  });
  revalidatePublicContent();
  revalidatePath("/admin/partners");
}
