import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export default function Breadcrumbs({ items, className = '' }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-500 ${className}`}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-300 shrink-0" aria-hidden="true" />}
            {isLast || !item.to ? (
              <span className="text-gray-900 font-bold truncate max-w-[260px] sm:max-w-md" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="inline-flex items-center gap-1 text-gray-500 hover:text-indigo-600 transition-colors"
              >
                {idx === 0 && <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{item.label}</span>
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
