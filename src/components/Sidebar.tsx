import React from 'react';
import { AppTab, AppLanguage } from '../types';
import { translations } from '../translations';
import {
  MessageSquareCode,
  Image,
  Video,
  Clapperboard,
  GraduationCap,
  Briefcase,
  Building2,
  BookOpen,
  Radio,
  CalendarClock,
  ShieldCheck,
  MapPin,
  FileText,
  Bookmark,
  Crown,
  Trophy,
  Sparkles,
  Brain
} from 'lucide-react';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  lang: AppLanguage;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, lang }) => {
  const t = translations[lang];

  const navItems = [
    { id: 'chat' as AppTab, label: t.navChat, icon: MessageSquareCode, color: 'text-blue-500' },
    { id: 'image' as AppTab, label: t.navImage, icon: Image, color: 'text-purple-500' },
    { id: 'video' as AppTab, label: t.navVideo, icon: Video, color: 'text-pink-500' },
    { id: 'movie' as AppTab, label: t.navMovie, icon: Clapperboard, color: 'text-red-500' },
    { id: 'exam' as AppTab, label: t.navExam, icon: GraduationCap, color: 'text-indigo-500' },
    { id: 'futuristic' as AppTab, label: t.navFuturistic, icon: Sparkles, color: 'text-fuchsia-400' },
    { id: 'cognitive' as AppTab, label: t.navCognitive, icon: Brain, color: 'text-violet-400' },
    { id: 'chess' as AppTab, label: t.navChess, icon: Crown, color: 'text-amber-400' },
    { id: 'sports' as AppTab, label: t.navSports, icon: Trophy, color: 'text-emerald-400' },
    { id: 'business' as AppTab, label: t.navBusiness, icon: Briefcase, color: 'text-indigo-600' },
    { id: 'erp' as AppTab, label: t.navErp, icon: Building2, color: 'text-cyan-500' },
    { id: 'ebook' as AppTab, label: t.navEbook, icon: BookOpen, color: 'text-amber-500' },
    { id: 'podcast' as AppTab, label: t.navPodcast, icon: Radio, color: 'text-purple-400' },
    { id: 'workflows' as AppTab, label: t.navWorkflows, icon: CalendarClock, color: 'text-emerald-400' },
    { id: 'security' as AppTab, label: t.navSecurity, icon: ShieldCheck, color: 'text-emerald-500' },
    { id: 'safety' as AppTab, label: t.navSafety, icon: MapPin, color: 'text-rose-500' },
    { id: 'templates' as AppTab, label: t.navTemplates, icon: FileText, color: 'text-amber-500' },
    { id: 'saved' as AppTab, label: t.navSaved, icon: Bookmark, color: 'text-emerald-500' },
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-3 md:p-4">
      <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs md:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? 'text-white' : item.color}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Info Card */}
      <div className="hidden md:block mt-8 p-3.5 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800/80 dark:to-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40">
        <h4 className="text-xs font-semibold text-indigo-900 dark:text-indigo-300 mb-1">
          {lang === 'ta' ? '💡 தமிழ் AI தகவல்' : '💡 Pro AI Tip'}
        </h4>
        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
          {lang === 'ta'
            ? 'Gemini API மற்றும் Pollinations மூலம் வரம்பற்ற படங்கள் மற்றும் தமிழ் உரையாடல்களைப் பெறலாம்!'
            : 'Access unlimited Gemini Chat, Code generation & Pollinations.ai image art for free!'}
        </p>
      </div>
    </aside>
  );
};
