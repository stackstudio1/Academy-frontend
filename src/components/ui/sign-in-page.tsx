import React, { useState, useEffect } from "react";
import { ArrowLeft, Eye, EyeOff, AlertCircle, CheckCircle2, Loader2, Info, KeyRound, Check } from "lucide-react";
import { useNavigation } from "../../context/NavigationContext";
import { Wordmark } from "./Wordmark";
import { PasswordResetRequest } from "./PasswordResetRequest";

export function generateSecure16CharPassword(): string {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const digits = "0123456789";
  const symbols = "!@#$%^&*()-_=+[]{}?";
  const allChars = upper + lower + digits + symbols;

  const getRandomIndex = (max: number): number => {
    if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
      const array = new Uint32Array(1);
      window.crypto.getRandomValues(array);
      return array[0] % max;
    }
    return Math.floor(Math.random() * max);
  };

  // Guarantee at least 2 characters from each complexity class
  const chars: string[] = [
    upper[getRandomIndex(upper.length)],
    upper[getRandomIndex(upper.length)],
    lower[getRandomIndex(lower.length)],
    lower[getRandomIndex(lower.length)],
    digits[getRandomIndex(digits.length)],
    digits[getRandomIndex(digits.length)],
    symbols[getRandomIndex(symbols.length)],
    symbols[getRandomIndex(symbols.length)],
  ];

  // Fill remaining characters up to 16 total
  while (chars.length < 16) {
    chars.push(allChars[getRandomIndex(allChars.length)]);
  }

  // Cryptographically shuffle via Fisher-Yates
  for (let i = chars.length - 1; i > 0; i--) {
    const j = getRandomIndex(i + 1);
    const temp = chars[i];
    chars[i] = chars[j];
    chars[j] = temp;
  }

  return chars.join("");
}

export interface LoginPageProps {
  /**
   * Optional callback invoked after successful backend authentication.
   * Defaults to navigating to '/admin'.
   */
  onSuccessRedirect?: string;
  /**
   * Optional subtitle context for the portal.
   */
  portalTitle?: string;
  /**
   * Optional initial view mode ('signin' | 'reset').
   */
  initialMode?: "signin" | "reset";
}

interface FormState {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface FieldErrors {
  email?: string;
  password?: string;
}

export function LoginPage({
  onSuccessRedirect = "/admin",
  portalTitle = "MindWash AI Academy Portal",
  initialMode = "signin",
}: LoginPageProps) {
  const { path, navigate } = useNavigation();
  const [viewMode, setViewMode] = useState<"signin" | "reset">(initialMode);
  const [resetInitialToken, setResetInitialToken] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [generatedCopied, setGeneratedCopied] = useState(false);
  const [formData, setFormData] = useState<FormState>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGeneratePassword = () => {
    const generated = generateSecure16CharPassword();
    setFormData((prev) => ({ ...prev, password: generated }));
    setShowPassword(true);
    setFieldErrors((prev) => ({ ...prev, password: undefined }));
    if (formError) setFormError(null);
    if (infoMessage) setInfoMessage(null);

    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(generated).catch(() => {});
    }
    setGeneratedCopied(true);
    setTimeout(() => setGeneratedCopied(false), 2000);
  };

