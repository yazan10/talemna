import React, { useState } from 'react';
import {
  Newspaper,
  PlusCircle,
  Pin,
  Trash2,
  Edit3,
  Heart,
  Share2,
  Calendar,
  Save,
  X,
  Sparkles,
  Check,
  Copy,
  MessageCircle,
} from 'lucide-react';
import { AcademyPost, PostCategory } from '../types';
import { localDb } from '../db/localDatabase';

interface AdminPostsManagerProps {
  posts: AcademyPost[];
  onDataChanged: () => void;
}

export const AdminPostsManager: React.FC<AdminPostsManagerProps> = ({
  posts,
  onDataChanged,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPost, setEditingPost] = useState<AcademyPost | null>(null);
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  // Form states - clean placeholders, no dummy pre-filled text
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postCategory, setPostCategory] = useState<PostCategory>('إعلان هام');
  const [postAuthor, setPostAuthor] = useState('يزن السلاق');
  const [postAuthorRole, setPostAuthorRole] = useState('المشرف العام والمحاضر');
  const [postTags, setPostTags] = useState('');
  const [postPinned, setPostPinned] = useState(false);

  const categories: PostCategory[] = [
    'إعلان هام',
    'تحديث سوفت وير',
    'مواعيد المحاضرات',
    'نصيحة تقنية',
    'تخطي حماية',
    'أخرى',
  ];

  const resetForm = () => {
    setPostTitle('');
    setPostContent('');
    setPostCategory('إعلان هام');
    setPostAuthor('يزن السلاق');
    setPostAuthorRole('المشرف العام والمحاضر');
    setPostTags('');
    setPostPinned(false);
    setEditingPost(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const handleOpenEdit = (post: AcademyPost) => {
    setEditingPost(post);
    setPostTitle(post.title);
    setPostContent(post.content);
    setPostCategory(post.category);
    setPostAuthor(post.author);
    setPostAuthorRole(post.authorRole || 'المشرف العام');
    setPostTags(post.tags ? post.tags.join(', ') : '');
    setPostPinned(post.pinned || false);
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postContent.trim()) return;

    const parsedTags = postTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (editingPost) {
      localDb.updatePost(editingPost.id, {
        title: postTitle.trim(),
        content: postContent.trim(),
        category: postCategory,
        author: postAuthor.trim() || 'يزن السلاق',
        authorRole: postAuthorRole.trim() || 'المشرف العام',
        tags: parsedTags,
        pinned: postPinned,
      });
    } else {
      localDb.addPost({
        title: postTitle.trim(),
        content: postContent.trim(),
        category: postCategory,
        author: postAuthor.trim() || 'يزن السلاق',
        authorRole: postAuthorRole.trim() || 'المشرف العام',
        tags: parsedTags,
        pinned: postPinned,
      });
    }

    setShowAddModal(false);
    resetForm();
    onDataChanged();
  };

  const handleTogglePin = (id: string) => {
    localDb.togglePinPost(id);
    onDataChanged();
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`هل أنت متأكد من حذف المنشور "${title}"؟`)) {
      localDb.deletePost(id);
      onDataChanged();
    }
  };

  const handleCopyPostLink = (post: AcademyPost) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const link = `${origin}/?post=${post.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(link);
      setCopiedPostId(post.id);
      setTimeout(() => setCopiedPostId(null), 3000);
    }
  };

  const handleWhatsAppPostLink = (post: AcademyPost) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const link = `${origin}/?post=${post.id}`;
    const text = `📰 *${post.title}*\n\n${post.content.slice(0, 150)}...\n\n🔗 لقراءة المنشور كاملاً والمشاركة:\n${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#0066cc]" />
            إدارة البوستات ومجلة الأكاديمية
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            إضافة وتعديل وحذف المقالات والإعلانات التقنية للطلاب والزوار
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs active:scale-95 transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>إضافة بوست / إعلان جديد</span>
        </button>
      </div>

      {/* Posts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-[#e5e5ea]">
            <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-gray-700">لا توجد بوستات منشورة حالياً</p>
            <p className="text-xs text-gray-400 mt-1">اضغط على زر "إضافة بوست جديد" لنشر أول إعلان أو مقال تقني.</p>
          </div>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                post.pinned ? 'border-[#0066cc] ring-1 ring-[#0066cc]/20 shadow-xs' : 'border-[#e5e5ea]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#f5f5f7] text-[#0066cc]">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {post.pinned && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0066cc] bg-[#0066cc]/10 px-2 py-0.5 rounded">
                        <Pin className="w-3 h-3" />
                        مثبت
                      </span>
                    )}
                    <span className="text-xs text-gray-400">{post.publishedAt}</span>
                  </div>
                </div>

                <h4 className="text-base font-bold text-[#1d1d1f] mb-2">{post.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-line line-clamp-3 mb-3">
                  {post.content}
                </p>

                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {post.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] text-gray-500 bg-[#f5f5f7] px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-[#f0f0f2] flex items-center justify-between">
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <span>❤️ {post.likesCount || 0} إعجاب</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Copy Link */}
                  <button
                    onClick={() => handleCopyPostLink(post)}
                    className="p-2 hover:bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold transition-colors"
                    title="نسخ رابط المنشور المباشر"
                  >
                    {copiedPostId === post.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  {/* WhatsApp Share */}
                  <button
                    onClick={() => handleWhatsAppPostLink(post)}
                    className="p-2 hover:bg-emerald-50 text-[#25D366] rounded-lg text-xs font-semibold transition-colors"
                    title="مشاركة المنشور عبر واتساب"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  {/* Toggle Pin */}
                  <button
                    onClick={() => handleTogglePin(post.id)}
                    className={`p-2 rounded-lg text-xs font-semibold transition-colors ${
                      post.pinned ? 'bg-[#0066cc]/10 text-[#0066cc]' : 'hover:bg-gray-100 text-gray-600'
                    }`}
                    title={post.pinned ? 'إلغاء التثبيت' : 'تثبيت في القمة'}
                  >
                    <Pin className="w-4 h-4" />
                  </button>

                  {/* Edit Post */}
                  <button
                    onClick={() => handleOpenEdit(post)}
                    className="p-2 hover:bg-gray-100 text-blue-600 rounded-lg text-xs font-semibold transition-colors"
                    title="تعديل المنشور"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  {/* Delete Post */}
                  <button
                    onClick={() => handleDelete(post.id, post.title)}
                    className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg text-xs font-semibold transition-colors"
                    title="حذف المنشور نهائياً"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Post Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-2xl border border-[#e5e5ea] animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-[#e5e5ea] mb-4">
              <h3 className="text-base font-bold text-[#1d1d1f] flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#0066cc]" />
                {editingPost ? 'تعديل المنشور' : 'إضافة منشور / إعلان جديد'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  عنوان المنشور / الإعلان <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="مثال: فتح باب التسجيل للشعبة الجديدة أو حل مشكلة حماية FRP..."
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">التصنيف</label>
                  <select
                    value={postCategory}
                    onChange={(e) => setPostCategory(e.target.value as PostCategory)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none font-bold"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الكاتب</label>
                  <input
                    type="text"
                    value={postAuthor}
                    onChange={(e) => setPostAuthor(e.target.value)}
                    placeholder="اسم الكاتب (افتراضي: يزن السلاق)"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  نص ومحتوى المنشور <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={5}
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="اكتب تفاصيل المنشور أو التعليمات أو التحديث الفني هنا بوضوح..."
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-3 text-xs sm:text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold leading-relaxed"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  الكلمات الدلالية / وسوم (مفصولة بفاصلة)
                </label>
                <input
                  type="text"
                  value={postTags}
                  onChange={(e) => setPostTags(e.target.value)}
                  placeholder="مثال: شاومي, سامسونج, تفليش, FRP, تسجيل"
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pinCheck"
                  checked={postPinned}
                  onChange={(e) => setPostPinned(e.target.checked)}
                  className="w-4 h-4 rounded text-[#0066cc] focus:ring-0"
                />
                <label htmlFor="pinCheck" className="text-xs font-bold text-gray-700 cursor-pointer">
                  تثبيت هذا المنشور في قمة المجلة (Pinned)
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#e5e5ea]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs font-bold transition-all shadow-xs"
                >
                  {editingPost ? 'حفظ التعديلات' : 'نشر الآن'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
