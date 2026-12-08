export type EducationEntry = {
  title: string;
  org: string;
  period: string;
  description: string;
  credentialUrl?: string;
  credentialLabel?: string;
};

// Formal education only. Online courses live in courses.ts.
export const education: EducationEntry[] = [
  {
    title: "Honours Bachelor of Computer Science",
    org: "University of Windsor. Specialization in Artificial Intelligence, Minor in Mathematics",
    period: "2026 - Present",
    description:
      "First-year student, building a foundation in algorithms, data structures, and applied mathematics ahead of the AI specialization.",
    credentialUrl: "/transcript.pdf",
    credentialLabel: "View transcript",
  },
];
