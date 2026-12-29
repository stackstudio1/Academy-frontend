import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SampleProject } from '../types';

export function ProjectsPage() {
  const { openTrainingModal } = useNavigation();
  const [projects, setProjects] = useState<SampleProject[]>([]);

  useEffect(() => {
    fetch('/api/projects')
      .then((r) => r.json())
      .then((d) => setProjects(d.data || []))
      .catch(() => {});
  }, []);

  return (
    <>
      <SEOHead
        title="Sample Learning Projects | MindWash AI Academy"
        description="Explore six practical sample learning projects built across MindWash AI Academy programmes: RAG assistants, lead automation, Power BI dashboards, and NLP classifiers."
        canonicalPath="/projects"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <Breadcrumbs items={[{ label: 'Sample Projects' }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Applied Portfolio
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            Projects Participants Build
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
            Every programme culminates in a demonstrable capstone artifact. The projects below are representative of what students and corporate teams engineer in our hands-on labs.
          </p>
          <div className="p-3 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-xl text-xs card-description">
            <strong className="card-title">Educational Transparency Notice:</strong> The projects presented here are structured sample learning projects created as part of academy coursework, not completed client engagements.
          </div>
        </div>

        {/* 6 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="bg-[var(--color-surface-elevated)] rounded-3xl p-7 sm:p-8 border border-[var(--color-border)] shadow-xs flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Unboxed Metadata (Zero-Pill Rule) */}
                <div className="flex items-center justify-between text-xs card-bullet">
                  <span className="font-semibold card-bullet-marker">{proj.category}</span>
                  <span className="font-mono text-[11px] uppercase card-title font-semibold">Sample Learning Project</span>
                </div>

                <div>
                  <h2 className="text-xl font-display card-title">
                    {proj.title}
                  </h2>
                  <p className="text-xs sm:text-sm card-bullet-marker font-semibold mt-0.5">
                    {proj.subtitle}
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <span className="font-semibold card-title">The Challenge:</span>
                  <p className="card-description leading-relaxed">{proj.problemStatement}</p>
                </div>

                <div className="pt-2 border-t card-divider space-y-1.5">
                  <span className="text-[11px] font-mono card-bullet-marker uppercase">Learning Objectives:</span>
                  <ul className="space-y-1 text-xs card-bullet">
                    {proj.learningObjectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="card-bullet-marker">✓</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] space-y-1 text-xs">
                  <span className="font-semibold card-title">Expected Demonstration:</span>
                  <p className="card-description leading-relaxed">{proj.expectedDemonstration}</p>
                </div>
              </div>

              <div className="pt-4 border-t card-divider flex items-center justify-between text-xs">
                <span className="card-bullet font-mono">Stack: {proj.toolsAndStack.join(' · ')}</span>
                <button
                  type="button"
                  onClick={() => openTrainingModal('corporate')}
                  className="font-semibold card-cta hover:underline cursor-pointer"
                >
                  Request Project Demo →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-[var(--color-surface-contrast)] ink-card-contrast rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[var(--color-border)] shadow-sm">
          <div className="space-y-1">
            <h3 className="text-xl font-display card-title">Want your team to build one of these systems?</h3>
            <p className="text-xs sm:text-sm card-description">
              We can tailor a 2-day hands-on sprint around any of these architectures using your domain data.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openTrainingModal('corporate')}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Enquire for a Project Sprint
          </button>
        </div>
      </div>
    </>
  );
}
