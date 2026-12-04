import Row from "@/components/ui/Row";
import SectionLabel from "@/components/ui/SectionLabel";

// §8 tags: plain text joined with " · ". No logos or chips.
const groups = [
    { name: "Frontend", items: ["Javascript", "TypeScript", "React", "Tailwind CSS"] },
    { name: "Backend", items: ["Node.js", "Express.js", "NestJS", "Java", "MongoDB", "PostgreSQL", "MySQL"] },
    { name: "Developer Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Trello", "Teams", "JetBrains"] },
];

export default function Stack() {
    return(
        <section>
            <SectionLabel>Stack</SectionLabel>
            <ul className="flex flex-col gap-6">
            {groups.map((group) => (
                <li key={group.name}>
                    <Row title={group.name}>{group.items.join(" · ")}</Row>
                </li>
            ))}
            </ul>
        </section>
    );
}
