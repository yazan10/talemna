import React, { useState } from 'react';
import {
  CertTextElement,
  CertificateLayoutConfig,
  certLayoutManager,
} from '../utils/certLayoutManager';
import {
  Move,
  Type,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  RotateCcw,
  Plus,
  Trash2,
  Sparkles,
  Check,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Palette,
  Sliders,
  Layers,
  Save,
} from 'lucide-react';

interface CertificateTextInspectorProps {
  layout: CertificateLayoutConfig;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElement: (id: string, updates: Partial<CertTextElement>) => void;
  onAddCustomElement: () => void;
  onDeleteCustomElement: (id: string) => void;
  onResetLayout: () => void;
  onSaveLayout: () => void;
}

const LUXURY_COLOR_SWATCHES = [
  { name: 'أسود ملكي', hex: '#0f172a' },
  { name: 'ذهب فاخر', hex: '#c59b27' },
  { name: 'ذهب فاتح', hex: '#f7d070' },
  { name: 'أبيض ناصع', hex: '#ffffff' },
  { name: 'كحلي داكن', hex: '#0a2540' },
  { name: 'زمردي معتمد', hex: '#059669' },
  { name: 'رمادي احترافي', hex: '#475569' },
  { name: 'أحمر توثيق', hex: '#dc2626' },
];

