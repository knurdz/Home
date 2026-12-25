"use client";

import AdminCreatePanel from "@/components/admin/AdminCreatePanel";
import { QuickCreateFields } from "@/components/admin/quick-create/QuickCreateFields";
import {
  createAchievement,
  createBlogPost,
  createEvent,
  createMember,
  createPartner,
  createProject,
} from "@/app/admin/content-actions";
import { createBanner } from "@/app/admin/banners/actions";
import { createGalleryItem } from "@/app/admin/gallery/actions";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ImageField from "@/components/admin/ImageField";

export function ProjectCreatePanel() {
  return (
    <AdminCreatePanel title="New project" description="Opens full editor after create.">
      <QuickCreateFields action={createProject} nameField="name" nameLabel="Project name" />
    </AdminCreatePanel>
  );
}

export function BlogCreatePanel() {
  return (
    <AdminCreatePanel title="New blog post">
      <QuickCreateFields action={createBlogPost} nameLabel="Post title" />
    </AdminCreatePanel>
  );
}

export function AchievementCreatePanel() {
  return (
    <AdminCreatePanel title="New achievement">
      <QuickCreateFields action={createAchievement} />
    </AdminCreatePanel>
  );
}

export function EventCreatePanel() {
  return (
    <AdminCreatePanel title="New event">
      <QuickCreateFields action={createEvent} nameField="name" nameLabel="Event name" showSlug />
    </AdminCreatePanel>
  );
}

export function BannerCreatePanel({ sortOrder }: { sortOrder: number }) {
  return (
    <AdminCreatePanel title="New banner slide">
      <form action={createBanner} className="flex flex-col gap-4">
        <input type="hidden" name="sortOrder" value={sortOrder} />
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="banner-title">Title</FieldLabel>
            <Input id="banner-title" name="title" required />
          </Field>
          <ImageField name="image" label="Image" defaultValue="" folder="banners" required />
        </FieldGroup>
        <Button type="submit">Create slide</Button>
      </form>
    </AdminCreatePanel>
  );
}

export function GalleryCreatePanel({ sortOrder }: { sortOrder: number }) {
  return (
    <AdminCreatePanel title="New gallery item">
      <form action={createGalleryItem} className="flex flex-col gap-4">
        <input type="hidden" name="sortOrder" value={sortOrder} />
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="gal-title">Title</FieldLabel>
            <Input id="gal-title" name="title" required />
          </Field>
          <ImageField name="src" label="Image" defaultValue="" folder="gallery" required />
        </FieldGroup>
        <Button type="submit">Create item</Button>
      </form>
    </AdminCreatePanel>
  );
}

export function PartnerCreatePanel() {
  return (
    <AdminCreatePanel title="New partner">
      <form action={createPartner} className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="partner-name">Name</FieldLabel>
            <Input id="partner-name" name="name" required />
          </Field>
          <ImageField name="logo" label="Logo" defaultValue="" folder="partners" required />
          <Field>
            <FieldLabel htmlFor="partner-web">Website</FieldLabel>
            <Input id="partner-web" name="website" defaultValue="https://" />
          </Field>
        </FieldGroup>
        <Button type="submit">Create partner</Button>
      </form>
    </AdminCreatePanel>
  );
}

export function MemberCreatePanel() {
  return (
    <AdminCreatePanel title="New team member">
      <form action={createMember} className="flex flex-col gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="member-name">Name</FieldLabel>
            <Input id="member-name" name="name" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="member-role">Role label</FieldLabel>
            <Input id="member-role" name="role" placeholder="Member" />
          </Field>
        </FieldGroup>
        <Button type="submit">Create member</Button>
      </form>
    </AdminCreatePanel>
  );
}