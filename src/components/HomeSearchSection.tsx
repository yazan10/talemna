import React, { useMemo, useRef, useState } from 'react';
import { X, BookOpen, GraduationCap, Wrench, ArrowLeft } from 'lucide-react';
import { COURSES } from '../data/coursesData';
import { WifiSearchLoader } from './WifiSearchLoader';

interface SearchHit {
  courseId: string;
  courseTitle: string;
  kind: 'دورة' | 'محاضرة' | 'مهارة';
  title: string;
  snippet: string;
}

/**
 * HomeSearchSection — حقل البحث في الصفحة الرئيسية
 * يبحث في الدورات والمحاضرات والمهارات، ويعرض أنيميشن WiFi أثناء المعالجة.
 * متجاوب مع جميع الأجهزة والشاشات.
 */
export const HomeSearchSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<SearchHit[] | null>(null);
  const [searchedQuery, setSearchedQuery] = useState('');
  const timerRef = useRef<number | null>(null);

  // Build a lightweight search index once
  const index = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = [];
    for (const course of COURSES) {
      hits.push({
        courseId: course.id,
        courseTitle: course.title,
        kind: 'دورة',
        title: course.title,
        snippet: `${course.subtitle} • ${course.targetAudience}`,
      });
      for (const mod of course.modules || []) {
        hits.push({
          courseId: course.id,
          courseTitle: course.title,
          kind: 'محاضرة',
          title: mod.title,
          snippet: course.title,
        });
      }
      for (const outcome of course.outcomes || []) {
        hits.push({
          courseId: course.id,
          courseTitle: course.title,
          kind: 'مهارة',
          title: outcome,
          snippet: `من دورة: ${course.title}`,
        });
      }
    }
    return hits;
  }, []);

  const runSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = query.trim();
    if (q.length < 2) return;

    setSearching(true);
    setResults(null);

    // Simulated processing period so the WiFi animation is visible
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const normalized = q.toLowerCase();
      const matches = index
        .filter(
          (h) =>
            h.title.toLowerCase().includes(normalized) ||
            h.snippet.toLowerCase().includes(normalized) ||
            h.courseTitle.toLowerCase().includes(normalized)
        )
        .slice(0, 12);
      setResults(matches);
      setSearchedQuery(q);
      setSearching(false);
    }, 1400);
  };

  const clearSearch = () => {
    setQuery('');
    setResults(null);
    setSearching(false);
    if (timerRef.current) window.clearTimeout(timerRef.current);
  };

  const kindIcon = (kind: SearchHit['kind']) => {
    if (kind === 'دورة') return <GraduationCap className="w-4 h-4 text-[#2997ff] shrink-0" />;
    if (kind === 'محاضرة') return <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />;
    return <Wrench className="w-4 h-4 text-amber-400 shrink-0" />;
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto" aria-label="البحث في المنصة">
      {/* PODA search — glowing conic border */}
      <form onSubmit={runSearch} role="search">
        <div className="poda">
          {/* Layered glow borders */}
          <div className="poda-layer darkBorderBg"></div>
          <div className="poda-layer glow-layer"></div>
          <div className="poda-layer white-layer"></div>
          <div className="poda-layer border-layer"></div>

          <div className="poda-main">
            {/* Pink accent glow near the icon */}
            <div className="poda-pink-mask"></div>

            {/* Gradient search icon (start side in RTL) */}
            <div className="poda-search-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                height="24"
                fill="none"
              >
                <circle stroke="url(#podaSearch)" r="8" cy="11" cx="11"></circle>
                <line stroke="url(#podaSearchL)" y2="16.65" y1="22" x2="16.65" x1="22"></line>
                <defs>
                  <linearGradient gradientTransform="rotate(50)" id="podaSearch">
                    <stop stopColor="#f8e7f8" offset="0%"></stop>
                    <stop stopColor="#b6a9b7" offset="50%"></stop>
                  </linearGradient>
                  <linearGradient id="podaSearchL">
                    <stop stopColor="#b6a9b7" offset="0%"></stop>
                    <stop stopColor="#837484" offset="50%"></stop>
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <input
              type="search"
              value={query}
              onChange={(ev) => setQuery(ev.target.value)}
              placeholder="ابحث عن دورة، محاضرة، أو مهارة..."
              aria-label="حقل البحث في المنصة"
              className="poda-input"
              dir="rtl"
            />

            {/* Clear button styled as the filter chip */}
            {query ? (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="مسح البحث"
                className="poda-filter-icon"
              >
                <X className="w-5 h-5 text-[#d6d6e6]" />
              </button>
            ) : (
              <>
                <button type="submit" aria-label="بحث" className="poda-filter-icon" disabled={query.trim().length < 2 || searching}>
                  <ArrowLeft className="w-5 h-5 text-[#d6d6e6]" />
                </button>
                <div className="poda-filter-border"></div>
              </>
            )}
          </div>
        </div>
      </form>

      {/* Processing state — WiFi animation */}
      {searching && (
        <div className="mt-4 bg-[#161b22]/80 border border-white/10 rounded-2xl">
          <WifiSearchLoader label="جاري البحث" />
        </div>
      )}

      {/* Results */}
      {!searching && results && (
        <div className="mt-4 bg-[#161b22]/80 border border-white/10 rounded-2xl overflow-hidden animate-in fade-in">
          {results.length === 0 ? (
            <p className="p-6 text-center text-sm text-gray-400">
              لا توجد نتائج مطابقة لـ «{searchedQuery}» — جرّب كلمات مثل: تفليش، بوت، iOS، شاومي
            </p>
          ) : (
            <>
              <p className="px-4 pt-3 pb-2 text-xs text-gray-500">
                {results.length} نتيجة عن «{searchedQuery}»
              </p>
              <ul className="divide-y divide-white/5 max-h-[60vh] overflow-y-auto">
                {results.map((hit, i) => (
                  <li key={`${hit.courseId}-${i}`}>
                    <a
                      href={`?track=${hit.courseId}`}
                      className="flex items-start gap-3 px-4 py-3.5 hover:bg-white/5 transition-colors"
                    >
                      <span className="mt-0.5">{kindIcon(hit.kind)}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-white truncate">{hit.title}</span>
                        <span className="block text-xs text-gray-400 mt-0.5 line-clamp-1">{hit.snippet}</span>
                        <span className="inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#2997ff]/15 text-[#2997ff] border border-[#2997ff]/25">
                          {hit.kind} • {hit.courseTitle.slice(0, 40)}...
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
};
