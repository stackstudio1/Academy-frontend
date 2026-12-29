import React, { useState } from 'react';
import regeneratedHeroImage from '../../assets/images/regenerated_image_1792524882618.png';
import { assetUrl } from '../../lib/utils';

// Hero Composition: Applied AI Learning Architecture Image
export function ArchitectureIllustration({ className = '' }: { className?: string }) {
  return (
    <div
      className={`group relative w-full aspect-[16/10] bg-[var(--color-surface-elevated)] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-xl transition-colors duration-200 ${className}`}
    >
      <img
        src={regeneratedHeroImage}
        alt="MindWash AI Academy — Applied AI Learning Architecture (Learn, Build Solutions, Create Impact)"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover hero-architecture-img transition-all duration-300"
      />
    </div>
  );
}

interface FounderInsigniaProps {
  className?: string;
  imageSrc?: string;
  altText?: string;
}

// Founder Academic Monogram / Portrait Insignia
export function FounderInsignia({
  className = '',
  imageSrc = assetUrl('/assets/aistudio/WhatsApp_Image_2026-10-26_at_12.33.30_PM_7b268798.jpeg'),
  altText = 'Abhishek Sharma, Founder and Lead Educator'
}: FounderInsigniaProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`relative rounded-2xl bg-[var(--color-surface-contrast)] ink-card-contrast border border-[var(--color-border)] p-5 sm:p-6 overflow-hidden flex flex-col justify-between shadow-xs ${className}`}
    >
      {/* Decorative background orbital lines */}
      <svg
        className="absolute right-0 top-0 w-48 h-48 opacity-20 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="150" cy="50" r="80" stroke="#8FB5EB" strokeWidth="2" />
        <circle cx="150" cy="50" r="55" stroke="#6F00EE" strokeWidth="2" />
        <circle cx="150" cy="50" r="30" stroke="#A9C2E5" strokeWidth="1.5" />
      </svg>

      {/* Identity Area: [ Founder Headshot ] [ Founder Name & Qualifications ] */}
      <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
        {/* Headshot area with initials fallback */}
        <div className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-[#111C30] border border-[#8FB5EB]/40 shadow-xs flex items-center justify-center">
          {!imageError ? (
            <img
              src={imageSrc}
              alt={altText}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-[#6F00EE] border border-[#8FB5EB] flex items-center justify-center font-display font-bold text-xl sm:text-2xl text-[#FFFFFF] shadow-inner select-none">
              AS
            </div>
          )}
        </div>

        {/* Founder Name and Qualifications */}
        <div className="min-w-0 flex-1">
          <div className="text-xs font-mono uppercase tracking-wider card-bullet-marker truncate">
            Founder & Lead Educator
          </div>
          <div className="text-base sm:text-lg font-display card-title tracking-tight">
            Abhishek Sharma
          </div>
          <div className="text-xs card-description line-clamp-2">
            MSc in Artificial Intelligence & ML
          </div>
        </div>
      </div>

      {/* Subtle Divider & Lower Information */}
      <div className="relative z-10 mt-5 pt-4 border-t card-divider grid grid-cols-2 gap-3 text-xs">
        <div>
          <div className="card-bullet-marker font-mono text-[10px] uppercase tracking-wider">Role</div>
          <div className="card-title font-medium mt-0.5">
            AI Engineer & Consultant
          </div>
        </div>
        <div>
          <div className="card-bullet-marker font-mono text-[10px] uppercase tracking-wider">Parent Venture</div>
          <div className="card-title font-medium mt-0.5 truncate" title="MindWash AI (mindwashai.com)">
            MindWash AI (mindwashai.com)
          </div>
        </div>
      </div>
    </div>
  );
}

// 5-Step Pedagogy Flow Diagram
export function PedagogyFlowDiagram() {
  const steps = [
    { num: '01', title: 'Understand', desc: 'Core mental models, capabilities, and failure modes without hype.' },
    { num: '02', title: 'Practise', desc: 'Guided exercises on real prompts, datasets, and workflow templates.' },
    { num: '03', title: 'Build', desc: 'Assemble functional AI agents, RAG pipelines, or business automations.' },
    { num: '04', title: 'Review', desc: 'Evaluate accuracy, hallucinations, security, and edge cases.' },
    { num: '05', title: 'Apply', desc: 'Deploy directly into daily team operations or academic capstones.' }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {steps.map((step, idx) => (
        <div
          key={step.num}
          className="relative bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl p-5 shadow-2xs hover:border-[var(--color-primary)] transition-colors"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs font-bold text-[#FFFFFF] bg-[#6F00EE] px-2 py-0.5 rounded">
              {step.num}
            </span>
            {idx < steps.length - 1 && (
              <span className="hidden lg:inline card-bullet font-mono text-xs">→</span>
            )}
          </div>
          <h4 className="font-display card-title text-base mb-1.5">{step.title}</h4>
          <p className="text-xs card-description leading-relaxed">{step.desc}</p>
        </div>
      ))}
    </div>
  );
}
