import React, { useState, useEffect, useRef } from 'react';
import { AppLanguage, BusinessPresenter, BusinessPlan, ClonedVoice } from '../types';
import { translations } from '../translations';
import { ShareModal } from './ShareModal';
import { VoiceCloningModal } from './VoiceCloningModal';
import {
  Briefcase,
  Sparkles,
  Rocket,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Video,
  Music,
  FileText,
  Presentation,
  TrendingUp,
  Target,
  Megaphone,
  ShoppingBag,
  School,
  Building2,
  DollarSign,
  Download,
  Copy,
  Check,
  RefreshCw,
  Users,
  Award,
  Zap,
  Lightbulb,
  Share2,
  Mic,
  Layers,
  BarChart3
} from 'lucide-react';

interface BusinessTabProps {
  lang: AppLanguage;
}

// Preset Male & Female Business Avatars
const BUSINESS_PRESENTERS: BusinessPresenter[] = [
  {
    id: 'vikram',
    name: 'Vikram CEO',
    gender: 'male',
    titleTa: 'விக்ரம் CEO (ஆண் பிரசன்டர்)',
    titleEn: 'Vikram CEO (Male Presenter)',
    roleTa: 'ஸ்டார்ட்அப் நிறுவனர் & முதலீட்டு ஆலோசகர்',
    roleEn: 'Startup Founder & Venture Strategist',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'male'
  },
  {
    id: 'ananya',
    name: 'Ananya Growth Officer',
    gender: 'female',
    titleTa: 'அனன்யா Growth Officer (பெண் பிரசன்டர்)',
    titleEn: 'Ananya Growth Officer (Female Presenter)',
    roleTa: 'வணிக உத்தி & பிட்ச் டெக் (Pitch Deck) நிபுணர்',
    roleEn: 'Business Strategy & Pitch Deck Expert',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'female'
  },
  {
    id: 'arjun',
    name: 'Arjun Media Lead',
    gender: 'male',
    titleTa: 'அர்ஜுன் Media Lead (ஆண் பிரசன்டர்)',
    titleEn: 'Arjun Media Lead (Male Presenter)',
    roleTa: 'டிஜிட்டல் மார்க்கெட்டிங் & வீடியோ விளம்பர நிபுணர்',
    roleEn: 'Digital Marketing & Promo Reel Specialist',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'male'
  },
  {
    id: 'kavya',
    name: 'Kavya Operations Head',
    gender: 'female',
    titleTa: 'காவ்யா Operations Head (பெண் பிரசன்டர்)',
    titleEn: 'Kavya Operations Head (Female Presenter)',
    roleTa: 'சில்லறை வியாபாரம் & பள்ளி நிர்வாக ஆலோசகர்',
    roleEn: 'Retail & School Administration Specialist',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'female'
  }
];

