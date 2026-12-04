import Footer from "@/components/Footer/Footer";
import { getNextProject, getProjectPath, type Project, type ProjectDetails } from "@/components/RecentProject/projects";
import Row from "@/components/ui/Row";
import SectionLabel from "@/components/ui/SectionLabel";
import { handleLinkClick } from "@/router";
import Reveal, { STAGGER_INTRO } from "@/components/ui/Reveal";
import { useEffect, type ReactNode } from "react";

type ProjectPageProps = {
    project: Project & { details: ProjectDetails };
};

type ProjectSectionProps = {
    label: string;
    children: ReactNode;
};

function ProjectSection({ label, children }: ProjectSectionProps) {
    return (
        <Reveal as="section">
            <SectionLabel>{label}</SectionLabel>
            <div className="flex flex-col gap-4 text-text-2">{children}</div>
        </Reveal>
    );
}

export default function ProjectPage({ project }: ProjectPageProps) {
    const { title, year, image, details } = project;
    const nextProject = getNextProject(project);
    const nextProjectPath = getProjectPath(nextProject);

    useEffect(() => {
        document.title = `${title} | John Patrick Soriaga`;
    }, [title]);

    return (
        <div className="flex min-h-screen w-full flex-col px-6">
            <main className="mx-auto flex w-full max-w-column flex-col gap-section pt-16 sm:gap-section-lg sm:pt-32">
                <Reveal as="header" className="flex flex-col">
                    <a
                        href="/"
                        onClick={(event) => handleLinkClick(event, "/")}
                        className="w-fit rounded-kbd text-sm text-text-2 transition-colors duration-(--dur-fast) ease-out hover:text-text"
                    >
                        All projects
                    </a>

                    <div className="mt-8 flex items-baseline justify-between gap-4">
                        <h1 className="text-lg font-semibold text-text">{title}</h1>
                        <span className="text-sm text-text-3 tabular-nums">{year}</span>
                    </div>
                    <p className="mt-2 text-text-2">{details.summary}</p>

                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                        {details.links.map((link) => (
                            <li key={link.href}>
                                <a className="link" href={link.href} target="_blank" rel="noopener noreferrer">
                                    {link.label}
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal delay={STAGGER_INTRO} className="media aspect-[16/10]">
                    <img src={image} alt={`${title} project preview`} decoding="async" />
                </Reveal>

                <Reveal delay={STAGGER_INTRO * 2}>
                <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {details.facts.map((fact) => (
                        <div key={fact.label} className="flex flex-col gap-1">
                            <dt className="text-sm text-text-3">{toSentenceCase(fact.label)}</dt>
                            <dd className="text-text">{fact.value}</dd>
                        </div>
                    ))}
                    <div className="flex flex-col gap-1 sm:col-span-2">
                        <dt className="text-sm text-text-3">Stack</dt>
                        <dd className="text-text">{details.stack.join(" · ")}</dd>
                    </div>
                </dl>
                </Reveal>

                <div className="flex flex-col gap-section sm:gap-section-lg">
                    <ProjectSection label="The problem">
                        {details.problem.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </ProjectSection>

                    <ProjectSection label={details.isTeamProject ? "What we built" : "What I built"}>
                        <p>{details.overview}</p>
                        <ul className="mt-2 flex flex-col gap-6">
                            {details.features.map((feature) => (
                                <li key={feature.title}>
                                    <Row title={feature.title}>{feature.description}</Row>
                                </li>
                            ))}
                        </ul>
                    </ProjectSection>

                    <ProjectSection label="Challenges & learnings">
                        <ul className="flex flex-col gap-6">
                            {details.challenges.map((challenge) => (
                                <li key={challenge.title}>
                                    <Row title={challenge.title}>{challenge.description}</Row>
                                </li>
                            ))}
                        </ul>
                    </ProjectSection>

                    {details.outcome && (
                        <ProjectSection label="Outcome">
                            {details.outcome.map((item) => (
                                <p key={item}>{item}</p>
                            ))}
                        </ProjectSection>
                    )}

                    <section>
                        <Reveal><SectionLabel>Screenshots</SectionLabel></Reveal>
                        <div className="flex flex-col gap-12">
                            {details.screenshots.map((screenshot) => (
                                <Reveal as="figure" key={screenshot.image} className="flex flex-col gap-3">
                                    <div className="media">
                                        <img
                                            src={screenshot.image}
                                            alt={screenshot.caption}
                                            width={screenshot.width}
                                            height={screenshot.height}
                                            loading="lazy"
                                            decoding="async"
                                            className="!h-auto"
                                        />
                                    </div>
                                    <figcaption className="text-sm text-text-3">{screenshot.caption}</figcaption>
                                </Reveal>
                            ))}
                        </div>
                    </section>

                    {nextProject.slug !== project.slug && (
                        <Reveal as="section">
                            <SectionLabel>Next project</SectionLabel>
                            <a
                                href={nextProject.details ? nextProjectPath : nextProject.href}
                                onClick={nextProject.details ? (event) => handleLinkClick(event, nextProjectPath) : undefined}
                                target={nextProject.details ? undefined : "_blank"}
                                rel={nextProject.details ? undefined : "noopener noreferrer"}
                                className="group press-card block rounded-control"
                            >
                                <Row
                                    title={<><span className="group-link">{nextProject.title}</span> <span aria-hidden="true" className="arrow arrow-e text-text-3">→</span></>}
                                    meta={nextProject.year}
                                >
                                    {nextProject.details?.summary ?? nextProject.category}
                                </Row>
                            </a>
                        </Reveal>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}

// Fact labels are stored in capitals; §4 asks for sentence case.
function toSentenceCase(label: string) {
    return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
}
