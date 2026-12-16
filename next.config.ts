import type { NextConfig } from "next";

// The site used to have one page per section. Those URLs may be in old
// applications or bookmarks, so each one permanently redirects to the
// matching section of the single page.
const sectionRedirects: [string, string][] = [
  ["/work", "/#work"],
  ["/experience", "/#experience"],
  ["/education", "/#education"],
  ["/skills", "/#skills"],
  ["/contact", "/#contact"],
  ["/about", "/"],
  ["/extras", "/#extracurriculars"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return sectionRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
