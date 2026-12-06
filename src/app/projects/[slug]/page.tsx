import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/content/projects";
import { SearchDiagram } from "@/components/SearchDiagram";
import { ExternalLink } from "@/components/ExternalLink";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

const grid = "mx-auto grid max-w-[1200px] grid-cols-1 gap-x-6 px-6 md:grid-cols-12 md:px-12";
const label = "mb-3 text-xs font-medium text-graphite md:col-span-3 md:mb-0 md:pt-1";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const parts = [
    { label: "Problem", body: project.problem },
    { label: slug === "isc-website" ? "What I'm changing" : "Decision", body: project.decision },
    { label: "Outcome", body: project.outcome },
  ];

  return (
    <article className="pb-24">
      <div className={`${grid} pb-12 pt-16 md:pt-24`}>
        <p className={label}>
          <Link href="/#work" className="link">
            All work
          </Link>
        </p>
        <div className="md:col-span-8">
          <h1 className="text-xl font-bold tracking-[-0.02em] md:text-2xl">{project.title}</h1>
          <p className="mt-4 text-sm text-graphite">{project.context}</p>
          <p className="mt-6 max-w-[34em] text-md">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {project.link && <ExternalLink href={project.link.href}>{project.link.label}</ExternalLink>}
            {project.github && <ExternalLink href={project.github}>Source on GitHub</ExternalLink>}
          </div>
        </div>
      </div>

      {project.image && (
        <div className={`${grid} pb-12`}>
          <div className="md:col-span-8 md:col-start-4">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              className="w-full border border-rule"
            />
          </div>
        </div>
      )}

      <div className="border-t border-rule">
        {parts.map((part) => (
          <div key={part.label} className={`${grid} py-10`}>
            <h2 className={label}>{part.label}</h2>
            <p className="max-w-[62ch] md:col-span-6">{part.body}</p>
          </div>
        ))}
        <div className={`${grid} py-10`}>
          <h2 className={label}>Built with</h2>
          <p className="md:col-span-6">{project.tech.join(", ")}</p>
        </div>
      </div>

      {slug === "isc-website" && (
        <div className="bg-wash py-16">
          <div className={grid}>
            <h2 className={label}>The idea, drawn</h2>
            <div className="md:col-span-5">
              <SearchDiagram />
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
