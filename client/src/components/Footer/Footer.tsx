import Reveal from "@/components/ui/Reveal";

// Sits in the same 640px column as the page, so it shares both edges.
export default function Footer() {
    return (
        <footer className="mx-auto w-full max-w-column pt-section pb-16 sm:pt-section-lg">
            <Reveal as="p" className="text-sm text-text-3">
                Built by John Patrick Soriaga, 2026.
            </Reveal>
        </footer>
    );
}
