import React, { useState } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function CollegeEnquiryModal() {
  const { activeModal, closeModal } = useNavigation();
  const isOpen = activeModal?.type === 'college';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [role, setRole] = useState('Faculty Coordinator');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [participantCountRange, setParticipantCountRange] = useState('60-120 students');
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['Introduction to Generative AI']);
  const [preferredDeliveryMode, setPreferredDeliveryMode] = useState<'Online' | 'Onsite' | 'Hybrid'>('Onsite');
  const [location, setLocation] = useState('');
  const [preferredDates, setPreferredDates] = useState('');
  const [requirements, setRequirements] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);

  if (!isOpen) return null;

  const topicsList = [
    'Introduction to Generative AI',
    'Prompt Engineering Masterclass',
    'Build Your First AI Assistant',
    'Agentic AI & n8n Automation',
    'Python & Data Analytics Bootcamp',
    'Machine Learning Project Bootcamp',
    'Faculty Development Programme (FDP)'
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
          location,
          preferredDates,
          requirements,
          marketingConsent,
          website_hp: honeypot
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit institutional enquiry');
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
      aria-labelledby="college-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--color-backdrop)] backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative w-full max-w-2xl bg-[var(--color-surface-elevated)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden my-8 animate-in fade-in-50 zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b card-divider bg-[var(--color-input-bg)]">
          <div>
            <span className="text-xs font-mono font-bold card-bullet-marker uppercase tracking-wider">Higher Education & Colleges</span>
            <h2 id="college-modal-title" className="text-xl font-display font-bold card-title">
              Organise a College Workshop or Bootcamp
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
                Institutional Request Registered
              </h3>
              <p className="text-sm card-description max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold card-title">{fullName}</span>. Your request for <span className="font-semibold card-title">{institutionName}</span> has been logged under reference:
              </p>
              <div className="inline-block px-4 py-2 bg-[var(--color-input-bg)] border border-[var(--color-accent)] rounded-lg font-mono text-sm font-bold card-bullet-marker">
                {successData.referenceNumber}
              </div>
              <p className="text-xs card-bullet max-w-md mx-auto pt-2">
                Our academic lead will review the participant profile and coordinate curriculum alignment, environment readiness, and dates.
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

              {/* Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website_hp_clg">Do not fill</label>
                <input
                  type="text"
                  id="website_hp_clg"
                  name="website_hp"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  autoComplete="off"
                />
              </div>

              {/* Institution basics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Institution / University Name <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="e.g. Cambridge Institute of Technology"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Department / Faculty <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. Dept of Computer Science & Data Science"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Contact Person <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. / Prof. / Student Lead"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Role in Institution
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Head of Dept / Club President"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Official Email <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="coordinator@college.edu"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              {/* Event details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Expected Participant Count
                  </label>
                  <select
                    value={participantCountRange}
                    onChange={(e) => setParticipantCountRange(e.target.value)}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="30-60 students">30-60 students</option>
                    <option value="60-120 students">60-120 students</option>
                    <option value="120-250 students">120-250 students</option>
                    <option value="Faculty only (15-40)">Faculty only (15-40)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Delivery Mode
                  </label>
                  <select
                    value={preferredDeliveryMode}
                    onChange={(e) => setPreferredDeliveryMode(e.target.value as 'Online' | 'Onsite' | 'Hybrid')}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="Onsite">Onsite Campus Workshop</option>
                    <option value="Online">Virtual Interactive Seminar</option>
                    <option value="Hybrid">Hybrid Multi-Day Bootcamp</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Proposed Dates / Month
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={preferredDates}
                    onChange={(e) => setPreferredDates(e.target.value)}
                    placeholder="e.g. October or November 2026"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              {/* Topics Selection */}
              <div>
                <label className="block text-xs font-semibold card-title mb-2">
                  Select Workshop Format / Topics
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

              {/* Requirements & Lab setup */}
              <div>
                <label className="block text-xs font-semibold card-title mb-1">
                  Workshop Objectives & Lab Facilities <span className="card-bullet-marker">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={2000}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share details about the student background (branch/semester), whether a computer lab or personal laptops will be used, and key learning goals..."
                  className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                />
              </div>

              {/* Campus Location & Optional Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Campus City / Location
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, State / Country"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Coordinator Phone (Optional)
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

              {/* Marketing consent checkbox - unchecked by default */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="marketingConsentClg"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 rounded border-[var(--color-border)] card-bullet-marker focus:ring-[var(--color-primary)]"
                />
                <label htmlFor="marketingConsentClg" className="text-xs card-bullet leading-normal">
                  I agree to receive communications from MindWash AI Academy regarding this institutional request.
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
                  <span>Submit Institutional Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
