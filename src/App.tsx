/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { ProgrammeDetailPage } from './pages/ProgrammeDetailPage';
import { CorporateTrainingPage } from './pages/CorporateTrainingPage';
import { CollegeTrainingPage } from './pages/CollegeTrainingPage';
import { WorkshopsPage } from './pages/WorkshopsPage';
import { WorkshopDetailPage } from './pages/WorkshopDetailPage';
import { LearningPathsPage } from './pages/LearningPathsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { SignInPage } from './pages/SignInPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { CorporateEnquiryModal } from './components/forms/CorporateEnquiryModal';
import { CollegeEnquiryModal } from './components/forms/CollegeEnquiryModal';
import { ProgrammeEnquiryModal } from './components/forms/ProgrammeEnquiryModal';
import { WorkshopRegistrationModal } from './components/forms/WorkshopRegistrationModal';
import { ParticleThemeReveal } from './components/ui/ParticleThemeReveal';

function MainRouter() {
  const { path } = useNavigation();
  const { theme } = useTheme();
  const rootContainerRef = useRef<HTMLDivElement>(null);
  const isFirstThemeMount = useRef(true);

  // Trigger subtle CSS transform (cross-fade & micro-slide) on root container when theme toggles
  useEffect(() => {
    if (isFirstThemeMount.current) {
      isFirstThemeMount.current = false;
      return;
    }

    // Strictly honor user's prefers-reduced-motion preference
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const container = rootContainerRef.current;
    if (!container) return;

    // Reset and trigger smooth CSS transform transition
    container.classList.remove('theme-transitioning');
    void container.offsetWidth; // Force reflow so animation re-triggers reliably even during fast toggles
    container.classList.add('theme-transitioning');

    const timer = setTimeout(() => {
      container.classList.remove('theme-transitioning');
    }, 250);

    return () => {
      clearTimeout(timer);
      container.classList.remove('theme-transitioning');
    };
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.removeItem('mindwash_indigo_theme');
      const root = document.documentElement;
      root.style.removeProperty('--color-theme-accent');
      root.style.removeProperty('--color-theme-hover');
      root.style.removeProperty('--color-theme-light');
      root.style.removeProperty('--color-theme-border');
      root.style.removeProperty('--color-theme-rgb');
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Strip query parameters and trailing slashes for routing matching
  const cleanPath = path.split('?')[0].replace(/\/$/, '') || '/';

  // Dynamic route extraction helper
  const renderRoute = () => {
    if (cleanPath === '/') return <HomePage />;
    if (cleanPath === '/about') return <AboutPage />;
    if (cleanPath === '/programmes') return <ProgrammesPage />;
    if (cleanPath.startsWith('/programmes/')) {
      const slug = cleanPath.replace('/programmes/', '');
      return <ProgrammeDetailPage slug={slug} />;
    }
    if (cleanPath === '/corporate-training') return <CorporateTrainingPage />;
    if (cleanPath === '/college-training') return <CollegeTrainingPage />;
    if (cleanPath === '/workshops') return <WorkshopsPage />;
    if (cleanPath.startsWith('/workshops/')) {
      const slug = cleanPath.replace('/workshops/', '');
      return <WorkshopDetailPage slug={slug} />;
    }
    if (cleanPath === '/learning-paths') return <LearningPathsPage />;
    if (cleanPath === '/projects') return <ProjectsPage />;
    if (cleanPath === '/resources') return <ResourcesPage />;
    if (cleanPath.startsWith('/resources/')) {
      const slug = cleanPath.replace('/resources/', '');
      return <ResourceDetailPage slug={slug} />;
    }
    if (cleanPath === '/contact') return <ContactPage />;
    if (cleanPath === '/privacy') return <PrivacyPage />;
    if (cleanPath === '/terms') return <TermsPage />;
    if (cleanPath === '/sign-in' || cleanPath === '/login') return <SignInPage />;
    if (cleanPath === '/forgot-password' || cleanPath === '/reset-password') {
      return <SignInPage initialMode="reset" />;
    }
    if (cleanPath === '/admin/login') return <AdminLoginPage />;
    if (cleanPath === '/admin') return <AdminDashboardPage />;

    return <NotFoundPage />;
  };

  return (
    <div
      ref={rootContainerRef}
      id="app-root-container"
      className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-heading)] font-sans antialiased selection:bg-[var(--color-accent-tint-strong)] selection:text-[var(--color-heading)] app-root-container"
    >
      {/* Primary Top Bar Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1">
        {renderRoute()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Global Modals */}
      <CorporateEnquiryModal />
      <CollegeEnquiryModal />
      <ProgrammeEnquiryModal />
      <WorkshopRegistrationModal />

      {/* Bidirectional Micro-Particle Atom Theme Reveal Overlay */}
      <ParticleThemeReveal />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <NavigationProvider>
        <MainRouter />
      </NavigationProvider>
    </ThemeProvider>
  );
}
