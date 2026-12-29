import React from 'react';
import { useNavigation } from '../../context/NavigationContext';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const { navigate } = useNavigation();

  return (
    <nav aria-label="Breadcrumb" className="py-3 text-xs font-medium text-[var(--color-text)]">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[var(--color-brand-text)] transition-colors cursor-pointer"
          >
            Home
          </button>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={item.label}>
              <li aria-hidden="true" className="text-[var(--color-text)] select-none">
                /
              </li>
              <li>
                {item.href && !isLast ? (
                  <button
                    type="button"
                    onClick={() => navigate(item.href!)}
                    className="hover:text-[var(--color-brand-text)] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <span className="text-[var(--color-heading)] font-semibold" aria-current="page">
                    {item.label}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
