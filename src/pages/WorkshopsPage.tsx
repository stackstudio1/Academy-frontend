import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { WorkshopFormat } from '../types';
import { Clock, Calendar, ChevronRight, Bell } from 'lucide-react';

export function WorkshopsPage() {
  const { navigate, openTrainingModal } = useNavigation();
  const [workshops, setWorkshops] = useState<WorkshopFormat[]>([]);
  const [activeTab, setActiveTab] = useState<'on_request' | 'upcoming' | 'past'>('on_request');
  const [audienceFilter, setAudienceFilter] = useState<'all' | 'corporate' | 'college'>('all');

  useEffect(() => {
    fetch('/api/workshops')
      .then((r) => r.json())
      .then((d) => setWorkshops(d.data || []))
      .catch(() => {});
  }, []);

  const filtered = workshops.filter((w) => {
    if (audienceFilter === 'corporate' && w.targetGroup === 'college') return false;
    if (audienceFilter === 'college' && w.targetGroup === 'corporate') return false;
    return true;
  });

  return (
    <>
      <SEOHead
        title="Hands-On AI Workshops & Bootcamps | MindWash AI Academy"
        description="Practical artificial intelligence workshops available on request for corporate teams and universities: Generative AI, Prompt Engineering, RAG Assistants, and Machine Learning."
        canonicalPath="/workshops"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <Breadcrumbs items={[{ label: 'Workshops' }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Experiential Labs
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            AI Workshops & Intensive Bootcamps
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
            Delivered as intensive half-day sprints, 1-day masterclasses, or multi-day bootcamps. Available on request for corporate organizations and academic institutions.
          </p>
        </div>

        {/* Section Tabs: On-request vs Upcoming vs Past */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('on_request')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'on_request'
                  ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                  : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
              }`}
            >
              Formats Available on Request ({workshops.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('upcoming')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'upcoming'
                  ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                  : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
              }`}
            >
              Public Schedule (0)
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('past')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'past'
                  ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs'
                  : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
              }`}
            >
              Past Sessions (0)
            </button>
          </div>

          {activeTab === 'on_request' && (
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-[var(--color-text)] font-medium">Filter:</span>
              <button
                type="button"
                onClick={() => setAudienceFilter('all')}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                  audienceFilter === 'all'
                    ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold'
                    : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setAudienceFilter('corporate')}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                  audienceFilter === 'corporate'
                    ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold'
                    : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
                }`}
              >
                Corporate
              </button>
              <button
                type="button"
                onClick={() => setAudienceFilter('college')}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                  audienceFilter === 'college'
                    ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] font-semibold'
                    : 'bg-[var(--color-surface-elevated)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
                }`}
              >
                College
              </button>
            </div>
          )}
        </div>

        {/* Tab 1: Available on Request Formats */}
        {activeTab === 'on_request' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((w) => (
              <div
                key={w.id}
                className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-all group"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs card-bullet mb-3">
                    <span className="font-semibold card-bullet-marker">{w.durationLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>On Request</span>
                  </div>

                  <h2 className="text-lg font-display card-title card-title-interactive mb-2 leading-snug transition-colors">
                    {w.title}
                  </h2>

                  <p className="text-xs card-description leading-relaxed mb-4">
                    {w.overview}
                  </p>

                  <div className="space-y-1.5 pt-3 border-t card-divider text-xs card-bullet">
                    <div>
                      <span className="font-semibold card-title">Target:</span> {w.audience}
                    </div>
                    <div>
                      <span className="font-semibold card-title">Delivery:</span> {w.deliveryMode.join(' / ')}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t card-divider flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => navigate(`/workshops/${w.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold card-cta cursor-pointer"
                  >
                    <span>View Agenda & Tools</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openTrainingModal('corporate', w.slug)}
                    className="px-3 py-1.5 text-xs font-semibold card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] hover:border-[var(--color-primary)] rounded-lg transition-colors cursor-pointer"
                  >
                    Request Format
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Upcoming Events (Polished empty state per prompt rules) */}
        {activeTab === 'upcoming' && (
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-10 sm:p-14 border border-[var(--color-border)] shadow-xs text-center max-w-2xl mx-auto space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display card-title">
              No Public Open-Enrollment Batches Currently Scheduled
            </h3>
            <p className="text-xs sm:text-sm card-description leading-relaxed max-w-md mx-auto">
              We do not display fabricated calendar dates. Currently, our workshops are delivered on request for specific corporate teams and university departments.
            </p>
            <p className="text-xs card-bullet">
              Want to be notified when individual open-enrollment cohorts are announced?
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openTrainingModal('programme', 'public-workshop-interest')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer shadow-xs"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Register Interest for Future Batches</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Past Sessions (Polished empty state) */}
        {activeTab === 'past' && (
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-10 sm:p-14 border border-[var(--color-border)] shadow-xs text-center max-w-2xl mx-auto space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-input-bg)] border border-[var(--color-border)] card-title flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display card-title">
              Archived Sessions
            </h3>
            <p className="text-xs sm:text-sm card-description leading-relaxed max-w-md mx-auto">
              Past workshop records and recordings are archived or made available exclusively to client enterprise portals.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('on_request')}
              className="px-4 py-2 text-xs font-semibold card-cta hover:underline cursor-pointer"
            >
              Browse Active Workshop Formats →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
