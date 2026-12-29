import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import {
  Mail,
  Linkedin,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Building2,
  GraduationCap
} from 'lucide-react';

export function ContactPage() {
  const { openTrainingModal } = useNavigation();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/enquiries/general', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject,
          message,
          marketingConsent,
          website_hp: honeypot
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry');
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
        title="Contact & Enquiries | MindWash AI Academy"
        description="Get in touch with the admissions and corporate relations team at MindWash AI Academy for custom workshops, syllabi, or general questions."
        canonicalPath="/contact"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <Breadcrumbs items={[{ label: 'Contact' }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Communication & Admissions
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            Contact MindWash AI Academy
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
            Have a question regarding upcoming cohorts, institutional scheduling, or custom corporate syllabi? Reach out directly to our team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Official Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[var(--color-surface-elevated)] rounded-3xl p-7 sm:p-8 border border-[var(--color-border)] shadow-xs space-y-6">
              <h2 className="text-xl font-display card-title">
                Direct Contact Channels
              </h2>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-accent-tint)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold card-title">General Inquiries</div>
                    <a href="mailto:hello@mindwash.ai" className="card-cta hover:underline font-mono text-xs">
                      hello@mindwash.ai
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-accent-tint)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold card-title">Admissions & Cohorts</div>
                    <a href="mailto:admissions@mindwash.ai" className="card-cta hover:underline font-mono text-xs">
                      admissions@mindwash.ai
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[var(--color-accent-tint)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center shrink-0 mt-0.5">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold card-title">LinkedIn</div>
                    <a
                      href="https://www.linkedin.com/company/mindwashai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-cta hover:underline text-xs inline-flex items-center gap-1"
                    >
                      <span>linkedin.com/company/mindwashai</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t card-divider space-y-2 text-xs card-bullet">
                <div className="font-semibold card-title">Operating Divisions:</div>
                <div><span className="card-bullet-marker">•</span> Academy Portal: <a href="https://mindwash.ai" className="card-cta hover:underline">mindwash.ai</a></div>
                <div><span className="card-bullet-marker">•</span> Parent Agency: <a href="https://mindwashai.com" target="_blank" rel="noopener noreferrer" className="card-cta hover:underline">mindwashai.com</a></div>
              </div>
            </div>

            {/* Quick Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => openTrainingModal('corporate')}
                className="text-left p-5 bg-[var(--color-surface-elevated)] rounded-2xl border border-[var(--color-border)] shadow-xs hover:border-[var(--color-primary)] transition-colors cursor-pointer group"
              >
                <Building2 className="w-5 h-5 card-bullet-marker mb-2" />
                <div className="text-sm font-display card-title card-title-interactive transition-colors">
                  Corporate Inquiries
                </div>
                <div className="text-xs card-description mt-1">
                  Customized proposals for enterprise teams →
                </div>
              </button>

              <button
                type="button"
                onClick={() => openTrainingModal('college')}
                className="text-left p-5 bg-[var(--color-surface-elevated)] rounded-2xl border border-[var(--color-border)] shadow-xs hover:border-[var(--color-primary)] transition-colors cursor-pointer group"
              >
                <GraduationCap className="w-5 h-5 card-bullet-marker mb-2" />
                <div className="text-sm font-display card-title card-title-interactive transition-colors">
                  College Inquiries
                </div>
                <div className="text-xs card-description mt-1">
                  On-campus and virtual workshops →
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: General Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[var(--color-surface-elevated)] rounded-3xl p-7 sm:p-10 border border-[var(--color-border)] shadow-xs">
              <h2 className="text-xl sm:text-2xl font-display card-title mb-2">
                Send a Direct Message
              </h2>
              <p className="text-xs sm:text-sm card-description mb-6">
                Fill in the details below. We review submissions daily and respond via email.
              </p>

              {successRef ? (
                <div className="py-10 text-center space-y-4 bg-[var(--color-card-nested)] border border-[var(--color-border)] rounded-2xl p-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-accent-tint)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-display card-title">Message Securely Received</h3>
                  <p className="text-xs sm:text-sm card-description max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold card-title">{fullName}</span>. Your enquiry reference is:
                  </p>
                  <div className="inline-block px-4 py-2 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-lg font-mono text-sm card-bullet-marker">
                    {successRef}
                  </div>
                  <p className="text-xs card-bullet max-w-sm mx-auto">
                    We have recorded your note in our management portal. Our team will follow up via your email address.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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
                        Your Full Name <span className="text-[var(--color-brand-text)]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Parker"
                        className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                        Email Address <span className="text-[var(--color-brand-text)]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={150}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@domain.com"
                        className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        maxLength={30}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                        Subject
                      </label>
                      <input
                        type="text"
                        maxLength={150}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Question on prerequisite requirements"
                        className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--color-heading)] mb-1">
                      Message <span className="text-[var(--color-brand-text)]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      maxLength={3000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your question or feedback..."
                      className="w-full px-3 py-2 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-lg focus:border-[var(--color-primary)] transition-colors"
                    />
                  </div>

                  <div className="flex items-start gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="marketingConsentGen"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="mt-0.5 rounded border-[var(--color-border)] accent-[var(--color-primary)] text-[var(--color-brand-text)] focus:ring-[var(--color-primary)]"
                    />
                    <label htmlFor="marketingConsentGen" className="text-xs card-bullet leading-normal">
                      I agree to receive communications regarding this inquiry from MindWash AI Academy.
                    </label>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer shadow-xs"
                    >
                      {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
