import type { ReactNode } from "react";

type RowProps = {
    title: ReactNode;
    /** Year or period, right-aligned in --text-3. */
    meta?: ReactNode;
    /** One line of --text-2 under the title. */
    children?: ReactNode;
};

/** §8 list item text: title (500) + meta right-aligned → one line. Shared by projects, journey, education and certificates. */
export default function Row({ title, meta, children }: RowProps) {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-4">
                <h3 className="min-w-0 font-medium text-text">{title}</h3>
                {meta && <span className="shrink-0 text-sm text-text-3 tabular-nums">{meta}</span>}
            </div>
            {children && <p className="text-text-2">{children}</p>}
        </div>
    );
}
