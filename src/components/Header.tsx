import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import { CV_HREF, hasCv } from "@/lib/cv";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-4 md:px-12">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold">
          <Logo height={20} />
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Sections" className="flex items-center gap-5 text-sm md:gap-8">
          {site.sections.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              className={`hover:underline hover:underline-offset-4 ${
                s.id === "work" || s.id === "contact" ? "" : "hidden md:inline"
              }`}
            >
              {s.label}
            </Link>
          ))}
          {hasCv && (
            <a href={CV_HREF} className="font-semibold hover:underline hover:underline-offset-4">
              CV
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
