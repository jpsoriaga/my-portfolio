import Reveal, { STAGGER_ROW } from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import ProjectRow from "./ProjectRow";
import RecentProjectCard from "./RecentProjectCard";
import { projectsNewestFirst } from "./projects";

const featuredProjects = projectsNewestFirst.filter((project) => project.featured);
const otherProjects = projectsNewestFirst.filter((project) => !project.featured);

/** §9-A Projects: two featured cards side by side from 640px, then compact rows, newest first. */
export default function RecentProject() {
    return (
        <section>
            <Reveal><SectionLabel>Projects</SectionLabel></Reveal>

            <ul className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
                {featuredProjects.map((project, index) => (
                    <Reveal as="li" key={project.slug} delay={index * STAGGER_ROW}>
                        <RecentProjectCard project={project} />
                    </Reveal>
                ))}
            </ul>

            <ul className="mt-12 flex flex-col gap-2">
                {otherProjects.map((project, index) => (
                    <Reveal as="li" key={project.slug} delay={index * STAGGER_ROW}>
                        <ProjectRow project={project} />
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}
