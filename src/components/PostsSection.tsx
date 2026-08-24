import React, { useState } from 'react';
import {
  Newspaper,
  Pin,
  Heart,
  Share2,
  Calendar,
  User,
  Tag,
  Search,
  ExternalLink,
  Check,
  ChevronLeft,
  Sparkles,
} from 'lucide-react';
import { AcademyPost, PostCategory } from '../types';
import { localDb } from '../db/localDatabase';

interface PostsSectionProps {
  onDataChanged?: () => void;
}

export const PostsSection: React.FC<PostsSectionProps> = ({ onDataChanged }) => {
  const [posts, setPosts] = useState<AcademyPost[]>(() => localDb.getPosts());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PostCategory>('all');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const categories: PostCategory[] = [
    'إعلان هام',
    'تحديث سوفت وير',
    'مواعيد المحاضرات',
    'نصيحة تقنية',
    'تخطي حماية',
    'أخرى',
  ];

  const handleLike = (postId: string) => {
    if (likedPosts[postId]) return;
    const newCount = localDb.likePost(postId);
    setLikedPosts((prev) => ({ ...prev, [postId]: true }));
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, likesCount: newCount } : p)));
    if (onDataChanged) onDataChanged();
  };

  const handleShare = (post: AcademyPost) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const shareUrl = `${origin}?p=posts&post=${post.id}`;
    const text = `📢 ${post.title}\n\n${post.content.slice(0, 120)}...\n\n🔗 لقراءة التفاصيل:\n${shareUrl}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedPostId(post.id);
      setTimeout(() => setCopiedPostId(null), 2500);
    }
  };

  const filteredPosts = posts.filter((p) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <section id="posts-section" className="py-16 bg-[#f5f5f7] border-y border-[#e5e5ea]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066cc]/10 text-[#0066cc] text-xs font-bold mb-2">
              <Newspaper className="w-4 h-4" />
              <span>مجلة وتحديثات الأكاديمية</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1d1d1f] tracking-tight">
              أحدث البوستات، الإعلانات، وشروحات السوفت وير
            </h2>
            <p className="text-sm text-gray-600 mt-1 max-w-xl">
              تغطية مستمرة لآخر أخبار وتحديثات صيانة وبرمجة الهواتف الذكية مع المدرب يزن السلاق.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في البوستات والشروحات..."
              className="w-full bg-white border border-[#d2d2d7] rounded-xl pr-9 pl-4 py-2 text-xs sm:text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:outline-none placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-[#e5e5ea]'
            }`}
          >
            جميع البوستات ({posts.length})
          </button>
          {categories.map((cat) => {
            const count = posts.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0066cc] text-white shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-[#e5e5ea]'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-[#e5e5ea] max-w-md mx-auto">
            <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-gray-600">لا توجد منشورات مطابقة لبحثك</p>
            <p className="text-xs text-gray-400 mt-1">جرب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => {
              const isLiked = likedPosts[post.id];
              return (
                <article
                  key={post.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden relative shadow-sm hover:shadow-md ${
                    post.pinned ? 'border-[#0066cc]/40 ring-1 ring-[#0066cc]/20' : 'border-[#e5e5ea]'
                  }`}
                >
                  {/* Pinned Tag */}
                  {post.pinned && (
                    <div className="bg-[#0066cc] text-white px-3 py-1 text-[11px] font-bold flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Pin className="w-3 h-3" />
                        منشور مثبت في القمة
                      </span>
                      <Sparkles className="w-3 h-3 opacity-75" />
                    </div>
                  )}

                  <div className="p-5">
                    {/* Header: Category & Date */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#f5f5f7] text-[#0066cc] text-[11px] font-bold border border-[#e5e5ea]">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{post.publishedAt}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] mb-2.5 line-clamp-2 leading-snug">
                      {post.title}
                    </h3>

                    {/* Content */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-4 mb-4 whitespace-pre-line">
                      {post.content}
                    </p>

                    {/* Optional Tags */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {post.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-0.5 text-[10px] text-gray-500 bg-[#f5f5f7] px-2 py-0.5 rounded-full"
                          >
                            <Tag className="w-2.5 h-2.5 text-gray-400" />
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer: Author, Like & Share */}
                  <div className="p-4 bg-[#fbfbfd] border-t border-[#f0f0f2] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#0066cc]/10 text-[#0066cc] flex items-center justify-center text-xs font-bold">
                        {post.author.slice(0, 1)}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#1d1d1f]">{post.author}</p>
                        <p className="text-[10px] text-gray-500">{post.authorRole || 'المحاضر'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          isLiked
                            ? 'bg-rose-50 text-rose-600 border border-rose-200'
                            : 'bg-white hover:bg-gray-100 text-gray-600 border border-[#e5e5ea]'
                        }`}
                        title="إعجاب بالمنشور"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                        <span>{post.likesCount || 0}</span>
                      </button>

                      <button
                        onClick={() => handleShare(post)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-gray-100 text-gray-700 border border-[#e5e5ea] transition-all"
                        title="نسخ رابط المنشور للمشاركة"
                      >
                        {copiedPostId === post.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">تم النسخ</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5 text-gray-500" />
                            <span>مشاركة</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
