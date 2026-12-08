export type Course = {
  title: string;
  provider: string;
  /** One line on what the course covers, for a reader who hasn't heard of it. */
  description: string;
  certificateUrl?: string;
};

// Self-paced courses completed outside the degree.
export const courses: Course[] = [
  {
    title: "CS50x: Introduction to Computer Science",
    provider: "Harvard University, online",
    description:
      "Harvard's introduction to computer science: algorithms and data structures, programming in C and Python, SQL, and web development.",
    certificateUrl: "https://certificates.cs50.io/369d37a7-8d0d-470c-93f6-8755fe588317.pdf?size=a4",
  },
  {
    title: "CS50P: Introduction to Programming with Python",
    provider: "Harvard University, online",
    description:
      "Python fundamentals: functions, exceptions, libraries, unit testing, file I/O, regular expressions and object-oriented programming.",
    certificateUrl: "https://certificates.cs50.io/e446fff9-d911-4c79-a085-e7af642c6569.pdf?size=a4",
  },
];
