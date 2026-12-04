import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import MyProfile from "@/assets/meme.webp";
import Kbd from "@/components/ui/Kbd";
import Reveal, { STAGGER_INTRO } from "@/components/ui/Reveal";

const EMAIL = "patricksoriaga14@gmail.com";
const COPIED_LETTERS = "Copied".split("");

function isTypingTarget(target: EventTarget | null) {
    return target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
}

export default function HeroSection() {
    const [copied, setCopied] = useState(false);
    // True while the C key is held, so the key cap presses like a real key.
    const [keyDown, setKeyDown] = useState(false);
    const copiedTimer = useRef<number | null>(null);

    const copyEmail = useCallback(async () => {
        try {
            if (navigator.clipboard) {
                await navigator.clipboard.writeText(EMAIL);
            } else {
                const textArea = document.createElement("textarea");
                textArea.value = EMAIL;
                textArea.style.position = "fixed";
                textArea.style.opacity = "0";
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand("copy");
                document.body.removeChild(textArea);
            }
        } catch {
            return;
        }

        setCopied(true);

        if (copiedTimer.current) {
            window.clearTimeout(copiedTimer.current);
        }

        copiedTimer.current = window.setTimeout(() => {
            setCopied(false);
        }, 1800);
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key.toLowerCase() === "c" && !event.metaKey && !event.ctrlKey && !event.altKey && !isTypingTarget(event.target)) {
                setKeyDown(true);
                if (!event.repeat) void copyEmail();
            }
        };
        const handleKeyUp = (event: KeyboardEvent) => {
            if (event.key.toLowerCase() === "c") setKeyDown(false);
        };
        const release = () => setKeyDown(false);

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);
        window.addEventListener("blur", release);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
            window.removeEventListener("blur", release);

            if (copiedTimer.current) {
                window.clearTimeout(copiedTimer.current);
            }
        };
    }, [copyEmail]);

    return (
        <header className="flex flex-col">
            <Reveal delay={0}>
                <img src={MyProfile} alt="My Profile" width={48} height={48} className="size-12 rounded-avatar object-cover" />
            </Reveal>
            <Reveal delay={STAGGER_INTRO}>
                <h1 className="mt-4 text-lg font-semibold text-text">John Patrick Soriaga</h1>
            </Reveal>

            <Reveal delay={STAGGER_INTRO * 2} className="mt-3">
                <p className="text-text-2">I design and build interfaces that make sense on the first try. Clear layouts, consistent patterns,
                    and nothing on the screen that doesn’t need to be there.</p>
            </Reveal>

            <Reveal delay={STAGGER_INTRO * 3} className="mt-4">
                <p className="text-text-2">And I build everything behind it too, start to finish, so what looks simple on the surface
                    stays simple for the people using it every day.</p>
            </Reveal>

            {/* A keyboard shortcut only means something with a keyboard, so the hint is hidden on touch screens.
                Holding C presses the key cap, and the line itself rolls over to "Copied", so no toast is needed. */}
            <Reveal delay={STAGGER_INTRO * 4} className="mt-6 hidden [@media(hover:hover)]:block">
                <p className="flex items-center gap-2 text-sm text-text-2">
                    Press
                    <button
                        type="button"
                        aria-label="Copy email"
                        onClick={copyEmail}
                        data-pressed={keyDown || undefined}
                        className="key rounded-kbd"
                    >
                        <Kbd>C</Kbd>
                    </button>
                    {/* Both lines share one grid cell, so the swap never shifts the layout. */}
                    <span className="swap" data-copied={copied || undefined}>
                        <span className="swap-idle">to copy my email</span>
                        <span className="swap-done text-text" aria-hidden="true">
                            {COPIED_LETTERS.map((letter, index) => (
                                <span key={index} style={{ "--i": index } as CSSProperties}>{letter}</span>
                            ))}
                        </span>
                    </span>
                    <span className="sr-only" aria-live="polite">{copied ? "Email copied" : ""}</span>
                </p>
            </Reveal>
        </header>
    );
}
