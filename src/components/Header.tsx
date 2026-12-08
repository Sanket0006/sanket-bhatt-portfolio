import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import { CV_HREF, hasCv } from "@/lib/cv";

const navLink =
  "text-graphite underline-offset-[6px] transition-colors hover:text-ink aria-[current]:text-ink aria-[current]:underline";

export function Header() {
  return (
    <header
      data-header
      className="sticky top-0 z-40 border-b border-transparent bg-paper transition-colors duration-200 data-[scrolled]:border-rule"
    >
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
              data-nav-link={s.id}
              className={`${navLink} ${s.id === "work" || s.id === "contact" ? "" : "hidden md:inline"}`}
            >
              {s.label}
            </Link>
          ))}
          {hasCv && (
            <a href={CV_HREF} className="font-semibold hover:underline hover:underline-offset-[6px]">
              CV
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
