export type Extracurricular = {
  /** Short label for the margin column, e.g. the role. */
  role: string;
  name: string;
  description: string;
  links: { href: string; label: string }[];
};

export const extracurriculars: Extracurricular[] = [
  {
    role: "President",
    name: "Competitive Programming Club, University of Windsor",
    description:
      "I lead the University of Windsor's student club for competitive programming.",
    links: [{ href: "https://uwindsorcpc.github.io", label: "uwindsorcpc.github.io" }],
  },
  {
    role: "Music",
    name: "Sanket Bhatt",
    description: "I release my own music.",
    links: [
      { href: "https://open.spotify.com/artist/1VACsWTrn2zGETTrijTl0z", label: "Spotify" },
      { href: "https://www.youtube.com/@Sanket_Bhatt", label: "YouTube" },
    ],
  },
  {
    role: "Aviation",
    name: "Stratosphere Aviation",
    description: "An aviation content page I run.",
    // Add { href, label } here once the page has a public link.
    links: [],
  },
];
