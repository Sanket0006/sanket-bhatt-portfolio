import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-[1200px] grid-cols-1 gap-x-6 px-6 py-24 md:grid-cols-12 md:px-12">
      <p className="mb-3 text-xs font-medium text-graphite md:col-span-3 md:pt-2">404</p>
      <div className="md:col-span-8">
        <h1 className="text-xl font-bold tracking-[-0.02em] md:text-2xl">Lost in the clouds</h1>
        <p className="mt-4 max-w-[48ch]">
          There&apos;s no page at this address. It may have moved when the site
          became a single page.
        </p>
        <p className="mt-8 text-sm">
          <Link href="/" className="link font-medium">
            Go to the home page
          </Link>
        </p>
      </div>
    </div>
  );
}
