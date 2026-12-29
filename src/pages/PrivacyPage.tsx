import React from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';

export function PrivacyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | MindWash AI Academy"
        description="Privacy policy regarding enquiry data collection, storage, and visitor rights at MindWash AI Academy."
        canonicalPath="/privacy"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

        <div className="space-y-3 pb-6 border-b border-[var(--color-border)]">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Data Governance & Privacy
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-[var(--color-text)]">
            Last updated: October 2026 · <span className="text-[var(--color-brand-text)] font-semibold">Starter Policy Pending Final Owner Review</span>
          </p>
        </div>

        <div className="max-w-none text-xs sm:text-sm card-description leading-relaxed space-y-6 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-3xl p-7 sm:p-10 shadow-xs">
          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">1. Overview and Purpose</h2>
            <p>
              MindWash AI Academy operates as the education and training division of MindWash AI at <a href="https://mindwash.ai" className="card-cta underline">https://mindwash.ai</a>. We respect the privacy of individuals who visit our website, enquire about our corporate and college training programmes, or register interest in workshop cohorts.
            </p>
            <p>
              This document outlines what personal data we collect, why we collect it, how it is stored, and how you can exercise your data rights.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">2. Information We Collect</h2>
            <p>
              We collect information directly provided by you when submitting enquiries or registering interest in workshop formats. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-1 card-bullet marker:text-[var(--card-bullet-marker)]">
              <li><strong className="card-title">Contact Information:</strong> Your full name, work or academic email address, and optional phone number.</li>
              <li><strong className="card-title">Professional Context:</strong> Organisation or university name, department, professional role or year of study, team size, and location.</li>
              <li><strong className="card-title">Training Requirements:</strong> Topics of interest, preferred delivery mode, timeline, budget indicators, and notes.</li>
              <li><strong className="card-title">Technical Metadata:</strong> Timestamp of submission, IP address (utilized strictly for rate limiting and fraud/spam defense), and consent flags.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">3. How We Use Enquiry Data</h2>
            <p>
              Enquiry data is collected strictly to:
            </p>
            <ul className="list-disc pl-5 space-y-1 card-bullet marker:text-[var(--card-bullet-marker)]">
              <li>Evaluate training needs and prepare customized curriculum proposals.</li>
              <li>Coordinate workshop logistics, batch schedules, and environment setup instructions.</li>
              <li>Respond to direct questions submitted through our contact forms.</li>
              <li>Notify individuals of upcoming cohorts when they have explicitly registered interest.</li>
            </ul>
            <p>
              We do not sell, rent, or trade your personal contact details to third-party data brokers or advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">4. Tracking and Cookies</h2>
            <p>
              This website operates without invasive third-party advertising cookies or cross-site tracking scripts. Session cookies are utilized solely for authenticating administrative faculty personnel accessing the secure management dashboard.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">5. Data Retention & Security</h2>
            <p>
              Enquiries and registration records are stored in protected database environments with restricted administrative access. We retain records only as long as necessary to facilitate ongoing training communication or comply with statutory record-keeping guidelines.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-display card-title">6. Your Rights & Contact Channel</h2>
            <p>
              You have the right to request a copy of the information we hold about you, request corrections to inaccurate records, or request complete deletion of your enquiry data from our systems.
            </p>
            <p>
              To exercise these rights, please contact our team via email at <a href="mailto:hello@mindwash.ai" className="card-cta font-semibold underline">hello@mindwash.ai</a> with your enquiry reference number.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
