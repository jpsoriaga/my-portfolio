import type { MouseEvent } from "react";
import { handleLinkClick } from "@/router";
import Row from "@/components/ui/Row";
import { getProjectPath, type Project } from "./projects";

type RecentProjectCardProps = {
    project: Project;
}

/** §8 project list item: screenshot → name + year → category, plus an optional award line. */
export default function RecentProjectCard({ project }: RecentProjectCardProps) {
    const { title, year, image, category, award, href, details } = project;
    const projectPath = getProjectPath(project);
    const linkProps = details
        ? { href: projectPath, onClick: (event: MouseEvent<HTMLAnchorElement>) => handleLinkClick(event, projectPath) }
        : { href, target: "_blank", rel: "noopener noreferrer" };

    return (
        <a {...linkProps} className="group press-card flex flex-col gap-4 rounded-media">
            <div className="media aspect-[16/10]">
                <img src={image} alt={`${title} project preview`} loading="lazy" decoding="async" />
            </div>
            <div className="flex flex-col gap-1">
                <Row title={<span className="group-link">{title}</span>} meta={year}>{category}</Row>
                {award && <p className="text-sm text-text-3">{award}</p>}
            </div>
            {!details && <span className="sr-only">(opens in a new tab)</span>}
        </a>
    );
}
