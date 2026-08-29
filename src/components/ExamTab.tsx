import React, { useState, useEffect, useRef } from 'react';
import { AppLanguage, AvatarTeacher, ExamLesson, QuizQuestion, ClonedVoice } from '../types';
import { translations } from '../translations';
import { QuizSection } from './QuizSection';
import { HomeworkOcrSection } from './HomeworkOcrSection';
import { VoiceCloningModal } from './VoiceCloningModal';
import { ShareModal } from './ShareModal';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  UserCheck,
  Play,
  Pause,
  Volume2,
  VolumeX,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Video,
  Download,
  Languages,
  RefreshCw,
  Award,
  Layers,
  FileText,
  Lightbulb,
  Check,
  Zap,
  Book,
  Brain,
  Share2,
  FileSearch,
  Mic
} from 'lucide-react';

interface ExamTabProps {
  lang: AppLanguage;
}

// Preset Teachers (Male & Female AI Avatars)
const AVATAR_TEACHERS: AvatarTeacher[] = [
  {
    id: 'raman',
    name: 'Prof. Raman',
    gender: 'male',
    titleTa: 'பேராசிரியர் ராமன் (ஆண் ஆசிரியர்)',
    titleEn: 'Prof. Raman (Male Teacher)',
    specialtyTa: 'TNPSC & பொது தமிழ் / வரலாறு நிபுணர்',
    specialtyEn: 'TNPSC & Tamil / History Specialist',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'male'
  },
  {
    id: 'anitha',
    name: 'Dr. Anitha',
    gender: 'female',
    titleTa: 'டாக்டர் அனிதா (பெண் ஆசிரியர்)',
    titleEn: 'Dr. Anitha (Female Teacher)',
    specialtyTa: 'NEET தாவரவியல் / விலங்கியல் பேராசிரியை',
    specialtyEn: 'NEET Biology & Medical Entrance Expert',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'female'
  },
  {
    id: 'karthi',
    name: 'Dr. Karthi',
    gender: 'male',
    titleTa: 'டாக்டர் கார்த்தி (ஆண் ஆசிரியர்)',
    titleEn: 'Dr. Karthi (Male Teacher)',
    specialtyTa: 'JEE கணிதம் & இயற்பியல் பேராசிரியர்',
    specialtyEn: 'JEE Math & Physics Senior Master',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'male'
  },
  {
    id: 'priya',
    name: 'Prof. Priya',
    gender: 'female',
    titleTa: 'பேராசிரியர் பிரியா (பெண் ஆசிரியர்)',
    titleEn: 'Prof. Priya (Female Teacher)',
    specialtyTa: 'UPSC, வங்கியியல் & ஆங்கில இலக்கணம்',
    specialtyEn: 'UPSC, Banking & English Mastery',
    avatarUrl: 'https://images.unsplash.com/photo-1580894732413-a75151b14078?auto=format&fit=crop&w=600&q=80',
    voiceGender: 'female'
  }
];

// Exam Categories
const EXAM_CATEGORIES = [
  { id: 'TNPSC Group 4', labelTa: 'TNPSC குரூப் 4 & VAO', labelEn: 'TNPSC Group 4 & VAO', group: 'competitive' },
  { id: 'TNPSC Group 2', labelTa: 'TNPSC குரூப் 2/2A', labelEn: 'TNPSC Group 2/2A', group: 'competitive' },
  { id: 'NEET Biology', labelTa: 'NEET மருத்துவ நுழைவுத் தேர்வு', labelEn: 'NEET Medical Exam', group: 'competitive' },
  { id: 'JEE Mathematics', labelTa: 'JEE இன்ஜினியரிங் கணிதம்', labelEn: 'JEE Main & Advanced Math', group: 'competitive' },
  { id: 'UPSC General Studies', labelTa: 'UPSC சிவில் சர்வீசஸ்', labelEn: 'UPSC IAS / IPS Exam', group: 'competitive' },
  { id: 'Banking Reasoning', labelTa: 'வங்கித் தேர்வுகள் (IBPS/SBI)', labelEn: 'Banking Exams (IBPS/SBI)', group: 'competitive' },
  { id: 'Class 10 Science', labelTa: 'பத்தாம் வகுப்பு அறிவியல் (Class 10)', labelEn: 'Class 10 Science & Math', group: 'school' },
  { id: 'Class 12 Physics', labelTa: '12-ஆம் வகுப்பு இயற்பியல் & வேதியியல்', labelEn: 'Class 12 Physics & Chemistry', group: 'school' },
  { id: 'Class 6-9 Social', labelTa: '6-9 வகுப்பு சமூக அறிவியல்', labelEn: 'Classes 6-9 Social Studies', group: 'school' }
];

