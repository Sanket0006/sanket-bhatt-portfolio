export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["C", "C++", "Python", "Java", "TypeScript"] },
  { title: "Frameworks", items: ["React", "Next.js", "SwiftUI", "Tailwind CSS", "Bootstrap"] },
  { title: "Tools", items: ["Git", "GitHub", "Vercel", "Drupal 7"] },
];
