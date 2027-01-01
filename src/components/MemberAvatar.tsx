"use client";

import { useEffect, useMemo, useState } from "react";
import { Member, withMemberImageVersion } from "@/data/members";
import { rewriteMediaPath } from "@/lib/media-paths";

interface MemberAvatarProps {
  member: Member;
  priority?: boolean;
}

const TEAM_IMAGE_EXTENSIONS = ["png", "jpg", "jpeg"] as const;

function MemberImageAttempt({
  path,
  alt,
  priority,
  onFailed,
}: {
  path: string;
  alt: string;
  priority: boolean;
  onFailed: () => void;
}) {
  const src = rewriteMediaPath(path) ?? path;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={src}
      src={src}
      alt={alt}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
      onError={onFailed}
    />
  );
}

export default function MemberAvatar({
  member,
  priority = false,
}: MemberAvatarProps) {
  const getSlug = () => {
    if (member.github) {
      const parts = member.github.split("/").filter(Boolean);
      return parts[parts.length - 1];
    }
    return member.name.toLowerCase().replace(/\s+/g, "-");
  };

  const slug = getSlug();
  const imageSources = useMemo(() => {
    const sources: string[] = [];
    const add = (p: string) => {
      const versioned = withMemberImageVersion(member, p);
      if (!sources.includes(versioned)) {
        sources.push(versioned);
      }
    };
    if (member.image.startsWith("/")) {
      add(member.image);
    }
    for (const ext of TEAM_IMAGE_EXTENSIONS) {
      add(`/team/${slug}.${ext}`);
    }
    if (member.image && !member.image.startsWith("/")) {
      add(member.image);
    }
    return sources;
  }, [member, slug]);

  const [sourceIndex, setSourceIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setSourceIndex(0);
    setHasError(false);
  }, [member.name, imageSources]);

  const currentPath = imageSources[sourceIndex];

  const handlePathFailed = () => {
    if (sourceIndex < imageSources.length - 1) {
      setSourceIndex((index) => index + 1);
    } else {
      setHasError(true);
    }
  };

  if (hasError || !currentPath) {
    return (
      <div className="w-full h-full flex items-center justify-center text-muted font-bold text-lg bg-card">
        {member.name.substring(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <MemberImageAttempt
      key={currentPath}
      path={currentPath}
      alt={member.name}
      priority={priority}
      onFailed={handlePathFailed}
    />
  );
}