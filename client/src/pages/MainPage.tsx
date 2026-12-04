import About from "@/components/About/About";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import HeroSection from "@/components/HeroSection/HeroSection";
import RecentProject from "@/components/RecentProject/RecentProject";
import Reveal from "@/components/ui/Reveal";
import { useEffect } from "react";

// §9-A: one centred 640px column; every section shares the same left and right edges.
// Every section is a direct child, so the gap between sections is the same everywhere.
export default function MainPage() {
    useEffect(() => {
        document.title = "John Patrick Soriaga | Portfolio"
    }, []);

    return(
        <div className="flex min-h-screen w-full flex-col px-6">
            <main className="mx-auto flex w-full max-w-column flex-col gap-section pt-16 sm:gap-section-lg sm:pt-32">
                <HeroSection />
                <RecentProject />
                <About />
                <Reveal><Contact /></Reveal>
            </main>
            <Footer />
        </div>
    );
}
