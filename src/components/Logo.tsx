// The SB mark: monoline letters on a 20-unit-high grid. S is two stacked
// circles of radius 4, B is a stem with two bowls (the lower one wider).
// No container. scripts/make-icons.py draws the same geometry for the favicon.
export const LOGO_PATH =
  "M10.46 4A4 4 0 1 0 7 10A4 4 0 1 1 3.54 16" +
  "M16 10H21A4 4 0 0 0 21 2H16V18H22A4 4 0 0 0 22 10H16";

export function Logo({ height = 20 }: { height?: number }) {
  return (
    <svg
      height={height}
      width={(height * 28) / 20}
      viewBox="0.5 0 28 20"
      aria-hidden
      fill="none"
      className="stroke-ink"
      strokeWidth="2.2"
      strokeLinejoin="miter"
    >
      <path d={LOGO_PATH} />
    </svg>
  );
}
