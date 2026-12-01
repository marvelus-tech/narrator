/** Corner brackets + condensed N tile; keep favicon and header Mark in sync. */
export const LETTERMARK_GLYPH =
  "M7 19V9h2.4l8.2 10V9H21v10h-2.4l-8.2-10V19H7z";

export const LETTERMARK_BRACKETS =
  "M4 8.2V4.4h3.8M24 8.2V4.4h-3.8M4 19.8v3.8h3.8M24 19.8v3.8h-3.8";

type LettermarkProps = {
  size?: number;
  "aria-hidden"?: boolean | "true" | "false";
};

export function Lettermark({ size = 28, "aria-hidden": ariaHidden = true }: LettermarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden={ariaHidden}>
      <rect width="28" height="28" rx="6" fill="#ffffff" stroke="#e7e5e4" strokeWidth="1" />
      <path
        d={LETTERMARK_BRACKETS}
        fill="none"
        stroke="#e8952a"
        strokeWidth="1.3"
      />
      <path d={LETTERMARK_GLYPH} fill="#1c1917" />
    </svg>
  );
}