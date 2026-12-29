import React, { useRef } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, isDark, isThemeTransitioning, toggleTheme } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const actionLabel = isDark ? 'Switch to Day Mode' : 'Switch to Night Mode';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isThemeTransitioning) return;
    let origin: { x: number; y: number } | undefined;
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      origin = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    } else if (e.clientX && e.clientY) {
      origin = { x: e.clientX, y: e.clientY };
    }
    toggleTheme(origin);
  };

  return (
    <div className={`relative group inline-flex items-center ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        aria-label={actionLabel}
        aria-pressed={isDark}
        title={actionLabel}
        data-theme-current={theme}
        className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-brand-text)] hover:bg-[var(--color-accent-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] active:scale-95 transition-colors duration-150 cursor-pointer shadow-2xs"
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-[#8FB5EB] transition-transform duration-200 motion-safe:hover:-rotate-12 motion-safe:active:scale-90" aria-hidden="true" />
        ) : (
          <Sun className="w-4 h-4 text-[#6F00EE] transition-transform duration-200 motion-safe:hover:rotate-45 motion-safe:active:scale-90" aria-hidden="true" />
        )}
        <span className="sr-only">{actionLabel}</span>
      </button>

      {/* Accessible Hover/Focus Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute top-full right-0 mt-2 px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] shadow-md opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 z-50"
      >
        {actionLabel}
      </span>
    </div>
  );
}
