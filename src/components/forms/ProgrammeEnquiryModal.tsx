import React, { useState, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function ProgrammeEnquiryModal() {
  const { activeModal, closeModal } = useNavigation();
  const isOpen = activeModal?.type === 'programme';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programmeSlug, setProgrammeSlug] = useState('');
  const [programmeTitle, setProgrammeTitle] = useState('');
  const [participantProfile, setParticipantProfile] = useState('Working Professional');
  const [preferredMode, setPreferredMode] = useState<'Online' | 'Onsite' | 'Hybrid'>('Online');
  const [preferredTimeline, setPreferredTimeline] = useState('Upcoming batch / Next 30 days');
  const [questionsOrRequirements, setQuestionsOrRequirements] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);

  // Sync context slug if passed
  useEffect(() => {
    if (activeModal?.contextSlug) {
      setProgrammeSlug(activeModal.contextSlug);
      // Clean title format from slug
      const formatted = activeModal.contextSlug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      setProgrammeTitle(formatted);
    }
  }, [activeModal]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/enquiries/programme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          programmeSlug,
          programmeTitle,
          participantProfile,
          preferredMode,
          preferredTimeline,
          questionsOrRequirements,
          marketingConsent,
          website_hp: honeypot
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit course enquiry');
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
      aria-labelledby="prog-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--color-backdrop)] backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative w-full max-w-xl bg-[var(--color-surface-elevated)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden my-8 animate-in fade-in-50 zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b card-divider bg-[var(--color-input-bg)]">
          <div>
            <span className="text-xs font-mono font-bold card-bullet-marker uppercase tracking-wider">Programme Enquiry</span>
            <h2 id="prog-modal-title" className="text-lg font-display font-bold card-title">
              Enquire About This Programme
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
                Enquiry Successfully Registered
              </h3>
              <p className="text-sm card-description max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold card-title">{fullName}</span>. Your enquiry regarding <span className="font-semibold card-title">{programmeTitle}</span> has been logged under reference:
              </p>
              <div className="inline-block px-4 py-2 bg-[var(--color-input-bg)] border border-[var(--color-accent)] rounded-lg font-mono text-sm font-bold card-bullet-marker">
                {successData.referenceNumber}
              </div>
              <p className="text-xs card-bullet max-w-md mx-auto pt-2">
                We will share upcoming batch schedules, prerequisite preparation guidance, and delivery options directly with you.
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
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-[var(--color-input-bg)] border border-[var(--color-primary)] card-title text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 card-bullet-marker" />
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

              {/* Programme name banner */}
              <div className="p-3 rounded-lg bg-[var(--color-input-bg)] border card-divider">
                <div className="text-[11px] font-mono card-bullet-marker uppercase tracking-wider">Selected Programme</div>
                <div className="text-sm font-bold card-title">{programmeTitle || 'General Course Enquiry'}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Your Full Name <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Email Address <span className="card-bullet-marker">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@domain.com"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Your Current Profile
                  </label>
                  <select
                    value={participantProfile}
                    onChange={(e) => setParticipantProfile(e.target.value)}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="Working Professional (Technical)">Working Professional (Technical)</option>
                    <option value="Working Professional (Business / Management)">Working Professional (Business / Management)</option>
                    <option value="College Student (Undergrad / Postgrad)">College Student (Undergrad / Postgrad)</option>
                    <option value="Academic Faculty / Researcher">Academic Faculty / Researcher</option>
                    <option value="Founder / Independent Consultant">Founder / Independent Consultant</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Preferred Mode
                  </label>
                  <select
                    value={preferredMode}
                    onChange={(e) => setPreferredMode(e.target.value as 'Online' | 'Onsite' | 'Hybrid')}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="Online">Online Interactive Live</option>
                    <option value="Hybrid">Hybrid (Classroom + Virtual)</option>
                    <option value="Onsite">In-person Classroom</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold card-title mb-1">
                  Questions or Specific Learning Goals
                </label>
                <textarea
                  rows={3}
                  maxLength={1500}
                  value={questionsOrRequirements}
                  onChange={(e) => setQuestionsOrRequirements(e.target.value)}
                  placeholder="Share any questions on prerequisites, timing, or particular business use cases you want to explore..."
                  className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                />
              </div>

              {/* Marketing consent - optional & unchecked by default */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="marketingConsentProg"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 rounded border-[var(--color-border)] card-bullet-marker focus:ring-[var(--color-primary)]"
                />
                <label htmlFor="marketingConsentProg" className="text-xs card-bullet leading-normal">
                  Send me batch availability updates and syllabus details for this course.
                </label>
              </div>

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
                  <span>Enquire for Batch Availability</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
