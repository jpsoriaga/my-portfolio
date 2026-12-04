import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// §7 scroll reveal. These mirror the motion tokens in styles/index.css.
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const DUR_SLOW = 0.7;
const DUR_REDUCED = 0.15;
export const STAGGER_INTRO = 0.08;
export const STAGGER_ROW = 0.06;

const elements = {
    div: motion.div,
    li: motion.li,
    p: motion.p,
    section: motion.section,
    header: motion.header,
    footer: motion.footer,
    figure: motion.figure,
};

type RevealProps = {
    as?: keyof typeof elements;
    /** Seconds. Use STAGGER_INTRO or STAGGER_ROW multiples. */
    delay?: number;
    className?: string;
    children: ReactNode;
    "aria-label"?: string;
};

/**
 * Fades a block in from opacity 0, blur(8px), 16px down as it enters the viewport, once.
 * With reduced motion it is a 150ms opacity fade only. Transforms and filters don't affect layout,
 * so nothing shifts while it runs. It animates `transform` rather than motion's `y` so the whole
 * reveal runs as a native (WAAPI) animation, keeping it smooth while the page is still loading.
 */
export default function Reveal({ as = "div", delay = 0, className, children, ...rest }: RevealProps) {
    const reduceMotion = useReducedMotion();
    const Element = elements[as];

    return (
        <Element
            className={className}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: "blur(8px)", transform: "translateY(16px)" }}
            whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={reduceMotion
                ? { duration: DUR_REDUCED, ease: EASE_OUT }
                : { duration: DUR_SLOW, ease: EASE_OUT, delay }}
            {...rest}
        >
            {children}
        </Element>
    );
}
