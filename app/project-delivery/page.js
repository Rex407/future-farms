import DetailPage from "../../components/DetailPage";
import SiteShell from "../../components/SiteShell";

export const metadata = {
  title: "Agricultural Project Delivery | Future Farms",
  description: "Agricultural project design, planning, implementation support and programme learning.",
};

export default function ProjectDeliveryPage() {
  return (
    <SiteShell>
      <DetailPage
        eyebrow="Project delivery"
        title="From a strong plan to work on the ground."
        description="Agricultural programme design and implementation support, from early planning through field delivery and learning."
        image="/partners.jpg"
        imageAlt="Project team collaborating around a table"
        titleKey="projectDeliveryTitle"
        descriptionKey="projectDeliveryDescription"
        imageKey="projectDelivery"
        galleryKey="projectDelivery"
        galleryTitle="Progress is built together."
        galleryDescription="Show the collaboration, coordination and on-the-ground work behind each programme."
        sections={[
          {
            title: "Design and planning",
            description: "Turn priorities into a practical direction for agricultural programmes and projects.",
            items: ["Project concept and proposal development", "Agricultural project planning", "Implementation planning and workplans"],
          },
          {
            title: "Implementation support",
            description: "Coordinate practical delivery with partners and the teams closest to the work.",
            items: ["Technical implementation support", "Field supervision", "Partner and stakeholder coordination"],
          },
          {
            title: "Learning and accountability",
            description: "Use monitoring and feedback to support responsible delivery and continual improvement.",
            items: ["MEAL system design and support", "Progress monitoring and review", "Learning, reporting and adaptation"],
          },
        ]}
      />
    </SiteShell>
  );
}
