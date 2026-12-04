import type { ReactNode } from "react";

/** §4 section name: --fs-sm, --text-3, sentence case. Only used where a list needs a name. */
export default function SectionLabel({ children }: { children: ReactNode }) {
    return <h2 className="mb-4 text-sm font-normal text-text-3">{children}</h2>;
}
