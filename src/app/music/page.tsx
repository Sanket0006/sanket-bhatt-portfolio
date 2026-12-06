import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";

// Hidden until site.features.music is true. Kept so it can be published later.
export const metadata: Metadata = {
  title: "Music",
  description: "Sanket Bhatt's music.",
};

export default function MusicPage() {
  if (!site.features.music) notFound();

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-12">
      <h1 className="text-xl font-bold md:text-2xl">Music</h1>
      <p className="mt-4 max-w-[48ch]">Releases and links will live here.</p>
    </div>
  );
}
