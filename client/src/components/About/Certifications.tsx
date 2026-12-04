import Row from "@/components/ui/Row";
import SectionLabel from "@/components/ui/SectionLabel";

type Certification = {
    title: string;
    issuer: string;
    year: string;
    url?: string;
};

// `url` is optional: items without one are plain text, not links.
const certifications: Certification[] = [
    {
        title: "AppBuildersPH Hackathon 2026",
        issuer: "AppBuildersPH · Team Busseng",
        year: "2026",
        url: "/certificates/appbuildersph-hackathon-2026.pdf",
    },
    {
        title: "IT Specialist: Python",
        issuer: "Certiport, a Pearson VUE business",
        year: "2026",
        url: "/certificates/it-specialist-python.pdf",
    },
    {
        title: "Salesforce Supported Virtual Internship Program",
        issuer: "SmartBridge Educational Services",
        year: "2025",
        url: "/certificates/salesforce-virtual-internship.pdf",
    },
    {
        title: "CodeCraft: Mastering Essential Tools for Modern Software Development",
        issuer: "Bulacan State University CICT and SWITS",
        year: "2025",
        url: "/certificates/codecraft.jpg",
    },
];

function CertificationItem({ title, issuer, year, url }: Certification) {
    if (!url) {
        return <Row title={title} meta={year}>{issuer}</Row>;
    }

    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="group block rounded-control">
            <Row title={<span className="group-link">{title}</span>} meta={year}>{issuer}</Row>
            <span className="sr-only">(opens in a new tab)</span>
        </a>
    );
}

export default function Certifications() {
    return(
        <section>
            <SectionLabel>Certifications</SectionLabel>
            <ul className="flex flex-col gap-6">
                {certifications.map((certification) => (
                    <li key={certification.title}>
                        <CertificationItem {...certification} />
                    </li>
                ))}
            </ul>
        </section>
    );
}
