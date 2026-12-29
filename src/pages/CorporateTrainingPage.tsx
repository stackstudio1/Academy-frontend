import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import {
  CheckCircle2,
  Shield,
  Target,
  Award,
  AlertCircle,
  Loader2
} from 'lucide-react';

export function CorporateTrainingPage() {
  const { openTrainingModal } = useNavigation();

  // Inline form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [role, setRole] = useState('');
  const [teamSizeRange, setTeamSizeRange] = useState('11-25 members');
  const [selectedTopics] = useState<string[]>(['Generative AI for Workplace Productivity']);
  const [currentSkillLevel] = useState('Mixed');
  const [preferredDeliveryMode, setPreferredDeliveryMode] = useState<'Online' | 'Onsite' | 'Hybrid'>('Hybrid');
  const [goalsAndRequirements, setGoalsAndRequirements] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const tracks = [
    {
      num: '01',
      title: 'AI Literacy for Employees',
      desc: 'Foundational understanding of modern AI capabilities, safe data handling, eliminating prompt anxiety, and daily workplace augmentation.',
      target: 'Company-wide staff, administrative teams, operations'
    },
    {
      num: '02',
      title: 'Generative AI for Business Teams',
      desc: 'Advanced structured prompting, document synthesis, proposal generation, and executive memo extraction tailored to your domain.',
      target: 'Product managers, marketing, strategy, consultants'
    },
    {
      num: '03',
      title: 'AI for HR, Sales, Marketing & Operations',
      desc: 'Role-specialized playbooks: candidate screening guardrails, lead research enrichment, automated campaign drafting, and SOP management.',
      target: 'Functional department heads and specialists'
    },
    {
      num: '04',
      title: 'Leadership & AI Adoption Strategy',
      desc: 'Executive briefing on AI governance, vendor evaluation, build-vs-buy economics, risk mitigation, and structuring organizational roadmaps.',
      target: 'Founders, VPs, Directors, and C-Suite executives'
    },
    {
      num: '05',
      title: 'Agentic AI for Technical Teams',
      desc: 'Architecting autonomous multi-agent systems, function-calling schemas, API orchestration, and stateful memory loops.',
      target: 'Software engineers, solutions architects, tech leads'
    },
    {
      num: '06',
      title: 'Data Analytics & Power BI',
      desc: 'Connecting SQL databases, building dimensional star models, writing complex DAX measures, and delivering automated executive dashboards.',
      target: 'Business analysts, finance teams, operations leads'
    },
    {
      num: '07',
      title: 'Custom AI Engineering Programmes',
      desc: 'Bespoke syllabi designed around your proprietary tech stack, internal APIs, vector search infrastructure, and domain data requirements.',
      target: 'Enterprise engineering and data science organizations'
    }
  ];

  const processSteps = [
    { num: '01', title: 'Discovery', desc: 'Pre-training consultation to understand team bottlenecks, security requirements, and tools.' },
    { num: '02', title: 'Skills Assessment', desc: 'Pre-workshop baseline assessment to tailor pacing and exercise difficulty.' },
    { num: '03', title: 'Programme Proposal', desc: 'Detailed customized syllabus, confirmed delivery mode, schedule, and environment setup.' },
    { num: '04', title: 'Interactive Delivery', desc: 'Live hands-on training with real sanitized corporate workflows and immediate mentor feedback.' },
    { num: '05', title: 'Evaluation & Reporting', desc: 'Post-training skills demonstration audit, participant feedback report, and executive summary.' },
    { num: '06', title: 'Follow-up Support', desc: 'Optional post-workshop office hours to review participant implementation in daily work.' }
  ];

  const handleInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/enquiries/corporate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          organisation,
          role,
          teamSizeRange,
          topicsOfInterest: selectedTopics,
          currentSkillLevel,
          preferredDeliveryMode,
          goalsAndRequirements,
          marketingConsent,
          website_hp: honeypot
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit proposal request');
      }

      setSuccessRef(data.referenceNumber);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred during submission.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Corporate AI Training & Enterprise Upskilling | MindWash AI Academy"
        description="Bespoke artificial intelligence training for corporate teams, leadership, and engineers. Role-based learning, data privacy safeguards, and real business use-case integration."
        canonicalPath="/corporate-training"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <Breadcrumbs items={[{ label: 'Corporate Training' }]} />

        {/* Hero */}
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Enterprise Upskilling & Consulting
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[var(--color-heading)] tracking-tight leading-tight">
            Role-Based AI Training for Modern Enterprise Teams
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed">
            Move past generic awareness webinars. We deliver hands-on, practical training tailored to your company’s workflows, data privacy guidelines, and strategic business objectives.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openTrainingModal('corporate')}
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer shadow-xs"
            >
              Request a Training Proposal
            </button>
            <a
              href="#tracks"
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-xl transition-colors cursor-pointer"
            >
              Explore Training Tracks
            </a>
          </div>
        </div>

        {/* Value Pillars for L&D / HR / Business Heads */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display card-title">Enterprise Data Privacy</h3>
            <p className="text-xs card-description leading-relaxed">
              Every course instills rigorous corporate data protection: configuring opt-outs, avoiding PII leakage, and auditing outputs for subtle factual hallucinations.
            </p>
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display card-title">Sanitized Real Use Cases</h3>
            <p className="text-xs card-description leading-relaxed">
              We work with your sanitized documents, RFPs, and spreadsheets rather than contrived toy exercises so employees apply new skills on day one.
            </p>
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display card-title">Measurable Competency</h3>
            <p className="text-xs card-description leading-relaxed">
              We provide before-and-after assessment benchmarking, transparent completion reports for HR/L&D stakeholders, and concrete capstone deliverables.
            </p>
          </div>
        </div>

        {/* Seven Corporate Training Tracks */}
        <div id="tracks" className="space-y-8 scroll-mt-20">
          <div>
            <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-1">Curriculum Spectrum</div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)]">
              Corporate Training Tracks
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-text)] mt-1">
              Modules can be delivered standalone as an intensive workshop or combined into a multi-week enterprise programme.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tracks.map((track) => (
              <div
                key={track.num}
                className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono card-bullet-marker">{track.num}.</span>
                    <span className="text-xs card-bullet">Customizable</span>
                  </div>
                  <h3 className="text-lg font-display card-title mb-2">
                    {track.title}
                  </h3>
                  <p className="text-xs sm:text-sm card-description leading-relaxed mb-4">
                    {track.desc}
                  </p>
                </div>
                <div className="pt-3 border-t card-divider flex items-center justify-between text-xs">
                  <span className="card-bullet">Ideal for: {track.target}</span>
                  <button
                    type="button"
                    onClick={() => openTrainingModal('corporate')}
                    className="font-semibold card-cta hover:underline cursor-pointer"
                  >
                    Select Track →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The 6-Stage Delivery Process */}
        <div className="bg-[var(--color-accent-tint)] rounded-3xl p-8 sm:p-12 border border-[var(--color-border)] space-y-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider mb-1 card-bullet-marker">Methodical Execution</div>
            <h2 className="text-2xl sm:text-3xl font-display card-title">
              Our Corporate Delivery Process
            </h2>
            <p className="text-xs sm:text-sm card-description mt-1">
              From initial discovery to post-training impact reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {processSteps.map((step) => (
              <div key={step.num} className="bg-[var(--color-surface-elevated)] rounded-xl p-5 border border-[var(--color-border)] shadow-xs flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono card-bullet-marker mb-2">{step.num}.</div>
                  <h4 className="text-sm font-display card-title mb-1">{step.title}</h4>
                  <p className="text-xs card-description leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inline Request Form */}
        <div className="bg-[var(--color-surface-elevated)] rounded-3xl p-8 sm:p-12 border border-[var(--color-border)] shadow-sm max-w-3xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="text-xs font-mono uppercase tracking-wider mb-2 card-bullet-marker">Direct Procurement Inquiries</div>
            <h2 className="text-2xl sm:text-3xl font-display card-title">
              Request a Custom Training Proposal
            </h2>
            <p className="text-xs sm:text-sm card-description mt-2">
              Share your team’s size, topics, and goals. We respond with a tailored curriculum overview and quote within 1-2 business days.
            </p>
          </div>

          {successRef ? (
            <div className="py-8 text-center space-y-4 bg-[var(--color-card-nested)] border border-[var(--color-border)] rounded-2xl p-6">
              <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-display card-title">Proposal Request Received</h3>
              <p className="text-xs card-description">
                Your enquiry reference is <span className="font-mono card-bullet-marker">{successRef}</span>. Our team will review your objectives for <span className="font-semibold card-title">{organisation}</span> and prepare a syllabus.
              </p>
            </div>
          ) : (
            <form onSubmit={handleInlineSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-[var(--color-input-bg)] border border-[var(--color-primary)] text-[var(--color-heading)] text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[var(--color-brand-text)]" />
                  <span>{error}</span>
                </div>
              )}

              {/* Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Contact Name <span className="text-[var(--color-brand-text)]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Work Email <span className="text-[var(--color-brand-text)]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Organisation <span className="text-[var(--color-brand-text)]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="Company name"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Your Role / Title
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. L&D Manager / CTO"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Team Size
                  </label>
                  <select
                    value={teamSizeRange}
                    onChange={(e) => setTeamSizeRange(e.target.value)}
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  >
                    <option value="1-10 members">1-10 members</option>
                    <option value="11-25 members">11-25 members</option>
                    <option value="26-50 members">26-50 members</option>
                    <option value="50+ members">50+ members</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Preferred Mode
                  </label>
                  <select
                    value={preferredDeliveryMode}
                    onChange={(e) => setPreferredDeliveryMode(e.target.value as 'Online' | 'Onsite' | 'Hybrid')}
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  >
                    <option value="Hybrid">Hybrid (Classroom + Virtual)</option>
                    <option value="Onsite">Onsite at Office</option>
                    <option value="Online">Fully Online Live</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                  Primary Goals & Challenges <span className="text-[var(--color-brand-text)]">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={2000}
                  value={goalsAndRequirements}
                  onChange={(e) => setGoalsAndRequirements(e.target.value)}
                  placeholder="Describe what specific skills you want the team to build or what operations you are trying to modernize..."
                  className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                />
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="marketingConsentCorpInline"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 rounded border-[var(--color-border)] text-[var(--color-brand-text)] focus:ring-[var(--color-primary)]"
                />
                <label htmlFor="marketingConsentCorpInline" className="text-xs card-bullet leading-normal">
                  I agree to be contacted by MindWash AI Academy regarding this proposal request.
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer shadow-xs inline-flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Submit Training Proposal Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
