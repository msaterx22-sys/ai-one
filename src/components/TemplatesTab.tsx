import React, { useState } from 'react';
import { AppLanguage, AppTab, CodeTemplate } from '../types';
import { translations } from '../translations';
import { sampleTemplates } from '../templatesData';
import { Sparkles, FileCode, ArrowRight, Check } from 'lucide-react';

interface TemplatesTabProps {
  lang: AppLanguage;
  onUseTemplate: (prompt: string, targetTab: AppTab) => void;
}

export const TemplatesTab: React.FC<TemplatesTabProps> = ({ lang, onUseTemplate }) => {
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', labelTa: 'அனைத்தும்', labelEn: 'All Prompts' },
    { id: 'school', labelTa: 'பள்ளி அறிவிப்புகள்', labelEn: 'School Notices' },
    { id: 'social', labelTa: 'சமூக ஊடகம்', labelEn: 'Social Media' },
    { id: 'logo', labelTa: 'லோகோ வடிவமைப்பு', labelEn: 'Logos & Brands' },
    { id: 'thumbnail', labelTa: 'யூடியூப் தம்ப்னைல்', labelEn: 'YT Thumbnails' },
    { id: 'react', labelTa: 'React செயலிகள்', labelEn: 'React Code' },
    { id: 'python', labelTa: 'Python நிரல்கள்', labelEn: 'Python Scripts' },
    { id: 'ai', labelTa: 'AI Art & Media', labelEn: 'AI Art & Video' },
  ];

  const filteredTemplates = activeCategory === 'all'
    ? sampleTemplates
    : sampleTemplates.filter(tmpl => tmpl.category === activeCategory);

  const handleCopyPrompt = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white shadow-lg shadow-amber-500/10">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-6 h-6 text-amber-100" />
          <h2 className="text-xl font-bold">{t.templatesTitle}</h2>
        </div>
        <p className="text-xs md:text-sm text-amber-100 max-w-2xl leading-relaxed">
          {t.templatesSubtitle}
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {lang === 'ta' ? cat.labelTa : cat.labelEn}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredTemplates.map(tmpl => {
          let targetTab: AppTab = 'chat';
          if (tmpl.category === 'logo' || tmpl.category === 'thumbnail') {
            targetTab = 'image';
          } else if (tmpl.category === 'ai') {
            targetTab = tmpl.id.includes('video') ? 'video' : 'image';
          }

          const promptText = lang === 'ta' ? tmpl.promptTa : tmpl.promptEn;

          return (
            <div
              key={tmpl.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-400 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                    {tmpl.category}
                  </span>
                  <button
                    onClick={() => handleCopyPrompt(promptText, tmpl.id)}
                    className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer flex items-center gap-1"
                    title="Copy Prompt"
                  >
                    {copiedId === tmpl.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <FileCode className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
                  {lang === 'ta' ? tmpl.titleTa : tmpl.titleEn}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                  {lang === 'ta' ? tmpl.descriptionTa : tmpl.descriptionEn}
                </p>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 italic">
                  "{promptText}"
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onUseTemplate(promptText, targetTab)}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <span>{t.useTemplate}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