// Sample Quick Topics
const SAMPLE_TOPICS = [
  { labelTa: 'TNPSC திருக்குறள் முக்கிய அதிகாரங்கள்', labelEn: 'TNPSC Thirukkural High Yield', topic: 'TNPSC திருக்குறள் முக்கிய அதிகாரங்கள் மற்றும் வினா விடைகள்', exam: 'TNPSC Group 4' },
  { labelTa: 'NEET செல் பகுப்பு (Cell Division)', labelEn: 'NEET Mitosis & Meiosis', topic: 'Cell Division Mitosis and Meiosis step by step', exam: 'NEET Biology' },
  { labelTa: 'JEE வகைக்கெழு மற்றும் தொகையீட்டு குறுக்கு வழிகள்', labelEn: 'JEE Integration Calculus Tricks', topic: 'Calculus Integration and Differentiation Shortcuts', exam: 'JEE Mathematics' },
  { labelTa: 'வங்கித் தேர்வு தனிவட்டி & கூட்டுவட்டி', labelEn: 'Banking Simple & Compound Interest', topic: 'Simple Interest and Compound Interest Short Tricks', exam: 'Banking Reasoning' },
  { labelTa: 'வகுப்பு 10 ஒளிவிலகல் & லென்ஸ்கள்', labelEn: 'Class 10 Light Refraction Laws', topic: 'Light Refraction and Spherical Lens Formulas', exam: 'Class 10 Science' }
];

