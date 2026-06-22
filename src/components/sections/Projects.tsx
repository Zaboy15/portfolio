import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0a0a0a]">
      <SectionWrapper>
        <SectionHeading label="Work" title="Featured Projects" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </SectionWrapper>
    </section>
  );
}
