import type { ReactNode } from "react";
import { SectionLabel } from "@/components/SectionLabel";

// A page section with its label in the left margin (columns 1-3), so the
// page reads like an index. `nav` is the header link this section belongs to.
export function Section({
  id,
  label,
  nav = id,
  children,
}: {
  id: string;
  label: string;
  nav?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-section={id}
      data-nav={nav}
      aria-labelledby={`${id}-label`}
      className="py-10 md:py-12"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-6 px-6 md:grid-cols-12 md:px-12">
        <SectionLabel id={id} label={label} />
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}
