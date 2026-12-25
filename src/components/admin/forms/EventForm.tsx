"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import RepeatableGalleryRows, { type GalleryRow } from "@/components/admin/RepeatableGalleryRows";
import RepeatableProgramPhases from "@/components/admin/RepeatableProgramPhases";
import { AdminFieldset, AdminFormActions } from "@/components/admin/AdminForm";
import { adminInputClass } from "@/components/admin/admin-styles";
import { saveEvent } from "@/app/admin/content-actions";

type EventRecord = {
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
  bodyMarkdown: string;
};

function asStringList(v: unknown): string {
  return Array.isArray(v) ? v.join("\n") : "";
}

function asGallery(v: unknown): GalleryRow[] {
  return Array.isArray(v) ? (v as GalleryRow[]) : [];
}

function asPhases(v: unknown): { title: string; date?: string; description: string }[] {
  return Array.isArray(v) ? (v as { title: string; date?: string; description: string }[]) : [];
}

export default function EventForm({ event }: { event: EventRecord }) {
  return (
    <form action={saveEvent} className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit event: {event.slug}</h1>
      <input type="hidden" name="slug" value={event.slug} />

      <AdminFieldset title="Basics">
        <input name="name" defaultValue={event.name} className={adminInputClass} required />
        <input name="tagline" defaultValue={event.tagline} className={adminInputClass} />
        <textarea name="summary" defaultValue={event.summary} className={`${adminInputClass} min-h-[60px]`} />
        <textarea name="description" defaultValue={event.description} className={`${adminInputClass} min-h-[80px]`} />
        <input name="url" defaultValue={event.url ?? ""} className={adminInputClass} placeholder="Event URL" />
        <select name="status" defaultValue={event.status} className={adminInputClass}>
          <option value="upcoming">upcoming</option>
          <option value="ongoing">ongoing</option>
          <option value="concluded">concluded</option>
        </select>
        <input name="orderNum" type="number" defaultValue={event.orderNum} className={adminInputClass} />
        <input name="tags" defaultValue={asStringList(event.tags).replace(/\n/g, ", ")} className={adminInputClass} placeholder="tags, comma-separated" />
      </AdminFieldset>

      <AdminFieldset title="Branding">
        <ImageField name="image" label="Hero image" defaultValue={event.image} folder="events" />
        <ImageField name="logo" label="Logo" defaultValue={event.logo} folder="events" />
        <ImageField name="secondaryLogo" label="Secondary logo" defaultValue={event.secondaryLogo ?? ""} folder="events" />
      </AdminFieldset>

      <AdminFieldset title="Organizers">
        <input name="role" defaultValue={event.role} className={adminInputClass} />
        <input name="client" defaultValue={event.client} className={adminInputClass} />
        <textarea
          name="eventOrganizers"
          defaultValue={asStringList(event.eventOrganizers)}
          className={`${adminInputClass} min-h-[60px]`}
          placeholder="One organizer per line"
        />
        <textarea name="eventOrganizersNote" defaultValue={event.eventOrganizersNote} className={`${adminInputClass} min-h-[60px]`} />
      </AdminFieldset>

      <AdminFieldset title="Platform copy">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="showPlatformDetails" defaultChecked={event.showPlatformDetails} />
          Show platform details
        </label>
        <textarea name="platformIntro" defaultValue={event.platformIntro ?? ""} className={`${adminInputClass} min-h-[60px]`} />
        <textarea name="problem" defaultValue={event.problem ?? ""} className={`${adminInputClass} min-h-[60px]`} />
        <textarea name="publicExperienceIntro" defaultValue={event.publicExperienceIntro ?? ""} className={`${adminInputClass} min-h-[60px]`} />
        <textarea
          name="publicPlatformFeatures"
          defaultValue={asStringList(event.publicPlatformFeatures)}
          className={`${adminInputClass} min-h-[60px]`}
          placeholder="One feature per line"
        />
        <textarea name="organizerIntro" defaultValue={event.organizerIntro ?? ""} className={`${adminInputClass} min-h-[60px]`} />
        <textarea name="infrastructure" defaultValue={event.infrastructure ?? ""} className={`${adminInputClass} min-h-[60px]`} />
        <textarea name="collaboration" defaultValue={asStringList(event.collaboration)} className={`${adminInputClass} min-h-[60px]`} />
        <textarea name="plannedHighlights" defaultValue={asStringList(event.plannedHighlights)} className={`${adminInputClass} min-h-[60px]`} />
        <textarea name="statusNote" defaultValue={event.statusNote} className={`${adminInputClass} min-h-[60px]`} />
        <input name="partnershipQuote" defaultValue={event.partnershipQuote ?? ""} className={adminInputClass} />
        <input name="partnershipQuoteAttribution" defaultValue={event.partnershipQuoteAttribution ?? ""} className={adminInputClass} />
        <input type="hidden" name="organizerModulesJson" value={JSON.stringify(event.organizerModules ?? [])} />
      </AdminFieldset>

      <AdminFieldset title="Program phases">
        <RepeatableProgramPhases name="programPhasesJson" initial={asPhases(event.programPhases)} />
      </AdminFieldset>

      <AdminFieldset title="Gallery">
        <RepeatableGalleryRows name="galleryJson" initial={asGallery(event.gallery)} folder="events" />
      </AdminFieldset>

      <MarkdownField name="bodyMarkdown" defaultValue={event.bodyMarkdown} label="Long-form body" />
      <AdminFormActions backHref="/admin/events" />
    </form>
  );
}