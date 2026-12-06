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
    title: "ISC homepage navigation",
    context: "International Student Centre, University of Windsor. Part of my Front Desk Representative role.",
    summary:
      "The Centre's homepage made students scan every link to find a service. I'm leading the navigation redesign so they can get to it in seconds.",
    problem:
      "The homepage was generic. A student looking for immigration or health-insurance help had to read the links one by one until they hit the right one. It was a linear search.",
    decision:
      "Simplify the navigation so key student services are easy to find, without leaving the constraints of the site: the university's Drupal 7 install, its brand standards, and AODA/WCAG accessibility requirements.",
    outcome:
      "The homepage is simpler, and people can now get to any content within seconds instead of scanning the whole page.",
    tech: ["Drupal 7", "HTML/CSS", "Bootstrap", "AODA/WCAG"],
    link: { href: "https://www.uwindsor.ca/isc", label: "Centre website (uwindsor.ca)" },
  },
  {
    slug: "portfolio-website",
    title: "This portfolio",
    context: "Personal project, built and maintained alone.",
    summary:
      "A one-page portfolio I can update with a single commit. The interesting part was what I took out.",
    problem:
      "I needed one page a recruiter can read in under a minute, that I can keep current myself without a dashboard or a second service.",
    decision:
      "Remove things. The first version used Sanity as a CMS; I replaced it with typed TypeScript content files in the repo, so content is versioned with the code. In the redesign I also removed the animation, theming and icon libraries and folded seven separate pages into one page, with redirects so no old link breaks.",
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