export const CertificateTextInspector: React.FC<CertificateTextInspectorProps> = ({
  layout,
  selectedElementId,
  onSelectElement,
  onUpdateElement,
  onAddCustomElement,
  onDeleteCustomElement,
  onResetLayout,
  onSaveLayout,
}) => {
  const selectedElement = layout.elements.find((el) => el.id === selectedElementId);
  const [saveFlash, setSaveFlash] = useState(false);

  const handleNudge = (dx: number, dy: number) => {
    if (!selectedElement) return;
    const newX = Math.round(Math.max(2, Math.min(98, selectedElement.x + dx)) * 10) / 10;
    const newY = Math.round(Math.max(2, Math.min(98, selectedElement.y + dy)) * 10) / 10;
    onUpdateElement(selectedElement.id, { x: newX, y: newY });
  };

  const handleSaveWithFlash = () => {
    onSaveLayout();
    setSaveFlash(true);
    setTimeout(() => setSaveFlash(false), 2000);
  };

  return (
    <div className="bg-[#111622] p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/10 shadow-xl space-y-4 text-white" dir="rtl">
      
      {/* Inspector Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-black text-white">
              لوحة التحكم بمواضع ونصوص الشهادة
            </h4>
            <p className="text-[10px] sm:text-[11px] text-gray-400 font-bold">
              اسحب النصوص بالماوس مباشرة أو اضبط الإحداثيات أدناه
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onResetLayout}
            className="text-[10px] sm:text-xs px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-colors flex items-center gap-1 font-bold"
            title="استعادة المواضع النموذجية الافتراضية"
          >
            <RotateCcw className="w-3 h-3 text-amber-400" />
            <span className="hidden sm:inline">المواضع الافتراضية</span>
          </button>

          <button
            onClick={handleSaveWithFlash}
            className="text-[10px] sm:text-xs px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-black transition-all flex items-center gap-1 shadow-md active:scale-95"
          >
            {saveFlash ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            <span>{saveFlash ? 'تم الحفظ!' : 'حفظ التخطيط'}</span>
          </button>
        </div>
      </div>

      {/* Elements Quick Selector Chips */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-[11px] font-black text-gray-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>اختر العنصر للتعديل والتحريك:</span>
          </label>
          
          <button
            onClick={onAddCustomElement}
            className="text-[10px] text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20"
          >
            <Plus className="w-3 h-3" />
            <span>إضافة نص مخصص جديد</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1 bg-black/30 rounded-xl border border-white/5">
          {layout.elements.map((el) => {
            const isSelected = el.id === selectedElementId;
            return (
              <button
                key={el.id}
                onClick={() => onSelectElement(el.id)}
                className={`text-[11px] px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-400 text-black shadow-md font-black ring-2 ring-amber-300'
                    : el.visible
                    ? 'bg-white/10 text-gray-200 hover:bg-white/20'
                    : 'bg-white/5 text-gray-500 line-through opacity-60'
                }`}
              >
                <span>{el.label}</span>
                {el.isCustom && (
                  <span className="text-[9px] px-1 bg-black/30 text-amber-200 rounded">حر</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Selected Element Inspector Form */}
      {selectedElement ? (
        <div className="bg-black/40 p-4 rounded-2xl border border-amber-400/30 space-y-3.5 animate-in fade-in">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-black text-amber-300 flex items-center gap-1.5">
              <Move className="w-3.5 h-3.5" />
              <span>تحريك وتنسيق: {selectedElement.label}</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onUpdateElement(selectedElement.id, { visible: !selectedElement.visible })}
                className={`text-[10px] px-2 py-0.5 rounded font-bold flex items-center gap-1 ${
                  selectedElement.visible
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}
              >
                {selectedElement.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>{selectedElement.visible ? 'ظاهر في الشهادة' : 'مخفي'}</span>
              </button>

              {selectedElement.isCustom && (
                <button
                  onClick={() => onDeleteCustomElement(selectedElement.id)}
                  className="text-[10px] px-2 py-0.5 rounded bg-rose-600/30 text-rose-300 hover:bg-rose-600 hover:text-white transition-colors"
                  title="حذف هذا النص المخصص"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Editable Text Override (if applicable) */}
          {(selectedElement.customText !== undefined || selectedElement.isCustom || selectedElement.id === 'ribbonHeader' || selectedElement.id === 'subHeader') && (
            <div>
              <label className="block text-[11px] font-bold text-gray-300 mb-1">
                نص العنصر (مباشرة في الشهادة):
              </label>
              <input
                type="text"
                value={selectedElement.customText || ''}
                onChange={(e) => onUpdateElement(selectedElement.id, { customText: e.target.value })}
                placeholder="اكتب النص الذي تريده هنا..."
                className="w-full bg-[#161d2b] border border-white/20 rounded-xl px-3 py-2 text-xs font-bold text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          )}

          {/* Position Controls: Sliders + Nudge Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
            
            {/* Horizontal X Slider & Value */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-gray-300 mb-1">
                <span>الموضع الأفقي (X %):</span>
                <span className="font-mono text-amber-300">{selectedElement.x}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="98"
                step="0.5"
                value={selectedElement.x}
                onChange={(e) => onUpdateElement(selectedElement.id, { x: Number(e.target.value) })}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Vertical Y Slider & Value */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-gray-300 mb-1">
                <span>الموضع العمودي (Y %):</span>
                <span className="font-mono text-amber-300">{selectedElement.y}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="98"
                step="0.5"
                value={selectedElement.y}
                onChange={(e) => onUpdateElement(selectedElement.id, { y: Number(e.target.value) })}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

          </div>

          {/* Fine Tuning Nudge D-Pad Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1">
            <span className="text-[11px] font-bold text-gray-400">
              التحريك الدقيق (Nudge):
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleNudge(-0.5, 0)}
                className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-bold text-white flex items-center gap-1 active:scale-95"
                title="تحريك لليمين (0.5%)"
              >
                <ChevronRight className="w-3.5 h-3.5" />
                <span>يمين</span>
              </button>
              <button
                onClick={() => handleNudge(0.5, 0)}
                className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-bold text-white flex items-center gap-1 active:scale-95"
                title="تحريك لليسار (0.5%)"
              >
                <span>يسار</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleNudge(0, -0.5)}
                className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-bold text-white flex items-center gap-1 active:scale-95"
                title="تحريك لأعلى (0.5%)"
              >
                <ChevronUp className="w-3.5 h-3.5" />
                <span>أعلى</span>
              </button>
              <button
                onClick={() => handleNudge(0, 0.5)}
                className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-bold text-white flex items-center gap-1 active:scale-95"
                title="تحريك لأسفل (0.5%)"
              >
                <ChevronDown className="w-3.5 h-3.5" />
                <span>أسفل</span>
              </button>
            </div>
          </div>

          {/* Typography Controls: Font Size, Weight, Align, Color */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
            
            {/* Font Size Slider */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-gray-300 mb-1">
                <span className="flex items-center gap-1">
                  <Type className="w-3 h-3 text-amber-400" />
                  <span>حجم الخط:</span>
                </span>
                <span className="font-mono text-amber-300">{selectedElement.fontSize}x</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="6.0"
                step="0.1"
                value={selectedElement.fontSize}
                onChange={(e) => onUpdateElement(selectedElement.id, { fontSize: Number(e.target.value) })}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Alignment & Weight */}
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="block text-[11px] font-bold text-gray-400 mb-1">المحاذاة:</span>
                <div className="flex items-center bg-white/5 rounded-lg p-0.5 border border-white/10">
                  <button
                    onClick={() => onUpdateElement(selectedElement.id, { textAlign: 'right' })}
                    className={`p-1.5 rounded ${selectedElement.textAlign === 'right' ? 'bg-amber-400 text-black' : 'text-gray-400 hover:text-white'}`}
                    title="محاذاة يمين"
                  >
                    <AlignRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onUpdateElement(selectedElement.id, { textAlign: 'center' })}
                    className={`p-1.5 rounded ${selectedElement.textAlign === 'center' ? 'bg-amber-400 text-black' : 'text-gray-400 hover:text-white'}`}
                    title="محاذاة وسط"
                  >
                    <AlignCenter className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onUpdateElement(selectedElement.id, { textAlign: 'left' })}
                    className={`p-1.5 rounded ${selectedElement.textAlign === 'left' ? 'bg-amber-400 text-black' : 'text-gray-400 hover:text-white'}`}
                    title="محاذاة يسار"
                  >
                    <AlignLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-bold text-gray-400 mb-1">سُمك الخط:</span>
                <select
                  value={selectedElement.fontWeight}
                  onChange={(e) => onUpdateElement(selectedElement.id, { fontWeight: e.target.value as any })}
                  className="bg-[#161d2b] border border-white/20 rounded-lg px-2.5 py-1 text-xs font-bold text-white focus:outline-none"
                >
                  <option value="normal">عادي (Normal)</option>
                  <option value="bold">عريض (Bold)</option>
                  <option value="black">فائق العرض (Black 900)</option>
                </select>
              </div>
            </div>

          </div>

          {/* Color Palette Swatches */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold text-gray-300 flex items-center gap-1">
                <Palette className="w-3 h-3 text-amber-400" />
                <span>لون النص:</span>
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={selectedElement.color}
                  onChange={(e) => onUpdateElement(selectedElement.id, { color: e.target.value })}
                  className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="font-mono text-[10px] text-gray-400">{selectedElement.color}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LUXURY_COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex}
                  onClick={() => onUpdateElement(selectedElement.id, { color: swatch.hex })}
                  className={`px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1.5 transition-all border ${
                    selectedElement.color.toLowerCase() === swatch.hex.toLowerCase()
                      ? 'border-amber-400 bg-white/20 text-white shadow-xs'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span>{swatch.name}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      ) : (
        <div className="p-6 text-center bg-black/20 rounded-2xl border border-dashed border-white/10 text-gray-400 text-xs font-bold">
          انقر فوق أي نص في صورة الشهادة للتحكم بموضعه ولونه وحجمه وسحبه مباشرة.
        </div>
      )}

    </div>
  );
};
