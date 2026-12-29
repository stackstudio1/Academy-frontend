import React from 'react';
import { useNavigation } from '../../context/NavigationContext';

interface WordmarkProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function Wordmark({ className = '', variant = 'dark' }: WordmarkProps) {
  const { navigate } = useNavigation();

  return (
    <button
      type="button"
      onClick={() => navigate('/')}
      className={`text-left font-display font-bold tracking-tight text-lg md:text-xl whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 cursor-pointer ${
        variant === 'light' ? 'text-[var(--color-contrast-heading)]' : 'text-[var(--color-heading)]'
      } ${className}`}
      aria-label="MindWash AI Academy Home"
    >
      <span className="font-extrabold">MindWash</span>{' '}
      <span className={variant === 'light' ? 'text-[var(--color-accent)]' : 'text-[var(--color-brand-text)]'}>
        AI Academy
      </span>
    </button>
  );
}
