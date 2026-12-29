import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import {
  GraduationCap,
  BookOpen,
  Laptop,
  Users2,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';

export function CollegeTrainingPage() {
  const { openTrainingModal, navigate } = useNavigation();

  // Inline institutional form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [role, setRole] = useState('Faculty Coordinator');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [participantCountRange, setParticipantCountRange] = useState('60-120 students');
  const [selectedTopics] = useState<string[]>(['Introduction to Generative AI']);
  const [preferredDeliveryMode, setPreferredDeliveryMode] = useState<'Online' | 'Onsite' | 'Hybrid'>('Onsite');
  const [preferredDates, setPreferredDates] = useState('');
  const [requirements, setRequirements] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const sampleOutlines = [
    {
      title: 'Introduction to Generative AI',
      duration: 'Half-Day (3-4 Hours)',
      audience: 'Inter-disciplinary undergraduate & postgraduate students',
      focus: 'Demystifying neural tokens, transformer intuition, prompt mechanics, and ethical data boundaries without heavy math prerequisites.',
      slug: 'introduction-to-generative-ai'
    },
    {
      title: 'Prompt Engineering Masterclass',
      duration: '1-Day Intensive (6-7 Hours)',
      audience: 'CS/IT students, researchers, and campus innovators',
      focus: 'Chain-of-thought, zero-shot structured JSON parsing, system prompt guardrails, and adversarial prompt injection defenses.',
      slug: 'prompt-engineering-hands-on'
    },
    {
      title: 'Build Your First AI Assistant with RAG',
      duration: '1-Day Practical Lab (6-7 Hours)',
      audience: 'Computer science, data science, and engineering students',
      focus: 'End-to-end knowledge retrieval: PDF parsing, chunking, vector indexing in Qdrant, and citation-backed synthesis.',
      slug: 'build-your-first-ai-assistant'
    },
    {
      title: 'Agentic AI & n8n Workflow Automation',
      duration: '1 to 2-Day Bootcamp',
      audience: 'Engineering students and technical club members',
      focus: 'Autonomous multi-step agents, ReAct loop reasoning, webhook triggers, API tool-calling, and automated database sync.',
      slug: 'agentic-ai-and-n8n'
    },
    {
      title: 'Python & Data Analytics Bootcamp',
      duration: '2-Day Practical Intensive',
      audience: 'Applied sciences, analytics, and business analytics departments',
      focus: 'Complex relational SQL window functions, exploratory data analysis with Pandas, and executive chart storytelling in Seaborn.',
      slug: 'python-and-data-analytics-workshop'
    },
    {
      title: 'Machine Learning Project Bootcamp',
      duration: '2 to 3-Day Technical Sprint',
      audience: '3rd/4th year engineering students and faculty',
      focus: 'End-to-end ML engineering: feature engineering, LightGBM gradient boosting, SHAP interpretability, and FastAPI deployment.',
      slug: 'machine-learning-project-bootcamp'
    }
  ];

  const handleInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/enquiries/college', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          institutionName,
          role,
          department,
          participantCountRange,
          topicsOfInterest: selectedTopics,
          preferredDeliveryMode,
          preferredDates,
          requirements,
          marketingConsent,
          website_hp: honeypot
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit college enquiry');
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
        title="College AI Training & Technical Workshops | MindWash AI Academy"
        description="Hands-on AI workshops, technical bootcamps, and faculty development programmes for engineering colleges and universities. Led by Abhishek Sharma (MSc AI/ML)."
        canonicalPath="/college-training"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <Breadcrumbs items={[{ label: 'College Training' }]} />

        {/* Hero */}
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Higher Education Partnerships
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[var(--color-heading)] tracking-tight leading-tight">
            Experiential AI Workshops for Colleges & Universities
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed">
            Equip your engineering and science students with demonstrable, industry-standard artificial intelligence skills. Practical, code-centered training delivered on campus or virtually.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openTrainingModal('college')}
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer shadow-xs"
            >
              Organise a Campus Workshop
            </button>
            <a
              href="#outlines"
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-xl transition-colors cursor-pointer"
            >
              View Sample Workshop Outlines
            </a>
          </div>
        </div>

        {/* Service Formats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center mb-3">
              <Laptop className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display card-title">Hands-on Workshops</h3>
            <p className="text-xs card-description leading-relaxed">
              1 to 2-day technical sprints focused on coding specific artifacts: knowledge retrieval (RAG), prompt architectures, or agents.
            </p>
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center mb-3">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display card-title">Faculty Development (FDP)</h3>
            <p className="text-xs card-description leading-relaxed">
              Equipping professors and lecturers with modern open-source toolkits, PyTorch techniques, and reproducible curriculum modules.
            </p>
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center mb-3">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display card-title">Project Mentoring</h3>
            <p className="text-xs card-description leading-relaxed">
              Technical guidance for student capstone teams to ensure final-year engineering projects meet production-grade software standards.
            </p>
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center mb-3">
              <Users2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-display card-title">Industry Readiness</h3>
            <p className="text-xs card-description leading-relaxed">
              Demystifying what modern tech hiring managers actually look for in machine learning, API development, and data engineering interviews.
            </p>
          </div>
        </div>

        {/* Clear Distinction: Short Workshops vs Longer Programmes */}
        <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-7 sm:p-8 border border-[var(--color-border)] shadow-xs">
          <h2 className="text-xl sm:text-2xl font-display card-title mb-3">
            Distinguishing Short Workshops from Structured Programmes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 text-xs sm:text-sm card-description leading-relaxed">
            <div className="p-5 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] space-y-2">
              <div className="text-xs font-mono card-bullet-marker uppercase">Format 01: Campus Workshops (1-2 Days)</div>
              <h4 className="text-base card-title font-display">Fast-Paced Practical Sprints</h4>
              <p className="text-xs card-description">
                Designed for college tech fests, departmental seminars, or weekend bootcamps. Focused on achieving one complete, demonstrable milestone (e.g., building a working RAG bot or fine-tuning a classifier) in a single intensive session.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--color-input-bg)] border border-[var(--color-border)] space-y-2">
              <div className="text-xs font-mono card-bullet-marker uppercase">Format 02: Semester Programmes (4-8 Weeks)</div>
              <h4 className="text-base card-title font-display">Deep Curriculum Pathways</h4>
              <p className="text-xs card-description">
                Designed for structured elective add-ons or cohort training. Includes sequenced weekly modules, homework assignments, code reviews, and multi-week capstone projects evaluated on production code hygiene.
              </p>
            </div>
          </div>
        </div>

        {/* Six Sample Workshop Outlines */}
        <div id="outlines" className="space-y-8 scroll-mt-20">
          <div>
            <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-1">Standardized Formats</div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)]">
              Sample Workshop Outlines
            </h2>
            <p className="text-xs sm:text-sm text-[var(--color-text)] mt-1">
              Ready for immediate institutional deployment with verified hardware/cloud prerequisites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleOutlines.map((outline, idx) => (
              <div
                key={idx}
                className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs card-bullet mb-2">
                    <span className="card-bullet-marker">{outline.duration}</span>
                  </div>
                  <h3 className="text-base font-display card-title mb-2 leading-snug">
                    {outline.title}
                  </h3>
                  <p className="text-xs card-description leading-relaxed mb-4">
                    {outline.focus}
                  </p>
                  <div className="text-[11px] card-bullet pt-2 border-t card-divider">
                    <span className="font-semibold card-title">Audience:</span> {outline.audience}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t card-divider flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => navigate(`/workshops/${outline.slug}`)}
                    className="text-xs font-semibold card-cta hover:underline cursor-pointer"
                  >
                    View Agenda →
                  </button>
                  <button
                    type="button"
                    onClick={() => openTrainingModal('college')}
                    className="text-xs font-medium card-title hover:text-[var(--card-cta)] cursor-pointer transition-colors"
                  >
                    Request Date
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional Request Form */}
        <div className="bg-[var(--color-surface-elevated)] rounded-3xl p-8 sm:p-12 border border-[var(--color-border)] shadow-sm max-w-3xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="text-xs font-mono uppercase tracking-wider mb-2 card-bullet-marker">Institutional Coordination</div>
            <h2 className="text-2xl sm:text-3xl font-display card-title">
              Submit College Training Enquiry
            </h2>
            <p className="text-xs sm:text-sm card-description mt-2">
              Faculty members, department chairs, and student technical society heads can request a detailed workshop proposal and date availability.
            </p>
          </div>

          {successRef ? (
            <div className="py-8 text-center space-y-4 bg-[var(--color-card-nested)] border border-[var(--color-border)] rounded-2xl p-6">
              <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-display card-title">Institutional Enquiry Received</h3>
              <p className="text-xs card-description">
                Your request has been logged under reference <span className="font-mono card-bullet-marker">{successRef}</span>. Our academic relations lead will contact you to coordinate dates and setup instructions.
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
                    Institution / University Name <span className="text-[var(--color-brand-text)]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="College / University name"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Department <span className="text-[var(--color-brand-text)]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. Computer Science / AI / IT"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Coordinator Name <span className="text-[var(--color-brand-text)]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Faculty / Student lead"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Coordinator Role
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. HOD / Assistant Prof"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Official Email <span className="text-[var(--color-brand-text)]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="coordinator@college.edu"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Expected Participant Count
                  </label>
                  <select
                    value={participantCountRange}
                    onChange={(e) => setParticipantCountRange(e.target.value)}
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  >
                    <option value="30-60 students">30-60 students</option>
                    <option value="60-120 students">60-120 students</option>
                    <option value="120-250 students">120-250 students</option>
                    <option value="Faculty FDP (15-40)">Faculty FDP (15-40)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Delivery Mode
                  </label>
                  <select
                    value={preferredDeliveryMode}
                    onChange={(e) => setPreferredDeliveryMode(e.target.value as 'Online' | 'Onsite' | 'Hybrid')}
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  >
                    <option value="Onsite">Onsite Campus Workshop</option>
                    <option value="Online">Virtual Interactive Seminar</option>
                    <option value="Hybrid">Hybrid Multi-Day Bootcamp</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                    Preferred Dates / Month
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={preferredDates}
                    onChange={(e) => setPreferredDates(e.target.value)}
                    placeholder="e.g. October or November 2026"
                    className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                  Workshop Requirements & Lab Facilities <span className="text-[var(--color-brand-text)]">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={2000}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share details on target student semester, personal laptop vs computer lab availability, and main learning goals..."
                  className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                />
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="marketingConsentClgInline"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 rounded border-[var(--color-border)] text-[var(--color-brand-text)] focus:ring-[var(--color-primary)]"
                />
                <label htmlFor="marketingConsentClgInline" className="text-xs card-bullet leading-normal">
                  I agree to receive communications from MindWash AI Academy regarding this institutional enquiry.
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer shadow-xs inline-flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Submit Institutional Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
