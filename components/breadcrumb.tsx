import { ChevronRight } from "lucide-react";
import Link from "next/link";

export type Crumb = { name: string; href?: string };

type BreadcrumbProps = {
  /** The trail to this page: Home › Shop › T-shirts. The last one, with
   *  no href, is this page. */
  crumbs: Crumb[];
  className?: string;
};

/**
 * The trail back up the site, in small text with chevrons between the
 * steps. Earlier steps are links; the last one is the current page.
 */
export function Breadcrumb({ crumbs, className = "" }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {crumbs.map((crumb, i) => (
          <li key={crumb.name} className="flex items-center gap-1.5">
            {i > 0 ? (
              <ChevronRight
                aria-hidden="true"
                className="size-3.5 text-ink-soft"
              />
            ) : null}
            {crumb.href ? (
              <Link href={crumb.href} className="hover:underline">
                {crumb.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink-soft">
                {crumb.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
