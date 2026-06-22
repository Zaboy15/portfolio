import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import TimelineItem from "@/components/ui/TimelineItem";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#0a0a0a]">
      <SectionWrapper>
        <SectionHeading label="Career" title="Work Experience" />
        <div className="relative">
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} experience={exp} index={i} />
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
