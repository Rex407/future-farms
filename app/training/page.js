import DetailPage from "../../components/DetailPage";
import SiteShell from "../../components/SiteShell";

export const metadata = {
  title: "Agricultural Training | Future Farms",
  description: "Farmer training, Training of Trainers and agricultural capacity building.",
};

export default function TrainingPage() {
  return (
    <SiteShell>
      <DetailPage
        eyebrow="Training & capacity building"
        title="Building skills that grow beyond the training."
        description="Practical learning for farmers, cooperatives and extension teams—designed to strengthen knowledge and confidence."
        image="/farmers.jpg"
        imageAlt="Hands tending young plants in a field"
        titleKey="trainingTitle"
        descriptionKey="trainingDescription"
        imageKey="training"
        galleryKey="training"
        galleryTitle="Learning grows through practice."
        galleryDescription="Capture hands-on learning, shared knowledge and skills in action."
        sections={[
          {
            title: "Farmer learning",
            description: "Relevant, practical training that connects agricultural knowledge with everyday decisions.",
            items: ["Crop and livestock production", "Climate-smart agriculture", "Farm business and market readiness"],
          },
          {
            title: "Training of Trainers",
            description: "Support for people who share knowledge and facilitate learning in their communities.",
            items: ["Training of Trainers programmes", "Facilitation and adult learning methods", "Training materials and session design"],
          },
          {
            title: "Organisational capacity",
            description: "Build the skills and systems that help farmer organisations and extension teams work effectively.",
            items: ["Extension worker development", "Cooperative leadership and governance", "Financial management and record keeping"],
          },
        ]}
      />
    </SiteShell>
  );
}
