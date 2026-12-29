import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Check
} from 'lucide-react';

export interface PasswordResetRequestProps {
  initialEmail?: string;
  initialToken?: string;
  onBackToSignIn: (recoveredEmail?: string) => void;
}

interface DeliveryMetadata {
  provider: 'resend' | 'sendgrid' | 'dev_outbox';
  messageId: string;
  timestamp: string;
  expiresAt: string;
  expiresInMinutes: number;
  devPreview?: {
    verificationCode: string;
    resetUrl: string;
    expiresInMinutes: number;
  };
}

export function PasswordResetRequest({
  initialEmail = '',
  initialToken = '',
  onBackToSignIn
}: PasswordResetRequestProps) {
  const [step, setStep] = useState<'request' | 'verify' | 'complete'>(
    initialToken && initialEmail ? 'verify' : 'request'
  );
  const [email, setEmail] = useState(initialEmail);
  const [verificationCode, setVerificationCode] = useState(initialToken);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [generatedNewPasswordCopied, setGeneratedNewPasswordCopied] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [codeVerified, setCodeVerified] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [deliveryMeta, setDeliveryMeta] = useState<DeliveryMetadata | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);

  const handleGenerateNewPassword = () => {
    const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const lower = 'abcdefghijkmnopqrstuvwxyz';
    const digits = '0123456789';
    const symbols = '!@#$%^&*()-_=+[]{}?';
    const allChars = upper + lower + digits + symbols;

    const getRandomIndex = (max: number): number => {
      if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        return array[0] % max;
      }
      return Math.floor(Math.random() * max);
    };

    const chars: string[] = [
      upper[getRandomIndex(upper.length)],
      upper[getRandomIndex(upper.length)],
      lower[getRandomIndex(lower.length)],
      lower[getRandomIndex(lower.length)],
      digits[getRandomIndex(digits.length)],
      digits[getRandomIndex(digits.length)],
      symbols[getRandomIndex(symbols.length)],
      symbols[getRandomIndex(symbols.length)]
    ];

    while (chars.length < 16) {
      chars.push(allChars[getRandomIndex(allChars.length)]);
    }

    for (let i = chars.length - 1; i > 0; i--) {
      const j = getRandomIndex(i + 1);
      const temp = chars[i];
      chars[i] = chars[j];
      chars[j] = temp;
    }

    const generated = chars.join('');
    setNewPassword(generated);
    setConfirmPassword(generated);
    setShowNewPassword(true);
    if (errorMessage) setErrorMessage(null);

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(generated).catch(() => {});
    }
    setGeneratedNewPasswordCopied(true);
    setTimeout(() => setGeneratedNewPasswordCopied(false), 2000);
  };

  // Cooldown timer for resending recovery email
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  // Evaluate password strength (Weak, Good, Strong)
  const getPasswordStrength = (pwd: string) => {
    const hasMinLength = pwd.length >= 8;
    const hasStrongLength = pwd.length >= 10;
    const hasMixedCase = /[a-z]/.test(pwd) && /[A-Z]/.test(pwd);
    const hasNumber = /\d/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

    if (!pwd) {
      return {
        level: 0 as const,
        label: '',
        criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol }
      };
    }

    const complexityCount = [hasMinLength, hasMixedCase, hasNumber, hasSymbol].filter(Boolean).length;

    if (hasStrongLength && complexityCount >= 4) {
      return {
        level: 3 as const,
        label: 'Strong',
        criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol }
      };
    }

    if (hasMinLength && complexityCount >= 2) {
      return {
        level: 2 as const,
        label: 'Good',
        criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol }
      };
    }

    return {
      level: 1 as const,
      label: 'Weak',
      criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol }
    };
  };

  const passwordStrength = getPasswordStrength(newPassword);

  const handleRequestResetEmail = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setErrorMessage('Please enter the email address associated with your account.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/password-reset/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail })
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.retryAfterSeconds) {
          setResendCooldown(Number(data.retryAfterSeconds));
        }
        throw new Error(data.error || 'Unable to send recovery email. Please try again.');
      }

      setDeliveryMeta(data.delivery || null);
      setStatusMessage(data.message || `Recovery instructions sent to ${trimmedEmail}.`);
      setStep('verify');
      setCodeVerified(false);
      setResendCooldown(60);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to connect to the email recovery service.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCodeOnly = async (candidateCode: string) => {
    const cleanCode = candidateCode.trim();
    if (cleanCode.length < 6) return;

    setIsVerifyingCode(true);
    setErrorMessage(null);
    try {
      const response = await fetch('/api/auth/password-reset/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          code: cleanCode
        })
      });
      const data = await response.json();
      if (!response.ok) {
        setCodeVerified(false);
        setErrorMessage(data.error || 'Invalid or expired verification code.');
      } else {
        setCodeVerified(true);
      }
    } catch {
      // Allow final form submission to verify if network check fails
    } finally {
      setIsVerifyingCode(false);
    }
  };

  const handleConfirmPasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedCode = verificationCode.trim();

    if (!trimmedCode) {
      setErrorMessage('Please enter the 6-digit verification code sent to your email.');
      return;
    }

    if (newPassword.length < 8) {
      setErrorMessage('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('New password and confirmation password do not match.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/auth/password-reset/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmedEmail,
          code: trimmedCode,
          newPassword
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update password. Please verify your recovery code.');
      }

      setStatusMessage(
        data.message || 'Your account credentials have been recovered and updated.'
      );
      setStep('complete');
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to complete password reset. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleAutofillDevCode = () => {
    if (deliveryMeta?.devPreview?.verificationCode) {
      const code = deliveryMeta.devPreview.verificationCode;
      setVerificationCode(code);
      handleVerifyCodeOnly(code);
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Top Back Navigation */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() => onBackToSignIn(step === 'complete' ? email.trim() : undefined)}
          className="inline-flex items-center gap-2 text-xs font-semibold card-cta hover:underline cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Sign In</span>
        </button>
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="text-xs font-mono uppercase tracking-wider card-bullet-marker font-semibold mb-1.5">
          {step === 'request' && 'Step 1 of 2 · Email Dispatch'}
          {step === 'verify' && 'Step 2 of 2 · Credential Verification'}
          {step === 'complete' && 'Recovery Complete'}
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold card-title mb-2">
          {step === 'request' && 'Reset Your Password'}
          {step === 'verify' && 'Verify & Set New Password'}
          {step === 'complete' && 'Credentials Updated'}
        </h1>
        <p className="text-sm card-description leading-relaxed">
          {step === 'request' &&
            'Enter your registered email address. Our email service will dispatch a one-time 6-digit recovery code and reset link valid for 15 minutes.'}
          {step === 'verify' &&
            `Enter the 6-digit verification code sent to ${email} and choose a strong new password for your account.`}
          {step === 'complete' &&
            'Your password has been securely updated and a confirmation notice has been sent to your email address.'}
        </p>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-xl bg-[var(--color-input-bg)] border-2 border-[var(--color-primary)] card-title text-xs sm:text-sm flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Status Alert */}
      {statusMessage && step !== 'complete' && (
        <div
          role="status"
          className="mb-5 p-3.5 rounded-xl bg-[var(--color-accent-tint)] border border-[var(--color-primary)] card-title text-xs sm:text-sm flex items-start gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div>{statusMessage}</div>
            {deliveryMeta && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono tabular-nums card-bullet">
                <span>
                  Service:{' '}
                  {deliveryMeta.provider === 'resend'
                    ? 'Resend SMTP'
                    : deliveryMeta.provider === 'sendgrid'
                    ? 'SendGrid SMTP'
                    : 'Local Email Outbox'}
                </span>
                <span aria-hidden="true">·</span>
                <span>ID: {deliveryMeta.messageId.slice(0, 14)}</span>
                <span aria-hidden="true">·</span>
                <span>TTL: {deliveryMeta.expiresInMinutes}m</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 1: REQUEST PASSWORD RESET EMAIL */}
      {step === 'request' && (
        <form onSubmit={handleRequestResetEmail} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="reset-email-input"
              className="block text-sm font-semibold card-title mb-2"
            >
              Registered Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 card-bullet absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reset-email-input"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="name@organisation.com"
                required
                className="w-full pl-10 pr-4 py-3 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] card-bullet">
              <span>SHA-256 hashed one-time token · 15-minute expiry</span>
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@mindwash.ai');
                  setErrorMessage(null);
                }}
                className="card-cta font-mono hover:underline cursor-pointer whitespace-nowrap"
              >
                Use admin@mindwash.ai
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] text-[var(--color-on-primary)] py-3 px-4 rounded-xl font-semibold text-sm hover:bg-[var(--color-primary-hover)] active:scale-[0.99] transition-all disabled:opacity-60 disabled:pointer-events-none cursor-pointer shadow-sm whitespace-nowrap"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isLoading ? 'Dispatching Recovery Email...' : 'Send Recovery Email'}</span>
          </button>

          <div className="pt-4 border-t card-divider flex flex-wrap items-center justify-between gap-2 text-xs card-bullet">
            <span>Already have a 6-digit recovery code?</span>
            <button
              type="button"
              onClick={() => {
                if (!email.trim()) {
                  setEmail('admin@mindwash.ai');
                }
                setErrorMessage(null);
                setStep('verify');
              }}
              className="card-cta font-semibold hover:underline cursor-pointer whitespace-nowrap"
            >
              Enter Code Directly
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: VERIFY EMAIL CODE & SET NEW PASSWORD */}
      {step === 'verify' && (
        <form onSubmit={handleConfirmPasswordReset} noValidate className="space-y-5">
          {/* Development / Sandbox Email Outbox Inspector */}
          {deliveryMeta?.devPreview && (
            <div className="p-3.5 rounded-xl bg-[var(--color-input-bg)] border card-divider space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider card-bullet-marker font-semibold">
                  Email Service Outbox Preview
                </span>
                <button
                  type="button"
                  onClick={handleAutofillDevCode}
                  className="text-xs font-semibold card-cta hover:underline cursor-pointer whitespace-nowrap"
                >
                  Autofill Code ({deliveryMeta.devPreview.verificationCode})
                </button>
              </div>
              <p className="text-xs card-bullet leading-relaxed">
                Dispatched verification code{' '}
                <code className="font-mono font-bold card-title tabular-nums">
                  {deliveryMeta.devPreview.verificationCode}
                </code>{' '}
                to <span className="font-medium card-title">{email}</span>.
              </p>
            </div>
          )}

          {/* 6-Digit Verification Code */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="reset-verification-code"
                className="block text-sm font-semibold card-title"
              >
                6-Digit Verification Code
              </label>
              {isVerifyingCode && (
                <span className="text-xs card-bullet inline-flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Verifying...
                </span>
              )}
              {!isVerifyingCode && codeVerified && (
                <span className="text-xs card-bullet-marker font-semibold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Code verified
                </span>
              )}
            </div>
            <div className="relative">
              <KeyRound className="w-4 h-4 card-bullet absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reset-verification-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={verificationCode}
                onChange={(e) => {
                  const val = e.target.value.trim();
                  setVerificationCode(val);
                  setCodeVerified(false);
                  if (errorMessage) setErrorMessage(null);
                  if (val.length === 6) {
                    handleVerifyCodeOnly(val);
                  }
                }}
                placeholder="Enter 6-digit code"
                required
                className="w-full pl-10 pr-4 py-3 text-sm font-mono tabular-nums tracking-widest card-title placeholder:text-[var(--color-placeholder)] placeholder:tracking-normal placeholder:font-sans bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
              />
            </div>
          </div>

          {/* New Password */}
          <div>
            <label
              htmlFor="reset-new-password"
              className="block text-sm font-semibold card-title mb-2"
            >
              New Password
            </label>
            <div className="relative flex items-center">
              <input
                id="reset-new-password"
                type={showNewPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Create a strong password (8+ chars)"
                required
                className="w-full px-4 py-3 pr-36 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
              />
              <button
                type="button"
                data-no-3d="true"
                onClick={handleGenerateNewPassword}
                title="Generate a secure 16-character password"
                aria-label="Generate secure 16-character password"
                className="!absolute right-12 inset-y-0 my-auto h-7 px-2.5 flex items-center gap-1.5 text-xs font-semibold card-cta hover:bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {generatedNewPasswordCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Generated</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="w-3.5 h-3.5 shrink-0" />
                    <span>Generate</span>
                  </>
                )}
              </button>
              <button
                type="button"
                data-no-3d="true"
                onClick={() => setShowNewPassword(!showNewPassword)}
                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                className="!absolute right-3 inset-y-0 my-auto w-8 h-8 flex items-center justify-center hover:bg-[var(--color-surface)] rounded-full card-bullet hover:text-[var(--card-title)] transition-colors cursor-pointer"
              >
                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Password Strength Meter */}
            {newPassword.length > 0 && (
              <div className="mt-2.5 space-y-2" aria-live="polite">
                <div className="grid grid-cols-3 gap-1.5" role="presentation">
                  {[1, 2, 3].map((stepIdx) => {
                    const isActive = passwordStrength.level >= stepIdx;
                    let activeColorClass = 'bg-[var(--color-border)]/50';
                    if (isActive) {
                      if (passwordStrength.level === 1) {
                        activeColorClass = 'bg-amber-500';
                      } else if (passwordStrength.level === 2) {
                        activeColorClass = 'bg-[var(--color-accent)]';
                      } else {
                        activeColorClass = 'bg-[var(--color-primary)]';
                      }
                    }
                    return (
                      <div
                        key={stepIdx}
                        className={`h-1.5 rounded-full transition-all duration-200 ${activeColorClass}`}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="card-bullet">
                    Strength:{' '}
                    <strong
                      className={
                        passwordStrength.level === 1
                          ? 'text-amber-600 dark:text-amber-400 font-semibold'
                          : passwordStrength.level === 2
                          ? 'card-title font-semibold'
                          : 'card-bullet-marker font-bold'
                      }
                    >
                      {passwordStrength.label}
                    </strong>
                  </span>
                  <span className="text-[11px] font-mono tabular-nums card-bullet">
                    {newPassword.length} chars
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] card-bullet">
                  <span
                    className={
                      passwordStrength.criteria.hasMinLength
                        ? 'card-bullet-marker font-semibold'
                        : 'opacity-65'
                    }
                  >
                    {passwordStrength.criteria.hasMinLength ? '✓' : '○'} 8+ chars
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      passwordStrength.criteria.hasMixedCase
                        ? 'card-bullet-marker font-semibold'
                        : 'opacity-65'
                    }
                  >
                    {passwordStrength.criteria.hasMixedCase ? '✓' : '○'} Upper &amp; lower
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      passwordStrength.criteria.hasNumber
                        ? 'card-bullet-marker font-semibold'
                        : 'opacity-65'
                    }
                  >
                    {passwordStrength.criteria.hasNumber ? '✓' : '○'} Number
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      passwordStrength.criteria.hasSymbol
                        ? 'card-bullet-marker font-semibold'
                        : 'opacity-65'
                    }
                  >
                    {passwordStrength.criteria.hasSymbol ? '✓' : '○'} Symbol
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Confirm New Password */}
          <div>
            <label
              htmlFor="reset-confirm-password"
              className="block text-sm font-semibold card-title mb-2"
            >
              Confirm New Password
            </label>
            <input
              id="reset-confirm-password"
              type={showNewPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Re-enter your new password"
              required
              className="w-full px-4 py-3 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
            />
          </div>

          {/* Submit New Password */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] text-[var(--color-on-primary)] py-3 px-4 rounded-xl font-semibold text-sm hover:bg-[var(--color-primary-hover)] active:scale-[0.99] transition-all disabled:opacity-60 disabled:pointer-events-none cursor-pointer shadow-sm whitespace-nowrap"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isLoading ? 'Updating Credentials...' : 'Reset Password'}</span>
          </button>

          {/* Resend Email / Change Address Footer */}
          <div className="pt-4 border-t card-divider flex flex-wrap items-center justify-between gap-2 text-xs card-bullet">
            <button
              type="button"
              onClick={() => {
                setErrorMessage(null);
                setStatusMessage(null);
                setStep('request');
              }}
              className="card-cta font-medium hover:underline cursor-pointer whitespace-nowrap"
            >
              Change email address
            </button>

            <button
              type="button"
              disabled={resendCooldown > 0 || isLoading}
              onClick={() => handleRequestResetEmail()}
              className="inline-flex items-center gap-1.5 card-cta font-semibold hover:underline disabled:opacity-50 disabled:no-underline cursor-pointer whitespace-nowrap font-mono tabular-nums"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: RECOVERY COMPLETE */}
      {step === 'complete' && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-[var(--color-input-bg)] border card-divider space-y-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 card-bullet-marker shrink-0" />
              <span className="text-sm font-semibold card-title">
                Account Credentials Recovered
              </span>
            </div>
            <p className="text-xs sm:text-sm card-description leading-relaxed">
              {statusMessage}
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono card-bullet pt-1">
              <span>Account: {email}</span>
              <span aria-hidden="true">·</span>
              <span>Previous tokens revoked</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBackToSignIn(email.trim())}
            className="w-full inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] text-[var(--color-on-primary)] py-3 px-4 rounded-xl font-semibold text-sm hover:bg-[var(--color-primary-hover)] active:scale-[0.99] transition-all cursor-pointer shadow-sm whitespace-nowrap"
          >
            <span>Continue to Sign In</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default PasswordResetRequest;
