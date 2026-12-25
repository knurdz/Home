import PartnersClient from "@/app/partners/PartnersClient";
import { getPartners, getStrategicPartner } from "@/lib/cms";

export const revalidate = 60;

export default async function PartnersPage() {
  const [partners, strategicPartner] = await Promise.all([
    getPartners(),
    getStrategicPartner(),
  ]);

  const strategic = strategicPartner ?? {
    name: "Brainvave Software Studios",
    logo: "/partner-logos/brainvave.webp",
  };

  return (
    <PartnersClient
      partners={partners}
      strategicName={strategic.name}
      strategicLogo={strategic.logo}
    />
  );
}