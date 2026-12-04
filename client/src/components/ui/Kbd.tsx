import type { ReactNode } from "react";

/** §8 Kbd hint: --fs-sm, 1px --border, 4px radius, 0 5px padding. Only for real shortcuts. */
export default function Kbd({ children }: { children: ReactNode }) {
    return (
        <kbd className="inline-flex items-center rounded-kbd border border-border px-[5px] font-sans text-sm text-text">
            {children}
        </kbd>
    );
}