export const ExamTab: React.FC<ExamTabProps> = ({ lang }) => {
  const t = translations[lang];

  // Language & Teacher State
  const [learningLang, setLearningLang] = useState<AppLanguage>(lang);
  const [selectedTeacher, setSelectedTeacher] = useState<AvatarTeacher>(AVATAR_TEACHERS[0]);
  const [selectedExam, setSelectedExam] = useState<string>('TNPSC Group 4');
  const [topicInput, setTopicInput] = useState<string>('');

  // Lesson State
  const [isLoadingLesson, setIsLoadingLesson] = useState<boolean>(false);
  const [lesson, setLesson] = useState<ExamLesson | null>(null);

  // Active View Tab inside Exam Studio
  const [activeStudioTab, setActiveStudioTab] = useState<'explanation' | 'quiz' | 'homework_ocr' | 'avatar_video'>('explanation');

  // Modals & Cloned Voice State
  const [isVoiceCloningOpen, setIsVoiceCloningOpen] = useState<boolean>(false);
  const [isShareOpen, setIsShareOpen] = useState<boolean>(false);
  const [shareContent, setShareContent] = useState<{ title: string; text: string; url?: string }>({ title: '', text: '' });
  const [clonedVoices, setClonedVoices] = useState<ClonedVoice[]>([]);
  const [selectedClonedVoice, setSelectedClonedVoice] = useState<ClonedVoice | null>(null);

  // Quiz State
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: number }>({});
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);

  // Avatar Speech & Video Player State
  const [isAvatarSpeaking, setIsAvatarSpeaking] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [spokenLang, setSpokenLang] = useState<'ta' | 'en' | 'hi'>('ta');
  const [avatarTone, setAvatarTone] = useState<'educational' | 'friendly' | 'professional' | 'energetic'>('educational');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');
  const [showBlackboard, setShowBlackboard] = useState<boolean>(true);

  // Auto-Translation & Dubbing State
  const [isTranslatingScript, setIsTranslatingScript] = useState<boolean>(false);
  const [dubbingSubtitles, setDubbingSubtitles] = useState<string[]>([]);

  // Custom Video Generator Input State
  const [customVideoScript, setCustomVideoScript] = useState<string>('');
  const [isGeneratingAvatarVideo, setIsGeneratingAvatarVideo] = useState<boolean>(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  // Synchronize system language switch
  useEffect(() => {
    setLearningLang(lang);
    setSpokenLang(lang === 'ta' ? 'ta' : 'en');
  }, [lang]);

  // Handle Speech Narration for Avatar (Tamil, English, Hindi)
  const speakAvatarText = (text: string, overrideLang?: 'ta' | 'en' | 'hi') => {
    if (!('speechSynthesis' in window)) {
      alert("Browser speech synthesis not supported.");
      return;
    }

    window.speechSynthesis.cancel();

    if (isAvatarSpeaking) {
      setIsAvatarSpeaking(false);
      return;
    }

    const targetLang = overrideLang || spokenLang;
    const utterance = new SpeechSynthesisUtterance(text);
    
    if (targetLang === 'ta') {
      utterance.lang = 'ta-IN';
    } else if (targetLang === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-US';
    }

    utterance.rate = speechRate;
    utterance.pitch = selectedTeacher.voiceGender === 'female' ? 1.25 : 0.92;

    // Search for matched native voice if available
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find(v => {
      if (targetLang === 'ta') return v.lang.includes('ta');
      if (targetLang === 'hi') return v.lang.includes('hi');
      return selectedTeacher.gender === 'female'
        ? v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira')
        : v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david');
    });

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => setIsAvatarSpeaking(true);
    utterance.onend = () => setIsAvatarSpeaking(false);
    utterance.onerror = () => setIsAvatarSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Auto-translate script into Tamil, English, or Hindi
  const handleAutoTranslateScript = async (targetLang: 'ta' | 'en' | 'hi') => {
    if (!customVideoScript.trim() || isTranslatingScript) return;
    setIsTranslatingScript(true);
    setSpokenLang(targetLang);

    try {
      const res = await fetch('/api/translate-and-dub', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scriptText: customVideoScript,
          targetLang: targetLang,
          tone: avatarTone,
          presenterName: selectedTeacher.name
        })
      });

      const data = await res.json();
      if (data.translatedScript) {
        setCustomVideoScript(data.translatedScript);
        if (data.subtitles) setDubbingSubtitles(data.subtitles);
        speakAvatarText(data.translatedScript, targetLang);
      }
    } catch (err) {
      console.error("Auto-translate error:", err);
    } finally {
      setIsTranslatingScript(false);
    }
  };

  // Generate Exam Lesson API Call
  const handleGenerateLesson = async () => {
    if (!topicInput.trim() || isLoadingLesson) return;

    setIsLoadingLesson(true);
    setUserAnswers({});
    setShowQuizResults(false);
    setGeneratedVideoUrl(null);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsAvatarSpeaking(false);

    try {
      const res = await fetch('/api/generate-exam-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicInput,
          examCategory: selectedExam,
          teacherName: selectedTeacher.name,
          language: learningLang
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate lesson');

      setLesson(data);
      setCustomVideoScript(data.avatarScript || '');
      setActiveStudioTab('explanation');
    } catch (err: any) {
      console.error(err);
      alert(`⚠️ Lesson generation failed: ${err.message}`);
    } finally {
      setIsLoadingLesson(false);
    }
  };

  // Handle Quiz Option Selection
  const handleSelectQuizOption = (questionId: number, optionIdx: number) => {
    if (showQuizResults) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  // Calculate Quiz Score
  const calculateQuizScore = () => {
    if (!lesson) return 0;
    let correct = 0;
    lesson.quiz.forEach(q => {
      if (userAnswers[q.id] === q.correctIndex) correct++;
    });
    return correct;
  };

  // Generate Custom AI Avatar Speech Video
  const handleGenerateCustomAvatarVideo = async () => {
    if (!customVideoScript.trim() || isGeneratingAvatarVideo) return;

    setIsGeneratingAvatarVideo(true);
    try {
      // Simulate rendering avatar video with Pollinations / sample video stream
      await new Promise(resolve => setTimeout(resolve, 2500));
      setGeneratedVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4');
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingAvatarVideo(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 border border-blue-500/30 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
          <GraduationCap className="w-64 h-64 text-blue-300" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/20 rounded-xl border border-blue-400/30">
                <GraduationCap className="w-7 h-7 text-blue-300" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold tracking-wide">
                {learningLang === 'ta' ? '🎓 AI தேர்வுப் பயிற்சி & டிஜிட்டல் AI ஆசிரியர்கள்' : '🎓 AI Exam Learning & Interactive Avatars'}
              </h2>
            </div>
            <p className="text-xs md:text-sm text-blue-100/90 max-w-2xl leading-relaxed">
              {learningLang === 'ta'
                ? 'ஆண் & பெண் AI ஆசிரியர்களின் குரல் விளக்கத்துடன் பள்ளிப் பாடங்கள் (1-12) மற்றும் போட்டித்தேர்வுகள் (TNPSC, NEET, JEE, UPSC, Banking) கற்பித்தல் studio.'
                : 'Master school subjects & competitive exams with realistic Male & Female AI Avatars, step-by-step solutions, multi-choice quizzes, and speech-synced video generator.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLearningLang(prev => (prev === 'ta' ? 'en' : 'ta'))}
              className="px-3.5 py-2 bg-blue-800/80 hover:bg-blue-700 border border-blue-400/40 rounded-xl text-xs font-semibold text-blue-100 flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
            >
              <Languages className="w-4 h-4 text-amber-300" />
              <span>{learningLang === 'ta' ? 'Language: தமிழ்' : 'Language: English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step 1: Select AI Teacher Avatar (Male & Female) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 gap-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-indigo-500" />
            <span>{learningLang === 'ta' ? '1. AI ஆசிரியர் தேர்வு (Select Male / Female AI Teacher Avatar)' : '1. Choose AI Teacher Avatar (Male & Female)'}</span>
          </h3>

          {/* Gender Filter Buttons */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setGenderFilter('all')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                genderFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {learningLang === 'ta' ? 'அனைத்தும்' : 'All'}
            </button>
            <button
              onClick={() => setGenderFilter('male')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                genderFilter === 'male'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              👨 {learningLang === 'ta' ? 'ஆண் ஆசிரியர்' : 'Male Teachers'}
            </button>
            <button
              onClick={() => setGenderFilter('female')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                genderFilter === 'female'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              👩 {learningLang === 'ta' ? 'பெண் ஆசிரியர்' : 'Female Teachers'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {AVATAR_TEACHERS.filter(t => genderFilter === 'all' || t.gender === genderFilter).map(teacher => {
            const isSelected = selectedTeacher.id === teacher.id;

            return (
              <button
                key={teacher.id}
                onClick={() => setSelectedTeacher(teacher)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 relative overflow-hidden group ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 ring-2 ring-indigo-500/30 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-indigo-300'
                }`}
              >
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-slate-300 dark:border-slate-700">
                  <img
                    src={teacher.avatarUrl}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 ${
                    teacher.gender === 'male' ? 'bg-blue-500' : 'bg-pink-500'
                  }`} />
                </div>

                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                      {teacher.name}
                    </h4>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
                  </div>
                  <p className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                    {learningLang === 'ta' ? teacher.titleTa : teacher.titleEn}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                    {learningLang === 'ta' ? teacher.specialtyTa : teacher.specialtyEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Exam & Topic Generator Form */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-500" />
            <span>{learningLang === 'ta' ? '2. பாடத் தலைப்பு & தேர்வுத் துறை' : '2. Select Exam Category & Topic'}</span>
          </h3>

          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            {learningLang === 'ta' ? 'வினாடி வினா & வீடியோ' : 'Quiz & Video Tutor'}
          </span>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Exam Selector */}
            <div className="md:col-span-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
                {learningLang === 'ta' ? 'தேர்வு / பள்ளி வகுப்பு (Exam / Class)' : 'Exam Category / Class'}
              </label>
              <select
                value={selectedExam}
                onChange={e => setSelectedExam(e.target.value)}
                className="w-full p-3 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                <optgroup label={learningLang === 'ta' ? 'போட்டித் தேர்வுகள் (Competitive Exams)' : 'Competitive Exams'}>
                  {EXAM_CATEGORIES.filter(e => e.group === 'competitive').map(e => (
                    <option key={e.id} value={e.id}>
                      {learningLang === 'ta' ? e.labelTa : e.labelEn}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={learningLang === 'ta' ? 'பள்ளிப் பாடங்கள் (School Classes 1-12)' : 'School Curriculum (Classes 1-12)'}>
                  {EXAM_CATEGORIES.filter(e => e.group === 'school').map(e => (
                    <option key={e.id} value={e.id}>
                      {learningLang === 'ta' ? e.labelTa : e.labelEn}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Topic Input */}
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
                {learningLang === 'ta' ? 'கற்பிக்க வேண்டிய தலைப்பு அல்லது கேள்வி (Lesson Topic / Question)' : 'Lesson Topic or Specific Question'}
              </label>
              <input
                type="text"
                value={topicInput}
                onChange={e => setTopicInput(e.target.value)}
                placeholder={learningLang === 'ta' ? 'எ.கா: "TNPSC திருக்குறள் முக்கிய அதிகாரங்கள்" அல்லது "NEET Cell Division Mitosis"' : 'e.g. "TNPSC Thirukkural high yield questions" or "NEET Mitosis vs Meiosis"'}
                className="w-full p-3 text-xs md:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
              />
            </div>
          </div>

          {/* Quick Preset Topics */}
          <div className="flex flex-wrap gap-2 pt-1">
            {SAMPLE_TOPICS.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setTopicInput(item.topic);
                  setSelectedExam(item.exam);
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-slate-800 hover:border-blue-300 text-[11px] font-medium text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
              >
                ⚡ {learningLang === 'ta' ? item.labelTa : item.labelEn}
              </button>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleGenerateLesson}
              disabled={!topicInput.trim() || isLoadingLesson}
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xs md:text-sm font-bold rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoadingLesson ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{learningLang === 'ta' ? 'AI ஆசிரியர் பாடம் தயாரிக்கிறார்...' : 'AI Avatar Preparing Lesson...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4.5 h-4.5 text-amber-300" />
                  <span>{learningLang === 'ta' ? '🎓 AI பாடம் & வினாடி வினா உருவாக்கு' : '🎓 Generate AI Lesson & Quiz'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Step 3: Interactive Lesson & Avatar Learning Studio */}
      {lesson && (
        <div className="space-y-6">
          {/* Avatar Teacher Live Blackboard Viewport */}
          <div className="p-5 md:p-6 rounded-2xl bg-slate-950 border border-slate-800 text-white shadow-2xl space-y-4">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-sm font-bold text-white">
                  {selectedTeacher.name} - {selectedExam}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-900 text-blue-200 border border-blue-700 uppercase">
                  {lesson.topic}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Speech Speed */}
                <select
                  value={speechRate}
                  onChange={e => setSpeechRate(parseFloat(e.target.value))}
                  className="px-2 py-1 bg-slate-800 text-[11px] font-medium text-slate-200 rounded-lg border border-slate-700 cursor-pointer"
                >
                  <option value={0.8}>0.8x Slow</option>
                  <option value={1.0}>1.0x Normal</option>
                  <option value={1.25}>1.25x Fast</option>
                </select>

                {/* Speech Toggle */}
                <button
                  onClick={() => speakAvatarText(lesson.avatarScript || lesson.explanation)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isAvatarSpeaking
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {isAvatarSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{isAvatarSpeaking ? (learningLang === 'ta' ? 'நிறுத்து' : 'Stop') : (learningLang === 'ta' ? 'குரல் வழிகாட்டுதல்' : 'Avatar Narration')}</span>
                </button>

                {/* Blackboard Toggle */}
                <button
                  onClick={() => setShowBlackboard(prev => !prev)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors ${
                    showBlackboard ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <Book className="w-3.5 h-3.5" />
                  <span>{showBlackboard ? 'Blackboard ON' : 'Blackboard OFF'}</span>
                </button>
              </div>
            </div>

            {/* Blackboard & Avatar Split Screen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {/* Left Column: Interactive Avatar Visual Frame */}
              <div className="md:col-span-1 bg-gradient-to-b from-slate-900 to-slate-950 rounded-xl p-4 border border-slate-800 flex flex-col items-center justify-between space-y-3 relative overflow-hidden">
                <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden border-2 border-indigo-500/50 shadow-lg">
                  <img
                    src={selectedTeacher.avatarUrl}
                    alt={selectedTeacher.name}
                    className={`w-full h-full object-cover transition-transform duration-300 ${isAvatarSpeaking ? 'scale-105' : ''}`}
                    referrerPolicy="no-referrer"
                  />

                  {/* Talking Lip-sync Ripple Indicator */}
                  {isAvatarSpeaking && (
                    <div className="absolute inset-0 bg-indigo-500/10 backdrop-blur-[1px] flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full border-2 border-amber-400 animate-ping opacity-75" />
                      <Sparkles className="w-6 h-6 text-amber-300 animate-spin absolute" />
                    </div>
                  )}

                  <span className="absolute bottom-2 left-2 right-2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-center text-slate-200 border border-white/10">
                    {selectedTeacher.name}
                  </span>
                </div>

                <div className="text-center space-y-1">
                  <p className="text-xs font-bold text-indigo-300">
                    {learningLang === 'ta' ? selectedTeacher.titleTa : selectedTeacher.titleEn}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {learningLang === 'ta' ? selectedTeacher.specialtyTa : selectedTeacher.specialtyEn}
                  </p>
                </div>

                {/* Play Speech Prompt */}
                <button
                  onClick={() => speakAvatarText(lesson.avatarScript || lesson.explanation)}
                  className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{learningLang === 'ta' ? 'ஆசிரியர் குரலில் கேட்க' : 'Listen to AI Teacher'}</span>
                </button>
              </div>

              {/* Right Column: Digital Blackboard / Chalkboard */}
              <div className="md:col-span-2 bg-emerald-950/40 rounded-xl p-5 border border-emerald-500/30 flex flex-col justify-between space-y-3 relative font-mono">
                <div className="flex items-center justify-between border-b border-emerald-800/60 pb-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>DIGITAL CHALKBOARD - {lesson.examCategory}</span>
                  </div>
                  <span className="text-[10px] text-emerald-300/70">CLASSROOM BOARD</span>
                </div>

                {/* Blackboard Content */}
                <div className="space-y-3 py-2">
                  <h4 className="text-sm md:text-base font-bold text-amber-300 underline decoration-amber-500/40 underline-offset-4">
                    📌 {lesson.topic}
                  </h4>

                  <div className="text-xs text-emerald-100 whitespace-pre-line leading-relaxed font-sans bg-black/40 p-3 rounded-lg border border-emerald-900">
                    {lesson.blackboardSummary || lesson.keyPoints.join('\n• ')}
                  </div>

                  {lesson.avatarScript && (
                    <div className="p-3 bg-indigo-950/80 rounded-lg border border-indigo-500/30 text-xs font-sans text-indigo-200 italic">
                      💬 "{lesson.avatarScript}"
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-emerald-400/80 pt-2 border-t border-emerald-900 font-sans">
                  <span>{learningLang === 'ta' ? 'நேரடி AI வகுப்பறை' : 'Live Interactive AI Classroom'}</span>
                  <span className="text-amber-400 font-semibold">Ready for Quiz</span>
                </div>
              </div>
            </div>
          </div>

          {/* Studio Navigation Tabs (Explanation / Quiz / Homework OCR / Avatar Video Creator) */}
          <div className="p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setActiveStudioTab('explanation')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeStudioTab === 'explanation'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>{learningLang === 'ta' ? '1. பாடம் & விளக்கம்' : '1. Concept & Solution'}</span>
              </button>

              <button
                onClick={() => setActiveStudioTab('quiz')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeStudioTab === 'quiz'
                    ? 'bg-amber-500 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <Brain className="w-4 h-4" />
                <span>{learningLang === 'ta' ? '2. கேமிஃபைடு குவிஸ் & அட்டைகள்' : '2. Gamified Quiz & Flashcards'}</span>
              </button>

              <button
                onClick={() => setActiveStudioTab('homework_ocr')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeStudioTab === 'homework_ocr'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <FileSearch className="w-4 h-4" />
                <span>{learningLang === 'ta' ? '3. கையெழுத்து OCR திருத்துபவர்' : '3. Homework Math OCR'}</span>
              </button>

              <button
                onClick={() => setActiveStudioTab('avatar_video')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeStudioTab === 'avatar_video'
                    ? 'bg-pink-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>{learningLang === 'ta' ? '4. AI வீடியோ & Dubbing' : '4. AI Video & Dubbing'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsVoiceCloningOpen(true)}
                className="px-3.5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>{learningLang === 'ta' ? '🎙️ சொந்த குரல் குளோனிங்' : '🎙️ Voice Cloning'}</span>
              </button>
            </div>
          </div>

          {/* TAB 1: Detailed Concept Explanation & Step-by-step Solution */}
          {activeStudioTab === 'explanation' && (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              {/* Concept Overview */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>{learningLang === 'ta' ? 'பாடக் கருத்து & விளக்கம் (Detailed Explanation)' : 'Concept Explanation'}</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  {lesson.explanation}
                </p>
              </div>

              {/* Key Revision Points */}
              {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <Award className="w-4 h-4 text-indigo-500" />
                    <span>{learningLang === 'ta' ? 'முக்கிய தேர்வுக்குறிப்புகள் (Key Exam Points)' : 'Key High-Yield Exam Points'}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {lesson.keyPoints.map((point, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/50 flex items-start gap-2.5 text-xs text-indigo-950 dark:text-indigo-200 font-medium"
                      >
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step by Step Solution / Shortcut Trick */}
              {lesson.stepByStepSolution && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <Zap className="w-4 h-4 text-emerald-500" />
                    <span>{learningLang === 'ta' ? 'படிப்படியான வழிமுறை & குறுக்கு வழி (Step-by-Step Solution & Tricks)' : 'Step-by-Step Solution & Shortcut Tricks'}</span>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-xs md:text-sm text-emerald-950 dark:text-emerald-200 whitespace-pre-line leading-relaxed font-sans">
                    {lesson.stepByStepSolution}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Gamified AI Quiz & 3D Flashcards */}
          {activeStudioTab === 'quiz' && (
            <QuizSection
              lessonTopic={lesson?.topic || topicInput || 'General Science'}
              lessonContent={lesson?.explanation || ''}
              lang={learningLang}
              onShareQuiz={(title, text) => {
                setShareContent({ title, text });
                setIsShareOpen(true);
              }}
            />
          )}

          {/* TAB 3: Handwritten Homework & Math OCR Checker */}
          {activeStudioTab === 'homework_ocr' && (
            <HomeworkOcrSection
              lang={learningLang}
              onShareResult={(title, text) => {
                setShareContent({ title, text });
                setIsShareOpen(true);
              }}
            />
          )}

          {/* TAB 3: AI Avatar Video Creator Studio */}
          {activeStudioTab === 'avatar_video' && (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-pink-500" />
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {learningLang === 'ta' ? 'AI ஆசிரியர் வீடியோ உருவாக்கம் (Avatar Video Studio)' : 'AI Avatar Video Creator Studio'}
                  </h3>
                </div>

                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300">
                  {selectedTeacher.name} ({selectedTeacher.gender})
                </span>
              </div>

              <div className="space-y-4">
                {/* Voice Controls Bar (Language, Speed, Tone) */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      🗣️ {learningLang === 'ta' ? 'பேச்சு மொழி (Tri-Lingual Speech)' : 'Speaking Language'}
                    </label>
                    <select
                      value={spokenLang}
                      onChange={(e: any) => setSpokenLang(e.target.value)}
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none"
                    >
                      <option value="ta">தமிழ் (Tamil - ta-IN)</option>
                      <option value="en">English (en-US)</option>
                      <option value="hi">हिंदी (Hindi - hi-IN)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      🎭 {learningLang === 'ta' ? 'உணர்ச்சி தொனி (Emotional Tone)' : 'Emotional Tone'}
                    </label>
                    <select
                      value={avatarTone}
                      onChange={(e: any) => setAvatarTone(e.target.value)}
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none"
                    >
                      <option value="educational">🎓 {learningLang === 'ta' ? 'கல்வித் தொனி' : 'Educational'}</option>
                      <option value="friendly">😊 {learningLang === 'ta' ? 'நட்புடன்' : 'Friendly'}</option>
                      <option value="professional">💼 {learningLang === 'ta' ? 'தொழில்முறை' : 'Professional'}</option>
                      <option value="energetic">🔥 {learningLang === 'ta' ? 'சுறுசுறுப்பான' : 'Energetic'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      ⚡ {learningLang === 'ta' ? 'பேச்சு வேகம் (Speed)' : 'Speech Speed'}
                    </label>
                    <select
                      value={speechRate}
                      onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none"
                    >
                      <option value="0.75">0.75x ({learningLang === 'ta' ? 'மெதுவாக' : 'Slow'})</option>
                      <option value="1.0">1.0x ({learningLang === 'ta' ? 'இயல்பான' : 'Normal'})</option>
                      <option value="1.25">1.25x ({learningLang === 'ta' ? 'வேகமான' : 'Fast'})</option>
                      <option value="1.5">1.5x ({learningLang === 'ta' ? 'மிக வேகமாக' : 'Speedy'})</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {learningLang === 'ta' ? 'ஆசிரியர் பேச வேண்டிய உரை (Avatar Narration Script)' : 'Text Script for Avatar Narration'}
                    </label>

                    {/* Script Auto-Translate & Dubbing Action Bar */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mr-1">
                        {learningLang === 'ta' ? 'தானியங்கு மொழிபெயர்ப்பு & குரல் சேர்க்கை (Dubbing):' : 'Auto-Translate & Dub:'}
                      </span>
                      <button
                        onClick={() => handleAutoTranslateScript('ta')}
                        disabled={isTranslatingScript}
                        className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-400/30 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {isTranslatingScript && spokenLang === 'ta' ? <RefreshCw className="w-3 h-3 animate-spin" /> : '🌐 தமிழ்'}
                      </button>
                      <button
                        onClick={() => handleAutoTranslateScript('en')}
                        disabled={isTranslatingScript}
                        className="px-2.5 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-700 dark:text-blue-300 border border-blue-400/30 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {isTranslatingScript && spokenLang === 'en' ? <RefreshCw className="w-3 h-3 animate-spin" /> : '🌐 English'}
                      </button>
                      <button
                        onClick={() => handleAutoTranslateScript('hi')}
                        disabled={isTranslatingScript}
                        className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-700 dark:text-emerald-300 border border-emerald-400/30 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {isTranslatingScript && spokenLang === 'hi' ? <RefreshCw className="w-3 h-3 animate-spin" /> : '🌐 हिंदी'}
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={4}
                    value={customVideoScript}
                    onChange={e => setCustomVideoScript(e.target.value)}
                    placeholder={learningLang === 'ta' ? 'ஆசிரியர் பேச வேண்டிய பாடக் குறிப்புகளை இங்கே தட்டச்சு செய்யவும்...' : 'Enter text script for avatar video generation...'}
                    className="w-full p-3.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-pink-500/30"
                  />
                </div>

                {dubbingSubtitles && dubbingSubtitles.length > 0 && (
                  <div className="p-3 bg-indigo-950/60 border border-indigo-800 rounded-xl space-y-1">
                    <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider block">
                      📺 {learningLang === 'ta' ? 'வீடியோ வரிகள் (Subtitles Sync):' : 'Video Subtitles Sync:'}
                    </span>
                    <div className="text-xs text-indigo-100 italic space-y-1">
                      {dubbingSubtitles.map((sub, sIdx) => (
                        <p key={sIdx}>• "{sub}"</p>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => speakAvatarText(customVideoScript)}
                      className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer text-white shadow-sm transition-all ${
                        isAvatarSpeaking ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'
                      }`}
                    >
                      {isAvatarSpeaking ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>
                        {isAvatarSpeaking
                          ? (learningLang === 'ta' ? 'பேச்சை நிறுத்து' : 'Pause Speech')
                          : (learningLang === 'ta' ? `🔊 ${spokenLang.toUpperCase()} குரலில் பேசு` : `🔊 Speak in ${spokenLang.toUpperCase()}`)}
                      </span>
                    </button>
                  </div>

                  <button
                    onClick={handleGenerateCustomAvatarVideo}
                    disabled={!customVideoScript.trim() || isGeneratingAvatarVideo}
                    className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isGeneratingAvatarVideo ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>{learningLang === 'ta' ? 'வீடியோ உருவாகிறது...' : 'Rendering Avatar Video...'}</span>
                      </>
                    ) : (
                      <>
                        <Video className="w-4 h-4" />
                        <span>{learningLang === 'ta' ? '🎬 AI Avatar வீடியோ உருவாக்கு' : '🎬 Create Avatar Video'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Rendered Video Player Preview */}
                {generatedVideoUrl && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>{learningLang === 'ta' ? 'AI Avatar வீடியோ தயாராக உள்ளது!' : 'Generated AI Avatar Video Ready!'}</span>
                      </span>

                      <a
                        href={generatedVideoUrl}
                        download={`${selectedTeacher.name}_lesson.mp4`}
                        className="px-3 py-1.5 bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                        <span>Download MP4</span>
                      </a>
                    </div>

                    <div className="aspect-video rounded-xl overflow-hidden bg-black border border-slate-800">
                      <video src={generatedVideoUrl} controls className="w-full h-full object-contain" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Voice Cloning Modal */}
      <VoiceCloningModal
        isOpen={isVoiceCloningOpen}
        onClose={() => setIsVoiceCloningOpen(false)}
        onVoiceCreated={(v) => {
          setClonedVoices(prev => [...prev, v]);
          setSelectedClonedVoice(v);
        }}
        lang={learningLang}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={shareContent.title}
        text={shareContent.text}
        url={shareContent.url}
        lang={learningLang}
      />
    </div>
  );
};
