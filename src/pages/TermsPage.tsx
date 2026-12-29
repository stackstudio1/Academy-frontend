import React from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';

export function TermsPage() {
  return (
    <>
      <SEOHead
        title="Terms & Conditions | MindWash AI Academy"
        description="Terms of service and website usage conditions for MindWash AI Academy."
        canonicalPath="/terms"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

        <div className="space-y-3 pb-6 border-b border-[var(--color-border)]">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Legal Terms & Scope
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-xs text-[var(--color-text)]">
            Last updated: October 2026 · <span className="text-[var(--color-brand-text)] font-semibold">Starter Terms Subject to Owner Finalization</span>
          </p>
        </div>

        <div className="max-w-none text-xs sm:text-sm card-description leading-relaxed space-y-6 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-3xl p-7 sm:p-10 shadow-xs">
          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the MindWash AI Academy website at <a href="https://mindwash.ai" className="card-cta underline">https://mindwash.ai</a>, you agree to these Terms and Conditions. If you do not agree, please discontinue using this website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">2. Scope of Educational Offerings</h2>
            <p>
              The course syllabi, sample learning projects, workshop outlines, and learning pathways presented on this website describe proposed and available educational offerings. Submitting an enquiry or proposal request does not form a binding contract until a formalized training agreement or purchase order has been executed between MindWash AI Academy and the client organization.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">3. Intellectual Property</h2>
            <p>
              All curriculum designs, workshop agendas, original articles, illustrations, software project specifications, and brand marks on this website are the proprietary intellectual property of MindWash AI Academy and its founder, Abhishek Sharma, unless otherwise indicated.
            </p>
            <p>
              You may not reproduce, redistribute, or commercially exploit workshop materials or curriculum outlines without prior written authorization.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">4. Educational Disclaimers</h2>
            <p>
              While our curriculum is designed to teach industry-relevant artificial intelligence and machine learning practices, MindWash AI Academy does not make representations regarding guaranteed employment, specific salary benchmarks, or formal university degree credit unless explicitly stipulated in an institutional memorandum of understanding.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">5. Amendments and Questions</h2>
            <p>
              MindWash AI Academy reserves the right to update these terms as educational policies and offerings evolve. Questions regarding terms or licensing may be directed to <a href="mailto:hello@mindwash.ai" className="card-cta font-semibold underline">hello@mindwash.ai</a>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
