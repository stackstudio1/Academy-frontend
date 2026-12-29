import React, { useState, useEffect, useMemo } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { Programme } from '../types';
import { Search, Filter, RotateCcw, ChevronRight } from 'lucide-react';

export function ProgrammesPage() {
  const { navigate, openTrainingModal } = useNavigation();
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [, setLoading] = useState(true);

  // Parse URL search params
  const [searchQuery, setSearchQuery] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('q') || '';
  });
  const [categoryFilter, setCategoryFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('category') || 'All';
  });
  const [levelFilter, setLevelFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('level') || 'All';
  });
  const [audienceFilter, setAudienceFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('audience') || 'All';
  });
  const [modeFilter, setModeFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('mode') || 'All';
  });

  useEffect(() => {
    fetch('/api/programmes')
      .then((r) => r.json())
      .then((d) => {
        setProgrammes(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Sync state to shareable URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (categoryFilter !== 'All') params.set('category', categoryFilter);
    if (levelFilter !== 'All') params.set('level', levelFilter);
    if (audienceFilter !== 'All') params.set('audience', audienceFilter);
    if (modeFilter !== 'All') params.set('mode', modeFilter);

    const queryStr = params.toString() ? `?${params.toString()}` : '';
    const newUrl = `${window.location.pathname}${queryStr}`;
    window.history.replaceState({}, '', newUrl);
  }, [searchQuery, categoryFilter, levelFilter, audienceFilter, modeFilter]);

  const categories = ['All', 'GenAI & Automation', 'Data & Analytics', 'Machine Learning & AI', 'Software Engineering'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const audiences = [
    { label: 'All Audiences', value: 'All' },
    { label: 'Corporate Teams', value: 'corporate' },
    { label: 'Colleges & Institutions', value: 'colleges' },
    { label: 'Professionals & Engineers', value: 'professionals' }
  ];
  const modes = ['All', 'Online', 'Onsite', 'Hybrid'];

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setLevelFilter('All');
    setAudienceFilter('All');
    setModeFilter('All');
  };

  const filteredProgrammes = useMemo(() => {
    return programmes.filter((p) => {
      // Search query
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesTagline = p.tagline.toLowerCase().includes(q);
        const matchesTools = p.toolsUsed.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesTagline && !matchesTools) return false;
      }

      // Category
      if (categoryFilter !== 'All' && p.category !== categoryFilter) {
        return false;
      }

      // Level
      if (levelFilter !== 'All' && !p.level.toLowerCase().includes(levelFilter.toLowerCase())) {
        return false;
      }

      // Audience
      if (audienceFilter !== 'All' && p.audienceType !== audienceFilter && p.audienceType !== 'all') {
        return false;
      }

      // Delivery Mode
      if (modeFilter !== 'All' && !p.deliveryModes.includes(modeFilter as 'Online' | 'Onsite' | 'Hybrid')) {
        return false;
      }

      return true;
    });
  }, [programmes, searchQuery, categoryFilter, levelFilter, audienceFilter, modeFilter]);

  return (
    <>
      <SEOHead
        title="AI & Engineering Programmes Catalogue | MindWash AI Academy"
        description="Explore 12 practical AI and engineering programmes: Generative AI, Prompt Engineering, Agentic AI, RAG, Python & SQL, Power BI, Machine Learning, and Full-Stack Development."
        canonicalPath="/programmes"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <Breadcrumbs items={[{ label: 'Programmes Catalogue' }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Curriculum Catalogue
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            Academic & Professional Programmes
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
            Every programme is structured around observable learning outcomes and business-aligned capstone deliverables. Duration and schedules are customized by programme and organization requirements.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-[var(--color-text)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programmes, topics, tools..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[var(--color-heading)] placeholder:text-[var(--color-placeholder)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors"
              />
            </div>

            {/* Audience Dropdown */}
            <div className="md:col-span-3">
              <select
                value={audienceFilter}
                onChange={(e) => setAudienceFilter(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] transition-colors"
              >
                {audiences.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Level Dropdown */}
            <div className="md:col-span-2">
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] transition-colors"
              >
                {levels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl === 'All' ? 'All Levels' : lvl}
                  </option>
                ))}
              </select>
            </div>

            {/* Mode Dropdown */}
            <div className="md:col-span-2">
              <select
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] transition-colors"
              >
                {modes.map((m) => (
                  <option key={m} value={m}>
                    {m === 'All' ? 'All Modes' : m}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Button */}
            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={handleClearFilters}
                title="Reset filters"
                className="p-2.5 text-[var(--color-text)] hover:text-[var(--color-heading)] hover:bg-[var(--color-input-bg)] bg-[var(--color-input-bg)] rounded-xl border border-[var(--color-border)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Category Tabs (Segmented Buttons) */}
          <div className="pt-2 border-t card-divider flex flex-wrap gap-1.5 items-center">
            <span className="text-xs font-semibold card-bullet mr-2">Subject:</span>
            {categories.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-xs font-semibold'
                      : 'bg-[var(--color-input-bg)] text-[var(--color-heading)] border border-[var(--color-border)] hover:bg-[var(--color-accent-tint)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count & Meta note */}
        <div className="flex items-center justify-between text-xs text-[var(--color-text)]">
          <div>
            Showing <strong className="text-[var(--color-heading)]">{filteredProgrammes.length}</strong> of {programmes.length} programmes
          </div>
          <div className="hidden sm:block">
            Schedules & duration customized per cohort
          </div>
        </div>

        {/* Programmes Grid */}
        {filteredProgrammes.length === 0 ? (
          <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-12 text-center border border-[var(--color-border)] shadow-xs space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-[var(--color-input-bg)] border border-[var(--color-border)] flex items-center justify-center card-bullet-marker">
              <Filter className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-display font-bold card-title">
              No programmes match your current filters
            </h3>
            <p className="text-xs card-description max-w-md mx-auto">
              Try resetting your search terms, changing the subject category, or broadening your target audience filters.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProgrammes.map((p) => (
              <div
                key={p.id}
                className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-all group"
              >
                <div>
                  {/* Unboxed Metadata (Zero-Pill Rule) */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs card-bullet mb-3">
                    <span className="font-semibold card-bullet-marker">{p.category}</span>
                    <span className="card-bullet-marker" aria-hidden="true">·</span>
                    <span>{p.level}</span>
                    <span className="card-bullet-marker" aria-hidden="true">·</span>
                    <span>{p.deliveryModes.join('/')}</span>
                  </div>

                  <h2 className="text-lg font-display font-bold card-title card-title-interactive mb-2 leading-snug transition-colors">
                    {p.title}
                  </h2>

                  <p className="text-xs card-description leading-relaxed mb-4 line-clamp-3">
                    {p.tagline}
                  </p>

                  {/* Learning outcomes preview */}
                  <div className="pt-3 border-t card-divider space-y-1.5">
                    <div className="text-[11px] font-mono card-bullet-marker uppercase tracking-wider">Focus Outcomes:</div>
                    <ul className="space-y-1 text-xs card-bullet">
                      {p.learningOutcomes.slice(0, 2).map((outcome, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="card-bullet-marker font-bold">✓</span>
                          <span className="line-clamp-2">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tools preview */}
                  <div className="mt-4 pt-3 border-t card-divider flex flex-wrap items-center gap-1.5 text-[11px] card-bullet">
                    <span className="font-semibold card-title">Tools:</span>
                    <span>{p.toolsUsed.join(', ')}</span>
                  </div>
                </div>

                {/* Card footer CTA */}
                <div className="pt-6 mt-6 border-t card-divider flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => navigate(`/programmes/${p.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold card-cta cursor-pointer"
                  >
                    <span>View Curriculum</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openTrainingModal('programme', p.slug)}
                    className="px-3 py-1.5 text-xs font-semibold text-[var(--color-heading)] bg-[var(--color-input-bg)] border border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] hover:border-[var(--color-primary)] rounded-lg transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="bg-[var(--color-surface-contrast)] ink-card-contrast text-[var(--color-on-primary)] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-[var(--color-border)] shadow-sm">
          <div className="space-y-2">
            <h3 className="text-xl font-display font-bold card-title">Need a bespoke curriculum for your team?</h3>
            <p className="text-xs sm:text-sm card-description max-w-xl leading-relaxed">
              We design modular tracks combining generative AI, data engineering, and automation for specific departmental challenges.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openTrainingModal('corporate')}
            className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Request Custom Proposal
          </button>
        </div>
      </div>
    </>
  );
}
