import Reveal from "@/components/ui/Reveal";
import Certifications from "./Certifications";
import Education from "./Education";
import Journey from "./Journey";
import Stack from "./Stack";

// The intro already covers who John Patrick is, so About keeps only what it adds.
// Each section is its own block in the page flow, so it gets the shared section gap.
export default function About() {
    return (
        <>
            <Reveal><Journey /></Reveal>
            <Reveal><Education /></Reveal>
            <Reveal><Stack /></Reveal>
            <Reveal><Certifications /></Reveal>
        </>
    );
}
