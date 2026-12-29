import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { WorkshopFormat } from '../types';
import { FounderInsignia } from '../components/ui/Illustrations';
import { CheckCircle2 } from 'lucide-react';

export function WorkshopDetailPage({ slug }: { slug: string }) {
  const { navigate, openTrainingModal } = useNavigation();
  const [workshop, setWorkshop] = useState<WorkshopFormat | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/workshops/${slug}`)
      .then((r) => r.json())
      .then((d) => {
        setWorkshop(d.data || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-xs text-[var(--color-text)]">
        Loading workshop syllabus...
      </div>
    );
  }

  if (!workshop) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-[var(--color-heading)]">Workshop Format Not Found</h1>
        <p className="text-xs text-[var(--color-text)]">The requested workshop format is not currently available.</p>
        <button
          type="button"
          onClick={() => navigate('/workshops')}
          className="px-4 py-2 text-xs font-semibold text-[var(--color-on-primary)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-lg cursor-pointer"
        >
          View All Workshop Formats
        </button>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={`${workshop.title} | Workshop Format | MindWash AI Academy`}
        description={workshop.overview}
        canonicalPath={`/workshops/${workshop.slug}`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Workshops', href: '/workshops' },
            { label: workshop.title }
          ]}
        />

        {/* Header Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text)]">
              <span className="font-semibold text-[var(--color-brand-text)]">{workshop.durationLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Delivery: {workshop.deliveryMode.join(' / ')}</span>
              <span aria-hidden="true">·</span>
              <span>Available on Request</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[var(--color-heading)] tracking-tight leading-tight">
              {workshop.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed font-medium">
              {workshop.overview}
            </p>
          </div>

          {/* Quick Info & Registration Box */}
          <div className="lg:col-span-4 bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-5">
            <div>
              <div className="text-[11px] font-mono card-bullet-marker uppercase tracking-wider mb-1">Format Status</div>
              <div className="text-sm card-title">Available on Request</div>
              <div className="text-xs card-description mt-0.5">Customized for corporate teams & university departments</div>
            </div>

            <div className="pt-3 border-t card-divider space-y-2 text-xs card-bullet">
              <div>
                <span className="font-semibold card-title">Target Audience:</span> {workshop.audience}
              </div>
              <div>
                <span className="font-semibold card-title">Prerequisites:</span>{' '}
                {workshop.prerequisites.join(' ')}
              </div>
            </div>

            <div className="pt-4 border-t card-divider space-y-2.5">
              <button
                type="button"
                onClick={() => openTrainingModal('corporate', workshop.slug)}
                className="w-full text-center px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all shadow-xs cursor-pointer"
              >
                Request for Your Organisation
              </button>

              <button
                type="button"
                onClick={() => openTrainingModal('college', workshop.slug)}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-xl transition-colors cursor-pointer"
              >
                Organise at College Campus
              </button>
            </div>
          </div>
        </div>

        {/* Learning Outcomes */}
        <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-7 sm:p-8 border border-[var(--color-border)] shadow-xs space-y-4">
          <div className="text-xs font-mono card-bullet-marker uppercase tracking-wider">
            Hands-On Outcomes
          </div>
          <h2 className="text-xl sm:text-2xl font-display card-title">
            What Participants Will Walk Away With
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {workshop.learningOutcomes.map((out, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)]">
                <CheckCircle2 className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm card-description leading-relaxed">
                  {out}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Agenda */}
        <div className="space-y-6">
          <div>
            <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-1">
              Structured Agenda
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)]">
              Session Timeline & Activities
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-text)] mt-1">
              Timing is modular and can be aligned to half-day or full-day departmental blocks.
            </p>
          </div>

          <div className="space-y-3">
            {workshop.agenda.map((slot, idx) => (
              <div
                key={idx}
                className="bg-[var(--color-surface-elevated)] rounded-xl p-5 border border-[var(--color-border)] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="px-3 py-1.5 rounded-md bg-[var(--color-input-bg)] border border-[var(--color-border)] text-xs font-mono card-bullet-marker whitespace-nowrap">
                    {slot.timing}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-display card-title">
                      {slot.sessionTitle}
                    </h4>
                    <p className="text-xs card-description leading-relaxed mt-0.5">
                      {slot.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Trainer Profile */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center">
            <FounderInsignia className="w-56 h-56" />
          </div>

          <div className="md:col-span-8 bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-border)] shadow-xs space-y-4">
            <div className="text-xs font-mono card-bullet-marker uppercase tracking-wider">
              Instructor & Delivery Lead
            </div>
            <h3 className="text-xl font-display card-title">
              {workshop.trainer.name}
            </h3>
            <div className="text-xs card-bullet font-semibold">
              {workshop.trainer.title} · {workshop.trainer.qualification}
            </div>
            <p className="text-xs sm:text-sm card-description leading-relaxed">
              Every workshop is personally architected and led by Abhishek Sharma. Sessions prioritize active coding, live debugging, and direct interaction over pre-recorded lecture slides.
            </p>

            <div className="pt-3 border-t card-divider text-xs card-bullet">
              <span className="font-semibold card-title">Tools Used in Lab:</span> {workshop.toolsUsed.join(' · ')}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[var(--color-surface-contrast)] ink-card-contrast rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[var(--color-border)] shadow-sm">
          <div className="space-y-1">
            <h3 className="text-xl font-display card-title">Request this workshop for your cohort</h3>
            <p className="text-xs sm:text-sm card-description">
              We provide setup assistance, prerequisite packages, and custom exercise scenarios.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openTrainingModal('corporate', workshop.slug)}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Enquire for Dates & Proposal
          </button>
        </div>
      </div>
    </>
  );
}
