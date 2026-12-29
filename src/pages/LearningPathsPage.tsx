import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { LearningPath } from '../types';
import { CheckCircle2 } from 'lucide-react';

export function LearningPathsPage() {
  const { navigate, openTrainingModal } = useNavigation();
  const [paths, setPaths] = useState<LearningPath[]>([]);

  useEffect(() => {
    fetch('/api/learning-paths')
      .then((r) => r.json())
      .then((d) => setPaths(d.data || []))
      .catch(() => {});
  }, []);

  return (
    <>
      <SEOHead
        title="Structured Learning Pathways | MindWash AI Academy"
        description="Explore 3 structured AI pathways: AI for Business Professionals, AI & Data Engineering Career Foundations, and AI Automation for Developers."
        canonicalPath="/learning-paths"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <Breadcrumbs items={[{ label: 'Learning Paths' }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Curriculum Roadmaps
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            Structured Learning Pathways
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
            Multi-stage roadmaps that sequence foundational mechanics, intermediate tool-orchestration, and advanced capstone development.
          </p>
        </div>

        {/* 3 Learning Paths */}
        <div className="space-y-12">
          {paths.map((path, idx) => (
            <div
              key={path.id}
              className="bg-[var(--color-surface-elevated)] rounded-3xl p-7 sm:p-10 border border-[var(--color-border)] shadow-xs space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b card-divider">
                <div>
                  <div className="text-xs font-mono card-bullet-marker uppercase tracking-wider mb-1">
                    Pathway 0{idx + 1}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-display card-title">
                    {path.title}
                  </h2>
                  <p className="text-sm font-semibold card-bullet-marker mt-0.5">
                    {path.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm card-description mt-3 max-w-2xl leading-relaxed">
                    {path.description}
                  </p>
                </div>

                <div className="shrink-0 p-4 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] text-xs card-bullet space-y-1 max-w-xs">
                  <div>
                    <span className="font-semibold card-title">Audience:</span> {path.audience}
                  </div>
                  <div>
                    <span className="font-semibold card-title">Prerequisites:</span> {path.prerequisites}
                  </div>
                </div>
              </div>

              {/* Milestones Flow */}
              <div className="space-y-4">
                <div className="text-xs font-mono card-title uppercase tracking-wider">
                  Recommended Course Progression:
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {path.milestones.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-5 rounded-2xl bg-[var(--color-card-nested)] border border-[var(--color-border)] flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-[11px] font-mono card-bullet-marker uppercase mb-1">
                          {m.phase}
                        </div>
                        <h4 className="text-base font-display card-title mb-3">
                          {m.title}
                        </h4>

                        <div className="space-y-2 mb-4">
                          <div className="text-[11px] font-mono card-bullet uppercase">Recommended:</div>
                          <div className="flex flex-wrap gap-1.5">
                            {m.recommendedProgrammes.map((progSlug) => (
                              <button
                                key={progSlug}
                                type="button"
                                onClick={() => navigate(`/programmes/${progSlug}`)}
                                className="text-left text-xs card-cta hover:underline font-semibold bg-[var(--color-surface-elevated)] px-2 py-1 rounded border border-[var(--color-border)] cursor-pointer"
                              >
                                {progSlug.replace(/-/g, ' ')} →
                              </button>
                            ))}
                          </div>
                        </div>

                        <ul className="space-y-1.5 text-xs card-bullet">
                          {m.outcomes.map((o, oIdx) => (
                            <li key={oIdx} className="flex items-start gap-1.5">
                              <span className="card-bullet-marker">✓</span>
                              <span>{o}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Realistic Expected Outcome Note */}
              <div className="p-4 rounded-xl bg-[var(--color-accent-tint)] border border-[var(--color-border)] text-xs card-description flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold card-title">Target Capability Outcome:</span> {path.expectedOutcome}
                  <div className="text-[11px] card-bullet mt-0.5">
                    Note: Progression builds practical competencies and demonstrable portfolio artifacts; outcomes do not constitute employment guarantees.
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-[var(--color-surface-contrast)] ink-card-contrast rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[var(--color-border)] shadow-sm">
          <div className="space-y-1">
            <h3 className="text-xl font-display card-title">Want guidance selecting a learning track?</h3>
            <p className="text-xs sm:text-sm card-description">
              Speak with our academic team to map your prior technical background to the right sequence.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openTrainingModal('corporate')}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Request Curriculum Consultation
          </button>
        </div>
      </div>
    </>
  );
}
