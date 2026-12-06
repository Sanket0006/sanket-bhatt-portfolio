import type { ReactNode } from "react";

// A page section with its label in the left margin (columns 1-3). The label
// sticks while the section scrolls, so the page reads like an index.
export function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="py-10 md:py-12">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-6 px-6 md:grid-cols-12 md:px-12">
        <h2
          id={`${id}-label`}
          className="mb-6 text-xs font-medium text-graphite md:sticky md:top-24 md:col-span-3 md:mb-0 md:self-start"
        >
          {label}
        </h2>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}
