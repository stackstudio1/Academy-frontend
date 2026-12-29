import React, { useState, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function WorkshopRegistrationModal() {
  const { activeModal, closeModal } = useNavigation();
  const isOpen = activeModal?.type === 'workshop';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [workshopSlug, setWorkshopSlug] = useState('');
  const [workshopTitle, setWorkshopTitle] = useState('');
  const [organisationOrCollege, setOrganisationOrCollege] = useState('');
  const [roleOrStudyYear, setRoleOrStudyYear] = useState('');
  const [preferredMode, setPreferredMode] = useState<'Online' | 'Onsite' | 'Hybrid'>('Hybrid');
  const [preferredMonthYear, setPreferredMonthYear] = useState('Next Available Cohort');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (activeModal?.contextSlug) {
      setWorkshopSlug(activeModal.contextSlug);
      const formatted = activeModal.contextSlug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      setWorkshopTitle(formatted);
    }
  }, [activeModal]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/workshops/register-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          workshopSlug,
          workshopTitle,
          organisationOrCollege,
          roleOrStudyYear,
          preferredMode,
          preferredMonthYear,
          notes,
          website_hp: honeypot
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to record workshop interest');
      }

      setSuccessData(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred while saving your registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="workshop-reg-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--color-backdrop)] backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative w-full max-w-xl bg-[var(--color-surface-elevated)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden my-8 animate-in fade-in-50 zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b card-divider bg-[var(--color-input-bg)]">
          <div>
            <span className="text-xs font-mono font-bold card-bullet-marker uppercase tracking-wider">Cohort Interest</span>
            <h2 id="workshop-reg-title" className="text-lg font-display font-bold card-title">
              Register Interest for Workshop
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
                Interest Registered Successfully
              </h3>
              <p className="text-sm card-description max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold card-title">{fullName}</span>. Your interest for <span className="font-semibold card-title">{workshopTitle}</span> has been stored in our database under reference:
              </p>
              <div className="inline-block px-4 py-2 bg-[var(--color-input-bg)] border border-[var(--color-accent)] rounded-lg font-mono text-sm font-bold card-bullet-marker">
                {successData.referenceNumber}
              </div>
              <p className="text-xs card-bullet max-w-md mx-auto pt-2">
                We will email you when schedule dates and registration openings are confirmed for this topic.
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

              {/* Workshop Title */}
              <div className="p-3 rounded-lg bg-[var(--color-input-bg)] border card-divider">
                <div className="text-[11px] font-mono card-bullet-marker uppercase tracking-wider">Format Selected</div>
                <div className="text-sm font-bold card-title">{workshopTitle || 'Hands-On Technical Workshop'}</div>
              </div>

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
                    placeholder="Full name"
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
                    placeholder="name@organization.com"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Company or College Name
                  </label>
                  <input
                    type="text"
                    maxLength={150}
                    value={organisationOrCollege}
                    onChange={(e) => setOrganisationOrCollege(e.target.value)}
                    placeholder="Organization / University"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Role or Year of Study
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={roleOrStudyYear}
                    onChange={(e) => setRoleOrStudyYear(e.target.value)}
                    placeholder="e.g. Senior Analyst / 4th Year B.Tech"
                    className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold card-title mb-1">
                    Preferred Mode
                  </label>
                  <select
                    value={preferredMode}
                    onChange={(e) => setPreferredMode(e.target.value as 'Online' | 'Onsite' | 'Hybrid')}
                    className="w-full px-3 py-2 text-sm card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                  >
                    <option value="Hybrid">Hybrid (In-person & Virtual)</option>
                    <option value="Online">Online Interactive Live</option>
                    <option value="Onsite">Onsite Workshop</option>
                  </select>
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

              <div>
                <label className="block text-xs font-semibold card-title mb-1">
                  Specific Questions or Notes
                </label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any prerequisites or specific project questions you would like answered?"
                  className="w-full px-3 py-2 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
                />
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
                  <span>Register Interest</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
