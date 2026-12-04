import Row from "@/components/ui/Row";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Education() {
    return(
        <section>
            <SectionLabel>Education</SectionLabel>
            <ul className="flex flex-col gap-6">
                <li>
                    <Row title="BS Information Technology" meta="2023 - Present">Bulacan State University - Main Campus</Row>
                </li>
                <li>
                    <Row title="Senior High School" meta="2021 - 2023">La Consolacion University Philippines</Row>
                </li>
            </ul>
        </section>
    );
}
