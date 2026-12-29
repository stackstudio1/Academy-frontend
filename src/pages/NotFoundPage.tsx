import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { ArrowLeft, BookOpen } from 'lucide-react';

export function NotFoundPage() {
  const { navigate } = useNavigation();

  return (
    <>
      <SEOHead
        title="Page Not Found (404) | MindWash AI Academy"
        description="The requested page could not be located on MindWash AI Academy."
      />

      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 text-center">
        <div className="max-w-md bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-3xl p-8 sm:p-10 shadow-xs space-y-5">
          <div className="text-xs font-mono card-bullet-marker uppercase tracking-wider">
            Error 404
          </div>
          <h1 className="text-3xl sm:text-4xl font-display card-title">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm card-description leading-relaxed">
            The page you are looking for may have been moved, renamed, or does not exist on this domain.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return Home</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/programmes')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-xl transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Browse Programmes</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
