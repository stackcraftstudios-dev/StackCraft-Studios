import type { ReactNode } from "react";

interface InternalPageProps {
  children: ReactNode;
}

/**
 * Gives every non-home route the same Hollowmere colour and motion context.
 * The home page keeps its full descent; internal routes reuse its visual language.
 */
export function InternalPage({ children }: InternalPageProps) {
  return <div className="hm-internal-page">{children}</div>;
}

export default InternalPage;
