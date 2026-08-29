import React, { useState } from 'react';
import { AppLanguage, EbookDocument, EbookChapter } from '../types';
import {
  BookOpen,
  Sparkles,
  Printer,
  Download,
  ChevronLeft,
  ChevronRight,
  FileText,
  Bookmark,
  Layers,
  Image as ImageIcon,
  CheckCircle2,
  Share2
} from 'lucide-react';

interface EbookTabProps {
  lang: AppLanguage;
}

export const EbookTab: React.FC<EbookTabProps> = ({ lang }) => {
  const isTa = lang === 'ta';

  // State for E-Book Creator Config
  const [bookTitle, setBookTitle] = useState(
    isTa ? 'தமிழ்நாடு வரலாறு & நவீன செயற்கை நுண்ணறிவு' : 'Tamil Nadu History & Modern AI Innovation Guide'
  );
  const [subtitle, setSubtitle] = useState(
    isTa ? 'பள்ளிகள் மற்றும் கல்லூரி மாணவர்களுக்கான முழுமையான வழிகாட்டி' : 'A Comprehensive Multi-Chapter Module for Students & Leaders'
  );
  const [authorName, setAuthorName] = useState(isTa ? 'முனைவர் க. பாரதி' : 'Dr. K. Bharathi');
  const [category, setCategory] = useState<'educational' | 'business' | 'literature' | 'tech'>('educational');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(0); // 0 = Cover, 1 = TOC, 2 = Chapter 1, etc.

  // Current Generated E-Book Document
  const [ebookDoc, setEbookDoc] = useState<EbookDocument>({
    id: 'EBK-2026-99',
    title: isTa ? 'தமிழ்நாடு வரலாறு & நவீன செயற்கை நுண்ணறிவு' : 'Tamil Nadu History & Modern AI Innovation Guide',
    subtitle: isTa ? 'பள்ளிகள் மற்றும் கல்லூரி மாணவர்களுக்கான முழுமையான வழிகாட்டி' : 'A Comprehensive Multi-Chapter Module for Students & Leaders',
    author: isTa ? 'முனைவர் க. பாரதி' : 'Dr. K. Bharathi',
    category: 'educational',
    totalPages: 4,
    coverImageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop',
    createdAt: new Date().toLocaleDateString(isTa ? 'ta-IN' : 'en-US'),
    chapters: [
      {
        chapterNumber: 1,
        title: isTa ? 'அத்தியாயம் 1: தமிழ்நாட்டின் தொன்மை வரலாறு' : 'Chapter 1: The Ancient Heritage of Tamil Nadu',
        subtitle: isTa ? 'சங்க காலம் முதல் நவீன மறுமலர்ச்சி வரை' : 'From the Sangam Era to Modern Cultural Renaissance',
        content: isTa
          ? 'தமிழ்நாடு உலகின் பழமையான நாகரிகங்களில் ஒன்றாகும். கீழடி அகழ்வாராய்ச்சி சான்றுகள் தமிழ் மொழி மற்றும் நகர்ப்புற நாகரிகத்தின் தொன்மையை உலகிற்குப் பறைசாற்றுகின்றன. சங்க இலக்கியங்கள், சோழர் - பாண்டியர் கட்டிடக்கலை மற்றும் தஞ்சை பெரிய கோவில் நமது கலை மற்றும் பொறியியல் திறமைக்கு சிறந்த சான்றுகளாகும்.'
          : 'Tamil Nadu represents one of the world’s oldest continuously surviving urban civilizations. Keezhadi excavations confirm advanced urban settlements back to the Sangam era. From Thiruvalluvar’s timeless ethical verses to Chola naval expeditions and the Brihadeeswarar Temple architecture, the region is a powerhouse of art, trade, and engineering.',
        keyTakeaways: [
          isTa ? 'கீழடி தொல்லியல் கண்டுபிடிப்புகள் (3,000 ஆண்டுகள் தொன்மை)' : 'Keezhadi Archaeological Evidence (3,000+ years old)',
          isTa ? 'திருக்குறள் & உலகளாவிய வாழ்வியல் நீதிகள்' : 'Thiruvalluvar & Universal Human Ethics',
          isTa ? 'சோழர்களின் கடற்படை & கப்பல் கட்டும் தொழில்' : 'Chola Empire Maritime Engineering & Architecture'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop'
      },
      {
        chapterNumber: 2,
        title: isTa ? 'அத்தியாயம் 2: நவீன AI தொழில்நுட்பம் & தமிழ் மொழி' : 'Chapter 2: Modern AI & Tamil Language Processing',
        subtitle: isTa ? 'Gemini AI மற்றும் தமிழ் இயற்கை மொழி செயலாக்கம்' : 'Gemini AI & Tamil Natural Language Processing (NLP)',
        content: isTa
          ? 'இன்றைய டிஜிட்டல் யுகத்தில், செயற்கை நுண்ணறிவு (AI) தமிழ் மொழியின் பயன்பாட்டை உலகளவில் விரிவுபடுத்தியுள்ளது. Gemini AI போன்ற சக்திவாய்ந்த மொழியியல் மாதிரிகள் தமிழ் குரல் உள்ளீடு, தானியங்கி மொழிபெயர்ப்பு மற்றும் கவிதை ஆக்கங்களில் புரட்சி ஏற்படுத்தி வருகின்றன.'
          : 'Artificial Intelligence has opened unprecedented avenues for Tamil language access globally. Neural machine translation, speech-to-text, and Gemini LLMs enable students, teachers, and researchers to process complex academic papers, write code, and synthesize speech in Tamil effortlessly.',
        keyTakeaways: [
          isTa ? 'Gemini AI தமிழ் குரல் அங்கீகாரம் (Speech to Text)' : 'Gemini AI Tamil Voice Recognition & Speech Synthesis',
          isTa ? 'தமிழ் OCR மற்றும் கையெழுத்து அடையாளங் காணுதல்' : 'High Precision Tamil OCR & Document Analysis',
          isTa ? 'பள்ளிகளுக்கான AI கற்றல் பாடத்திட்டங்கள்' : 'AI-Assisted Educational Curriculum Tools'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop'
      },
      {
        chapterNumber: 3,
        title: isTa ? 'அத்தியாயம் 3: எதிர்கால டிஜிட்டல் தமிழ்நாட்டின் வாய்ப்புகள்' : 'Chapter 3: Future Digital Tamil Nadu Roadmap',
        subtitle: isTa ? 'மாணவர்களுக்கான திறன் மேம்பாடு & வேலைவாய்ப்புகள்' : 'Skilling, Innovation & Career Opportunities for Youth',
        content: isTa
          ? 'தமிழ்நாடு அரசு மற்றும் AI ஸ்டுடியோஸ் மூலம் ஆயிரக்கணக்கான இளைஞர்கள் குறியீட்டு முறை, ரோபாட்டிக்ஸ் மற்றும் தரவு அறிவியலை கற்று வருகின்றனர். கிராமப்புற மாணவர்கள் வரை AI தொழில்நுட்பம் சென்று சேர்வது நமது பொருளாதாரத்தை புதிய உயரத்திற்கு எடுத்துச் செல்லும்.'
          : 'Through state skilling initiatives and accessible AI tools, thousands of Tamil Nadu youth are mastering full-stack web development, data science, and robotics. Democratizing AI tools to rural classrooms builds an unmatched talent pipeline for future global innovation.',
        keyTakeaways: [
          isTa ? 'கிராமப்புற மாணவர்களுக்கான இலவச AI வகுப்புகள்' : 'Democratized AI Coding Workshops for Rural Schools',
          isTa ? 'தமிழ்நாட்டில் AI தொழில்முனைவோர் உருவாக்கம்' : 'Startup Incubation & Tech Entrepreneurship in TN',
          isTa ? 'உலகளாவிய வேலைவாய்ப்புகள் & உலகத்தரம்' : 'Global Software Engineering Careers'
        ],
        imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop'
      }
    ]
  });

  // Handle AI E-Book Generation
  const handleGenerateEbook = async () => {
    setIsGenerating(true);
    setTimeout(() => {
      setEbookDoc({
        id: `EBK-${Date.now()}`,
        title: bookTitle,
        subtitle: subtitle,
        author: authorName,
        category: category,
        totalPages: 4,
        coverImageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop',
        createdAt: new Date().toLocaleDateString(isTa ? 'ta-IN' : 'en-US'),
        chapters: [
          {
            chapterNumber: 1,
            title: isTa ? 'அத்தியாயம் 1: அறிமுகம் & அடிப்படை கோட்பாடுகள்' : 'Chapter 1: Fundamentals & Conceptual Core',
            subtitle: isTa ? 'பாடத்தின் முக்கிய அம்சங்கள்' : 'Key Principles & Framework',
            content: isTa
              ? `${bookTitle} பற்றிய விரிவான அறிமுகம் இங்கே தரப்பட்டுள்ளது. இந்த அத்தியாயத்தில் அடிப்படை அறிவியல் மற்றும் தொழில்நுட்ப கருத்துக்கள் விவரிக்கப்பட்டுள்ளன.`
              : `Comprehensive overview of ${bookTitle}. This chapter outlines foundational principles, methodology, and industry standards.`,
            keyTakeaways: [
              isTa ? 'அடிப்படைக் கருத்துக்கள் புரிதல்' : 'Core Conceptual Foundations',
              isTa ? 'முக்கிய சூத்திரங்கள் & வழிகாட்டுதல்கள்' : 'Primary Guidelines & Frameworks',
              isTa ? 'நடைமுறைப் பயன்பாடுகள்' : 'Practical Industry Applications'
            ],
            imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop'
          },
          {
            chapterNumber: 2,
            title: isTa ? 'அத்தியாயம் 2: செயல்முறை விளக்கங்கள்' : 'Chapter 2: Step-by-Step Execution',
            subtitle: isTa ? 'உதாரணங்கள் மற்றும் நடைமுறை பயிற்சிகள்' : 'Practical Examples & Exercises',
            content: isTa
              ? 'இரண்டாம் அத்தியாயத்தில் பல்வேறு நடைமுறை விளக்கங்கள் மற்றும் வரைபடங்கள் கொடுக்கப்பட்டுள்ளன. இதன் மூலம் மாணவர்கள் எளிதாக புரிந்து கொள்ளலாம்.'
              : 'Chapter 2 delves into step-by-step case studies, code examples, and structured analytical models for immediate application.',
            keyTakeaways: [
              isTa ? 'படிப்படியாக கற்கும் முறை' : 'Systematic Step-by-Step Learning',
              isTa ? 'நிஜ உலக உதாரணங்கள்' : 'Real-World Case Studies',
              isTa ? 'சுய மதிப்பீட்டு வினாக்கள்' : 'Self-Assessment Exercises'
            ],
            imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop'
          },
          {
            chapterNumber: 3,
            title: isTa ? 'அத்தியாயம் 3: முடிவுரையும் எதிர்காலப் பார்வையும்' : 'Chapter 3: Conclusion & Future Outlook',
            subtitle: isTa ? 'அடுத்த கட்ட நடவடிக்கைகள்' : 'Strategic Action Plan',
            content: isTa
              ? 'இந்த கையேட்டின் இறுதி பகுதியில் எதிர்கால வளர்ச்சி வாய்ப்புகள் மற்றும் பயனுள்ள ஆதாரங்கள் தொகுத்து வழங்கப்பட்டுள்ளன.'
              : 'Final strategic recommendations, resource library, and career pathways for continued mastery in this domain.',
            keyTakeaways: [
              isTa ? 'எதிர்கால தொழில்நுட்ப வளர்ச்சி' : 'Emerging Future Trends',
              isTa ? 'பரிந்துரைக்கப்படும் புத்தகங்கள்' : 'Recommended Reading & Certification',
              isTa ? 'தொழில்நுட்ப சமூகப் பிணைப்பு' : 'Community & Alumni Network'
            ],
            imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop'
          }
        ]
      });
      setIsGenerating(false);
      setCurrentPage(0);
    }, 1500);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-slate-950 border border-amber-900/50 text-white shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-inner">
              <BookOpen className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                  {isTa ? '📚 Multi-Page E-Book & PDF Creator' : '📚 Multi-Page E-Book & PDF Creator'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold uppercase">
                  PDF Export Ready
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isTa
                  ? 'பல பக்கங்களைக் கொண்ட கல்வி கையேடுகள் மற்றும் தொழில்முறை பிராஷர்களை தமிழ் & ஆங்கிலத்தில் உருவாக்கவும்.'
                  : 'Generate complete multi-page educational modules & business brochures with chapters, tables, and PDF print.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintPdf}
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{isTa ? 'PDF ஆகப் பதிவிறக்கு (Export PDF)' : 'Export Full E-Book PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left E-Book Generator Controls */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isTa ? 'மின்புத்தக கட்டமைப்பு அமைப்பு' : 'E-Book Generator Setup'}
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'புத்தகத்தின் தலைப்பு (Book Title):' : 'Book Title:'}
              </label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'துணைத் தலைப்பு (Subtitle):' : 'Subtitle:'}
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'ஆசிரியர் பெயர் (Author / Organization):' : 'Author / Organization:'}
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'பிரிவு (Category):' : 'Category:'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none"
              >
                <option value="educational">🎓 Educational Study Module</option>
                <option value="business">💼 Business Product Brochure</option>
                <option value="literature">🏛️ Tamil Literature & History</option>
                <option value="tech">💻 Technology & AI Guidebook</option>
              </select>
            </div>

            <button
              onClick={handleGenerateEbook}
              disabled={isGenerating}
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>
                {isGenerating
                  ? (isTa ? 'மின்புத்தகம் உருவாகிறது...' : 'Generating E-Book Chapters...')
                  : (isTa ? 'புதிய மின்புத்தகம் உருவாக்கு' : 'Generate Multi-Page E-Book')}
              </span>
            </button>
          </div>

          {/* Page Index Bar */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase">{isTa ? 'பக்கங்களின் பட்டியல்:' : 'E-Book Pages Navigator:'}</span>
            <div className="space-y-1">
              <button
                onClick={() => setCurrentPage(0)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                  currentPage === 0
                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>📘 {isTa ? 'அட்டைப் பக்கம் (Cover Page)' : 'Cover Page'}</span>
                <span className="text-[10px]">Page 1</span>
              </button>

              {ebookDoc.chapters.map((ch, idx) => (
                <button
                  key={ch.chapterNumber}
                  onClick={() => setCurrentPage(idx + 1)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                    currentPage === idx + 1
                      ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">Chapter {ch.chapterNumber}: {ch.title}</span>
                  <span className="text-[10px] shrink-0 ml-1">Page {idx + 2}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right E-Book Live Page Viewer */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
              <Layers className="w-4 h-4 text-amber-500" />
              <span>
                {currentPage === 0
                  ? 'Cover Page'
                  : `Page ${currentPage + 1} of ${ebookDoc.chapters.length + 1}`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 0}
                onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                disabled={currentPage === ebookDoc.chapters.length}
                onClick={() => setCurrentPage((prev) => Math.min(ebookDoc.chapters.length, prev + 1))}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* PAGE DISPLAY CONTAINER (PRINTABLE) */}
          <div className="min-h-[520px] p-8 md:p-12 rounded-3xl bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-slate-800 shadow-2xl space-y-6 text-slate-900 dark:text-slate-100 relative print:m-0 print:border-none print:shadow-none">
            {/* COVER PAGE (Page 0) */}
            {currentPage === 0 && (
              <div className="flex flex-col items-center justify-between min-h-[460px] text-center space-y-8">
                <div className="w-full h-48 rounded-2xl overflow-hidden shadow-lg relative border border-slate-200 dark:border-slate-800">
                  <img
                    src={ebookDoc.coverImageUrl}
                    alt="Book Cover"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-amber-500/80 text-slate-950 font-black text-[10px] uppercase">
                    SPECIAL EDUCATIONAL EDITION
                  </span>
                </div>

                <div className="space-y-3 max-w-xl">
                  <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-amber-400">
                    {ebookDoc.title}
                  </h1>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                    {ebookDoc.subtitle}
                  </p>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 w-full pt-4 flex items-center justify-between text-xs text-slate-500">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">Author:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{ebookDoc.author}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">Published:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{ebookDoc.createdAt}</span>
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER PAGES (Page 1, 2, 3...) */}
            {currentPage > 0 && (
              <div className="space-y-6">
                {/* Chapter Header */}
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold uppercase">
                    Chapter {ebookDoc.chapters[currentPage - 1].chapterNumber}
                  </span>
                  <h2 className="text-xl font-black text-slate-900 dark:text-slate-100 mt-2">
                    {ebookDoc.chapters[currentPage - 1].title}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {ebookDoc.chapters[currentPage - 1].subtitle}
                  </p>
                </div>

                {/* Image Illustration */}
                {ebookDoc.chapters[currentPage - 1].imageUrl && (
                  <div className="h-44 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
                    <img
                      src={ebookDoc.chapters[currentPage - 1].imageUrl}
                      alt="Chapter Art"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Chapter Content Body */}
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed text-justify">
                  {ebookDoc.chapters[currentPage - 1].content}
                </p>

                {/* Key Takeaways Box */}
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 space-y-2">
                  <span className="text-[10px] font-black text-amber-800 dark:text-amber-300 uppercase tracking-wider block">
                    📌 KEY LEARNING TAKEAWAYS:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                    {ebookDoc.chapters[currentPage - 1].keyTakeaways.map((takeaway, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Page Number */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>{ebookDoc.title}</span>
                  <span>Page {currentPage + 1} of {ebookDoc.chapters.length + 1}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
