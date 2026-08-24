import React, { useMemo, useRef, useState } from 'react';
import { Search, X, BookOpen, GraduationCap, Wrench, ArrowLeft } from 'lucide-react';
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
      {/* Search input */}
      <form onSubmit={runSearch} className="relative flex items-center gap-2" role="search">
        <div className="relative flex-1">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(ev) => setQuery(ev.target.value)}
            placeholder="ابحث عن دورة، محاضرة، أو مهارة... (مثال: تفليش، DFU، نسخ احتياطي)"
            aria-label="حقل البحث في المنصة"
            className="w-full bg-[#1c1c1e] border border-white/10 focus:border-[#2997ff] rounded-2xl ps-11 pe-10 py-3.5 text-sm sm:text-base text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2997ff]/30 transition-all shadow-lg"
            dir="rtl"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="مسح البحث"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={query.trim().length < 2 || searching}
          className="shrink-0 inline-flex items-center gap-2 px-5 sm:px-7 py-3.5 rounded-2xl bg-gradient-to-l from-[#275EFE] to-[#0066cc] hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm transition-all active:scale-95 shadow-lg shadow-[#275EFE]/25"
        >
          <span className="hidden sm:inline">بحث</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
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
