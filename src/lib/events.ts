import { prisma } from "@/lib/prisma";
import { withDbFallback } from "@/lib/safe-db";
import type {
  EventData,
  EventGalleryItem,
  EventMatter,
} from "@/lib/event-types";

export type {
  EventData,
  EventGalleryItem,
  EventMatter,
  EventStatus,
  OrganizerModule,
  ProgramPhase,
  EventGallerySection,
} from "@/lib/event-types";

export {
  getEventStatusLabel,
  showGalleryComingSoonPlaceholders,
} from "@/lib/event-types";

function normalizeGallery(
  gallery: EventGalleryItem[] | null | undefined,
): EventGalleryItem[] {
  if (!gallery?.length) return [];
  return [...gallery].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

function mapEventRow(row: {
  slug: string;
  orderNum: number;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  url: string | null;
  role: string;
  client: string;
  eventOrganizers: unknown;
  eventOrganizersNote: string;
  image: string;
  logo: string;
  secondaryLogo: string | null;
  tags: unknown;
  showPlatformDetails: boolean;
  platformIntro: string | null;
  problem: string | null;
  publicExperienceIntro: string | null;
  publicPlatformFeatures: unknown;
  organizerIntro: string | null;
  organizerModules: unknown;
  infrastructure: string | null;
  collaboration: unknown;
  plannedHighlights: unknown;
  programPhases: unknown;
  statusNote: string;
  partnershipQuote: string | null;
  partnershipQuoteAttribution: string | null;
  status: string;
  gallery: unknown;
  gallerySections: unknown;
  bodyMarkdown: string;
}): EventData {
  const galleryItems = normalizeGallery(
    row.gallery as EventGalleryItem[] | undefined,
  );
  return {
    slug: row.slug,
    order: row.orderNum,
    name: row.name,
    tagline: row.tagline,
    summary: row.summary,
    description: row.description,
    url: row.url ?? undefined,
    role: row.role,
    client: row.client,
    eventOrganizers: row.eventOrganizers as string[],
    eventOrganizersNote: row.eventOrganizersNote,
    image: row.image,
    logo: row.logo,
    secondaryLogo: row.secondaryLogo ?? undefined,
    tags: row.tags as string[],
    showPlatformDetails: row.showPlatformDetails,
    platformIntro: row.platformIntro ?? undefined,
    problem: row.problem ?? undefined,
    publicExperienceIntro: row.publicExperienceIntro ?? undefined,
    publicPlatformFeatures:
      (row.publicPlatformFeatures as string[] | undefined) ?? undefined,
    organizerIntro: row.organizerIntro ?? undefined,
    organizerModules:
      (row.organizerModules as EventMatter["organizerModules"]) ?? undefined,
    infrastructure: row.infrastructure ?? undefined,
    collaboration: (row.collaboration as string[] | undefined) ?? undefined,
    plannedHighlights:
      (row.plannedHighlights as string[] | undefined) ?? undefined,
    programPhases:
      (row.programPhases as EventMatter["programPhases"]) ?? undefined,
    statusNote: row.statusNote,
    partnershipQuote: row.partnershipQuote ?? undefined,
    partnershipQuoteAttribution:
      row.partnershipQuoteAttribution ?? undefined,
    status: row.status as EventMatter["status"],
    gallery: galleryItems,
    gallerySections:
      (row.gallerySections as EventMatter["gallerySections"]) ?? undefined,
    content: row.bodyMarkdown,
  };
}

export async function getEventBySlug(slug: string): Promise<EventData | null> {
  return withDbFallback(async () => {
    const row = await prisma.event.findUnique({ where: { slug } });
    if (!row) return null;
    return mapEventRow(row);
  }, null);
}

export async function getAllEventSlugs(): Promise<string[]> {
  return withDbFallback(async () => {
    const rows = await prisma.event.findMany({ select: { slug: true } });
    return rows.map((row) => row.slug);
  }, []);
}

export async function getAllEvents(): Promise<EventData[]> {
  return withDbFallback(async () => {
    const rows = await prisma.event.findMany({ orderBy: { orderNum: "asc" } });
    return rows.map(mapEventRow);
  }, []);
}