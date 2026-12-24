import { ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';
import type { Crumb } from '@/lib/seo';

interface BreadcrumbsProps {
  readonly items: readonly Crumb[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Breadcrumb" className="no-print mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, index) => (
          <li key={item.href} className="inline-flex min-w-0 items-center gap-1.5 break-words">
            {index > 0 && <ChevronRightIcon className="size-3.5 shrink-0" aria-hidden="true" />}
            {index === items.length - 1 ? (
              <span aria-current="page" className="min-w-0 font-medium text-foreground">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="min-w-0 rounded-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
