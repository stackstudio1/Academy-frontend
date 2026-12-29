import React, { useState, useEffect } from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { Wordmark } from '../ui/Wordmark';
import { ThemeToggle } from '../ui/ThemeToggle';
import { NavBar, NavItem as TubelightNavItem } from '../ui/tubelight-navbar';
import {
  Menu,
  X,
  ChevronDown,
  Home,
  Sparkles,
  Briefcase,
  GraduationCap,
  Calendar,
  BookOpen,
  User,
  ArrowRight,
  Compass,
  FolderGit2
} from 'lucide-react';

export function Navbar() {
  const { path, navigate, openTrainingModal } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [path]);

  const tubelightItems: TubelightNavItem[] = [
    { name: 'Home', url: '/', icon: Home },
    { name: 'Programmes', url: '/programmes', icon: Sparkles, dropdownId: 'programmes' },
    { name: 'Corporate Training', url: '/corporate-training', icon: Briefcase, dropdownId: 'corporate' },
    { name: 'College Training', url: '/college-training', icon: GraduationCap, dropdownId: 'college' },
    { name: 'Workshops', url: '/workshops', icon: Calendar, dropdownId: 'workshops' },
    { name: 'Resources', url: '/resources', icon: BookOpen, dropdownId: 'resources' },
    { name: 'About', url: '/about', icon: User }
  ];

  const isActive = (href: string) => {
    if (href === '/') return path === '/' || path === '';
    return path.startsWith(href);
  };

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    navigate(href);
  };

  const toggleMobileSection = (key: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <>
      {/* Skip to Main Content Link for WCAG 2.2 AA */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--color-primary)] focus:text-[var(--color-on-primary)] focus:rounded-md focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 bg-transparent backdrop-blur-sm border-b border-transparent ${
          scrolled ? 'py-2.5' : 'py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Bar 3-Zone Contract */}
          <div className="flex items-center justify-between gap-4">
            {/* Zone 1: Brand Wordmark */}
            <div className="shrink-0">
              <Wordmark />
            </div>

            {/* Zone 2: 21st.dev Tubelight Navbar with Interactive Dropdowns (Desktop) */}
            <nav
              className="hidden lg:flex items-center justify-center"
              aria-label="Primary Navigation"
            >
              <NavBar
                items={tubelightItems}
                variant="inline"
                lampLayoutId="lamp-desktop"
              />
            </nav>

            {/* Zone 3: Theme Toggle, Sign In & Primary Action (Desktop) */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => handleNavClick('/sign-in')}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive('/sign-in') || isActive('/admin/login')
                    ? 'text-[var(--color-brand-text)] bg-[var(--color-accent-tint)]'
                    : 'text-[var(--color-heading)] hover:text-[var(--color-brand-text)] hover:bg-[var(--color-surface-elevated)]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => openTrainingModal('corporate')}
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold tracking-wide uppercase text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] active:scale-[0.98] transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Training
              </button>
            </div>

            {/* Mobile & Tablet Controls: Theme Toggle + Menu Button */}
            <div className="flex lg:hidden items-center gap-2.5">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[var(--color-heading)] hover:text-[var(--color-brand-text)] hover:bg-[var(--color-surface-elevated)] border border-transparent hover:border-[var(--color-border)] rounded-lg transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer with Accordion Subsections */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-80px)] overflow-y-auto">
            <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
              {/* Home Link */}
              <button
                type="button"
                onClick={() => handleNavClick('/')}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive('/')
                    ? 'bg-[var(--color-accent-tint)] text-[var(--color-brand-text)] font-semibold border border-[var(--color-accent)]'
                    : 'text-[var(--color-heading)] hover:bg-[var(--color-background)]'
                }`}
              >
                Home
              </button>

              {/* 1. Programmes Accordion */}
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileSection('programmes')}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[var(--color-heading)] hover:text-[var(--color-brand-text)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--color-primary)]" />
                    Programmes
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpanded.programmes ? 'rotate-180 text-[var(--color-brand-text)]' : 'text-[var(--color-body)]'
                    }`}
                  />
                </button>
                {mobileExpanded.programmes && (
                  <div className="px-3 pb-3 pt-1 space-y-1 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      onClick={() => handleNavClick('/programmes')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs font-bold text-[var(--color-brand-text)] hover:bg-[var(--color-surface-elevated)] flex items-center justify-between cursor-pointer"
                    >
                      <span>Explore All 10+ Programmes</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/programmes/generative-ai-for-workplace-productivity')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Generative AI for Workplace Productivity
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/programmes/prompt-engineering-for-professionals')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Prompt Engineering for Professionals
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/programmes/agentic-ai-workflow-automation')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Agentic AI & Workflow Automation
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/programmes/n8n-automation-business-workflows')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • n8n Automation for Business Workflows
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/programmes/data-analytics-with-python-and-sql')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Data Analytics with Python & SQL
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/programmes/power-bi-business-dashboards')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Power BI & Business Dashboards
                    </button>
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleNavClick('/learning-paths')}
                        className="text-[11px] font-semibold text-[var(--color-brand-text)] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Compass className="w-3 h-3" /> Learning Paths
                      </button>
                      <span className="text-[var(--color-border)]">•</span>
                      <button
                        type="button"
                        onClick={() => handleNavClick('/projects')}
                        className="text-[11px] font-semibold text-[var(--color-brand-text)] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <FolderGit2 className="w-3 h-3" /> Projects
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Corporate Training Accordion */}
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileSection('corporate')}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[var(--color-heading)] hover:text-[var(--color-brand-text)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[var(--color-primary)]" />
                    Corporate Training
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpanded.corporate ? 'rotate-180 text-[var(--color-brand-text)]' : 'text-[var(--color-body)]'
                    }`}
                  />
                </button>
                {mobileExpanded.corporate && (
                  <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      onClick={() => handleNavClick('/corporate-training')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs font-bold text-[var(--color-brand-text)] hover:bg-[var(--color-surface-elevated)] flex items-center justify-between cursor-pointer"
                    >
                      <span>Corporate Training Overview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/corporate-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Executive AI Briefing & Strategy
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/corporate-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • GenAI Workplace Upskilling
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/corporate-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Technical AI Engineering & Agents
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/corporate-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Custom Team Bootcamps
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openTrainingModal('corporate');
                      }}
                      className="w-full mt-2 py-2 text-center text-xs font-bold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-md hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
                    >
                      Request Corporate Proposal
                    </button>
                  </div>
                )}
              </div>

              {/* 3. College Training Accordion */}
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileSection('college')}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[var(--color-heading)] hover:text-[var(--color-brand-text)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[var(--color-primary)]" />
                    College Training
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpanded.college ? 'rotate-180 text-[var(--color-brand-text)]' : 'text-[var(--color-body)]'
                    }`}
                  />
                </button>
                {mobileExpanded.college && (
                  <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      onClick={() => handleNavClick('/college-training')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs font-bold text-[var(--color-brand-text)] hover:bg-[var(--color-surface-elevated)] flex items-center justify-between cursor-pointer"
                    >
                      <span>College Training Overview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/college-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Faculty Development Programmes (FDP)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/college-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Placement & Career Bootcamps
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/college-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Capstone Project Mentorship
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/college-training')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Technical Symposiums & Hackathons
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openTrainingModal('college');
                      }}
                      className="w-full mt-2 py-2 text-center text-xs font-bold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-md hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
                    >
                      Organise College Workshop
                    </button>
                  </div>
                )}
              </div>

              {/* 4. Workshops Accordion */}
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileSection('workshops')}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[var(--color-heading)] hover:text-[var(--color-brand-text)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[var(--color-primary)]" />
                    Workshops
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpanded.workshops ? 'rotate-180 text-[var(--color-brand-text)]' : 'text-[var(--color-body)]'
                    }`}
                  />
                </button>
                {mobileExpanded.workshops && (
                  <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      onClick={() => handleNavClick('/workshops')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs font-bold text-[var(--color-brand-text)] hover:bg-[var(--color-surface-elevated)] flex items-center justify-between cursor-pointer"
                    >
                      <span>View All Available Workshops</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/workshops/prompt-engineering-hands-on')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Prompt Engineering: Hands-On Masterclass (1-Day)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/workshops/build-your-first-ai-assistant')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Build Your First AI Assistant with RAG (1-Day)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/workshops/agentic-ai-and-n8n')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Agentic AI & n8n Workflow Automation (1-2 Days)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/workshops/python-and-data-analytics-workshop')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Python & Data Analytics Bootcamp (2-Day)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/workshops/machine-learning-project-bootcamp')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Machine Learning Project Bootcamp (2-3 Days)
                    </button>
                  </div>
                )}
              </div>

              {/* 5. Resources Accordion */}
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleMobileSection('resources')}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[var(--color-heading)] hover:text-[var(--color-brand-text)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[var(--color-primary)]" />
                    Resources
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileExpanded.resources ? 'rotate-180 text-[var(--color-brand-text)]' : 'text-[var(--color-body)]'
                    }`}
                  />
                </button>
                {mobileExpanded.resources && (
                  <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
                    <button
                      type="button"
                      onClick={() => handleNavClick('/resources')}
                      className="w-full text-left py-2 px-2.5 rounded text-xs font-bold text-[var(--color-brand-text)] hover:bg-[var(--color-surface-elevated)] flex items-center justify-between cursor-pointer"
                    >
                      <span>Browse Resource Library</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/learning-paths')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Structured Learning Paths
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/projects')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Hands-On Project Showcase
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('/resources/generative-ai-vs-agentic-ai-practical-introduction')}
                      className="w-full text-left py-1.5 px-2.5 rounded text-xs text-[var(--color-heading)] hover:bg-[var(--color-surface-elevated)] cursor-pointer"
                    >
                      • Featured: Generative AI vs Agentic AI
                    </button>
                  </div>
                )}
              </div>

              {/* About Link */}
              <button
                type="button"
                onClick={() => handleNavClick('/about')}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive('/about')
                    ? 'bg-[var(--color-accent-tint)] text-[var(--color-brand-text)] font-semibold border border-[var(--color-accent)]'
                    : 'text-[var(--color-heading)] hover:bg-[var(--color-background)]'
                }`}
              >
                About
              </button>
            </nav>

            {/* Mobile Actions Drawer Bottom */}
            <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleNavClick('/sign-in')}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-text)] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] hover:border-[var(--color-primary)] rounded-lg transition-colors cursor-pointer"
              >
                Sign In to Portal
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openTrainingModal('corporate');
                }}
                className="w-full text-center px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
              >
                Request Corporate Training
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openTrainingModal('college');
                }}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-background)] border border-[var(--color-border)] hover:border-[var(--color-primary)] rounded-lg hover:bg-[var(--color-accent-tint)] transition-colors cursor-pointer"
              >
                Organise College Workshop
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile & Tablet Floating Tubelight Bar (21st.dev Responsive Bottom Bar) */}
      {!mobileMenuOpen && (
        <NavBar
          items={tubelightItems}
          variant="floating"
          lampLayoutId="lamp-mobile"
          className="lg:hidden sm:top-auto sm:pt-0 mb-4"
        />
      )}
    </>
  );
}
