"use client";

import ImageField from "@/components/admin/ImageField";
import MarkdownField from "@/components/admin/MarkdownField";
import RepeatableGalleryRows, { type GalleryRow } from "@/components/admin/RepeatableGalleryRows";
import RepeatableProgramPhases from "@/components/admin/RepeatableProgramPhases";
import { AdminField, AdminFieldset, AdminFormActions } from "@/components/admin/AdminForm";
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
  const p = event.slug;

  return (
    <form action={saveEvent} className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold mono-font">Edit event: {event.slug}</h1>
      <input type="hidden" name="slug" value={event.slug} />

      <AdminFieldset title="Basics">
        <AdminField label="Name" htmlFor={`${p}-name`}>
          <input id={`${p}-name`} name="name" defaultValue={event.name} className={adminInputClass} required />
        </AdminField>
        <AdminField label="Tagline" htmlFor={`${p}-tagline`}>
          <input id={`${p}-tagline`} name="tagline" defaultValue={event.tagline} className={adminInputClass} />
        </AdminField>
        <AdminField label="Summary" htmlFor={`${p}-summary`}>
          <textarea
            id={`${p}-summary`}
            name="summary"
            defaultValue={event.summary}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Description" htmlFor={`${p}-description`}>
          <textarea
            id={`${p}-description`}
            name="description"
            defaultValue={event.description}
            className={`${adminInputClass} min-h-[80px]`}
          />
        </AdminField>
        <AdminField label="Event URL" htmlFor={`${p}-url`}>
          <input
            id={`${p}-url`}
            name="url"
            defaultValue={event.url ?? ""}
            className={adminInputClass}
            placeholder="Event URL"
          />
        </AdminField>
        <AdminField label="Status" htmlFor={`${p}-status`}>
          <select id={`${p}-status`} name="status" defaultValue={event.status} className={adminInputClass}>
            <option value="upcoming">upcoming</option>
            <option value="ongoing">ongoing</option>
            <option value="concluded">concluded</option>
          </select>
        </AdminField>
        <AdminField label="Order" htmlFor={`${p}-orderNum`}>
          <input
            id={`${p}-orderNum`}
            name="orderNum"
            type="number"
            defaultValue={event.orderNum}
            className={adminInputClass}
          />
        </AdminField>
        <AdminField label="Tags" htmlFor={`${p}-tags`}>
          <input
            id={`${p}-tags`}
            name="tags"
            defaultValue={asStringList(event.tags).replace(/\n/g, ", ")}
            className={adminInputClass}
            placeholder="tags, comma-separated"
          />
        </AdminField>
      </AdminFieldset>

      <AdminFieldset title="Branding">
        <ImageField name="image" label="Hero image" defaultValue={event.image} folder="events" />
        <ImageField name="logo" label="Logo" defaultValue={event.logo} folder="events" />
        <ImageField name="secondaryLogo" label="Secondary logo" defaultValue={event.secondaryLogo ?? ""} folder="events" />
      </AdminFieldset>

      <AdminFieldset title="Organizers">
        <AdminField label="Role" htmlFor={`${p}-role`}>
          <input id={`${p}-role`} name="role" defaultValue={event.role} className={adminInputClass} />
        </AdminField>
        <AdminField label="Client" htmlFor={`${p}-client`}>
          <input id={`${p}-client`} name="client" defaultValue={event.client} className={adminInputClass} />
        </AdminField>
        <AdminField label="Event organizers" htmlFor={`${p}-eventOrganizers`}>
          <textarea
            id={`${p}-eventOrganizers`}
            name="eventOrganizers"
            defaultValue={asStringList(event.eventOrganizers)}
            className={`${adminInputClass} min-h-[60px]`}
            placeholder="One organizer per line"
          />
        </AdminField>
        <AdminField label="Organizers note" htmlFor={`${p}-eventOrganizersNote`}>
          <textarea
            id={`${p}-eventOrganizersNote`}
            name="eventOrganizersNote"
            defaultValue={event.eventOrganizersNote}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
      </AdminFieldset>

      <AdminFieldset title="Platform copy">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="showPlatformDetails" defaultChecked={event.showPlatformDetails} />
          Show platform details
        </label>
        <AdminField label="Platform intro" htmlFor={`${p}-platformIntro`}>
          <textarea
            id={`${p}-platformIntro`}
            name="platformIntro"
            defaultValue={event.platformIntro ?? ""}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Problem" htmlFor={`${p}-problem`}>
          <textarea
            id={`${p}-problem`}
            name="problem"
            defaultValue={event.problem ?? ""}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Public experience intro" htmlFor={`${p}-publicExperienceIntro`}>
          <textarea
            id={`${p}-publicExperienceIntro`}
            name="publicExperienceIntro"
            defaultValue={event.publicExperienceIntro ?? ""}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Public platform features" htmlFor={`${p}-publicPlatformFeatures`}>
          <textarea
            id={`${p}-publicPlatformFeatures`}
            name="publicPlatformFeatures"
            defaultValue={asStringList(event.publicPlatformFeatures)}
            className={`${adminInputClass} min-h-[60px]`}
            placeholder="One feature per line"
          />
        </AdminField>
        <AdminField label="Organizer intro" htmlFor={`${p}-organizerIntro`}>
          <textarea
            id={`${p}-organizerIntro`}
            name="organizerIntro"
            defaultValue={event.organizerIntro ?? ""}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Infrastructure" htmlFor={`${p}-infrastructure`}>
          <textarea
            id={`${p}-infrastructure`}
            name="infrastructure"
            defaultValue={event.infrastructure ?? ""}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Collaboration" htmlFor={`${p}-collaboration`}>
          <textarea
            id={`${p}-collaboration`}
            name="collaboration"
            defaultValue={asStringList(event.collaboration)}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Planned highlights" htmlFor={`${p}-plannedHighlights`}>
          <textarea
            id={`${p}-plannedHighlights`}
            name="plannedHighlights"
            defaultValue={asStringList(event.plannedHighlights)}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Status note" htmlFor={`${p}-statusNote`}>
          <textarea
            id={`${p}-statusNote`}
            name="statusNote"
            defaultValue={event.statusNote}
            className={`${adminInputClass} min-h-[60px]`}
          />
        </AdminField>
        <AdminField label="Partnership quote" htmlFor={`${p}-partnershipQuote`}>
          <input
            id={`${p}-partnershipQuote`}
            name="partnershipQuote"
            defaultValue={event.partnershipQuote ?? ""}
            className={adminInputClass}
          />
        </AdminField>
        <AdminField label="Quote attribution" htmlFor={`${p}-partnershipQuoteAttribution`}>
          <input
            id={`${p}-partnershipQuoteAttribution`}
            name="partnershipQuoteAttribution"
            defaultValue={event.partnershipQuoteAttribution ?? ""}
            className={adminInputClass}
          />
        </AdminField>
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