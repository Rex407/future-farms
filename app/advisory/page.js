import DetailPage from "../../components/DetailPage";
import SiteShell from "../../components/SiteShell";

export const metadata = {
  title: "Agricultural Advisory | Future Farms",
  description: "Practical crop, livestock, climate-smart agriculture and agribusiness advisory services.",
};

export default function AdvisoryPage() {
  return (
    <SiteShell>
      <DetailPage
        eyebrow="Agricultural advisory"
        title="Practical guidance, rooted in the field."
        description="Technical and business advice to help farmers, cooperatives and agricultural enterprises make informed decisions."
        image="/hero-farm.jpg"
        imageAlt="Cultivated field in warm evening light"
        titleKey="advisoryTitle"
        descriptionKey="advisoryDescription"
        imageKey="advisory"
        galleryKey="advisory"
        galleryTitle="Good advice begins in the field."
        galleryDescription="See the people, practices and landscapes behind practical agricultural guidance."
        sections={[
          {
            title: "Farm production",
            description: "On-farm guidance shaped around production goals, available resources and local conditions.",
            items: ["Crop and livestock production advice", "Good Agricultural Practices", "Integrated Pest Management", "Horticulture and irrigation"],
          },
          {
            title: "Climate-smart agriculture",
            description: "Practical approaches to sustainable production and more resilient farming systems.",
            items: ["Climate-smart and conservation agriculture", "Soil and water management", "Agroforestry and sustainable land use"],
          },
          {
            title: "Agribusiness support",
            description: "Business and market-focused support to strengthen agricultural enterprises.",
            items: ["Farm business planning", "Enterprise and value chain development", "Market research and buyer linkages"],
          },
        ]}
      />
    </SiteShell>
  );
}
