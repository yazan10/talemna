import React, { useState } from 'react';
import {
  X,
  Newspaper,
  Pin,
  Heart,
  Share2,
  Calendar,
  Search,
  Tag,
  Check,
  Sparkles,
} from 'lucide-react';
import { AcademyPost, PostCategory } from '../types';
import { localDb } from '../db/localDatabase';

interface PostsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPostId?: string;
}

export const PostsModal: React.FC<PostsModalProps> = ({
  isOpen,
  onClose,
  initialPostId,
}) => {
  const [posts, setPosts] = useState<AcademyPost[]>(() => localDb.getPosts());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PostCategory>('all');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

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
  };

  const handleShare = (post: AcademyPost) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const shareUrl = `${origin}?p=posts&post=${post.id}`;
    const text = `📢 ${post.title}\n\n${post.content}\n\n🔗 رابط المنشور:\n${shareUrl}`;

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
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-['IBM_Plex_Sans_Arabic'] font-bold" dir="rtl">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-[#e5e5ea] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-[#e5e5ea] flex items-center justify-between bg-[#fbfbfd]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0066cc]/10 text-[#0066cc] flex items-center justify-center">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1d1d1f]">
                مجلة المنصة وتحديثات السوفت وير
              </h2>
              <p className="text-xs text-gray-500">
                منشورات وإعلانات المحاضر يزن السلاق
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 border-b border-[#f0f0f2] bg-white flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#0066cc] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              الكل ({posts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0066cc] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في المنشورات..."
              className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl pr-9 pl-3 py-1.5 text-xs text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Posts Content List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1 bg-[#fbfbfd]">
          {filteredPosts.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-sm font-semibold">لا توجد منشورات متاحة حالياً</p>
            </div>
          ) : (
            filteredPosts.map((post) => {
              const isLiked = likedPosts[post.id];
              return (
                <div
                  key={post.id}
                  className={`bg-white rounded-2xl p-5 border transition-all ${
                    post.pinned ? 'border-[#0066cc]/40 ring-1 ring-[#0066cc]/20' : 'border-[#e5e5ea]'
                  } shadow-xs`}
                >
                  {post.pinned && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0066cc] bg-[#0066cc]/10 px-2.5 py-0.5 rounded-md mb-2">
                      <Pin className="w-3 h-3" />
                      منشور مثبت
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs text-gray-500 bg-[#f5f5f7] px-2 py-0.5 rounded-md">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.publishedAt}</span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] mb-2">{post.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line mb-4">
                    {post.content}
                  </p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {post.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] text-gray-500 bg-[#f5f5f7] px-2 py-0.5 rounded-md">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#f0f0f2] flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      بواسطة: <strong className="text-gray-800">{post.author}</strong> ({post.authorRole || 'المحاضر'})
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold ${
                          isLiked ? 'bg-rose-50 text-rose-600' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                        <span>{post.likesCount || 0}</span>
                      </button>

                      <button
                        onClick={() => handleShare(post)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700"
                      >
                        {copiedPostId === post.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600">تم النسخ</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>مشاركة</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
