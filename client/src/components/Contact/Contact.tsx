import SectionLabel from "@/components/ui/SectionLabel";

const EMAIL = "Patricksoriaga14@gmail.com";

const links = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/john-patrick-soriaga-41a718347/" },
    { label: "GitHub", href: "https://github.com/jpsoriaga" },
    { label: "Instagram", href: "https://www.instagram.com/jpsoriaga_/" },
    { label: "Resume", href: "/John-Patrick-Soriaga-Resume.pdf" },
];

/** Contact and resume links. Text links with an ↗ for anything that opens in a new tab. */
export default function Contact() {
    return (
        <section>
            <SectionLabel>Contact</SectionLabel>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
                <li>
                    <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </li>
                {links.map((link) => (
                    <li key={link.label}>
                        <a className="link" href={link.href} target="_blank" rel="noopener noreferrer">
                            {link.label}
                            <span aria-hidden="true" className="arrow arrow-ne ml-0.5 text-text-3">↗</span>
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
