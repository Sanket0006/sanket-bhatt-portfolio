export type EducationEntry = {
  title: string;
  org: string;
  /** Program details shown under the school, e.g. co-op enrolment. */
  program?: string;
  /** Grade standing, shown in ink so it reads as a fact, not metadata. */
  standing?: string;
  period: string;
  description: string;
  credentialUrl?: string;
  credentialLabel?: string;
};

// Formal education only. Online courses live in courses.ts.
export const education: EducationEntry[] = [
  {
    title: "Honours Bachelor of Computer Science",
    org: "University of Windsor",
    program: "Co-operative Education. Specialization in Artificial Intelligence, Minor in Mathematics.",
    standing: "Cumulative average: 96.8% (unofficial transcript, November 2026)",
    period: "2026 - Present",
    description:
      "First-year student, building a foundation in algorithms, data structures, and applied mathematics ahead of the AI specialization.",
    credentialUrl: "/transcript.pdf",
    credentialLabel: "View transcript",
  },
];
