import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-rule">
      <div className="mx-auto max-w-[1200px] px-6 py-8 text-sm text-graphite md:px-12">
        &copy; {new Date().getFullYear()} {site.name}, {site.location}
      </div>
    </footer>
  );
}
