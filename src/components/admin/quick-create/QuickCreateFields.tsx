"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function QuickCreateFields({
  action,
  nameField = "title",
  nameLabel = "Title",
  namePlaceholder = "Title",
  showSlug = true,
  submitLabel = "Create and edit",
}: {
  action: (formData: FormData) => Promise<void>;
  nameField?: string;
  nameLabel?: string;
  namePlaceholder?: string;
  showSlug?: boolean;
  submitLabel?: string;
}) {
  return (
    <form action={action} className="flex flex-col gap-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={nameField}>{nameLabel}</FieldLabel>
          <Input id={nameField} name={nameField} required placeholder={namePlaceholder} />
        </Field>
        {showSlug && (
          <Field>
            <FieldLabel htmlFor="slug">Slug (optional)</FieldLabel>
            <Input id="slug" name="slug" placeholder="auto-generated-from-title" />
          </Field>
        )}
      </FieldGroup>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}