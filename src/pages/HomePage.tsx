import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { ArchitectureIllustration } from '../components/ui/Illustrations';
import { Programme, ResourceArticle } from '../types';
import { assetUrl } from '../lib/utils';
import { fetchProgrammes, fetchResources } from '../lib/publicData';
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Users,
  ChevronRight
} from 'lucide-react';

export function HomePage() {
  const { navigate, openTrainingModal } = useNavigation();
  const [featuredProgrammes, setFeaturedProgrammes] = useState<Programme[]>([]);
  const [resources, setResources] = useState<ResourceArticle[]>([]);

  useEffect(() => {
    fetchProgrammes().then((d) => setFeaturedProgrammes(d.slice(0, 4)));
    fetchResources().then((d) => setResources(d.slice(0, 3)));
  }, []);

  return (
    <>
      <SEOHead
        title="MindWash AI Academy | Practical AI Training for Teams, Colleges & Professionals"
        description="Build useful skills through hands-on workshops, structured learning programmes, and projects connected to real business challenges. Led by Abhishek Sharma (MSc AI/ML)."
        canonicalPath="/"
      />

      <div className="space-y-24 md:space-y-32 pb-24">
        {/* SECTION A: HERO */}
        <section className="pt-8 md:pt-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Proposition & CTAs */}
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[var(--color-heading)] tracking-tight leading-[1.15] text-balance">
                  Learn. Build solutions. Create impact.
                </h1>

                <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed max-w-2xl">
                  Build useful skills through hands-on workshops, structured learning programmes, and projects connected to real business challenges.
                </p>

                {/* Primary Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('/programmes')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all shadow-sm cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Explore Programmes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openTrainingModal('corporate')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-xl active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Request Corporate Training</span>
                  </button>
                </div>

                {/* Quiet verified credibility note */}
                <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[var(--color-text)]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[var(--color-heading)]">Founder-Led:</span>
                    <span>Abhishek Sharma (MSc in AI & Machine Learning)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[var(--color-heading)]">Methodology:</span>
                    <span>Lab-first, zero-hype, production code</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Focal Carrier */}
              <div className="lg:col-span-5">
                <ArchitectureIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION B: AUDIENCE PATHWAYS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-[var(--color-border)] pt-16">
            <div className="max-w-2xl mb-12">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)] tracking-tight">
                From Learning AI to Building With It
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pathway 1: Corporate Teams */}
              <div className="relative overflow-hidden bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-colors group">
                {/* Background image: silhouettes of corporate team (clearly visible in both themes) */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none corporate-card-silhouette"
                  style={{
                    backgroundImage: `url('${assetUrl('/assets/aistudio/download__4__a9495770.jfif')}')`,
                    backgroundPosition: 'center 35%',
                    backgroundSize: 'cover'
                  }}
                  aria-hidden="true"
                />
                {/* Theme-coordinated gradient wash preserving contrast without obscuring the silhouettes */}
                <div
                  className="absolute inset-0 corporate-card-scrim pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] text-[var(--color-brand-text)] flex items-center justify-center mb-5">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold tracking-tight audience-card-title mb-2">Corporate Teams</h3>
                  <p className="text-xs sm:text-sm audience-card-description leading-relaxed mb-4">
                    Role-based AI literacy, workflow automation, and custom technical engineering to eliminate operational bottlenecks.
                  </p>
                  <ul className="space-y-2 text-xs audience-card-bullet">
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> Workplace Generative AI
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> n8n & Automated Workflows
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> Power BI & Business Intelligence
                    </li>
                  </ul>
                </div>
                <div className="relative z-10 pt-6 mt-6 border-t audience-card-divider">
                  <button
                    type="button"
                    data-no-3d="true"
                    onClick={() => navigate('/corporate-training')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold audience-card-cta cursor-pointer !transform-none !shadow-none hover:!transform-none hover:!shadow-none active:!transform-none active:!shadow-none focus:!outline-none focus-visible:!outline-none"
                  >
                    <span>Explore Corporate Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Pathway 2: Colleges & Institutions */}
              <div className="relative overflow-hidden bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-colors group">
                {/* Background image: auditorium presentation / lecture hall (clearly visible in both themes) */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none college-card-silhouette"
                  style={{
                    backgroundImage: `url('${assetUrl('/assets/aistudio/download__6__e0e6d9e1.jfif')}')`,
                    backgroundPosition: 'center 45%',
                    backgroundSize: 'cover'
                  }}
                  aria-hidden="true"
                />
                {/* Theme-coordinated gradient wash preserving contrast without obscuring the lecture hall image */}
                <div
                  className="absolute inset-0 college-card-scrim pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-tint)] border border-[var(--color-border)] text-[var(--color-heading)] flex items-center justify-center mb-5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold tracking-tight audience-card-title mb-2">Colleges & Institutions</h3>
                  <p className="text-xs sm:text-sm audience-card-description leading-relaxed mb-4">
                    Hands-on workshops, faculty development programmes, and technical bootcamps bridging academia and industry standards.
                  </p>
                  <ul className="space-y-2 text-xs audience-card-bullet">
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> 1-2 Day Technical Bootcamps
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> Faculty Development Programmes
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> Final-Year Project Mentoring
                    </li>
                  </ul>
                </div>
                <div className="relative z-10 pt-6 mt-6 border-t audience-card-divider">
                  <button
                    type="button"
                    data-no-3d="true"
                    onClick={() => navigate('/college-training')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold audience-card-cta cursor-pointer !transform-none !shadow-none hover:!transform-none hover:!shadow-none active:!transform-none active:!shadow-none focus:!outline-none focus-visible:!outline-none"
                  >
                    <span>Explore College Programmes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Pathway 3: Students & Professionals */}
              <div className="relative overflow-hidden bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-colors group">
                {/* Background image: chalkboard lecture / technical classroom (clearly visible in both themes) */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none student-card-silhouette"
                  style={{
                    backgroundImage: `url('${assetUrl('/assets/aistudio/Monochrome_Chalkboard_Lecture_e0ef3e77.png')}')`,
                    backgroundPosition: 'center 45%',
                    backgroundSize: 'cover'
                  }}
                  aria-hidden="true"
                />
                {/* Theme-coordinated gradient wash preserving contrast without obscuring the chalkboard lecture artwork */}
                <div
                  className="absolute inset-0 student-card-scrim pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] text-[var(--color-heading)] flex items-center justify-center mb-5">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold tracking-tight audience-card-title mb-2">Students & Professionals</h3>
                  <p className="text-xs sm:text-sm audience-card-description leading-relaxed mb-4">
                    Structured learning pathways from programming foundations to autonomous multi-agent systems and deployed web apps.
                  </p>
                  <ul className="space-y-2 text-xs audience-card-bullet">
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> Structured Learning Pathways
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> 6 Sample Learning Projects
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="audience-card-bullet-marker font-bold">·</span> Full-Stack MERN & AI Engineering
                    </li>
                  </ul>
                </div>
                <div className="relative z-10 pt-6 mt-6 border-t audience-card-divider">
                  <button
                    type="button"
                    data-no-3d="true"
                    onClick={() => navigate('/learning-paths')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold audience-card-cta cursor-pointer !transform-none !shadow-none hover:!transform-none hover:!shadow-none active:!transform-none active:!shadow-none focus:!outline-none focus-visible:!outline-none"
                  >
                    <span>View Learning Pathways</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C: FEATURED PROGRAMMES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)] tracking-tight">
                Featured Academy Programmes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/programmes')}
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-text)] hover:text-[var(--color-primary-hover)] cursor-pointer whitespace-nowrap"
            >
              <span>Explore All 12 Programmes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProgrammes.map((p, idx) => {
              const isGenAiCard = p.slug === 'generative-ai-for-workplace-productivity' || idx === 0;
              const isPromptCard = p.slug === 'prompt-engineering-for-professionals' || idx === 1;
              const isAgenticCard = p.slug === 'agentic-ai-workflow-automation' || idx === 2;
              const isN8nCard = p.slug === 'n8n-automation-business-workflows' || idx === 3;
              return (
                <div
                  key={p.id}
                  className="relative overflow-hidden bg-[var(--color-surface-elevated)] rounded-2xl p-6 sm:p-7 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-all group"
                >
                  {/* Background image: tailored black & white technical artwork per card */}
                  {isGenAiCard ? (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none genai-card-bg"
                        style={{
                          backgroundImage: `url('${assetUrl('/assets/aistudio/Gemini_Generated_Image_vr4mz6vr4mz6vr4m_bb8d7c18.png')}')`,
                          backgroundPosition: 'center 50%',
                          backgroundSize: 'cover'
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 genai-card-scrim pointer-events-none"
                        aria-hidden="true"
                      />
                    </>
                  ) : isPromptCard ? (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none prompt-card-bg"
                        style={{
                          backgroundImage: `url('${assetUrl('/assets/aistudio/Gemini_Generated_Image_5lqd9s5lqd9s5lqd_faa1c6fe.png')}')`,
                          backgroundPosition: 'center 40%',
                          backgroundSize: 'cover'
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 prompt-card-scrim pointer-events-none"
                        aria-hidden="true"
                      />
                    </>
                  ) : isAgenticCard ? (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none agentic-card-bg"
                        style={{
                          backgroundImage: `url('${assetUrl('/assets/aistudio/Gemini_Generated_Image_ophxk8ophxk8ophx_cf83f4ac.png')}')`,
                          backgroundPosition: 'center 45%',
                          backgroundSize: 'cover'
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 agentic-card-scrim pointer-events-none"
                        aria-hidden="true"
                      />
                    </>
                  ) : isN8nCard ? (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none n8n-card-bg"
                        style={{
                          backgroundImage: `url('${assetUrl('/assets/aistudio/Gemini_Generated_Image_6qy8pn6qy8pn6qy8_802db5ce.png')}')`,
                          backgroundPosition: 'center 45%',
                          backgroundSize: 'cover'
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 n8n-card-scrim pointer-events-none"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none programme-card-mesh"
                        style={{
                          backgroundImage: `url('${assetUrl('/assets/aistudio/Neural_Network_Profile_6c361860.png')}')`,
                          backgroundPosition: 'right center',
                          backgroundSize: 'cover'
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 programme-card-scrim pointer-events-none"
                        aria-hidden="true"
                      />
                    </>
                  )}

                  <div className="relative z-10">
                  <h3 className="text-xl font-display font-bold card-title mb-2 leading-snug">
                    {p.title}
                  </h3>

                  <p className="text-xs sm:text-sm card-description leading-relaxed mb-4">
                    {p.tagline}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t card-divider">
                    <div className="text-[11px] font-mono card-bullet-marker uppercase">Key Learning Outcomes:</div>
                    <ul className="space-y-1 text-xs card-bullet">
                      {p.learningOutcomes.slice(0, 3).map((out, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="card-bullet-marker font-bold">✓</span>
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t card-divider flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => navigate(`/programmes/${p.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold card-cta cursor-pointer"
                  >
                    <span>View Full Syllabus</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openTrainingModal('programme', p.slug)}
                    className="px-3 py-1.5 text-xs font-semibold bg-[var(--color-input-bg)] border border-[var(--color-border)] text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] hover:border-[var(--color-primary)] rounded-lg transition-colors cursor-pointer"
                  >
                    Enquire for Batch
                  </button>
                </div>
              </div>
            );})}
          </div>
        </section>

        {/* SECTION D: PRACTICAL LEARNING APPROACH (PEDAGOGY) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="methodology-spatial-stage rounded-3xl p-8 sm:p-12">
            {/* Dimensional perspective environment planes */}
            <div className="methodology-spatial-floor" aria-hidden="true" />
            <div className="methodology-spatial-horizon" aria-hidden="true" />

            {/* Ambient depth nodes & perspective grid framing */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
              viewBox="0 0 1200 520"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="methodology-rail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--methodology-accent-secondary)" stopOpacity="0.12" />
                  <stop offset="20%" stopColor="var(--methodology-accent-primary)" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="var(--methodology-accent-secondary)" stopOpacity="0.55" />
                  <stop offset="80%" stopColor="var(--methodology-accent-primary)" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="var(--methodology-accent-secondary)" stopOpacity="0.12" />
                </linearGradient>
                <linearGradient id="methodology-depth-line" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--methodology-accent-primary)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--methodology-accent-secondary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Perspective vanishing lines */}
              <path d="M600 -40 L80 520" stroke="url(#methodology-depth-line)" strokeWidth="1" />
              <path d="M600 -40 L340 520" stroke="url(#methodology-depth-line)" strokeWidth="1" />
              <path d="M600 -40 L600 520" stroke="url(#methodology-depth-line)" strokeWidth="1" />
              <path d="M600 -40 L860 520" stroke="url(#methodology-depth-line)" strokeWidth="1" />
              <path d="M600 -40 L1120 520" stroke="url(#methodology-depth-line)" strokeWidth="1" />
            </svg>

            {/* Section Header Panel */}
            <div className="relative z-10 max-w-2xl mb-12">
              <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-2">
                Our Methodology
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)] tracking-tight">
                Understand → Practise → Build → Review → Apply
              </h2>
              <p className="text-xs sm:text-sm text-[var(--color-text)] mt-3 leading-relaxed">
                We believe durable technical skills are built at the keyboard, not through passive video lectures. Every session alternates between theoretical intuition and rigorous hands-on debugging.
              </p>
            </div>

            {/* 3D Spatial Interconnected 5-Stage Pipeline */}
            <div className="relative z-10 methodology-spatial-track">
              {/* Desktop Perspective Dual-Rail Connector Conduit */}
              <div
                className="hidden lg:block absolute left-[8%] right-[8%] top-1/2 -translate-y-1/2 h-14 pointer-events-none z-0"
                aria-hidden="true"
              >
                <svg className="w-full h-full overflow-visible" viewBox="0 0 1000 56" fill="none" preserveAspectRatio="none">
                  {/* Recessed lower perspective rail */}
                  <path
                    d="M 0 38 L 1000 38"
                    stroke="var(--methodology-divider)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  {/* Primary elevated optical conduit */}
                  <path
                    d="M 0 22 L 1000 22"
                    stroke="url(#methodology-rail-grad)"
                    strokeWidth="2.5"
                  />
                  {/* Perspective depth struts connecting upper and lower rails at each stage interval */}
                  {[125, 375, 625, 875].map((xPos) => (
                    <g key={xPos}>
                      <line
                        x1={xPos - 18}
                        y1="22"
                        x2={xPos + 6}
                        y2="38"
                        stroke="var(--methodology-accent-primary)"
                        strokeOpacity="0.4"
                        strokeWidth="1.25"
                      />
                      <circle
                        cx={xPos}
                        cy="22"
                        r="4"
                        fill="var(--methodology-node-fill)"
                        stroke="var(--methodology-accent-primary)"
                        strokeWidth="2"
                      />
                      <path
                        d={`M ${xPos - 5} 10 L ${xPos + 3} 10 L ${xPos - 1} 6 M ${xPos + 3} 10 L ${xPos - 1} 14`}
                        stroke="var(--methodology-accent-secondary)"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  ))}
                </svg>
              </div>

              {/* 5 Interconnected Spatial Panels */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
                {[
                  { num: '01', title: 'Understand', desc: 'Core mental models, capabilities, and failure modes without hype.' },
                  { num: '02', title: 'Practise', desc: 'Guided exercises on real prompts, datasets, and workflow templates.' },
                  { num: '03', title: 'Build', desc: 'Assemble functional AI agents, RAG pipelines, or business automations.' },
                  { num: '04', title: 'Review', desc: 'Evaluate accuracy, hallucinations, security, and edge cases.' },
                  { num: '05', title: 'Apply', desc: 'Deploy directly into daily team operations or academic capstones.' }
                ].map((step, idx, arr) => (
                  <div key={step.num} className="relative flex flex-col">
                    <div className="methodology-spatial-card rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between">
                      {/* Top dimensional rim & stage node bar */}
                      <div>
                        <div className="flex items-center justify-between mb-4 pb-3 border-b card-divider">
                          <span className="methodology-step-badge font-mono text-xs font-bold px-2.5 py-1 rounded-md tracking-wider">
                            {step.num}
                          </span>
                        </div>

                        <h4 className="font-display font-bold text-base sm:text-lg card-title mb-2 tracking-tight">
                          {step.title}
                        </h4>
                        <p className="text-xs card-description leading-relaxed">
                          {step.desc}
                        </p>
                      </div>

                      {/* Bottom dimensional depth plane indicator */}
                      <div
                        className="mt-5 pt-2.5 border-t card-divider flex items-center justify-between"
                        aria-hidden="true"
                      >
                        <div className="flex items-center gap-1">
                          {arr.map((_, dotIdx) => (
                            <span
                              key={dotIdx}
                              className={`h-1 rounded-full transition-all ${
                                dotIdx === idx ? 'w-4' : 'w-1.5'
                              }`}
                              style={{
                                backgroundColor:
                                  dotIdx === idx
                                    ? 'var(--card-bullet-marker)'
                                    : dotIdx < idx
                                      ? 'var(--methodology-dot-passed)'
                                      : 'var(--methodology-dot-inactive)'
                              }}
                            />
                          ))}
                        </div>
                        <span className="font-mono text-[10px] card-bullet">
                          {step.num}/05
                        </span>
                      </div>
                    </div>

                    {/* Mobile / Tablet Perspective Connector between stacked cards */}
                    {idx < arr.length - 1 && (
                      <div
                        className="flex lg:hidden items-center justify-center py-1.5 font-mono text-xs select-none"
                        style={{ color: 'var(--methodology-accent-primary)' }}
                        aria-hidden="true"
                      >
                        <div className="flex flex-col items-center">
                          <span
                            className="w-[1.5px] h-2.5"
                            style={{ backgroundColor: 'var(--methodology-accent-primary)', opacity: 0.5 }}
                          />
                          <span className="leading-none text-[11px]">↓</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>



        {/* SECTION G: PRACTICAL PROJECTS PREVIEW */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-[var(--color-border)] pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-2">Applied Portfolio</div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)] tracking-tight">
                  What Participants Build
                </h2>
                <p className="text-xs sm:text-sm text-[var(--color-text)] mt-1">
                  Every concept is anchored to practical business and technical artifacts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-text)] hover:text-[var(--color-primary-hover)] cursor-pointer whitespace-nowrap"
              >
                <span>View All 6 Sample Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative overflow-hidden bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs group hover:border-[var(--color-primary)] transition-all">
                {/* Background image: neon neural network in black & white */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none project-card-bg"
                  style={{
                    backgroundImage: `url('${assetUrl('/assets/aistudio/Neon_Neural_Network_in_Deep_Space_8a323c43.png')}')`,
                    backgroundPosition: 'right center',
                    backgroundSize: 'cover'
                  }}
                  aria-hidden="true"
                />
                {/* Contrast scrim preserving typography */}
                <div
                  className="absolute inset-0 project-card-scrim pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="text-[11px] font-mono card-bullet-marker uppercase mb-1">Sample Learning Project</div>
                  <h3 className="text-base font-display font-bold card-title mb-2">
                    Internal Knowledge Assistant
                  </h3>
                  <p className="text-xs card-description leading-relaxed mb-4">
                    A grounded RAG system indexing multi-page corporate policy PDFs with citation markers and hallucination refusal guardrails.
                  </p>
                  <div className="text-xs card-bullet font-mono pt-3 border-t card-divider">
                    Stack: <span className="card-bullet-marker font-semibold">·</span> Python <span className="card-bullet-marker font-semibold">·</span> Qdrant <span className="card-bullet-marker font-semibold">·</span> Vector Embeddings
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs group hover:border-[var(--color-primary)] transition-all">
                {/* Background image: neon cyber grid in black & white */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none project-card-bg"
                  style={{
                    backgroundImage: `url('${assetUrl('/assets/aistudio/Neon_Cyber_Grid_Landscape_115ef9a4.png')}')`,
                    backgroundPosition: 'center bottom',
                    backgroundSize: 'cover'
                  }}
                  aria-hidden="true"
                />
                {/* Contrast scrim preserving typography */}
                <div
                  className="absolute inset-0 project-card-scrim pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="text-[11px] font-mono card-bullet-marker uppercase mb-1">Sample Learning Project</div>
                  <h3 className="text-base font-display font-bold card-title mb-2">
                    Lead Enquiry Automation
                  </h3>
                  <p className="text-xs card-description leading-relaxed mb-4">
                    Multi-step autonomous workflow listening to webhook inputs, performing web company enrichment, and drafting proposal briefs.
                  </p>
                  <div className="text-xs card-bullet font-mono pt-3 border-t card-divider">
                    Stack: <span className="card-bullet-marker font-semibold">·</span> n8n Self-Hosted <span className="card-bullet-marker font-semibold">·</span> Webhooks <span className="card-bullet-marker font-semibold">·</span> OpenAI API
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs group hover:border-[var(--color-primary)] transition-all">
                {/* Background image: neon sci-fi network interface in black & white */}
                <div
                  className="absolute inset-0 bg-cover bg-no-repeat pointer-events-none project-card-bg"
                  style={{
                    backgroundImage: `url('${assetUrl('/assets/aistudio/Neon_Sci-Fi_Network_Interface_ea0cd9e0.png')}')`,
                    backgroundPosition: 'center',
                    backgroundSize: 'cover'
                  }}
                  aria-hidden="true"
                />
                {/* Contrast scrim preserving typography */}
                <div
                  className="absolute inset-0 project-card-scrim pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="text-[11px] font-mono card-bullet-marker uppercase mb-1">Sample Learning Project</div>
                  <h3 className="text-base font-display font-bold card-title mb-2">
                    Executive Sales KPI Dashboard
                  </h3>
                  <p className="text-xs card-description leading-relaxed mb-4">
                    Dimensional star schema model analyzing multi-regional sales pipeline velocity, customer churn, and quota attainment.
                  </p>
                  <div className="text-xs card-bullet font-mono pt-3 border-t card-divider">
                    Stack: <span className="card-bullet-marker font-semibold">·</span> Power BI <span className="card-bullet-marker font-semibold">·</span> DAX <span className="card-bullet-marker font-semibold">·</span> PostgreSQL
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION I: INSIGHTS & RESOURCES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-2">Original Insights</div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)] tracking-tight">
                Curriculum & Strategy Articles
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/resources')}
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-text)] hover:text-[var(--color-primary-hover)] cursor-pointer whitespace-nowrap"
            >
              <span>View All Resources</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((art) => (
              <div
                key={art.id}
                onClick={() => navigate(`/resources/${art.slug}`)}
                className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-colors cursor-pointer group"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs card-bullet mb-2">
                    <span className="font-semibold card-bullet-marker">{art.category}</span>
                    <span className="card-bullet-marker" aria-hidden="true">·</span>
                    <span>{art.readingTimeMinutes} min read</span>
                  </div>
                  <h3 className="text-base font-display font-bold card-title card-title-interactive mb-2 transition-colors">
                    {art.title}
                  </h3>
                  <p className="text-xs card-description leading-relaxed line-clamp-3">
                    {art.summary}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t card-divider text-xs font-semibold card-cta card-cta-group flex items-center gap-1">
                  <span>Read Article</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION K: FINAL ENQUIRY CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[var(--color-surface-contrast)] ink-card-contrast rounded-3xl p-8 sm:p-14 text-center text-[var(--color-on-primary)] border border-[var(--color-border)] shadow-md">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight card-title mb-4 text-balance">
              Tell us who you want to train. We’ll help shape the programme.
            </h2>
            <p className="text-xs sm:text-base card-description max-w-2xl mx-auto mb-8 leading-relaxed">
              Whether you are an L&D manager seeking structured corporate upskilling or a university dean organizing an experiential tech bootcamp, we design curriculum around your exact goals.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openTrainingModal('corporate')}
                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                Request Corporate Proposal
              </button>
              <button
                type="button"
                onClick={() => openTrainingModal('college')}
                className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-surface-elevated)] rounded-xl hover:bg-[var(--color-input-bg)] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                Organise College Workshop
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