// Business Learning Categories
const LEARNING_MODULES = [
  {
    id: 'startup',
    icon: Rocket,
    titleTa: '1. ஸ்டார்ட்அப் & தொழில்நுட்ப வளர்ச்சி',
    titleEn: '1. Start-ups & Tech Scaling',
    descTa: 'யோசனையிலிருந்து முதலீடு பெறுவது வரை, MVP உருவாக்கம் மற்றும் சந்தை விரிவாக்கம்.',
    descEn: 'From idea validation to venture fundraising, MVP building, and product-market fit.',
    keyLessonsTa: [
      'சந்தை தேவை கணிப்பு (Market Needs & Pain Points)',
      'குறைந்தபட்ச தயாரிப்பு (MVP - Minimum Viable Product)',
      'முதலீட்டாளர் பிட்ச் டெக் (Investor Pitch Deck Design)'
    ],
    keyLessonsEn: [
      'Market Needs & Pain Point Identification',
      'Building Lean Minimum Viable Products (MVP)',
      'Designing Winning Investor Pitch Decks'
    ]
  },
  {
    id: 'school',
    icon: School,
    titleTa: '2. பள்ளி & அகாடமி நிர்வாகம்',
    titleEn: '2. School & Academy Administration',
    descTa: 'மாணவர்கள் சேர்க்கை அதிகரிப்பு, கட்டண மேலாண்மை, பெற்றோர் தொடர்பு உத்திகள்.',
    descEn: 'Student admission growth, digital ERP systems, parent engagement, and branding.',
    keyLessonsTa: [
      'மாணவர்கள் சேர்க்கையை 50% உயர்த்துவது எப்படி?',
      'டிஜிட்டல் வகுப்பறை & கட்டண தானியங்கு அமைப்பு',
      'பள்ளி பிராண்டிங் & பெற்றோர் நம்பிக்கை மேலாண்மை'
    ],
    keyLessonsEn: [
      'Boosting Student Admissions by 50%',
      'Digital ERP Systems & Automated Fee Collection',
      'School Branding & Parent Trust Building'
    ]
  },
  {
    id: 'retail',
    icon: ShoppingBag,
    titleTa: '3. சில்லறை & சூப்பர்மார்க்கெட் மேலாண்மை',
    titleEn: '3. Retail & Shop Inventory Management',
    descTa: 'சரக்கு மேலாண்மை (Inventory), POS பில்லிங், வாடிக்கையாளர் மீண்டும் வரும் உத்திகள்.',
    descEn: 'Smart POS, stock rotation, loyalty programs, and high-footfall merchandising.',
    keyLessonsTa: [
      'லாபகரமான சரக்கு மேலாண்மை (Smart Inventory)',
      'வாடிக்கையாளர் மீண்டும் வர வைக்கும் Loyalty Points',
      'வாட்ஸ்அப் மூலம் உள்ளூர் டெலிவரி மற்றும் ஆர்டர்கள்'
    ],
    keyLessonsEn: [
      'High-Margin Stock Rotation & Reduced Wastage',
      'Customer Loyalty Points & Retention Tactics',
      'WhatsApp Hyper-local Ordering & Express Delivery'
    ]
  },
  {
    id: 'marketing',
    icon: Megaphone,
    titleTa: '4. டிஜிட்டல் மார்க்கெட்டிங் & ரீல்ஸ்',
    titleEn: '4. Digital Marketing & Promo Reels',
    descTa: 'இன்ஸ்டாகிராம் ரீல்ஸ், ஃபேஸ்புக் விளம்பரங்கள், கூகுள் மேப்ஸ் லோக்கல் SEO.',
    descEn: 'Viral short-form videos, targeted Meta/Google ads, and local SEO campaigns.',
    keyLessonsTa: [
      'விற்பனையை பெருக்கும் 30 வினாடி வீடியோ ரீல்ஸ் சூத்திரம்',
      'குறைந்த செலவில் கூகுள் & ஃபேஸ்புக் விளம்பரங்கள்',
      'கூகுள் மேப் பிசினஸ் லோக்கல் எஸ்சிஓ (Google Local SEO)'
    ],
    keyLessonsEn: [
      'The 30-Second High-Converting Video Reel Formula',
      'Low-Cost High-ROI Meta & Google Ad Targeting',
      'Google My Business & Hyper-Local Maps SEO'
    ]
  },
  {
    id: 'sales',
    icon: DollarSign,
    titleTa: '5. விற்பனை உத்திகள் & வாடிக்கையாளர் ஈர்ப்பு',
    titleEn: '5. Sales Strategies & High Conversion',
    descTa: 'வாடிக்கையாளர் வாங்கும் மனநிலை, தள்ளுபடி சலுகை உத்திகள், வாட்ஸ்அப் விற்பனை funnel.',
    descEn: 'Neuro-sales psychology, objection handling, promotional pricing, and WhatsApp funnels.',
    keyLessonsTa: [
      'வாடிக்கையாளர்களின் எதிர்ப்பை சமாளிப்பது எப்படி? (Objection Handling)',
      'வாட்ஸ்அப் பிசினஸ் தானியங்கு விற்பனை வழிமுறைகள் (Automation)',
      'உடனடி விற்பனைக்கான சிறப்பு சலுகை உத்திகள்'
    ],
    keyLessonsEn: [
      'Overcoming Customer Objections Confidently',
      'WhatsApp Business Automated Sales Funnels',
      'Creating Urgency & Limited-Time Promotional Offers'
    ]
  }
];

// Preset Quick Business Ideas
const QUICK_BUSINESS_IDEAS = [
  { ta: 'இயற்கை காய்கறி டெலிவரி ஆப் (Organic Farm App)', en: 'Organic Farm Fresh Grocery Delivery App' },
  { ta: 'AI பள்ளி & பயிற்சி மைய மேலாண்மை (AI Academy ERP)', en: 'AI Powered School & Academy Management SaaS' },
  { ta: 'ஸ்மார்ட் சூப்பர்மார்க்கெட் & POS சிஸ்டம்', en: 'Smart Supermarket & Local WhatsApp Grocery Store' },
  { ta: 'டிஜிட்டல் விளம்பர ஏஜென்சி & ரீல்ஸ் ஸ்டுடியோ', en: 'Digital Marketing & Social Media Reel Agency' },
  { ta: 'துணி தைத்தல் & பூட்டிக் பிராண்ட் (Boutique Brand)', en: 'Custom Fashion & E-Commerce Boutique' }
];

