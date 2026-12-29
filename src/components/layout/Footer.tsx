import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { Wordmark } from '../ui/Wordmark';
import { ArrowUpRight, Linkedin } from 'lucide-react';

export function Footer() {
  const { navigate } = useNavigation();

  return (
    <footer className="bg-[var(--color-surface-contrast)] text-[var(--color-contrast-text)] border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Academy Identity & Parent Company */}
          <div className="lg:col-span-4 space-y-4">
            <Wordmark variant="light" />
            <p className="text-xs font-mono tracking-wider uppercase text-[var(--color-accent)] font-semibold">
              Learn AI. Build Skills. Create Impact.
            </p>
            <p className="text-sm text-[var(--color-contrast-text)] leading-relaxed max-w-sm">
              MindWash AI Academy is the training and education division of{' '}
              <a
                href="https://mindwashai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-contrast-heading)] hover:text-[var(--color-accent)] underline underline-offset-4 transition-colors inline-flex items-center gap-0.5"
              >
                MindWash AI
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              . We equip corporate teams, universities, and emerging professionals with hands-on artificial intelligence skills.
            </p>

            {/* Founder Credential Badge */}
            <div className="pt-2 border-t border-[var(--color-border)] max-w-sm">
              <div className="text-xs text-[var(--color-accent)]">Founded & Led by</div>
              <div className="text-sm font-semibold text-[var(--color-contrast-heading)] mt-0.5">
                Abhishek Sharma — MSc in AI & ML
              </div>
              <div className="text-xs text-[var(--color-contrast-text)]">
                AI Engineer, Educator & Consultant
              </div>
            </div>
          </div>

          {/* Column 2: Curriculum & Tracks */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-contrast-heading)] font-semibold">
              Programmes & Tracks
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/programmes')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  All Training Programmes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/corporate-training')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  Corporate AI Upskilling
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/college-training')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  College & University Bootcamps
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/workshops')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  Live Workshop Formats
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/learning-paths')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  Role-Based Learning Paths
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  Applied AI Projects Lab
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Academy & Insights */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-contrast-heading)] font-semibold">
              Academy
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  About the Academy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/resources')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  Articles & Playbooks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-left"
                >
                  Contact & Admissions
                </button>
              </li>
              <li>
                <a
                  href="https://mindwashai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent)] transition-colors inline-flex items-center gap-1"
                >
                  <span>MindWash AI Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Contact Channels */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-contrast-heading)] font-semibold">
              Official Contact
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <div className="text-xs text-[var(--color-accent)]">General & Academic</div>
                <a
                  href="mailto:hello@mindwash.ai"
                  className="text-[var(--color-contrast-heading)] hover:text-[var(--color-accent)] transition-colors font-mono text-xs"
                >
                  hello@mindwash.ai
                </a>
              </div>
              <div>
                <div className="text-xs text-[var(--color-accent)]">Corporate & College Admissions</div>
                <a
                  href="mailto:admissions@mindwash.ai"
                  className="text-[var(--color-contrast-heading)] hover:text-[var(--color-accent)] transition-colors font-mono text-xs"
                >
                  admissions@mindwash.ai
                </a>
              </div>
              <div className="pt-2">
                <a
                  href="https://www.linkedin.com/company/mindwashai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[var(--color-contrast-heading)] bg-[var(--color-contrast-nested)] hover:bg-[var(--color-primary)] px-3 py-2 rounded-lg border border-[var(--color-border)] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                  <span>Follow MindWash AI on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Governance Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-contrast-text)]">
          <div>
            © {new Date().getFullYear()} MindWash AI Academy (mindwash.ai). An education initiative of{' '}
            <a
              href="https://mindwashai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-contrast-heading)] hover:text-[var(--color-accent)] transition-colors"
            >
              MindWash AI
            </a>
            . All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('/privacy')}
              className="hover:text-[var(--color-accent)] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigate('/terms')}
              className="hover:text-[var(--color-accent)] transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
            <button
              type="button"
              onClick={() => navigate('/sign-in')}
              className="hover:text-[var(--color-accent)] transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/login')}
              className="hover:text-[var(--color-accent)] transition-colors cursor-pointer"
            >
              Faculty Login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
