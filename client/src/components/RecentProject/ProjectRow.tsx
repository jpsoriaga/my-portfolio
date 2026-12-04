import type { MouseEvent } from "react";
import { handleLinkClick } from "@/router";
import { getProjectPath, type Project } from "./projects";

type ProjectRowProps = {
    project: Project;
};

/**
 * §8 compact project row: 64×40 thumbnail → name + category stacked → year on the right.
 * The whole row is the link. Its hover fill extends 8px past the column so the content keeps the column's edges.
 */
export default function ProjectRow({ project }: ProjectRowProps) {
    const { title, year, image, category, award, href, details } = project;
    const projectPath = getProjectPath(project);
    const linkProps = details
        ? { href: projectPath, onClick: (event: MouseEvent<HTMLAnchorElement>) => handleLinkClick(event, projectPath) }
        : { href, target: "_blank", rel: "noopener noreferrer" };

    return (
        <a
            {...linkProps}
            className="group row-link -mx-2 flex items-center gap-4 rounded-control px-2 py-2"
        >
            <div className="thumb h-10 w-16 shrink-0">
                <img src={image} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="font-medium leading-5 text-text">{title}</h3>
                <p className="text-sm text-text-2">{category}</p>
                {award && <p className="text-sm text-text-3">{award}</p>}
            </div>
            <span className="shrink-0 text-sm text-text-3 tabular-nums">{year}</span>
            {!details && <span className="sr-only">(opens in a new tab)</span>}
        </a>
    );
}