export const BusinessTab: React.FC<BusinessTabProps> = ({ lang }) => {
  const t = translations[lang];
  const isTa = lang === 'ta';

  // State
  const [activeSubTab, setActiveSubTab] = useState<'generator' | 'promo' | 'learning'>('generator');
  const [businessNameInput, setBusinessNameInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(LEARNING_MODULES[0].id);
  const [selectedPresenter, setSelectedPresenter] = useState<BusinessPresenter>(BUSINESS_PRESENTERS[0]);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<BusinessPlan | null>(null);

  // Speech & Narration State
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [speechRate, setSpeechRate] = useState(1.0);
  const [spokenLang, setSpokenLang] = useState<'ta' | 'en' | 'hi'>('ta');
  const [avatarTone, setAvatarTone] = useState<'professional' | 'friendly' | 'educational' | 'energetic'>('professional');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');
  const [bgMusic, setBgMusic] = useState<'none' | 'corporate' | 'tech' | 'upbeat'>('corporate');

  // Auto-translation state
  const [isTranslating, setIsTranslating] = useState(false);
  const [dubbingSubtitles, setDubbingSubtitles] = useState<string[]>([]);

  // Modals state
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isVoiceCloningOpen, setIsVoiceCloningOpen] = useState(false);
  const [shareContent, setShareContent] = useState<{ title: string; text: string; url?: string }>({ title: '', text: '' });
  const [clonedVoices, setClonedVoices] = useState<ClonedVoice[]>([]);

  // Copy state
  const [copied, setCopied] = useState(false);

  // Speech Synth Ref
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  // Default initial plan
  useEffect(() => {
    if (!generatedPlan) {
      handleGeneratePlan('தமிழ்நாட்டு ஆர்கானிக் பண்ணை பொருட்கள் டெலிவரி (Organic Agri Startup)');
    }
  }, []);

  const handleGeneratePlan = async (ideaOverride?: string) => {
    const query = ideaOverride || businessNameInput || 'ஸ்மார்ட் ஏஐ பள்ளி & வணிக ஸ்டார்ட்அப்';
    setIsGenerating(true);
    stopSpeech();

    try {
      const res = await fetch('/api/generate-business-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: query,
          category: selectedCategory,
          presenterName: selectedPresenter.name,
          language: lang
        })
      });

      if (!res.ok) {
        throw new Error('Failed to generate business plan');
      }

      const data = await res.json();
      setGeneratedPlan(data);
    } catch (err) {
      console.error('Business plan generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Play Presenter Voice Narration (Tamil, English, Hindi)
  const speakScript = (text: string, overrideLang?: 'ta' | 'en' | 'hi') => {
    if (!synthRef.current) return;

    if (isPlayingVoice) {
      synthRef.current.cancel();
      setIsPlayingVoice(false);
      return;
    }

    synthRef.current.cancel();

    const targetLang = overrideLang || spokenLang;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speechRate;
    utterance.pitch = selectedPresenter.gender === 'female' ? 1.22 : 0.92;
    
    if (targetLang === 'ta') {
      utterance.lang = 'ta-IN';
    } else if (targetLang === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-US';
    }

    const voices = synthRef.current.getVoices();
    const matchedVoice = voices.find(v => {
      if (targetLang === 'ta') return v.lang.includes('ta');
      if (targetLang === 'hi') return v.lang.includes('hi');
      return selectedPresenter.gender === 'female'
        ? v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('samantha')
        : v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('alex');
    });

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => setIsPlayingVoice(false);
    utterance.onerror = () => setIsPlayingVoice(false);

    setIsPlayingVoice(true);
    synthRef.current.speak(utterance);
  };

  // Auto-Translate Pitch Deck or Promo Script and Dub Voice
  const handleAutoTranslateAndDub = async (targetLang: 'ta' | 'en' | 'hi', scriptText: string, callbackToUpdateScript: (newScript: string) => void) => {
    if (!scriptText || !scriptText.trim() || isTranslating) return;
    setIsTranslating(true);
    setSpokenLang(targetLang);

    try {
      const res = await fetch('/api/translate-and-dub', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scriptText,
          targetLang,
          tone: avatarTone,
          presenterName: selectedPresenter.name
        })
      });

      const data = await res.json();
      if (data.translatedScript) {
        callbackToUpdateScript(data.translatedScript);
        if (data.subtitles) setDubbingSubtitles(data.subtitles);
        speakScript(data.translatedScript, targetLang);
      }
    } catch (err) {
      console.error("Business translation error:", err);
    } finally {
      setIsTranslating(false);
    }
  };

  const stopSpeech = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsPlayingVoice(false);
  };

  const handleCopyPlan = () => {
    if (!generatedPlan) return;
    const content = `💼 BUSINESS PLAN & PITCH DECK
Business Name: ${generatedPlan.businessName}
Category: ${generatedPlan.category}

📌 EXECUTIVE SUMMARY:
${generatedPlan.executiveSummary}

🎯 TARGET AUDIENCE:
${generatedPlan.targetAudience}

💰 BUDGET & FORECAST:
${generatedPlan.estimatedBudget}

🚀 MARKETING STRATEGY:
${generatedPlan.marketingStrategy.map((s, i) => `${i + 1}. ${s}`).join('\n')}

📈 SALES FUNNEL:
${generatedPlan.salesFunnelSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

🎬 PROMO AD REEL SCRIPT:
"${generatedPlan.promoAdScript}"

📊 PITCH DECK SLIDES:
${generatedPlan.pitchDeckSlides.map(s => `[Slide ${s.slideNumber}: ${s.title}]\n${s.bulletPoints.map(b => ` • ${b}`).join('\n')}`).join('\n\n')}
`;

    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-indigo-500/20">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <Briefcase className="w-4 h-4 text-indigo-400" />
              {isTa ? 'வணிக வளர்ச்சி & விளம்பர AI ஸ்டுடியோ' : 'Business Strategy & Marketing AI'}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {isTa ? '💼 பிசினஸ் பிளான், பிட்ச் டெக் & விளம்பர வீடியோ ஸ்டுடியோ' : '💼 AI Pitch Deck, Business Strategy & Promo Creator'}
            </h1>
            <p className="text-indigo-200 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
              {isTa
                ? 'ஒரே கிளிக்கில் உங்கள் வணிகத்திற்கான முழுமையான பிசினஸ் பிளான், மார்க்கெட்டிங் உத்திகள், 30 வினாடி விளம்பர ரீல்ஸ் மற்றும் AI பிரசன்டர் குரலை உருவாக்கவும்.'
                : 'Generate comprehensive business plans, pitch deck slides, high-converting marketing strategies, and AI Presenter narrated promo reels in seconds.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSubTab('generator')}
              className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all flex items-center gap-2 ${
                activeSubTab === 'generator'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/10 text-indigo-200 hover:bg-white/20'
              }`}
            >
              <Rocket className="w-4 h-4" />
              {isTa ? '1-Click பிசினஸ் பிளான்' : 'Pitch Deck & Plan'}
            </button>

            <button
              onClick={() => setActiveSubTab('promo')}
              className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all flex items-center gap-2 ${
                activeSubTab === 'promo'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/10 text-indigo-200 hover:bg-white/20'
              }`}
            >
              <Video className="w-4 h-4" />
              {isTa ? 'விளம்பர வீடியோ ரீல்ஸ்' : 'Promo Reel Creator'}
            </button>

            <button
              onClick={() => setActiveSubTab('learning')}
              className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all flex items-center gap-2 ${
                activeSubTab === 'learning'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-white/10 text-indigo-200 hover:bg-white/20'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              {isTa ? 'வணிக கற்றல் & ஆலோசனைகள்' : 'Business Learning'}
            </button>
          </div>
        </div>
      </div>

      {/* Select AI Business Presenter (Male / Female) */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" />
              {isTa ? 'AI பிரசன்டர் தேர்வு செய்யவும் (ஆண் / பெண் AI வழிகாட்டிகள்)' : 'Select AI Business Presenter (Male & Female Avatars)'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isTa ? 'உங்கள் விளம்பரங்கள் மற்றும் பிசினஸ் பிளானை விவரிக்க இருக்கும் தொழில்முறை AI பிரசன்டர்கள்.' : 'Professional Male and Female presenters to narrate your business pitches and ad scripts.'}
            </p>
          </div>

          {/* Gender Filter Toggle Bar */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
            <button
              onClick={() => setGenderFilter('all')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                genderFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {isTa ? 'அனைத்தும்' : 'All'}
            </button>
            <button
              onClick={() => setGenderFilter('male')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                genderFilter === 'male'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              👨 {isTa ? 'ஆண் பிரசன்டர்' : 'Male Only'}
            </button>
            <button
              onClick={() => setGenderFilter('female')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                genderFilter === 'female'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              👩 {isTa ? 'பெண் பிரசன்டர்' : 'Female Only'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {BUSINESS_PRESENTERS.filter(p => genderFilter === 'all' || p.gender === genderFilter).map((presenter) => {
            const isSelected = selectedPresenter.id === presenter.id;
            return (
              <button
                key={presenter.id}
                onClick={() => {
                  setSelectedPresenter(presenter);
                  stopSpeech();
                }}
                className={`flex flex-col items-center text-center p-3 rounded-2xl border transition-all relative overflow-hidden ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-slate-50/50 dark:bg-slate-800/50'
                }`}
              >
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-3 border-2 border-white dark:border-slate-700 shadow-md">
                  <img
                    src={presenter.avatarUrl}
                    alt={presenter.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 right-0 px-1.5 py-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-tl-md uppercase">
                    {presenter.gender}
                  </div>
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {isTa ? presenter.titleTa : presenter.titleEn}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {isTa ? presenter.roleTa : presenter.roleEn}
                </p>

                {isSelected && (
                  <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                    <Check className="w-3.5 h-3.5" />
                    {isTa ? 'தேர்ந்தெடுக்கப்பட்டது' : 'Selected'}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area Based on SubTab */}
      {activeSubTab === 'generator' && (
        <div className="space-y-8">
          {/* Input Business Idea */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                {isTa ? 'உங்கள் வணிகப் பெயர் அல்லது யோசனையை உள்ளிடவும்' : 'Enter Your Business Idea or Brand Name'}
              </label>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {isTa ? 'தமிழ் / English இரண்டிலும் தட்டச்சு செய்யலாம்' : 'Supports Tamil & English input'}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={businessNameInput}
                onChange={(e) => setBusinessNameInput(e.target.value)}
                placeholder={
                  isTa
                    ? 'எ.கா: "தஞ்சாவூர் பாரம்பரிய மளிகை பொருட்கள் ஆன்லைன் டெலிவரி ஆப்"'
                    : 'e.g., "Organic Farm Fresh Grocery Delivery & E-Commerce"'
                }
                className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />

              <button
                onClick={() => handleGeneratePlan()}
                disabled={isGenerating}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    {isTa ? 'உருவாகிறது...' : 'Generating Plan...'}
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    {isTa ? 'பிசினஸ் பிளான் உருவாக்கு' : 'Generate Pitch Deck'}
                  </>
                )}
              </button>
            </div>

            {/* Quick Presets */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-2">
                {isTa ? 'வேகமான யோசனைகள் (Presets):' : 'Quick Idea Presets:'}
              </span>
              <div className="flex flex-wrap gap-2 mt-2">
                {QUICK_BUSINESS_IDEAS.map((idea, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      const text = isTa ? idea.ta : idea.en;
                      setBusinessNameInput(text);
                      handleGeneratePlan(text);
                    }}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700/60 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:border-indigo-300 text-xs text-slate-700 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-600 transition-all text-left"
                  >
                    💡 {isTa ? idea.ta : idea.en}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated Plan & Pitch Deck Display */}
          {generatedPlan && (
            <div className="space-y-6">
              {/* Action Bar */}
              <div className="flex items-center justify-between bg-indigo-50 dark:bg-indigo-950/40 p-4 rounded-2xl border border-indigo-200 dark:border-indigo-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {generatedPlan.businessName}
                    </h2>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                      {generatedPlan.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setShareContent({
                        title: generatedPlan.businessName,
                        text: `Check out our AI-generated business plan & promo script for ${generatedPlan.businessName}!`
                      });
                      setIsShareOpen(true);
                    }}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{isTa ? '1-கிளிக் பகிர்தல்' : 'WhatsApp Share'}</span>
                  </button>

                  <button
                    onClick={() => setIsVoiceCloningOpen(true)}
                    className="px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    <span>{isTa ? '🎙️ சொந்த குரல்' : '🎙️ Voice Cloning'}</span>
                  </button>

                  <button
                    onClick={handleCopyPlan}
                    className="px-3.5 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? (isTa ? 'பிரதி எடுக்கப்பட்டது' : 'Copied!') : (isTa ? 'பிரதி எடு' : 'Copy All')}
                  </button>

                  <button
                    onClick={() => speakScript(generatedPlan.promoAdScript)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all text-white shadow-md ${
                      isPlayingVoice ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                  >
                    {isPlayingVoice ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    {isPlayingVoice
                      ? (isTa ? 'குரலை நிறுத்து' : 'Pause Narration')
                      : (isTa ? 'AI பிரசன்டர் குரலில் கேள்' : 'Play Presenter Voice')}
                  </button>
                </div>
              </div>

              {/* Grid 2 Columns: Executive Summary & Budget | Pitch Deck */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 1 Col: Summary & Strategy */}
                <div className="space-y-6 lg:col-span-1">
                  {/* Executive Summary */}
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <FileText className="w-4 h-4 text-indigo-500" />
                      {isTa ? 'நிர்வாக சுருக்கம் (Executive Summary)' : 'Executive Summary'}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                      {generatedPlan.executiveSummary}
                    </p>
                  </div>

                  {/* Target Audience & Budget */}
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                        <Target className="w-4 h-4 text-emerald-500" />
                        {isTa ? 'இலக்கு வாடிக்கையாளர்கள் (Target Market)' : 'Target Market Persona'}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {generatedPlan.targetAudience}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
                        <DollarSign className="w-4 h-4 text-amber-500" />
                        {isTa ? 'மதிப்பிடப்பட்ட முதலீடு & வருவாய்' : 'Estimated Capital & ROI'}
                      </h4>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-200/50">
                        {generatedPlan.estimatedBudget}
                      </p>
                    </div>
                  </div>

                  {/* Marketing Strategy List */}
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Megaphone className="w-4 h-4 text-purple-500" />
                      {isTa ? 'வளர்ச்சி & விளம்பர உத்திகள்' : 'Marketing & Acquisition Hacks'}
                    </h3>
                    <ul className="space-y-2">
                      {generatedPlan.marketingStrategy.map((strat, i) => (
                        <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                          <span className="w-4 h-4 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span>{strat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right 2 Cols: Pitch Deck Slides & Promo Ad Script */}
                <div className="space-y-6 lg:col-span-2">
                  {/* Pitch Deck Slides */}
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Presentation className="w-5 h-5 text-indigo-500" />
                        {isTa ? 'முதலீட்டாளர் பிட்ச் டெக் ஸ்லைடுகள் (Investor Pitch Deck)' : 'Structured Investor Pitch Deck Slides'}
                      </h3>
                      <span className="px-2.5 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold rounded-lg">
                        {generatedPlan.pitchDeckSlides.length} {isTa ? 'ஸ்லைடுகள்' : 'Slides'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {generatedPlan.pitchDeckSlides.map((slide) => (
                        <div
                          key={slide.slideNumber}
                          className="bg-slate-900 text-white p-4 rounded-xl border border-slate-700 shadow-md relative overflow-hidden flex flex-col justify-between"
                        >
                          <div className="absolute top-0 right-0 px-2 py-0.5 bg-indigo-600 text-[10px] font-bold rounded-bl-lg uppercase">
                            Slide {slide.slideNumber}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-indigo-300 mb-2 pr-12">
                              {slide.title}
                            </h4>
                            <ul className="space-y-1.5 text-[11px] text-slate-300">
                              {slide.bulletPoints.map((bp, idx) => (
                                <li key={idx} className="flex items-start gap-1.5">
                                  <span className="text-indigo-400 font-bold">›</span>
                                  <span>{bp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="mt-3 pt-2 border-t border-slate-800 flex justify-between text-[10px] text-slate-500">
                            <span>{generatedPlan.businessName}</span>
                            <span>Confidential Pitch</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 30-Second Promo Ad Script Box with Presenter */}
                  <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-2xl border border-indigo-500/30 text-white space-y-4 relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={selectedPresenter.avatarUrl}
                          alt={selectedPresenter.name}
                          className="w-12 h-12 rounded-full border-2 border-indigo-400 object-cover shadow-lg"
                        />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                            {isTa ? 'விளம்பர ரீல்ஸ் ஸ்கிரிப்ட்' : '30s Promo Reel Script'}
                          </span>
                          <h4 className="text-sm font-bold text-white">
                            {selectedPresenter.name} ({selectedPresenter.gender})
                          </h4>
                        </div>
                      </div>

                      {/* Multilingual Voice Controls */}
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={spokenLang}
                          onChange={(e: any) => setSpokenLang(e.target.value)}
                          className="p-1.5 bg-indigo-900/80 border border-indigo-500/40 rounded-lg text-xs font-semibold text-white focus:outline-none"
                        >
                          <option value="ta">தமிழ் (ta)</option>
                          <option value="en">English (en)</option>
                          <option value="hi">हिंदी (hi)</option>
                        </select>

                        <select
                          value={avatarTone}
                          onChange={(e: any) => setAvatarTone(e.target.value)}
                          className="p-1.5 bg-indigo-900/80 border border-indigo-500/40 rounded-lg text-xs font-semibold text-white focus:outline-none"
                        >
                          <option value="professional">💼 {isTa ? 'தொழில்முறை' : 'Professional'}</option>
                          <option value="friendly">😊 {isTa ? 'நட்புடன்' : 'Friendly'}</option>
                          <option value="educational">🎓 {isTa ? 'கல்வி' : 'Educational'}</option>
                          <option value="energetic">🔥 {isTa ? 'சுறுசுறுப்பான' : 'Energetic'}</option>
                        </select>

                        <button
                          onClick={() => speakScript(generatedPlan.promoAdScript)}
                          className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          {isPlayingVoice ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                          {isPlayingVoice ? (isTa ? 'நிறுத்து' : 'Pause') : (isTa ? `🔊 ${spokenLang.toUpperCase()} பேசுக` : `🔊 Speak ${spokenLang.toUpperCase()}`)}
                        </button>
                      </div>
                    </div>

                    {/* Auto-Translate Script Dubbing Bar */}
                    <div className="p-2.5 rounded-xl bg-indigo-950/80 border border-indigo-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[11px] font-bold text-indigo-300">
                        🌐 {isTa ? 'தானியங்கு ஸ்கிரிப்ட் மொழிபெயர்ப்பு & Dubbing:' : 'Auto-Translate & Voice Dubbing:'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleAutoTranslateAndDub('ta', generatedPlan.promoAdScript, (newScript) => setGeneratedPlan(p => p ? { ...p, promoAdScript: newScript } : null))}
                          disabled={isTranslating}
                          className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/30 rounded-lg font-bold text-[10px] cursor-pointer"
                        >
                          {isTranslating && spokenLang === 'ta' ? <RefreshCw className="w-3 h-3 animate-spin" /> : '🌐 தமிழ்'}
                        </button>
                        <button
                          onClick={() => handleAutoTranslateAndDub('en', generatedPlan.promoAdScript, (newScript) => setGeneratedPlan(p => p ? { ...p, promoAdScript: newScript } : null))}
                          disabled={isTranslating}
                          className="px-2.5 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-400/30 rounded-lg font-bold text-[10px] cursor-pointer"
                        >
                          {isTranslating && spokenLang === 'en' ? <RefreshCw className="w-3 h-3 animate-spin" /> : '🌐 English'}
                        </button>
                        <button
                          onClick={() => handleAutoTranslateAndDub('hi', generatedPlan.promoAdScript, (newScript) => setGeneratedPlan(p => p ? { ...p, promoAdScript: newScript } : null))}
                          disabled={isTranslating}
                          className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 rounded-lg font-bold text-[10px] cursor-pointer"
                        >
                          {isTranslating && spokenLang === 'hi' ? <RefreshCw className="w-3 h-3 animate-spin" /> : '🌐 हिंदी'}
                        </button>
                      </div>
                    </div>

                    <div className="bg-black/40 p-4 rounded-xl border border-white/10 text-xs text-indigo-100 italic leading-relaxed">
                      "{generatedPlan.promoAdScript}"
                    </div>

                    {dubbingSubtitles && dubbingSubtitles.length > 0 && (
                      <div className="p-3 bg-black/60 border border-indigo-500/30 rounded-xl text-[11px] text-indigo-200">
                        <span className="font-bold text-amber-400 block mb-1">📺 Synced Subtitles:</span>
                        {dubbingSubtitles.map((s, idx) => (
                          <p key={idx}>• {s}</p>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-indigo-300/80 pt-1">
                      <span>🎵 Background Music: {bgMusic.toUpperCase()}</span>
                      <span>🎙️ Voice Accent: {spokenLang.toUpperCase()} ({selectedPresenter.voiceGender.toUpperCase()})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SubTab 2: Interactive Promo Reel Video Generator */}
      {activeSubTab === 'promo' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Video className="w-5 h-5 text-indigo-500" />
                {isTa ? 'AI விளம்பர ரீல்ஸ் & வீடியோ ஜெனரேட்டர்' : 'AI Business Promo Reel & Social Media Ad Studio'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {isTa
                  ? 'பின்னணி இசை, உரை அனிமேஷன் மற்றும் AI பிரசன்டருடன் 9:16 ரீல்ஸ் விளம்பரம் உருவாக்கவும்.'
                  : 'Customize background tracks, text overlays, and AI presenter narration for Instagram Reels, YouTube Shorts & TikTok.'}
              </p>
            </div>

            {/* Video Preset Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  🎵 {isTa ? 'பின்னணி இசை (Background Music)' : 'Background Music Track'}
                </label>
                <select
                  value={bgMusic}
                  onChange={(e: any) => setBgMusic(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="corporate">💼 Corporate Success & Professional</option>
                  <option value="tech">🚀 Upbeat Cyberpunk & Tech</option>
                  <option value="upbeat">🔥 High Energy Commercial Reel</option>
                  <option value="none">🔇 No Background Music</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  📐 {isTa ? 'வீடியோ வடிவம் (Aspect Ratio)' : 'Video Aspect Ratio'}
                </label>
                <select className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none">
                  <option value="9:16">📱 Vertical Reel (9:16) - Instagram & Shorts</option>
                  <option value="16:9">🖥️ Landscape (16:9) - YouTube & Web</option>
                  <option value="1:1">🔲 Square (1:1) - Facebook Feed & Post</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  🗣️ {isTa ? 'பேச்சு வேகம் (Speech Speed)' : 'Presenter Voice Speed'}
                </label>
                <select
                  value={speechRate}
                  onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="0.85">0.85x (Slow & Clear)</option>
                  <option value="1.0">1.0x (Normal Pace)</option>
                  <option value="1.15">1.15x (Fast Reel Pace)</option>
                </select>
              </div>
            </div>

            {/* Simulated Live Video Player Viewport */}
            <div className="relative aspect-[9/16] max-w-sm mx-auto bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 flex flex-col justify-between p-6 text-white">
              <div className="flex items-center justify-between z-10">
                <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                  AI Promo Reel
                </span>
                <span className="text-[10px] bg-black/60 px-2 py-0.5 rounded-md text-slate-300">
                  HD 1080p
                </span>
              </div>

              {/* Presenter Avatar overlay */}
              <div className="my-auto text-center z-10 space-y-4">
                <div className="relative w-28 h-28 mx-auto rounded-full border-4 border-indigo-500 overflow-hidden shadow-xl">
                  <img
                    src={selectedPresenter.avatarUrl}
                    alt={selectedPresenter.name}
                    className="w-full h-full object-cover"
                  />
                  {isPlayingVoice && (
                    <div className="absolute inset-0 bg-indigo-600/30 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-white/80 animate-ping"></div>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-white">
                    {selectedPresenter.name}
                  </h3>
                  <p className="text-xs text-indigo-300">
                    {generatedPlan?.businessName || 'Business Brand Promo'}
                  </p>
                </div>

                <div className="bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/20 text-xs text-slate-100 text-left line-clamp-3">
                  "{generatedPlan?.promoAdScript || (isTa ? 'உங்கள் வணிகத்திற்கான விளம்பர உரையை உருவாக்கவும்.' : 'Generate your business ad script.')}"
                </div>
              </div>

              {/* Control Buttons */}
              <div className="z-10 pt-2 flex items-center justify-between">
                <button
                  onClick={() => generatedPlan && speakScript(generatedPlan.promoAdScript)}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                  {isPlayingVoice ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  {isPlayingVoice ? (isTa ? 'வீடியோ நிறுத்தப்பட்டது' : 'Pause Reel') : (isTa ? 'ரீல்ஸ் வீடியோ இயக்கு' : 'Play Promo Reel')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SubTab 3: Specialized Business Mentorship & Learning Modules */}
      {activeSubTab === 'learning' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              {isTa ? 'வணிக கற்றல் & AI வழிகாட்டி தொகுதிகள் (Specialized Business Modules)' : 'Specialized Business Learning & AI Mentorship'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isTa
                ? 'ஸ்டார்ட்அப், பள்ளி நிர்வாகம், சில்லறை வியாபாரம் மற்றும் டிஜிட்டல் மார்க்கெட்டிங் பாடத்தொகுதிகள்.'
                : 'Actionable courses & AI mentorship for Start-ups, School Administration, Retail/Shop Management, Digital Marketing & Sales.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEARNING_MODULES.map((mod) => {
              const IconComp = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {isTa ? mod.titleTa : mod.titleEn}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isTa ? mod.descTa : mod.descEn}
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
                    <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      {isTa ? 'முக்கிய பாடங்கள் & உத்திகள்:' : 'Core Masterclass Lessons:'}
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {(isTa ? mod.keyLessonsTa : mod.keyLessonsEn).map((lesson, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedCategory(mod.id);
                      setActiveSubTab('generator');
                      const topic = isTa ? mod.titleTa : mod.titleEn;
                      setBusinessNameInput(topic);
                      handleGeneratePlan(topic);
                    }}
                    className="w-full py-2.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold text-xs rounded-xl border border-indigo-200 dark:border-indigo-800 flex items-center justify-center gap-2 transition-all"
                  >
                    <Zap className="w-4 h-4" />
                    {isTa ? 'இந்த தலைப்பில் பிசினஸ் பிளான் உருவாக்கு' : 'Generate Strategy for this Sector'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={shareContent.title}
        text={shareContent.text}
        url={shareContent.url}
        lang={lang}
      />

      {/* Voice Cloning Modal */}
      <VoiceCloningModal
        isOpen={isVoiceCloningOpen}
        onClose={() => setIsVoiceCloningOpen(false)}
        onVoiceCreated={(v) => {
          setClonedVoices(prev => [...prev, v]);
        }}
        lang={lang}
      />
    </div>
  );
};
