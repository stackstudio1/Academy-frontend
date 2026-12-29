import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { Programme } from '../types';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Share2
} from 'lucide-react';

export function ProgrammeDetailPage({ slug }: { slug: string }) {
  const { navigate, openTrainingModal } = useNavigation();
  const [programme, setProgramme] = useState<Programme | null>(null);
  const [loading, setLoading] = useState(true);
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    fetch(`/api/programmes/${slug}`)
      .then((r) => r.json())
      .then((d) => {
        setProgramme(d.data || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-xs text-[var(--color-text)]">
        Loading syllabus details...
      </div>
    );
  }

  if (!programme) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-[var(--color-heading)]">Programme Not Found</h1>
        <p className="text-xs text-[var(--color-text)]">The requested programme could not be located or has been archived.</p>
        <button
          type="button"
          onClick={() => navigate('/programmes')}
          className="px-4 py-2 text-xs font-semibold text-[var(--color-on-primary)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-lg cursor-pointer"
        >
          Return to Programmes Catalogue
        </button>
      </div>
    );
  }

  // Schema.org Course definition
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: programme.title,
    description: programme.overview,
    provider: {
      '@type': 'EducationalOrganization',
      name: 'MindWash AI Academy',
      sameAs: 'https://mindwash.ai'
    },
    educationalCredentialAwarded: programme.certificateNote
  };

  return (
    <>
      <SEOHead
        title={`${programme.title} | MindWash AI Academy`}
        description={programme.tagline}
        canonicalPath={`/programmes/${programme.slug}`}
        structuredData={courseSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Programmes', href: '/programmes' },
            { label: programme.title }
          ]}
        />

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {/* Unboxed Metadata (Zero-Pill Rule) */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text)]">
              <span className="font-semibold text-[var(--color-brand-text)]">{programme.category}</span>
              <span aria-hidden="true">·</span>
              <span>Level: {programme.level}</span>
              <span aria-hidden="true">·</span>
              <span>Delivery: {programme.deliveryModes.join(' / ')}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[var(--color-heading)] tracking-tight leading-tight">
              {programme.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-heading)] leading-relaxed font-medium">
              {programme.tagline}
            </p>

            <div className="pt-2">
              <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
                {programme.overview}
              </p>
            </div>
          </div>

          {/* Quick Fact Box (Sticky Card) */}
          <div className="lg:col-span-4 bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-5">
            <div>
              <div className="text-[11px] font-mono card-bullet-marker uppercase tracking-wider mb-1">Status & Batch</div>
              <div className="text-sm font-bold card-title">Enquire for Availability</div>
              <div className="text-xs card-description mt-0.5">Duration and schedule customised by cohort</div>
            </div>

            <div className="pt-3 border-t card-divider space-y-2 text-xs card-bullet">
              <div>
                <span className="font-semibold card-title">Audience:</span> {programme.audience}
              </div>
              <div>
                <span className="font-semibold card-title">Prerequisites:</span>{' '}
                {programme.prerequisites.join(' ')}
              </div>
            </div>

            <div className="pt-4 border-t card-divider space-y-2.5">
              <button
                type="button"
                onClick={() => openTrainingModal('programme', programme.slug)}
                className="w-full text-center px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all shadow-xs cursor-pointer"
              >
                Enquire for This Programme
              </button>

              <button
                type="button"
                onClick={() => openTrainingModal('corporate')}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-xl transition-colors cursor-pointer"
              >
                Request Team Proposal
              </button>

              <div className="flex items-center justify-center pt-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 text-xs card-cta transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedLink ? 'Link copied!' : 'Share syllabus'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Learning Outcomes */}
        <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-7 sm:p-8 border border-[var(--color-border)] shadow-xs space-y-4">
          <div className="text-xs font-mono font-bold card-bullet-marker uppercase tracking-wider">
            Measurable Competencies
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-bold card-title">
            What You Will Learn & Be Able to Execute
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {programme.learningOutcomes.map((outcome, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)]">
                <CheckCircle2 className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm card-description leading-relaxed font-medium">
                  {outcome}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Detailed Curriculum Modules */}
        <div className="space-y-6">
          <div>
            <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-1">
              Curriculum Architecture
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)]">
              Course Modules & Hands-on Labs
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-text)] mt-1">
              Each module includes guided technical exposition, real-time debugging, and an applied lab exercise.
            </p>
          </div>

          <div className="space-y-3">
            {programme.curriculum.map((mod, idx) => {
              const isOpen = openModule === idx;
              return (
                <div
                  key={mod.number}
                  className="bg-[var(--color-surface-elevated)] rounded-xl border border-[var(--color-border)] overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenModule(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--color-accent-tint)] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold card-bullet-marker">
                        0{mod.number}.
                      </span>
                      <span className="text-sm sm:text-base font-display font-bold card-title">
                        {mod.title}
                      </span>
                    </div>
                    <div className="card-bullet shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t card-divider space-y-3">
                      <div>
                        <div className="text-[11px] font-mono card-bullet uppercase mb-1">Key Topics Covered:</div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs card-bullet">
                          {mod.topics.map((t, tIdx) => (
                            <li key={tIdx} className="flex items-center gap-2">
                              <span className="card-bullet-marker font-bold">·</span>
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3 bg-[var(--color-input-bg)] rounded-lg border border-[var(--color-border)]">
                        <div className="text-[11px] font-mono card-bullet-marker uppercase font-semibold">Hands-on Lab Activity:</div>
                        <div className="text-xs card-description mt-0.5 leading-relaxed font-medium">
                          {mod.handsOnActivity}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Practical Exercises & Sample Project */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Exercises */}
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 sm:p-7 border border-[var(--color-border)] shadow-xs space-y-4">
            <div className="text-xs font-mono font-bold card-bullet-marker uppercase tracking-wider">
              Practise Exercises
            </div>
            <h3 className="text-lg font-display font-bold card-title">
              Applied Drills & Scenarios
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm card-bullet">
              {programme.practicalExercises.map((ex, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="card-bullet-marker font-bold mt-0.5 font-mono">{idx + 1}.</span>
                  <span className="leading-relaxed">{ex}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Project */}
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 sm:p-7 border border-[var(--color-border)] shadow-xs space-y-4">
            <div className="text-xs font-mono font-bold card-bullet-marker uppercase tracking-wider">
              Capstone Experience
            </div>
            <h3 className="text-lg font-display font-bold card-title">
              Sample Learning Project
            </h3>
            {programme.sampleProjects.map((proj, idx) => (
              <div key={idx} className="space-y-2">
                <div className="text-sm font-bold card-title font-display">{proj.title}</div>
                <p className="text-xs card-description leading-relaxed">{proj.description}</p>
                <div className="p-3 rounded-lg bg-[var(--color-input-bg)] border border-[var(--color-border)] text-xs card-bullet">
                  <span className="font-semibold card-bullet-marker">Demonstrable Deliverable:</span> {proj.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Tools & Assessment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[var(--color-surface-elevated)] rounded-xl p-5 border border-[var(--color-border)] shadow-xs">
            <div className="text-xs font-mono font-bold card-bullet-marker uppercase mb-1">Tools & Ecosystem</div>
            <div className="text-xs sm:text-sm card-title font-medium">
              {programme.toolsUsed.join(' · ')}
            </div>
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-xl p-5 border border-[var(--color-border)] shadow-xs">
            <div className="text-xs font-mono font-bold card-bullet-marker uppercase mb-1">Assessment Approach</div>
            <div className="text-xs card-description leading-relaxed">
              {programme.assessmentApproach}
            </div>
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-xl p-5 border border-[var(--color-border)] shadow-xs">
            <div className="text-xs font-mono font-bold card-bullet-marker uppercase mb-1">Certificate Policy</div>
            <div className="text-xs card-description leading-relaxed">
              {programme.certificateNote}
            </div>
          </div>
        </div>

        {/* FAQs for Programme */}
        {programme.faqs && programme.faqs.length > 0 && (
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-border)] shadow-xs space-y-4">
            <h3 className="text-lg font-display font-bold card-title">
              Frequently Asked Questions About This Programme
            </h3>
            <div className="space-y-3 pt-2">
              {programme.faqs.map((faq, idx) => (
                <div key={idx} className="border-t card-divider pt-3 first:border-0 first:pt-0">
                  <div className="text-xs sm:text-sm font-bold card-title mb-1">{faq.question}</div>
                  <div className="text-xs card-description leading-relaxed">{faq.answer}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Footer */}
        <div className="bg-[var(--color-surface-contrast)] ink-card-contrast text-[var(--color-on-primary)] rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[var(--color-border)] shadow-sm">
          <div className="space-y-1.5">
            <h3 className="text-xl font-display font-bold card-title">Ready to enroll your team or inquire?</h3>
            <p className="text-xs sm:text-sm card-description">
              We provide tailored proposals with dates, syllabus customizations, and environment prerequisites.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openTrainingModal('programme', programme.slug)}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Enquire for Batch Availability
          </button>
        </div>
      </div>
    </>
  );
}
