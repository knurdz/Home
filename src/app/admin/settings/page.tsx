import { prisma } from "@/lib/prisma";
import {
  CommunitySettingsForm,
  ContactSettingsForm,
  IntroVideoForm,
  JoinUsSettingsForm,
} from "@/components/admin/forms/SiteSettingsForm";
import type { CommunityStat, CommunityValue, Protocol } from "@/data/community";

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSetting.findMany({
    where: { key: { in: ["community", "home", "joinUs", "contact"] } },
  });
  const map = Object.fromEntries(settings.map((s) => [s.key, s.value]));

  const community = (map.community ?? {}) as {
    vision?: string;
    mission?: string;
    alwaysBuildingLine?: string;
    protocols?: Protocol[];
    communityStats?: CommunityStat[];
    communityValues?: CommunityValue[];
  };

  const home = (map.home ?? {}) as { introVideoId?: string };
  const joinUs = (map.joinUs ?? {}) as {
    intakeOpen?: boolean;
    headline?: string;
    body?: string;
  };
  const contact = (map.contact ?? {}) as {
    email?: string;
    social?: Record<string, string>;
  };

  return (
    <div className="space-y-12">
      <SettingsPageHeader />
      <IntroVideoForm videoId={home.introVideoId ?? "tovb5B7Ha_U"} />
      <CommunitySettingsForm
        data={{
          vision: community.vision ?? "",
          mission: community.mission ?? "",
          alwaysBuildingLine: community.alwaysBuildingLine ?? "",
          protocols: community.protocols ?? [],
          communityStats: community.communityStats ?? [],
          communityValues: community.communityValues ?? [],
        }}
      />
      <JoinUsSettingsForm data={joinUs} />
      <ContactSettingsForm data={contact} />
    </div>
  );
}

function SettingsPageHeader() {
  return (
    <div>
      <h1 className="text-2xl font-bold mono-font">Site copy</h1>
      <p className="text-muted text-sm mt-1">Edit homepage and about content without raw JSON.</p>
    </div>
  );
}