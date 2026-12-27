import DetailPage from "../../components/DetailPage";
import SiteShell from "../../components/SiteShell";

export const metadata = {
  title: "Agricultural Research | Future Farms",
  description: "Agricultural surveys, digital data collection, monitoring, evaluation and learning support.",
};

export default function ResearchPage() {
  return (
    <SiteShell>
      <DetailPage
        eyebrow="Research & evidence"
        title="Useful evidence for better decisions."
        description="Research, surveys and data services that help programmes understand needs, track progress and learn what works."
        image="/about-farm.jpg"
        imageAlt="Fresh produce collected from agricultural fields"
        titleKey="researchTitle"
        descriptionKey="researchDescription"
        imageKey="research"
        galleryKey="research"
        galleryTitle="Evidence starts with listening."
        galleryDescription="Field observations and local perspectives help turn research into useful insight."
        sections={[
          {
            title: "Surveys and assessments",
            description: "Structured field research designed around clear questions and practical use.",
            items: ["Baseline, midline and endline surveys", "Farmer needs assessments", "Market and value chain assessments"],
          },
          {
            title: "Monitoring and evaluation",
            description: "Evaluation and monitoring support across the programme cycle.",
            items: ["Monitoring and evaluation frameworks", "Project and impact evaluations", "Field supervision and progress reviews"],
          },
          {
            title: "Digital data and analysis",
            description: "Reliable data collection and analysis to make findings clear and actionable.",
            items: ["KoboToolbox and ODK data collection", "Data cleaning and analysis", "GIS field mapping and reporting"],
          },
        ]}
      />
    </SiteShell>
  );
}
