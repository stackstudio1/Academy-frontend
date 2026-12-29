import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ResourceArticle } from '../types';
import { FounderInsignia } from '../components/ui/Illustrations';
import { CheckCircle2, Share2 } from 'lucide-react';

export function ResourceDetailPage({ slug }: { slug: string }) {
  const { navigate, openTrainingModal } = useNavigation();
  const [article, setArticle] = useState<ResourceArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    fetch(`/api/resources/${slug}`)
      .then((r) => r.json())
      .then((d) => {
        setArticle(d.data || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center text-xs text-[var(--color-text)]">
        Loading article...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-[var(--color-heading)]">Article Not Found</h1>
        <p className="text-xs text-[var(--color-text)]">The requested article could not be located.</p>
        <button
          type="button"
          onClick={() => navigate('/resources')}
          className="px-4 py-2 text-xs font-semibold text-[var(--color-on-primary)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] rounded-lg cursor-pointer"
        >
          Return to Resources
        </button>
      </div>
    );
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedDate,
    author: {
      '@type': 'Person',
      name: article.author.name,
      jobTitle: article.author.title
    },
    publisher: {
      '@type': 'EducationalOrganization',
      name: 'MindWash AI Academy',
      url: 'https://mindwash.ai'
    }
  };

  return (
    <>
      <SEOHead
        title={`${article.title} | MindWash AI Academy`}
        description={article.summary}
        canonicalPath={`/resources/${article.slug}`}
        structuredData={articleSchema}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Resources', href: '/resources' },
            { label: article.title }
          ]}
        />

        {/* Article Header */}
        <div className="space-y-4 pb-6 border-b border-[var(--color-border)]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text)]">
            <span className="font-semibold text-[var(--color-brand-text)]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>Published {article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[var(--color-heading)] tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed font-medium">
            {article.summary}
          </p>

          <div className="pt-3 flex items-center justify-between text-xs text-[var(--color-text)]">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[var(--color-heading)]">Author:</span>
              <span className="text-[var(--color-heading)] font-medium">{article.author.name}</span>
              <span>·</span>
              <span>{article.author.qualification}</span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-brand-text)] hover:underline cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? 'Link copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Key Takeaways Box */}
        <div className="p-6 rounded-2xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] space-y-3">
          <div className="text-xs font-mono card-bullet-marker uppercase tracking-wider">
            Executive Summary / Key Takeaways
          </div>
          <ul className="space-y-2 text-xs sm:text-sm card-bullet leading-relaxed">
            {article.keyTakeaways.map((takeaway, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 card-bullet-marker shrink-0 mt-0.5" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Body Content */}
        <article className="max-w-none text-[var(--color-heading)] text-sm sm:text-base leading-relaxed space-y-6">
          <div className="whitespace-pre-line font-sans">
            {article.content.trim()}
          </div>
        </article>

        {/* Author Bio Card */}
        <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-7 border border-[var(--color-border)] shadow-xs flex flex-col sm:flex-row items-center gap-6">
          <FounderInsignia className="w-24 h-24 shrink-0" />
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="text-xs font-mono card-bullet-marker uppercase">About the Author</div>
            <h3 className="text-base font-display card-title">
              {article.author.name}
            </h3>
            <p className="text-xs card-description leading-relaxed">
              {article.author.title} specializing in artificial intelligence architecture and education. Holds an {article.author.qualification}. Principal trainer at MindWash AI Academy.
            </p>
          </div>
        </div>

        {/* Related Programmes / Action CTA */}
        <div className="bg-[var(--color-surface-contrast)] ink-card-contrast rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[var(--color-border)] shadow-sm">
          <div className="space-y-1">
            <h3 className="text-lg font-display card-title">Interested in implementing these practices?</h3>
            <p className="text-xs card-description">
              Explore our structured corporate and college workshops tailored to these exact concepts.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openTrainingModal('corporate')}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-on-primary)] bg-[var(--color-primary)] rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Request Training
            </button>
            <button
              type="button"
              onClick={() => navigate('/programmes')}
              className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-heading)] bg-[var(--color-surface-elevated)] rounded-xl hover:bg-[var(--color-input-bg)] transition-colors cursor-pointer whitespace-nowrap"
            >
              All Programmes
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
