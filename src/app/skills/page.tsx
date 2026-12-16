import SectionHeading from "@/components/SectionHeading";
import SkillsExplorer from "@/components/SkillsExplorer";

export default function SkillsPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Skills"
        title="Skills proven by code"
        description="Every skill below points to a real file or feature. Skills still being learned are shown honestly, with a lower level."
      />
      <div className="mt-10">
        <SkillsExplorer />
      </div>
    </div>
  );
}
