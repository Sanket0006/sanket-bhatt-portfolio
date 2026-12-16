import type { Metadata } from "next";
import Link from "next/link";
import { archivedExperience } from "@/content/experience";

export const metadata: Metadata = {
  title: "Archive",
  description: "Past terms of roles Sanket Bhatt still holds, kept as a record.",
  alternates: { canonical: "/archive" },
};

const grid = "mx-auto grid max-w-[1200px] grid-cols-1 gap-x-6 px-6 md:grid-cols-12 md:px-12";

export default function ArchivePage() {
  return (
    <div className="pb-24">
      <div className={`${grid} pb-12 pt-16 md:pt-24`}>
        <p className="mb-3 text-xs font-medium text-graphite md:col-span-3 md:mb-0 md:pt-1">
          <Link href="/#experience" className="link">
            Experience
          </Link>
        </p>
        <div className="md:col-span-8">
          <h1 className="text-xl font-bold tracking-[-0.02em] md:text-2xl">Archive</h1>
          <p className="mt-4 max-w-[52ch]">
            Past terms of roles I still hold, kept here as a record.
          </p>
        </div>
      </div>

      <div className="border-t border-rule">
        <ol className={`${grid} pt-10`}>
          {archivedExperience.map((e) => (
            <li
              key={`${e.title}-${e.period}`}
              className="grid gap-x-6 gap-y-1 border-b border-rule py-6 md:col-span-8 md:col-start-4 md:grid-cols-8"
            >
              <p className="tnum text-sm text-graphite md:col-span-3">{e.period}</p>
              <div className="md:col-span-5">
                <h2 className="font-semibold">{e.title}</h2>
                <p className="text-sm text-graphite">{e.org}</p>
                {e.intro && <p className="mt-3 text-sm">{e.intro}</p>}
                {e.bullets && (
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
