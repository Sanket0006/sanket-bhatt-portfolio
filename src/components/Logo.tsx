// The SB mark: two letters built from straight segments on a 32-unit grid,
// like the segment readouts on a flight instrument. Ink only.
// The same geometry is used for the favicon (scripts/make-icons.py).
export function Logo({ size = 28, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="32" height="32" rx="6" className="fill-ink" />
      <path
        d="M14 9H7V16H14V23H7M19 23V9H24V16H19M19 16H25V23H19"
        fill="none"
        className="stroke-paper"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
