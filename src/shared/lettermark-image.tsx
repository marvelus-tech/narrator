import { ImageResponse } from "next/og";
import { LETTERMARK_BRACKETS, LETTERMARK_GLYPH } from "@/shared/lettermark";

export function lettermarkImage(size: { width: number; height: number }) {
  return new ImageResponse(
    (
      <svg width={size.width} height={size.height} viewBox="0 0 28 28">
        <rect width="28" height="28" rx="6" fill="#ffffff" stroke="#e7e5e4" strokeWidth="1" />
        <path d={LETTERMARK_BRACKETS} fill="none" stroke="#e8952a" strokeWidth="1.3" />
        <path d={LETTERMARK_GLYPH} fill="#1c1917" />
      </svg>
    ),
    size,
  );
}