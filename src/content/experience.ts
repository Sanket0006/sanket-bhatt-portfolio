export type ExperienceEntry = {
  title: string;
  org: string;
  period: string;
  /** One-line summary, used in the compact landing-page list. */
  description: string;
  /** Optional lead-in sentence above the bullets on the full Experience page. */
  intro?: string;
  /** Optional detail bullets, shown on the full Experience page. */
  bullets?: string[];
  /** Optional skills used in the role, shown as chips on the full page. */
  skills?: string[];
  /** Optional public link for the role, e.g. the site you work on. */
  link?: { href: string; label: string };
  /** Past terms of a role that continues: shown on /archive as a record. */
  archived?: boolean;
};

// Most recent first.
export const experience: ExperienceEntry[] = [
  {
    title: "Teaching Assistant",
    org: "School of Computer Science, University of Windsor",
    period: "Winter 2027",
    description:
      "Teaching assistant for Introduction to Algorithms and Programming II (COMP 1410), the follow-on first-year programming course.",
    intro:
      "Introduction to Algorithms and Programming II (COMP 1410), the follow-on first-year programming course, under Dr. Shaon Shuvo. Continues my Fall 2026 role on COMP 1400.",
    link: { href: "/archive", label: "Past TA terms" },
  },
  {
    title: "Teaching Assistant",
    org: "School of Computer Science, University of Windsor",
    period: "October 2026 - December 2026",
    archived: true,
    description:
      "Lab assistant and marker for Introduction to Algorithms and Programming I (COMP 1400), the first-year programming course taught in C.",
    intro:
      "Introduction to Algorithms and Programming I (COMP 1400), the first-year programming course taught in C, under Dr. Kalyani Selvarajah.",
    bullets: [
      "Assist students in weekly labs with C programming, debugging, and problem-solving.",
      "Grade labs and assignments with clear feedback on code logic and style.",
      "Reinforce core concepts: loops, functions, arrays, and pointers.",
    ],
    skills: ["C Programming", "Teaching", "Debugging", "Code Review", "Mentoring"],
  },
  {
    title: "Front Desk Representative",
    org: "International Student Centre, University of Windsor",
    period: "September 2026 - Present",
    description:
      "Frontline support for international students, plus maintaining and redesigning the Centre's Drupal 7 website.",
    bullets: [
      "Provide frontline support to international students on immigration, health insurance and general enquiries.",
      "Maintain and redesign the Centre's Drupal 7 website in line with university brand standards and web accessibility requirements (Ontario's AODA and WCAG).",
      "Leading a redesign of the homepage navigation to make key student services easier to find.",
    ],
    skills: ["Drupal 7", "HTML/CSS", "Bootstrap", "Web Accessibility", "Student Services"],
    link: { href: "https://www.uwindsor.ca/isc", label: "uwindsor.ca/isc" },
  },
  {
    title: "Peer Mentor",
    org: "International Student Centre, University of Windsor",
    period: "August 2026 - September 2026",
    description: "Supported incoming international students during their transition to the University of Windsor.",
  },
];

export const currentExperience = experience.filter((e) => !e.archived);
export const archivedExperience = experience.filter((e) => e.archived);
