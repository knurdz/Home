import AboutClient from "@/app/about/AboutClient";
import {
  getBannerSlides,
  getCommunityBundle,
  getGalleryItems,
} from "@/lib/cms";

export const revalidate = 60;

export default async function AboutPage() {
  const [bannerSlides, community, galleryItems] = await Promise.all([
    getBannerSlides(),
    getCommunityBundle(),
    getGalleryItems(),
  ]);

  return (
    <AboutClient
      bannerSlides={bannerSlides}
      vision={community.vision}
      mission={community.mission}
      alwaysBuildingLine={community.alwaysBuildingLine}
      communityStats={community.communityStats}
      communityValues={community.communityValues}
      protocols={community.protocols}
      galleryItems={galleryItems}
    />
  );
}