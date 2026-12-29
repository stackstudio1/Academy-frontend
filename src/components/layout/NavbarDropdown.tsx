import React, { useRef, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import {
  Sparkles,
  Cpu,
  Workflow,
  Brain,
  Code,
  GraduationCap,
  Building2,
  Users,
  BookOpen,
  Compass,
  Layers,
  FileText,
  Target,
  Briefcase,
  School,
  Presentation,
  FolderGit2,
  Calendar,
  Zap,
  ArrowRight,
  ArrowUpRight,
  Clock,
  CheckCircle2
} from 'lucide-react';

export type DropdownSectionId = 'programmes' | 'corporate' | 'college' | 'workshops' | 'resources';

interface DropdownProps {
  id: DropdownSectionId;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function NavbarDropdown({ id, isOpen, onClose, onNavigate }: DropdownProps) {
  const { openTrainingModal } = useNavigation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation & escape listener
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Determine placement class based on section to avoid horizontal overflows
  const placementClass = (() => {
    switch (id) {
      case 'programmes':
        return 'left-0 lg:-left-8';
      case 'corporate':
        return 'left-1/2 -translate-x-1/2';
      case 'college':
        return 'left-1/2 -translate-x-1/2';
      case 'workshops':
        return 'left-1/2 -translate-x-1/2';
      case 'resources':
        return 'right-0 lg:-right-8';
      default:
        return 'left-1/2 -translate-x-1/2';
    }
  })();

  const renderContent = () => {
    switch (id) {
      case 'programmes':
        return (
          <div className="w-[740px] max-w-[calc(100vw-32px)] p-6">
            {/* Header / Tagline */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b card-divider">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider card-bullet-marker bg-[var(--color-accent-tint)] px-2.5 py-0.5 rounded-full border border-[var(--color-border)]">
                  Industry-Aligned Curricula
                </span>
                <h3 className="text-sm card-title mt-1">
                  Master Practical AI & Data Engineering
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/programmes')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold card-cta hover:underline cursor-pointer group"
              >
                <span>View All 10+ Programmes</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Two-Column Grid: GenAI & Data/ML */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Column 1: GenAI & Automation */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-[var(--color-primary)] text-white">
                    <Sparkles className="w-3 h-3" />
                  </div>
                  <h4 className="text-xs uppercase tracking-wider card-title">
                    GenAI & Automation
                  </h4>
                </div>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes/generative-ai-for-workplace-productivity')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs card-title card-title-interactive transition-colors">
                        Generative AI for Workplace Productivity
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-accent-tint)] card-bullet-marker shrink-0">
                        Beginner
                      </span>
                    </div>
                    <p className="text-[11px] card-description line-clamp-1 mt-0.5">
                      Automate repetitive knowledge work, synthesis & executive briefing
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes/prompt-engineering-for-professionals')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs card-title card-title-interactive transition-colors">
                        Prompt Engineering for Professionals
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-accent-tint)] card-bullet-marker shrink-0">
                        Intermediate
                      </span>
                    </div>
                    <p className="text-[11px] card-description line-clamp-1 mt-0.5">
                      Deterministic prompt architectures, schemas & guardrails
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes/agentic-ai-workflow-automation')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs card-title card-title-interactive transition-colors">
                        Agentic AI & Workflow Automation
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-accent-tint)] card-bullet-marker shrink-0">
                        Advanced
                      </span>
                    </div>
                    <p className="text-[11px] card-description line-clamp-1 mt-0.5">
                      Autonomous multi-agent systems, tool-calling & stateful loops
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes/n8n-automation-business-workflows')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs card-title card-title-interactive transition-colors">
                        n8n Automation for Business Workflows
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-accent-tint)] card-bullet-marker shrink-0">
                        Intermediate
                      </span>
                    </div>
                    <p className="text-[11px] card-description line-clamp-1 mt-0.5">
                      Production-grade, fair-code API & AI agent workflows
                    </p>
                  </button>
                </div>
              </div>

              {/* Column 2: Data Science & ML */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded flex items-center justify-center bg-[var(--color-primary)] text-white">
                    <Brain className="w-3 h-3" />
                  </div>
                  <h4 className="text-xs uppercase tracking-wider card-title">
                    Data & Machine Learning
                  </h4>
                </div>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes/data-analytics-with-python-and-sql')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs card-title card-title-interactive transition-colors">
                        Data Analytics with Python & SQL
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-accent-tint)] card-bullet-marker shrink-0">
                        Beginner
                      </span>
                    </div>
                    <p className="text-[11px] card-description line-clamp-1 mt-0.5">
                      Analytical SQL queries, Pandas wrangling & executive EDA
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes/power-bi-business-dashboards')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs card-title card-title-interactive transition-colors">
                        Power BI & Business Dashboards
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-accent-tint)] card-bullet-marker shrink-0">
                        All Levels
                      </span>
                    </div>
                    <p className="text-[11px] card-description line-clamp-1 mt-0.5">
                      DAX calculations, star schemas & executive BI command centers
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes/machine-learning-practical-projects')}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs card-title card-title-interactive transition-colors">
                        Machine Learning with Practical Projects
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-accent-tint)] card-bullet-marker shrink-0">
                        Intermediate
                      </span>
                    </div>
                    <p className="text-[11px] card-description line-clamp-1 mt-0.5">
                      Supervised learning, gradient boosting & end-to-end deployment
                    </p>
                  </button>
                </div>

                {/* Quick Paths Box */}
                <div className="mt-4 p-3 rounded-lg bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 card-bullet-marker" />
                    <span className="text-xs font-medium card-title">
                      Not sure where to begin?
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/learning-paths')}
                    className="text-xs font-semibold card-cta hover:underline cursor-pointer"
                  >
                    Explore Roadmaps →
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Strip */}
            <div className="mt-5 pt-4 border-t card-divider flex flex-wrap items-center justify-between gap-3 bg-[var(--color-surface-elevated)] -mx-6 -mb-6 p-4 rounded-b-xl">
              <div className="flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('/learning-paths')}
                  className="font-medium card-bullet hover:text-[var(--card-cta)] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Learning Paths</span>
                </button>
                <span className="text-[var(--color-border)]">•</span>
                <button
                  type="button"
                  onClick={() => onNavigate('/projects')}
                  className="font-medium card-bullet hover:text-[var(--card-cta)] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>Student Projects</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openTrainingModal('programme');
                }}
                className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-md hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
              >
                Enquire for a Programme
              </button>
            </div>
          </div>
        );

      case 'corporate':
        return (
          <div className="w-[660px] max-w-[calc(100vw-32px)] p-6">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b card-divider">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider card-bullet-marker bg-[var(--color-accent-tint)] px-2.5 py-0.5 rounded-full border border-[var(--color-border)]">
                  Enterprise Solutions
                </span>
                <h3 className="text-sm card-title mt-1">
                  Corporate AI Training & Transformation
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/corporate-training')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold card-cta hover:underline cursor-pointer group"
              >
                <span>Full Overview</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Corporate Modules Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <button
                type="button"
                onClick={() => onNavigate('/corporate-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    Executive AI Briefing
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  Strategic orientation on AI adoption, ROI, governance & risk for directors and VP leadership.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/corporate-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <Workflow className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    GenAI Workplace Upskilling
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  Hands-on workflows for HR, marketing, operations, and business analysts to augment daily output.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/corporate-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    Technical AI Engineering
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  Upskill engineering teams in RAG architecture, vector databases, and autonomous agent loops.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/corporate-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    Custom Team Bootcamps
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  Bespoke curriculums designed around your sanitized company documents, data formats & APIs.
                </p>
              </button>
            </div>

            {/* Corporate Value Pillars */}
            <div className="flex items-center justify-between text-[11px] card-bullet px-3 py-2 bg-[var(--color-surface-elevated)] rounded-lg border border-[var(--color-border)] mb-4">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 card-bullet-marker" /> Onsite / Hybrid / Virtual
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 card-bullet-marker" /> 100% Practical Exercises
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 card-bullet-marker" /> Enterprise Privacy Rigor
              </span>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t card-divider flex items-center justify-between">
              <span className="text-xs card-bullet">
                Tailored proposals delivered within 24 business hours.
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openTrainingModal('corporate');
                }}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer shadow-xs"
              >
                Request Corporate Proposal
              </button>
            </div>
          </div>
        );

      case 'college':
        return (
          <div className="w-[660px] max-w-[calc(100vw-32px)] p-6">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b card-divider">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider card-bullet-marker bg-[var(--color-accent-tint)] px-2.5 py-0.5 rounded-full border border-[var(--color-border)]">
                  Academic Partnerships
                </span>
                <h3 className="text-sm card-title mt-1">
                  College & University AI Programmes
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/college-training')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold card-cta hover:underline cursor-pointer group"
              >
                <span>Full Overview</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Academic Offerings Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <button
                type="button"
                onClick={() => onNavigate('/college-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    Faculty Development (FDP)
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  Equip professors & lecturers with modern AI pedagogy, hands-on lab exercises, and industry tools.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/college-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <School className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    Placement & Career Bootcamps
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  Intensive technical sprints preparing computer science & engineering students for top tech interviews.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/college-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <Code className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    Capstone & Project Mentorship
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  End-to-end guidance for final-year engineering projects from problem formulation to deployed APIs.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/college-training')}
                className="text-left p-3 rounded-lg bg-[var(--color-background)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-md bg-[var(--color-accent-tint-strong)] card-bullet-marker flex items-center justify-center shrink-0">
                    <Presentation className="w-4 h-4" />
                  </div>
                  <span className="text-xs card-title card-title-interactive transition-colors">
                    Technical Symposiums & Fests
                  </span>
                </div>
                <p className="text-[11px] card-description leading-relaxed">
                  Interactive 1-day AI keynotes, live code demonstrations, and student hackathons for campus tech fests.
                </p>
              </button>
            </div>

            {/* Academic Highlights */}
            <div className="flex items-center justify-between text-[11px] card-bullet px-3 py-2 bg-[var(--color-surface-elevated)] rounded-lg border border-[var(--color-border)] mb-4">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 card-bullet-marker" /> Taught by MSc AI Specialist
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 card-bullet-marker" /> Working GitHub Code Repos
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 card-bullet-marker" /> Tier-1 / Tier-2 College Ready
              </span>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t card-divider flex items-center justify-between">
              <span className="text-xs card-bullet">
                Custom syllabus alignment for university credit frameworks.
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openTrainingModal('college');
                }}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer shadow-xs"
              >
                Organise College Workshop
              </button>
            </div>
          </div>
        );

      case 'workshops':
        return (
          <div className="w-[680px] max-w-[calc(100vw-32px)] p-6">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b card-divider">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider card-bullet-marker bg-[var(--color-accent-tint)] px-2.5 py-0.5 rounded-full border border-[var(--color-border)]">
                  Intensive Formats
                </span>
                <h3 className="text-sm card-title mt-1">
                  Hands-On AI & Data Bootcamps (1–3 Days)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/workshops')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold card-cta hover:underline cursor-pointer group"
              >
                <span>View All Workshops</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Workshops List */}
            <div className="space-y-2 mb-4">
              <button
                type="button"
                onClick={() => onNavigate('/workshops/prompt-engineering-hands-on')}
                className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)] flex items-center justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-md bg-[var(--color-accent-tint)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs card-title card-title-interactive transition-colors">
                      Prompt Engineering: Hands-On Masterclass
                    </div>
                    <div className="text-[11px] card-description">
                      Chain-of-thought logic, strict JSON schemas & anti-injection guardrails
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium card-bullet bg-[var(--color-background)] px-2.5 py-1 rounded-md shrink-0 border border-[var(--color-border)]">
                  <Clock className="w-3 h-3 card-bullet-marker" />
                  <span>1-Day Intensive</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/workshops/build-your-first-ai-assistant')}
                className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)] flex items-center justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-md bg-[var(--color-accent-tint)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs card-title card-title-interactive transition-colors">
                      Build Your First AI Assistant with Retrieval (RAG)
                    </div>
                    <div className="text-[11px] card-description">
                      Chunking, vector embeddings, semantic search & citation synthesis
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium card-bullet bg-[var(--color-background)] px-2.5 py-1 rounded-md shrink-0 border border-[var(--color-border)]">
                  <Clock className="w-3 h-3 card-bullet-marker" />
                  <span>1-Day Practical</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/workshops/agentic-ai-and-n8n')}
                className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)] flex items-center justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-md bg-[var(--color-accent-tint)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Workflow className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs card-title card-title-interactive transition-colors">
                      Agentic AI & n8n Workflow Automation
                    </div>
                    <div className="text-[11px] card-description">
                      Autonomous agents, enterprise webhooks, tool-calling & error handling
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium card-bullet bg-[var(--color-background)] px-2.5 py-1 rounded-md shrink-0 border border-[var(--color-border)]">
                  <Clock className="w-3 h-3 card-bullet-marker" />
                  <span>1 to 2 Days</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/workshops/python-and-data-analytics-workshop')}
                className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)] flex items-center justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-md bg-[var(--color-accent-tint)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Code className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs card-title card-title-interactive transition-colors">
                      Python & Data Analytics Bootcamp
                    </div>
                    <div className="text-[11px] card-description">
                      Relational SQL joins, Pandas data wrangling & statistical storytelling charts
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium card-bullet bg-[var(--color-background)] px-2.5 py-1 rounded-md shrink-0 border border-[var(--color-border)]">
                  <Clock className="w-3 h-3 card-bullet-marker" />
                  <span>2-Day Intensive</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/workshops/machine-learning-project-bootcamp')}
                className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)] flex items-center justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-md bg-[var(--color-accent-tint)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs card-title card-title-interactive transition-colors">
                      Machine Learning Project Bootcamp
                    </div>
                    <div className="text-[11px] card-description">
                      Scikit-learn pipelines, gradient boosting models & FastAPI deployment
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-medium card-bullet bg-[var(--color-background)] px-2.5 py-1 rounded-md shrink-0 border border-[var(--color-border)]">
                  <Clock className="w-3 h-3 card-bullet-marker" />
                  <span>2 to 3 Days</span>
                </div>
              </button>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t card-divider flex items-center justify-between">
              <span className="text-xs card-bullet">
                Available onsite at your corporate facility or college campus.
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openTrainingModal('corporate');
                }}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer shadow-xs"
              >
                Enquire for a Workshop
              </button>
            </div>
          </div>
        );

      case 'resources':
        return (
          <div className="w-[680px] max-w-[calc(100vw-32px)] p-6">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b card-divider">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider card-bullet-marker bg-[var(--color-accent-tint)] px-2.5 py-0.5 rounded-full border border-[var(--color-border)]">
                  Knowledge Hub
                </span>
                <h3 className="text-sm card-title mt-1">
                  Articles, Roadmaps & Case Studies
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/resources')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold card-cta hover:underline cursor-pointer group"
              >
                <span>All Resources</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Main Content: Left Column (Links) & Right Column (Featured Article) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              {/* Left Column: Sections */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/resources')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <FileText className="w-4 h-4 card-bullet-marker" />
                    <span className="text-xs card-title card-title-interactive transition-colors">
                      Articles & Executive Guides
                    </span>
                  </div>
                  <p className="text-[11px] card-description leading-relaxed pl-6.5">
                    Strategic analyses on enterprise adoption, workshop selection & metrics.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/learning-paths')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <Compass className="w-4 h-4 card-bullet-marker" />
                    <span className="text-xs card-title card-title-interactive transition-colors">
                      Structured Learning Paths
                    </span>
                  </div>
                  <p className="text-[11px] card-description leading-relaxed pl-6.5">
                    Step-by-step roadmaps from non-technical productivity to advanced ML.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/projects')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <FolderGit2 className="w-4 h-4 card-bullet-marker" />
                    <span className="text-xs card-title card-title-interactive transition-colors">
                      Practical Project Portfolio
                    </span>
                  </div>
                  <p className="text-[11px] card-description leading-relaxed pl-6.5">
                    Inspect problem statements, datasets & code deliverables for learners.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-[var(--color-surface-elevated)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--color-border)]"
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <Users className="w-4 h-4 card-bullet-marker" />
                    <span className="text-xs card-title card-title-interactive transition-colors">
                      Founder Profile & Credentials
                    </span>
                  </div>
                  <p className="text-[11px] card-description leading-relaxed pl-6.5">
                    Read about Abhishek Sharma (MSc AI & ML) and MindWash's philosophy.
                  </p>
                </button>
              </div>

              {/* Right Column: Featured Insight Card */}
              <div className="p-4 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider card-bullet-marker bg-[var(--color-accent-tint)] px-2 py-0.5 rounded">
                      Featured Read
                    </span>
                    <span className="text-[10px] card-bullet flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 8 min read
                    </span>
                  </div>
                  <h4 className="text-xs card-title mb-1.5 leading-snug">
                    Generative AI vs Agentic AI: A Practical Introduction
                  </h4>
                  <p className="text-[11px] card-description leading-relaxed line-clamp-4">
                    Demystifying the evolution from passive query-response chatbots to autonomous multi-step reasoning systems with tools, loops, memory, and reflection.
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t card-divider flex items-center justify-between">
                  <span className="text-[10px] font-medium card-bullet">
                    By Abhishek Sharma
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/resources/generative-ai-vs-agentic-ai-practical-introduction')}
                    className="inline-flex items-center gap-1 text-xs font-semibold card-cta hover:underline cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t card-divider flex items-center justify-between text-xs">
              <span className="card-bullet">
                All articles and blueprints are released free for the AI community.
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/resources')}
                className="font-semibold card-cta hover:underline cursor-pointer"
              >
                Browse Resource Library →
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={dropdownRef}
      role="menu"
      aria-label={`${id} submenu`}
      className={`absolute top-full mt-3 z-50 ${placementClass} bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-[0_16px_48px_-8px_rgba(23,40,68,0.22),0_4px_16px_rgba(23,40,68,0.08)] backdrop-blur-md animate-in fade-in-0 zoom-in-95 duration-150 origin-top`}
    >
      {/* Invisible arrow / bridge to keep hover state contiguous */}
      <div className="absolute -top-3 left-0 w-full h-3" />
      {renderContent()}
    </div>
  );
}
