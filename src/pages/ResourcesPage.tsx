import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ResourceArticle } from '../types';
import { ChevronRight } from 'lucide-react';

export function ResourcesPage() {
  const { navigate } = useNavigation();
  const [articles, setArticles] = useState<ResourceArticle[]>([]);

  useEffect(() => {
    fetch('/api/resources')
      .then((r) => r.json())
      .then((d) => setArticles(d.data || []))
      .catch(() => {});
  }, []);

  return (
    <>
      <SEOHead
        title="AI Education Insights & Guides | MindWash AI Academy"
        description="Original, practical articles on corporate AI training strategy, agentic architectures, student workshop preparation, and outcome measurement."
        canonicalPath="/resources"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <Breadcrumbs items={[{ label: 'Resources & Insights' }]} />

        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono font-bold text-[var(--color-brand-text)] uppercase tracking-wider">
            Original Insights & Guides
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[var(--color-heading)] tracking-tight">
            AI Strategy & Curriculum Guides
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
            Original, practical articles authored by our instructional team on structuring AI workshops, measuring outcomes, and engineering autonomous systems.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((art) => (
            <div
              key={art.id}
              onClick={() => navigate(`/resources/${art.slug}`)}
              className="bg-[var(--color-surface-elevated)] rounded-3xl p-7 sm:p-8 border border-[var(--color-border)] shadow-xs flex flex-col justify-between hover:border-[var(--color-primary)] transition-all cursor-pointer group space-y-6"
            >
              <div className="space-y-4">
                {/* Unboxed Metadata (Zero-Pill Rule) */}
                <div className="flex items-center gap-2 text-xs card-bullet">
                  <span className="font-semibold card-bullet-marker">{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.readingTimeMinutes} min read</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-display card-title card-title-interactive transition-colors leading-snug">
                  {art.title}
                </h2>

                <p className="text-xs sm:text-sm card-description leading-relaxed">
                  {art.summary}
                </p>

                {/* Key Takeaways preview */}
                <div className="pt-3 border-t card-divider space-y-1.5">
                  <div className="text-[11px] font-mono card-bullet-marker uppercase">Key Highlights:</div>
                  <ul className="space-y-1 text-xs card-bullet">
                    {art.keyTakeaways.slice(0, 2).map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="card-bullet-marker">✓</span>
                        <span className="line-clamp-1">{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Author & Read more */}
              <div className="pt-4 border-t card-divider flex items-center justify-between text-xs">
                <div className="card-bullet">
                  By <span className="font-semibold card-title">{art.author.name}</span> ({art.author.qualification})
                </div>
                <div className="font-semibold card-cta card-cta-group flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Read Guide</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