  // Sync URL query parameters (?mode=reset&email=...&token=...)
  useEffect(() => {
    const queryIndex = path.indexOf("?");
    if (queryIndex !== -1) {
      const params = new URLSearchParams(path.slice(queryIndex + 1));
      const modeParam = params.get("mode");
      const emailParam = params.get("email");
      const tokenParam = params.get("token");

      if (emailParam) {
        setFormData((prev) => ({ ...prev, email: emailParam }));
      }
      if (tokenParam) {
        setResetInitialToken(tokenParam);
        setViewMode("reset");
      } else if (modeParam === "reset") {
        setViewMode("reset");
      }
    } else if (initialMode === "reset") {
      setViewMode("reset");
    }
  }, [path, initialMode]);

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};
    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail) {
      errors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      errors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear field-specific error when user types
    if (name === "email" || name === "password") {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (formError) setFormError(null);
    if (infoMessage) setInfoMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setInfoMessage(null);
    setSuccessMessage(null);

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
          rememberMe: formData.rememberMe,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Invalid credentials. Please verify your email and password."
        );
      }

      setSuccessMessage("Authentication successful. Redirecting to your portal...");
      setTimeout(() => {
        navigate(onSuccessRedirect);
      }, 450);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Unable to sign in at this time. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignIn = (provider: "Google" | "GitHub") => {
    setFormError(null);
    setSuccessMessage(null);
    setInfoMessage(
      `${provider} OAuth is not yet configured in the backend environment (missing ${provider.toUpperCase()}_CLIENT_ID / OAuth callback configuration). Please sign in using your MindWash AI Academy email and password.`
    );
  };

  const handleForgotPassword = () => {
    setFormError(null);
    setInfoMessage(null);
    setSuccessMessage(null);
    setViewMode("reset");
  };

  const handleSignUpClick = () => {
    navigate("/contact");
  };

  // Evaluate password strength (weak, good, strong) based on length and complexity
  const getPasswordStrength = (pwd: string) => {
    const hasMinLength = pwd.length >= 8;
    const hasStrongLength = pwd.length >= 10;
    const hasMixedCase = /[a-z]/.test(pwd) && /[A-Z]/.test(pwd);
    const hasNumber = /\d/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

    if (!pwd) {
      return {
        level: 0 as const,
        label: "",
        hint: "",
        criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol },
      };
    }

    const complexityCount = [hasMinLength, hasMixedCase, hasNumber, hasSymbol].filter(Boolean).length;

    if (hasStrongLength && complexityCount >= 4) {
      return {
        level: 3 as const,
        label: "Strong",
        hint: "High-entropy password with full character complexity",
        criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol },
      };
    }

    if (hasMinLength && complexityCount >= 2) {
      return {
        level: 2 as const,
        label: "Good",
        hint: "Add symbols or 10+ characters for Strong security",
        criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol },
      };
    }

    return {
      level: 1 as const,
      label: "Weak",
      hint: "Use 8+ characters with upper/lowercase, numbers, and symbols",
      criteria: { hasMinLength, hasMixedCase, hasNumber, hasSymbol },
    };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-[var(--color-background)] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl min-h-[640px] rounded-3xl overflow-hidden border border-[var(--color-border)] shadow-xl bg-[var(--color-surface-elevated)] flex flex-col lg:flex-row">
        {/* Left Panel: Brand Visual & Back Navigation (from 21st.dev bhomikproductivitylab/sign-in-page) */}
        <div className="ink-card-contrast lg:flex-1 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full overflow-hidden bg-[var(--color-surface-contrast)] flex flex-col justify-between p-6 sm:p-8">
          {/* Original 21st.dev Brand Asset with Academy Theme Harmonization */}
          <div className="absolute inset-0">
            <img
              src="https://cdn.21st.dev/assets/mirror/0d/0d205a1a31d40e927885b0ec5f603407caa10585b5bc6e8b08240402c7417e86.png"
              alt="MindWash AI Academy Visual"
              className="w-full h-full object-cover opacity-85 mix-blend-luminosity"
              loading="eager"
            />
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#172844]/85 via-[#6F00EE]/55 to-[#0B1220]/90"
              aria-hidden="true"
            />
          </div>

          {/* Top Bar: Back Button & Wordmark */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate("/")}
              aria-label="Return to Homepage"
              className="w-10 h-10 bg-black/30 hover:bg-[var(--color-primary)] text-white backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <Wordmark variant="light" />
          </div>

          {/* Bottom Editorial Caption */}
          <div className="relative z-10 mt-12 space-y-3 max-w-md">
            <div className="text-xs font-mono uppercase tracking-widest card-bullet-marker font-semibold">
              {portalTitle}
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold card-title leading-tight">
              Practical AI Engineering, Cohort Labs & Faculty Portal.
            </h2>
            <p className="text-xs sm:text-sm card-description leading-relaxed">
              Manage corporate training proposals, university workshop registrations, and structured AI learning paths in one unified workspace.
            </p>
          </div>
        </div>

        {/* Right Panel: Authentication or Password Recovery Form */}
        <div className="flex-1 flex items-center justify-center bg-[var(--color-surface-elevated)] p-6 sm:p-10 lg:p-12">
          {viewMode === "reset" ? (
            <PasswordResetRequest
              initialEmail={formData.email}
              initialToken={resetInitialToken}
              onBackToSignIn={(recoveredEmail) => {
                if (recoveredEmail) {
                  setFormData((prev) => ({
                    ...prev,
                    email: recoveredEmail,
                    password: "",
                  }));
                  setSuccessMessage(
                    "Password updated. Please sign in with your new credentials."
                  );
                }
                setResetInitialToken("");
                setViewMode("signin");
              }}
            />
          ) : (
            <div className="w-full max-w-md">
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-display font-bold card-title mb-2">
                  Welcome Back
                </h1>
              <p className="text-sm card-description">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={handleSignUpClick}
                  className="card-cta font-semibold hover:underline cursor-pointer"
                >
                  Sign up
                </button>
              </p>
            </div>

            {/* Status / Error / Info Alerts */}
            {formError && (
              <div
                role="alert"
                className="mb-6 p-3.5 rounded-xl bg-[var(--color-input-bg)] border-2 border-[var(--color-primary)] card-title text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            {infoMessage && (
              <div
                role="status"
                className="mb-6 p-3.5 rounded-xl bg-[var(--color-input-bg)] border card-divider card-title text-xs sm:text-sm flex items-start gap-2.5"
              >
                <Info className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
                <span>{infoMessage}</span>
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="mb-6 p-3.5 rounded-xl bg-[var(--color-accent-tint)] border border-[var(--color-primary)] card-title text-xs sm:text-sm flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Sign-In Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email Address */}
              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-sm font-semibold card-title mb-2"
                >
                  Email Address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email Address"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "signin-email-error" : undefined}
                  required
                  className="w-full px-4 py-3 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                />
                {fieldErrors.email && (
                  <p
                    id="signin-email-error"
                    className="mt-1.5 text-xs font-medium card-bullet-marker"
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="signin-password"
                  className="block text-sm font-semibold card-title mb-2"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Password"
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={
                      fieldErrors.password
                        ? "signin-password-error signin-password-strength"
                        : "signin-password-strength"
                    }
                    required
                    className="w-full px-4 py-3 pr-36 text-sm card-title placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                  />
                  <button
                    type="button"
                    data-no-3d="true"
                    onClick={handleGeneratePassword}
                    title="Generate a secure 16-character password"
                    aria-label="Generate secure 16-character password"
                    className="!absolute right-12 inset-y-0 my-auto h-7 px-2.5 flex items-center gap-1.5 text-xs font-semibold card-cta hover:bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {generatedCopied ? (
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
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="!absolute right-3 inset-y-0 my-auto w-8 h-8 flex items-center justify-center hover:bg-[var(--color-surface)] rounded-full card-bullet hover:text-[var(--card-title)] transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Dynamic Password Strength Indicator (Weak / Good / Strong) */}
                {formData.password.length > 0 && (
                  <div
                    id="signin-password-strength"
                    aria-live="polite"
                    className="mt-2.5 space-y-2"
                  >
                    {/* 3-Segment Visual Meter */}
                    <div className="grid grid-cols-3 gap-1.5" role="presentation">
                      {[1, 2, 3].map((step) => {
                        const isActive = passwordStrength.level >= step;
                        let activeColorClass = "bg-[var(--color-border)]/50";
                        if (isActive) {
                          if (passwordStrength.level === 1) {
                            activeColorClass = "bg-amber-500";
                          } else if (passwordStrength.level === 2) {
                            activeColorClass = "bg-[var(--color-accent)]";
                          } else {
                            activeColorClass = "bg-[var(--color-primary)]";
                          }
                        }
                        return (
                          <div
                            key={step}
                            className={`h-1.5 rounded-full transition-all duration-300 ${activeColorClass}`}
                          />
                        );
                      })}
                    </div>

                    {/* Strength Status & Complexity Breakdown */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="card-bullet">
                        Password strength:{" "}
                        <strong
                          className={
                            passwordStrength.level === 1
                              ? "text-amber-600 dark:text-amber-400 font-semibold"
                              : passwordStrength.level === 2
                              ? "card-title font-semibold"
                              : "card-bullet-marker font-bold"
                          }
                        >
                          {passwordStrength.label}
                        </strong>
                      </span>
                      <span className="text-[11px] font-mono card-bullet">
                        {formData.password.length} chars
                      </span>
                    </div>

                    {/* Complexity Criteria Indicators (Unboxed Clean Metadata) */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] card-bullet">
                      <span
                        className={
                          passwordStrength.criteria.hasMinLength
                            ? "card-bullet-marker font-semibold"
                            : "opacity-65"
                        }
                      >
                        {passwordStrength.criteria.hasMinLength ? "✓" : "○"} 8+ chars
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          passwordStrength.criteria.hasMixedCase
                            ? "card-bullet-marker font-semibold"
                            : "opacity-65"
                        }
                      >
                        {passwordStrength.criteria.hasMixedCase ? "✓" : "○"} Upper &amp; lower
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          passwordStrength.criteria.hasNumber
                            ? "card-bullet-marker font-semibold"
                            : "opacity-65"
                        }
                      >
                        {passwordStrength.criteria.hasNumber ? "✓" : "○"} Number
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          passwordStrength.criteria.hasSymbol
                            ? "card-bullet-marker font-semibold"
                            : "opacity-65"
                        }
                      >
                        {passwordStrength.criteria.hasSymbol ? "✓" : "○"} Symbol
                      </span>
                    </div>
                  </div>
                )}

                {fieldErrors.password && (
                  <p
                    id="signin-password-error"
                    className="mt-1.5 text-xs font-medium card-bullet-marker"
                  >
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="signin-remember"
                  className="flex items-center space-x-2 text-sm card-bullet cursor-pointer select-none"
                >
                  <input
                    id="signin-remember"
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="w-4 h-4 accent-[var(--color-primary)] border-[var(--color-border)] rounded cursor-pointer"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm card-cta font-medium hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              {/* Primary Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] text-[var(--color-on-primary)] py-3 px-4 rounded-xl font-semibold text-sm hover:bg-[var(--color-primary-hover)] active:scale-[0.99] transition-all disabled:opacity-60 disabled:pointer-events-none cursor-pointer shadow-sm"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{isLoading ? "Signing In..." : "Sign In"}</span>
              </button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t card-divider" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-[var(--color-surface-elevated)] card-bullet">
                    or
                  </span>
                </div>
              </div>

              {/* Social Login Options (Google & GitHub) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => handleSocialSignIn("Google")}
                  className="flex items-center justify-center px-4 py-3 bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl hover:bg-[var(--color-accent-tint)] hover:border-[var(--color-primary)] transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5 mr-2 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="text-xs sm:text-sm font-semibold card-title whitespace-nowrap">
                    Continue with Google
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialSignIn("GitHub")}
                  className="flex items-center justify-center px-4 py-3 bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl hover:bg-[var(--color-accent-tint)] hover:border-[var(--color-primary)] transition-colors cursor-pointer"
                >
                  <svg
                    className="w-5 h-5 mr-2 shrink-0 fill-[var(--card-title)]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span className="text-xs sm:text-sm font-semibold card-title whitespace-nowrap">
                    Continue with GitHub
                  </span>
                </button>
              </div>

              {/* Helper Credentials Note for Authorized Faculty / Demo Testing */}
              <div className="pt-4 border-t card-divider text-center">
                <p className="text-[11px] card-bullet">
                  Authorized faculty &amp; admin credentials:{" "}
                  <code className="bg-[var(--color-input-bg)] border card-divider px-1.5 py-0.5 rounded font-mono card-bullet-marker">
                    admin@mindwash.ai
                  </code>{" "}
                  /{" "}
                  <code className="bg-[var(--color-input-bg)] border card-divider px-1.5 py-0.5 rounded font-mono card-bullet-marker">
                    MindWash@2026
                  </code>
                </p>
              </div>
            </form>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}

export { LoginPage as SignInPage };
export default LoginPage;
