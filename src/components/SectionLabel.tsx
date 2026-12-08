// The margin label for a section. On desktop it sticks while its section
// scrolls by, and the short rule under it fills as you read (driven by
// ScrollSpy through the --p custom property). Phones get the label only.
export function SectionLabel({ id, label }: { id: string; label: string }) {
  return (
    <div className="mb-6 md:sticky md:top-24 md:col-span-3 md:mb-0 md:self-start">
      <h2 id={`${id}-label`} className="text-xs font-medium text-graphite">
        {label}
      </h2>
      <span aria-hidden className="mt-2 hidden h-px w-12 bg-rule md:block">
        <span
          data-progress={id}
          className="block h-px origin-left bg-ink"
          style={{ transform: "scaleX(var(--p, 0))" }}
        />
      </span>
    </div>
  );
}
