import type { ReactNode } from "react";

/** Next.js remounts a template on every navigation, so each page eases in. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="jk-page">{children}</div>;
}
