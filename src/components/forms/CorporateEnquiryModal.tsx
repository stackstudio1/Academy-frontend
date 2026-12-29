import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function CorporateEnquiryModal() {
  const { activeModal, closeModal } = useNavigation();
  const isOpen = activeModal?.type === 'corporate';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [role, setRole] = useState('');
  const [teamSizeRange, setTeamSizeRange] = useState('11-25 members');
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['Generative AI for Workplace Productivity']);
  const [currentSkillLevel, setCurrentSkillLevel] = useState('Mixed backgrounds');
  const [preferredDeliveryMode, setPreferredDeliveryMode] = useState<'Online' | 'Onsite' | 'Hybrid'>('Hybrid');
  const [location, setLocation] = useState('');
  const [preferredTimeframe, setPreferredTimeframe] = useState('Next 30-60 days');
  const [goalsAndRequirements, setGoalsAndRequirements] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceNumber: string;
    message: string;
    emailNotificationStatus: string;
  } | null>(null);

  if (!isOpen) return null;

  const topicsList = [
    'Generative AI for Workplace Productivity',
    'Prompt Engineering for Professionals',
    'Agentic AI & Workflow Automation',
    'n8n Automation for Business Workflows',
    'Power BI & Business Dashboards',
    'Data Analytics with Python & SQL',
    'Custom AI Engineering Programmes'
  ];

  const handleTopicToggle = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter((t) => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
          phone,
          organisation,
          role,
          teamSizeRange,
          topicsOfInterest: selectedTopics,
          currentSkillLevel,
          preferredDeliveryMode,
          location,
          preferredTimeframe,
          goalsAndRequirements,
          budgetRange,
          marketingConsent,
          website_hp: honeypot
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry');
      }

      setSuccessData(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred during submission.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="corporate-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--color-backdrop)] backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative w-full max-w-2xl bg-[var(--color-surface-elevated)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden my-8 animate-in fade-in-50 zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b card-divider bg-[var(--color-input-bg)]">
          <div>
            <span className="text-xs font-mono font-bold card-bullet-marker uppercase tracking-wider">Enterprise Engagement</span>
            <h2 id="corporate-modal-title" className="text-xl font-display font-bold card-title">
              Request a Corporate Training Proposal
            </h2>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="p-1.5 card-bullet hover:text-[var(--card-title)] hover:bg-[var(--color-accent-tint)] rounded-lg transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {successData ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[var(--color-input-bg)] border card-divider card-bullet-marker flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-display font-bold card-title">
                Proposal Request Received
              </h3>
              <p className="text-sm card-description max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold card-title">{fullName}</span>. Your enquiry has been registered in our system under reference:
              </p>
              <div className="inline-block px-4 py-2 bg-[var(--color-input-bg)] border border-[var(--color-accent)] rounded-lg font-mono text-sm font-bold card-bullet-marker">
                {successData.referenceNumber}
              </div>
              <p className="text-xs card-bullet max-w-md mx-auto pt-2">
                Our corporate relations team will review your objectives for <span className="font-semibold card-title">{organisation}</span> and prepare a customized syllabus and schedule options.
              </p>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3 rounded-lg bg-[var(--color-input-bg)] border border-[var(--color-primary)] card-title text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 card-bullet-marker" />
                  <span>{error}</span>
                </div>
              )}

              {/* Honeypot field (hidden from screenreaders and visually hidden) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website_hp_corp">Leave this blank</label>
                <input
                  type="text"
                  id="website_hp_corp"
                  name="website_hp"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  autoComplete="off"
                />
              </div>

              {/* Contact basics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Your Name <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rachel Foster"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Work Email <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rachel@company.com"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Organisation <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="Company name"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Your Role / Title
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. VP of Operations"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              {/* Team scope */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Team Size Range
                  </label>
                  <select
                    value={teamSizeRange}
                    onChange={(e) => setTeamSizeRange(e.target.value)}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="1-10 members">1-10 members</option>
                    <option value="11-25 members">11-25 members</option>
                    <option value="26-50 members">26-50 members</option>
                    <option value="50+ members">50+ members</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Preferred Mode
                  </label>
                  <select
                    value={preferredDeliveryMode}
                    onChange={(e) => setPreferredDeliveryMode(e.target.value as 'Online' | 'Onsite' | 'Hybrid')}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="Hybrid">Hybrid (Virtual + Hands-on)</option>
                    <option value="Onsite">Onsite at Office</option>
                    <option value="Online">Fully Online Live</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Desired Timeframe
                  </label>
                  <select
                    value={preferredTimeframe}
                    onChange={(e) => setPreferredTimeframe(e.target.value)}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="Immediate (Next 2-4 weeks)">Immediate (Next 2-4 weeks)</option>
                    <option value="Next 30-60 days">Next 30-60 days</option>
                    <option value="Upcoming Quarter">Upcoming Quarter</option>
                    <option value="Exploratory Planning">Exploratory Planning</option>
                  </select>
                </div>
              </div>

              {/* Topics Selection */}
              <div>
                <label className="block text-xs font-semibold card-title mb-2">
                  Topics of Interest
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topicsList.map((topic) => {
                    const selected = selectedTopics.includes(topic);
                    return (
                      <button
                        type="button"
                        key={topic}
                        onClick={() => handleTopicToggle(topic)}
                        className={`text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--color-input-bg)] border-[var(--color-primary)] card-bullet-marker font-semibold'
                            : 'bg-[var(--color-input-bg)] border-[var(--color-border)] card-title hover:bg-[var(--color-input-bg)] hover:border-[var(--color-accent)]'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '} {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Requirements & Goals */}
              <div>
                <label className="block text-xs font-semibold card-title mb-1">
                  Team Goals & Operational Context <span className="card-bullet-marker">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={2000}
                  value={goalsAndRequirements}
                  onChange={(e) => setGoalsAndRequirements(e.target.value)}
                  placeholder="Tell us what bottlenecks your team faces or what workflows you are trying to modernize (e.g., proposal drafting, reporting, customer service, internal document search)..."
                  className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                />
              </div>

              {/* Optional fields: Location & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Location / Timezone (If onsite/hybrid)
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. London, UK / New York, NY"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Estimated Budget Range (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    placeholder="e.g. Standard Departmental L&D"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              {/* Marketing consent checkbox - unchecked by default per prompt rules */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="marketingConsentCorp"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 rounded border-[var(--color-border)] card-bullet-marker focus:ring-[var(--color-primary)]"
                />
                <label htmlFor="marketingConsentCorp" className="text-xs card-bullet leading-normal">
                  I agree to be contacted by MindWash AI Academy regarding this training proposal. (No spam; you may opt out at any time).
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t card-divider">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider card-bullet hover:text-[var(--card-title)] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer shadow-xs"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Submit Training Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
