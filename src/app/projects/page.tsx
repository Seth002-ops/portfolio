import SectionHeading from "@/components/SectionHeading";
import ProjectExplorer from "@/components/ProjectExplorer";

export default function ProjectsPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Projects"
        title="Work I can show and defend"
        description="Filter by category, technology or keyword. Open any card to read the full case study: problem, solution, architecture, challenges, impact and lessons."
      />
      <div className="mt-10">
        <ProjectExplorer />
      </div>
    </div>
  );
}
