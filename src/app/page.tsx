import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { courses } from "@/content/courses";
import { extracurriculars } from "@/content/extracurriculars";
import { skillGroups } from "@/content/skills";
import { Section } from "@/components/Section";
import { ExternalLink } from "@/components/ExternalLink";
import { SectionLabel } from "@/components/SectionLabel";
import { CopyEmail } from "@/components/CopyEmail";
import { CV_HREF, hasCv } from "@/lib/cv";

const grid = "mx-auto grid max-w-[1200px] grid-cols-1 gap-x-6 px-6 md:grid-cols-12 md:px-12";

export default function Home() {
  const [lead, ...rest] = projects;

  return (
    <>
      {/* Hero */}
      <div className={`${grid} pb-14 pt-12 md:pb-28 md:pt-28`}>
        <div className="md:col-span-8 md:col-start-4">
          <h1 className="rise text-xl font-bold tracking-[-0.02em] md:text-2xl">{site.name}</h1>
          <p className="rise mt-5 max-w-[34em] md:mt-6 md:text-md" style={{ animationDelay: "80ms" }}>{site.statement}</p>
          <p className="rise mt-8 flex items-center gap-3 text-sm font-medium" style={{ animationDelay: "160ms" }}>
            <span aria-hidden className="inline-block size-2.5 bg-signal" />
            {site.availability}
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm" style={{ animationDelay: "240ms" }}>
            {hasCv ? (
              <a
                href={CV_HREF}
                className="rounded-[var(--radius-btn)] bg-signal px-5 py-3 font-semibold text-ink transition-colors hover:bg-signal-hover"
              >
                Download CV (PDF)
              </a>
            ) : (
              <a href="/transcript.pdf" className="link font-medium">
                Transcript (PDF)
              </a>
            )}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
            <ExternalLink href={site.social.github}>GitHub</ExternalLink>
            <ExternalLink href={site.social.linkedin}>LinkedIn</ExternalLink>
          </div>
          {site.constructionNote && (
            <p className="rise mt-10 max-w-[64ch] text-sm text-graphite" style={{ animationDelay: "320ms" }}>
              {site.constructionNote}
            </p>
          )}
        </div>
      </div>

      {/* Work: the lead project sits on a full-width band, the one break from the column */}
      <section id="work" data-section="work" data-nav="work" aria-labelledby="work-label">
        <div className="bg-wash py-16 md:py-24">
          <div className={grid}>
            <SectionLabel id="work" label="Work" />
            <div className="md:col-span-7">
              <h3 className="text-lg font-semibold">{lead.title}</h3>
              <p className="mt-2 text-sm text-graphite">{lead.context}</p>
              <dl className="mt-8 space-y-6">
                <div>
                  <dt className="text-sm font-semibold">Problem</dt>
                  <dd className="mt-1 max-w-[62ch]">{lead.problem}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold">What I&apos;m changing</dt>
                  <dd className="mt-1 max-w-[62ch]">{lead.decision}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold">Outcome</dt>
                  <dd className="mt-1 max-w-[62ch]">{lead.outcome}</dd>
                </div>
              </dl>
              <p className="mt-6 text-sm text-graphite">{lead.tech.join(", ")}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <Link href={`/projects/${lead.slug}`} className="link font-medium">
                  Read the case study
                </Link>
                {lead.link && <ExternalLink href={lead.link.href}>{lead.link.label}</ExternalLink>}
              </div>
            </div>
          </div>
        </div>

        {rest.map((p) => (
          <div key={p.slug} className={`${grid} py-16`}>
            <div className="md:col-span-6 md:col-start-4">
              <h3 className="text-md font-semibold">{p.title}</h3>
              <p className="mt-2 max-w-[62ch]">{p.summary}</p>
              <p className="mt-3 text-sm text-graphite">{p.tech.join(", ")}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <Link href={`/projects/${p.slug}`} className="link font-medium">
                  Read the case study
                </Link>
                {p.github && <ExternalLink href={p.github}>Source on GitHub</ExternalLink>}
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="border-t border-rule" />

      <Section id="extracurriculars" label="Extracurriculars">
        <ol className="divide-y divide-rule border-b border-rule">
          {extracurriculars.map((x) => (
            <li key={x.name} className="grid gap-x-6 gap-y-1 py-6 first:pt-0 md:grid-cols-8">
              <p className="text-sm text-graphite md:col-span-3">{x.role}</p>
              <div className="md:col-span-5">
                <h3 className="font-semibold">{x.name}</h3>
                <p className="mt-1 text-sm">{x.description}</p>
                {x.links.length > 0 && (
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {x.links.map((l) => (
                      <ExternalLink key={l.href} href={l.href}>
                        {l.label}
                      </ExternalLink>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="experience" label="Experience">
        <ol className="divide-y divide-rule border-b border-rule">
          {experience.filter((e) => !e.archived).map((e) => (
            <li key={`${e.title}-${e.period}`} className="grid gap-x-6 gap-y-1 py-6 first:pt-0 md:grid-cols-8">
              <p className="tnum text-sm text-graphite md:col-span-3">{e.period}</p>
              <div className="md:col-span-5">
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-sm text-graphite">{e.org}</p>
                {e.intro && <p className="mt-3 text-sm">{e.intro}</p>}
                {e.bullets ? (
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  !e.intro && <p className="mt-3 text-sm">{e.description}</p>
                )}
                {e.link && (
                  <p className="mt-3 text-sm">
                    <ExternalLink href={e.link.href}>{e.link.label}</ExternalLink>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="archive" label="Archive" nav="experience">
        <p className="mb-6 max-w-[62ch] text-sm text-graphite">
          Past terms of roles I still hold, kept here as a record.
        </p>
        <ol className="divide-y divide-rule border-b border-rule">
          {experience.filter((e) => e.archived).map((e) => (
            <li key={`${e.title}-${e.period}`} className="grid gap-x-6 gap-y-1 py-6 first:pt-0 md:grid-cols-8">
              <p className="tnum text-sm text-graphite md:col-span-3">{e.period}</p>
              <div className="md:col-span-5">
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-sm text-graphite">{e.org}</p>
                {e.intro && <p className="mt-3 text-sm">{e.intro}</p>}
                {e.bullets ? (
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : (
                  !e.intro && <p className="mt-3 text-sm">{e.description}</p>
                )}
                {e.link && (
                  <p className="mt-3 text-sm">
                    <ExternalLink href={e.link.href}>{e.link.label}</ExternalLink>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" label="Skills" nav="experience">
        <dl className="divide-y divide-rule border-b border-rule">
          {skillGroups.map((g) => (
            <div key={g.title} className="grid gap-x-6 gap-y-1 py-4 first:pt-0 md:grid-cols-8">
              <dt className="text-sm text-graphite md:col-span-3">{g.title}</dt>
              <dd className="md:col-span-5">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" label="Education">
        <ol className="divide-y divide-rule border-b border-rule">
          {education.map((e) => (
            <li key={`${e.title}-${e.period}`} className="grid gap-x-6 gap-y-1 py-6 first:pt-0 md:grid-cols-8">
              <p className="tnum text-sm text-graphite md:col-span-3">{e.period}</p>
              <div className="md:col-span-5">
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-sm text-graphite">{e.org}</p>
                {e.program && <p className="text-sm text-graphite">{e.program}</p>}
                {e.standing && <p className="tnum mt-3 text-sm font-medium">{e.standing}</p>}
                {e.credentialUrl && (
                  <p className="mt-2 text-sm">
                    {e.credentialUrl.startsWith("http") ? (
                      <ExternalLink href={e.credentialUrl}>{e.credentialLabel ?? "Credential"}</ExternalLink>
                    ) : (
                      <a href={e.credentialUrl} className="link">
                        {e.credentialLabel ?? "Credential"}
                      </a>
                    )}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="courses" label="Courses" nav="education">
        <ol className="divide-y divide-rule border-b border-rule">
          {courses.map((c) => (
            <li key={c.title} className="grid gap-x-6 gap-y-1 py-6 first:pt-0 md:grid-cols-8">
              <p className="text-sm text-graphite md:col-span-3">{c.provider}</p>
              <div className="md:col-span-5">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm">{c.description}</p>
                {c.certificateUrl && (
                  <p className="mt-2 text-sm">
                    <ExternalLink href={c.certificateUrl}>View certificate</ExternalLink>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" label="Contact">
        <p className="max-w-[30ch] text-lg font-semibold">
          The fastest way to reach me is email.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={`mailto:${site.email}`} className="link break-all text-md md:text-lg">
            {site.email}
          </a>
          <CopyEmail email={site.email} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm">
          {hasCv && (
            <a
              href={CV_HREF}
              className="link font-medium"
            >
              Download CV (PDF)
            </a>
          )}
          <ExternalLink href={site.social.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={site.social.github}>GitHub</ExternalLink>
        </div>
      </Section>
    </>
  );
}
