export type ImagePreviewVariant =
  | "default"
  | "team-avatar"
  | "partner-logo"
  | "banner-wide"
  | "gallery-square"
  | "blog-cover"
  | "blog-author"
  | "event-hero"
  | "event-logo"
  | "project-banner"
  | "achievement-hero";

export type ImagePreviewSize = "field" | "thumb";

type Preset = {
  container: string;
  thumbContainer: string;
  img: string;
  defaultObjectFit: "cover" | "contain";
};

/** Matches public-site framing (team circles, banner crops, gallery squares, etc.). */
export const imagePreviewPresets: Record<ImagePreviewVariant, Preset> = {
  default: {
    container: "relative w-full max-w-sm aspect-video rounded-lg border border-border overflow-hidden bg-muted/20",
    thumbContainer:
      "relative w-28 shrink-0 aspect-video rounded-md border border-border overflow-hidden bg-muted/20",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "team-avatar": {
    container:
      "relative w-full max-w-[9rem] aspect-square rounded-full border-4 border-border overflow-hidden bg-card shadow-sm",
    thumbContainer:
      "relative w-20 shrink-0 aspect-square rounded-full border-2 border-border overflow-hidden bg-card",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "partner-logo": {
    container:
      "relative flex w-full max-w-[8rem] aspect-square items-center justify-center rounded-lg border border-border bg-card p-3",
    thumbContainer:
      "relative flex w-20 shrink-0 aspect-square items-center justify-center rounded-lg border border-border bg-card p-2",
    img: "max-h-full max-w-full",
    defaultObjectFit: "contain",
  },
  "banner-wide": {
    container:
      "relative w-full max-w-xl aspect-[11/4] rounded-lg border border-border overflow-hidden bg-muted/20",
    thumbContainer:
      "relative w-32 shrink-0 aspect-[11/4] rounded-md border border-border overflow-hidden bg-muted/20",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "gallery-square": {
    container:
      "relative w-full max-w-[12rem] aspect-square rounded-lg border border-border overflow-hidden bg-card",
    thumbContainer:
      "relative w-20 shrink-0 aspect-square rounded-md border border-border overflow-hidden bg-card",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "blog-cover": {
    container:
      "relative w-full max-w-md aspect-[16/10] rounded-xl border border-border overflow-hidden bg-muted/20",
    thumbContainer:
      "relative w-28 shrink-0 aspect-[16/10] rounded-lg border border-border overflow-hidden bg-muted/20",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "blog-author": {
    container:
      "relative size-20 rounded-full border border-border overflow-hidden bg-muted/20",
    thumbContainer:
      "relative size-14 shrink-0 rounded-full border border-border overflow-hidden bg-muted/20",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "event-hero": {
    container:
      "relative w-full max-w-xl aspect-[21/9] rounded-lg border border-border overflow-hidden bg-muted/20",
    thumbContainer:
      "relative w-32 shrink-0 aspect-[21/9] rounded-md border border-border overflow-hidden bg-muted/20",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "event-logo": {
    container:
      "relative w-full max-w-[5rem] aspect-square rounded-lg border border-border overflow-hidden bg-card",
    thumbContainer:
      "relative w-16 shrink-0 aspect-square rounded-lg border border-border overflow-hidden bg-card",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "project-banner": {
    container:
      "relative w-full max-w-md aspect-[2/1] rounded-lg border border-border overflow-hidden bg-muted/20",
    thumbContainer:
      "relative w-28 shrink-0 aspect-[2/1] rounded-md border border-border overflow-hidden bg-muted/20",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
  "achievement-hero": {
    container:
      "relative w-full max-w-xl aspect-[16/10] sm:aspect-[21/9] rounded-lg border border-border overflow-hidden bg-muted/20",
    thumbContainer:
      "relative w-28 shrink-0 aspect-[16/10] rounded-md border border-border overflow-hidden bg-muted/20",
    img: "h-full w-full",
    defaultObjectFit: "cover",
  },
};

/** Partners use circular crops when `logoClassName` includes `rounded-full`. */
export function partnerLogoPreviewVariant(
  logoClassName: string | null | undefined,
): ImagePreviewVariant {
  if (logoClassName?.includes("rounded-full")) return "team-avatar";
  return "partner-logo";
}

export function resolveImagePreviewVariant(
  folder: string,
  name: string,
): ImagePreviewVariant {
  switch (name) {
    case "authorImage":
      return "blog-author";
    case "src":
      return "gallery-square";
    case "banner":
    case "bannerLight":
      return "project-banner";
    case "secondaryLogo":
      return "event-logo";
    case "logo":
    case "logoLight":
      return folder === "events" ? "event-logo" : "partner-logo";
    case "image":
      if (folder === "team") return "team-avatar";
      if (folder === "blog") return "blog-cover";
      if (folder === "banners") return "banner-wide";
      if (folder === "events") return "event-hero";
      if (folder === "achievements") return "achievement-hero";
      return "default";
    default:
      if (folder === "team") return "team-avatar";
      if (folder === "gallery") return "gallery-square";
      if (folder === "partners") return "partner-logo";
      if (folder === "projects") return "project-banner";
      return "default";
  }
}