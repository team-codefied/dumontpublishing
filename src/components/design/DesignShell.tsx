import type { ReactNode } from "react";
import { css } from "@/lib/css";

/**
 * The outer frame of every redesigned page: the design's font, size and
 * colours, a cream page area, and the footer outside it. The `dp` class scopes
 * the design's stylesheet so it cannot affect the rest of the site.
 */
export function DesignShell({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  return (
    <div
      className="dp"
      style={css(
        "font-family: 'EB Garamond', Georgia, serif; font-size: 18px; line-height: 1.6; font-variant-numeric: lining-nums; color: #1b2433; background: #1b2433",
      )}
    >
      <div style={css("background: #f5f0e7")}>{children}</div>
      {footer}
    </div>
  );
}
