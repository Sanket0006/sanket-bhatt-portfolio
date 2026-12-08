export type Project = {
  slug: string;
  title: string;
  /** Where and in what capacity, shown under the title. */
  context: string;
  /** One sentence for the home page. Lead with the hard part. */
  summary: string;
  problem: string;
  /** The hardest decision, or what was actually changed. */
  decision: string;
  outcome: string;
  tech: string[];
  /** Primary link and its label. Say what the link is, not "Live demo". */
  link?: { href: string; label: string };
  github?: string;
  /** Optional screenshot in /public, e.g. "/projects/isc-before.png" */
  image?: { src: string; alt: string; width: number; height: number };
};

// Order matters: the first project is the lead and gets the full-width band.
export const projects: Project[] = [
  {
    slug: "isc-website",
    title: "International Student Centre website",
    context: "Homepage navigation redesign, University of Windsor. Part of my Front Desk Representative role.",
    summary:
      "The Centre's homepage made students scan every link to find a service. I'm leading the navigation redesign so they can get to it in seconds.",
    problem:
      "The homepage was generic. A student looking for immigration or health-insurance help had to read the links one by one until they found the right one.",
    decision:
      "Simplify the navigation so key student services are easy to find, without leaving the constraints of the site: the university's Drupal 7 content management system, its brand standards, and web accessibility requirements (Ontario's AODA and WCAG).",
    outcome:
      "The homepage is simpler, and people can now get to any content within seconds instead of scanning the whole page.",
    tech: ["Drupal 7", "HTML/CSS", "Bootstrap", "Web accessibility (AODA, WCAG)"],
    link: { href: "https://www.uwindsor.ca/isc", label: "Centre website (uwindsor.ca)" },
  },
  {
    slug: "portfolio-website",
    title: "This portfolio",
    context: "Personal project, built and maintained alone.",
    summary:
      "A one-page portfolio built with Next.js and TypeScript, maintained entirely through GitHub.",
    problem:
      "I needed one page a recruiter can read in under a minute, that I can keep current myself without a dashboard or a second service.",
    decision:
      "Keep it simple enough to run alone. All the text lives in plain files in the GitHub repo, so updating the site means editing a file and pushing; Vercel publishes it. In the redesign I removed the animation, dark-mode and icon packages and folded seven pages into one, with redirects so old links still work.",
    outcome:
      "Every update is a commit that Vercel deploys. The home page went from 236 KB to 174 KB of JavaScript (gzipped); most of what is left is React and Next.js themselves.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    link: { href: "https://www.sanketbhatt.com", label: "sanketbhatt.com" },
    github: "https://github.com/Sanket0006/sanket-bhatt-portfolio",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
