import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { FounderInsignia, PedagogyFlowDiagram } from '../components/ui/Illustrations';
import { ArrowUpRight, ShieldCheck, Target, BookOpen } from 'lucide-react';

export function AboutPage() {
  const { openTrainingModal } = useNavigation();

  return (
    <>
      <SEOHead
        title="About MindWash AI Academy | Founder & Pedagogy"
        description="Learn about MindWash AI Academy, the education division of MindWash AI led by Abhishek Sharma (MSc AI/ML). Practical, founder-led artificial intelligence training."
        canonicalPath="/about"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        <Breadcrumbs items={[{ label: 'About the Academy' }]} />

        {/* Header Hero */}
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            About MindWash AI Academy
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[var(--color-heading)] tracking-tight leading-tight">
            Learn AI. Build Skills. Create Impact.
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed">
            MindWash AI Academy is the specialized training and education division of MindWash AI. We teach corporate professionals, business leaders, college faculty, and future engineers how to harness artificial intelligence through practical, hands-on application.
          </p>
        </div>

        {/* Division & Parent Company Relationship */}
        <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-7 sm:p-8 border border-[var(--color-border)] shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-mono card-bullet-marker uppercase tracking-wider">
                Organizational Relationship
              </span>
              <h2 className="text-xl sm:text-2xl font-display card-title">
                The Education Arm of MindWash AI
              </h2>
              <p className="text-xs sm:text-sm card-description leading-relaxed">
                While our parent company, <strong className="card-title">MindWash AI</strong> (<a href="https://mindwashai.com" target="_blank" rel="noopener noreferrer" className="card-cta hover:underline font-medium">mindwashai.com</a>), delivers bespoke AI software development and enterprise consulting services, the Academy focuses exclusively on human capital development: empowering internal corporate teams and college students to master modern AI tools independently.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <a
                href="https://mindwashai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] transition-colors"
              >
                <span>Visit MindWash AI Services</span>
                <ArrowUpRight className="w-4 h-4 card-bullet-marker" />
              </a>
            </div>
          </div>
        </div>

        {/* Founder Section */}
        <div className="bg-[var(--color-surface-contrast)] ink-card-contrast rounded-3xl p-8 sm:p-12 border border-[var(--color-border)] shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <FounderInsignia className="w-full max-w-[320px] sm:max-w-[340px]" />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs font-mono card-bullet-marker uppercase tracking-wider">
                Founder & Principal Educator
              </div>
              <h2 className="text-2xl sm:text-3xl font-display card-title tracking-tight">
                Abhishek Sharma
              </h2>
              <div className="text-sm font-medium card-bullet">
                AI Engineer, Educator & Consultant · MSc in Artificial Intelligence & Machine Learning
              </div>
              <p className="text-xs sm:text-sm card-description leading-relaxed pt-1">
                Abhishek holds a Master of Science degree in Artificial Intelligence & Machine Learning. He blends deep theoretical knowledge of probabilistic models, neural networks, and transformer architectures with practical enterprise engineering experience.
              </p>
              <p className="text-xs sm:text-sm card-description leading-relaxed">
                As an educator, his teaching philosophy rejects the hype cycles and superficial chatbot parlor tricks that dominate social media. Instead, he focuses on deterministic engineering: grounding generative models with proprietary data (RAG), orchestrating autonomous agents with strict tool schemas, and enforcing corporate data security.
              </p>
              <div className="pt-2 text-xs card-bullet-marker">
                Positioning: AI Engineer, Educator & Enterprise Technology Consultant
              </div>
            </div>
          </div>
        </div>

        {/* Our Guiding Principles */}
        <div className="space-y-8">
          <div>
            <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider mb-2">Our Constitution</div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[var(--color-heading)] tracking-tight">
              Educational Principles We Stand By
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-tint)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-display card-title">Honest Outcomes</h3>
              <p className="text-xs card-description leading-relaxed">
                We make zero exaggerated promises. We do not claim 10x overnight miracles or guaranteed job placements. We deliver measurable, verifiable capability improvements.
              </p>
            </div>

            <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-tint)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-display card-title">Real Business Connection</h3>
              <p className="text-xs card-description leading-relaxed">
                Textbook toy problems do not prepare professionals for messy enterprise databases or real-world document inconsistencies. Our labs use real formats and real friction.
              </p>
            </div>

            <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-tint)] border border-[var(--color-border)] card-bullet-marker flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-display card-title">Pedagogical Discipline</h3>
              <p className="text-xs card-description leading-relaxed">
                Instruction is sequenced through our five-stage model: Understand mental models, Practise isolated drills, Build integrated deliverables, Review with critique, and Apply to operations.
              </p>
            </div>
          </div>
        </div>

        {/* Methodology Flow */}
        <div className="bg-[var(--color-surface-elevated)] rounded-3xl p-8 sm:p-10 border border-[var(--color-border)] space-y-6">
          <div>
            <div className="text-xs font-mono card-bullet-marker uppercase tracking-wider mb-1">Pedagogy in Action</div>
            <h3 className="text-xl font-display card-title">
              The Five-Stage Learning Cycle
            </h3>
          </div>
          <PedagogyFlowDiagram />
        </div>

        {/* Bottom CTA */}
        <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-display card-title">
            Work with MindWash AI Academy
          </h2>
          <p className="text-xs sm:text-sm card-description max-w-xl mx-auto leading-relaxed">
            Whether upskilling a corporate department or arranging an academic technical symposium, we look forward to discussing your curriculum goals.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openTrainingModal('corporate')}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
            >
              Request Corporate Training
            </button>
            <button
              type="button"
              onClick={() => openTrainingModal('college')}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider card-title bg-[var(--color-input-bg)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-accent-tint)] rounded-lg transition-colors cursor-pointer"
            >
              Organise College Workshop
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
