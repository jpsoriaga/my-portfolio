import Row from "@/components/ui/Row";
import SectionLabel from "@/components/ui/SectionLabel";

const steps = [
    {
        period: "2021",
        title: "Started with C Programming",
        description: "Began learning programming through C. Even basic concepts like loops were challenging at first, but this introduced me to programming logic and problem-solving.",
    },
    {
        period: "2022",
        title: "Built My First GUI Application",
        description: "Created my first graphical user interface system using C#. During the same year, I also explored Java by building console-based programs.",
    },
    {
        period: "2023 - 2024",
        title: "Strengthened My Programming Foundation",
        description: "Started taking programming more seriously in college by revisiting the fundamentals. Studied object-oriented programming, data structures and algorithms, and developed desktop applications using Java Swing.",
    },
    {
        period: "2024 - Present",
        title: "Transitioned into Web Development",
        description: "Began focusing on web development and building complete applications. I am currently improving my frontend and backend skills while learning how to create responsive, functional, and user-friendly systems.",
    },
];

export default function Journey() {
    return (
        <section>
            <SectionLabel>Development journey</SectionLabel>
            <ul className="flex flex-col gap-6">
                {steps.map((step) => (
                    <li key={step.period}>
                        <Row title={step.title} meta={step.period}>{step.description}</Row>
                    </li>
                ))}
            </ul>
        </section>
    );
}
