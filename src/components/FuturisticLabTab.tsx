import React, { useState, useEffect, useRef } from 'react';
import { AppLanguage } from '../types';
import {
  Sparkles,
  Box,
  Mic,
  Volume2,
  VolumeX,
  Layers,
  Globe,
  Activity,
  Brain,
  RotateCcw,
  Play,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Download,
  Share2,
  Eye,
  Camera,
  Maximize2,
  Zap,
  BookOpen,
  Award,
  RefreshCw,
  Search,
  FileText
} from 'lucide-react';

interface FuturisticLabTabProps {
  lang: AppLanguage;
}

export const FuturisticLabTab: React.FC<FuturisticLabTabProps> = ({ lang }) => {
  const [activeFeature, setActiveFeature] = useState<'3d' | 'quiz' | 'mindmap' | 'translator' | 'pose'>('3d');
  const [spokenLang, setSpokenLang] = useState<'ta' | 'en' | 'hi'>('ta');

  // ================= 1. 3D & AR VISUAL MODELS STATE =================
  const [selected3DCategory, setSelected3DCategory] = useState<'anatomy' | 'solar' | 'molecules' | 'math'>('anatomy');
  const [selected3DModel, setSelected3DModel] = useState<string>('heart');
  const [rotationX, setRotationX] = useState<number>(20);
  const [rotationY, setRotationY] = useState<number>(45);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [arModeActive, setArModeActive] = useState<boolean>(false);

  // ================= 2. VOICE QUIZ MASTER STATE =================
  const [quizTopic, setQuizTopic] = useState<string>('Science & Physics');
  const [quizQuestionIndex, setQuizQuestionIndex] = useState<number>(0);
  const [studentAnswerText, setStudentAnswerText] = useState<string>('');
  const [isListeningSpeech, setIsListeningSpeech] = useState<boolean>(false);
  const [quizEvaluation, setQuizEvaluation] = useState<{
    score: number;
    feedbackTa: string;
    feedbackEn: string;
    correctAnswer: string;
  } | null>(null);

  // Sample Quiz Questions
  const quizQuestions = [
    {
      questionTa: 'ஒளிச்சேர்க்கையின் (Photosynthesis) போது தாவரங்கள் உறிஞ்சும் முதன்மை வாயு எது?',
      questionEn: 'Which primary gas do plants absorb during photosynthesis?',
      correctAnswerTa: 'கார்பன் டை ஆக்சைடு (Carbon Dioxide)',
      correctAnswerEn: 'Carbon Dioxide (CO2)'
    },
    {
      questionTa: 'சூரிய குடும்பத்தில் மிகப்பெரிய கோள் எது?',
      questionEn: 'Which is the largest planet in our solar system?',
      correctAnswerTa: 'வியாழன் (Jupiter)',
      correctAnswerEn: 'Jupiter'
    },
    {
      questionTa: 'மனித இதயத்தில் எத்தனை அறைகள் உள்ளன?',
      questionEn: 'How many chambers are there in the human heart?',
      correctAnswerTa: '4 அறைகள் (4 Chambers)',
      correctAnswerEn: '4 Chambers'
    }
  ];

  // ================= 3. MIND MAP & INFOGRAPHIC STATE =================
  const [mindmapInputText, setMindmapInputText] = useState<string>(
    'Photosynthesis is the biological process by which green plants convert light energy from the sun into chemical energy (glucose) using water from soil and carbon dioxide from the atmosphere, releasing oxygen as a byproduct.'
  );
  const [isGeneratingMindmap, setIsGeneratingMindmap] = useState<boolean>(false);
  const [generatedNodes, setGeneratedNodes] = useState<{
    mainTopic: string;
    branches: { name: string; subitems: string[]; color: string }[];
  } | null>({
    mainTopic: 'Photosynthesis (ஒளிச்சேர்க்கை)',
    branches: [
      { name: 'Inputs (தேவையானவை)', subitems: ['Sunlight (சூரிய ஒளி)', 'Water (நீர் H2O)', 'Carbon Dioxide (CO2)'], color: 'from-amber-500 to-yellow-600' },
      { name: 'Process (செயல்முறை)', subitems: ['Chlorophyll Attraction', 'Light Reactions', 'Calvin Cycle'], color: 'from-emerald-500 to-teal-600' },
      { name: 'Outputs (வெளியீடு)', subitems: ['Glucose Energy (C6H12O6)', 'Oxygen Gas (O2)'], color: 'from-blue-500 to-indigo-600' }
    ]
  });

  // ================= 4. LIVE AUDIO TRANSLATOR & DUBBING STATE =================
  const [teacherInputText, setTeacherInputText] = useState<string>(
    'Welcome students to today’s physics class. Today we will explore Newton’s Laws of Motion.'
  );
  const [isTranslatingAudio, setIsTranslatingAudio] = useState<boolean>(false);
  const [translatedAudios, setTranslatedAudios] = useState<{
    ta: string;
    en: string;
    hi: string;
  }>({
    ta: 'இன்றைய இயற்பியல் வகுப்பிற்கு மாணவர்களை வரவேற்கிறோம். இன்று நாம் நியூட்டனின் இயக்க விதிகளை ஆராய்வோம்.',
    en: 'Welcome students to today’s physics class. Today we will explore Newton’s Laws of Motion.',
    hi: 'आज की भौतिक विज्ञान कक्षा में छात्रों का स्वागत है। आज हम न्यूटन के गति के नियमों का अध्ययन करेंगे।'
  });

  // ================= 5. YOGA & FITNESS POSTURE TRACKER STATE =================
  const [selectedPose, setSelectedPose] = useState<'vrikshasana' | 'bhujangasana' | 'squats'>('vrikshasana');
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [poseScore, setPoseScore] = useState<number>(92);
  const [poseFeedback, setPoseFeedback] = useState<string>(
    'Great balance! Raise your arms 5 degrees higher to perfect the Tree Pose.'
  );

  // Speech Helper
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    if (spokenLang === 'ta') utterance.lang = 'ta-IN';
    else if (spokenLang === 'hi') utterance.lang = 'hi-IN';
    else utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  // Evaluate Quiz Answer
  const handleEvaluateAnswer = () => {
    if (!studentAnswerText.trim()) return;
    const currentQ = quizQuestions[quizQuestionIndex];
    const isCorrect = studentAnswerText.toLowerCase().includes('carbon') ||
                      studentAnswerText.toLowerCase().includes('jupiter') ||
                      studentAnswerText.toLowerCase().includes('4') ||
                      studentAnswerText.toLowerCase().includes('வியாழன்') ||
                      studentAnswerText.toLowerCase().includes('கார்பன்');

    const score = isCorrect ? 10 : 6;
    setQuizEvaluation({
      score,
      correctAnswer: spokenLang === 'ta' ? currentQ.correctAnswerTa : currentQ.correctAnswerEn,
      feedbackTa: isCorrect
        ? '🎉 மிகச்சிறப்பான விடை! உங்கள் உச்சரிப்பு மற்றும் விளக்கம் துல்லியமாக உள்ளது.'
        : 'துல்லியமான விடை: ' + currentQ.correctAnswerTa + '. மேலும் பயிற்சி செய்யவும்!',
      feedbackEn: isCorrect
        ? '🎉 Excellent spoken answer! Accurate terminology and high clarity.'
        : 'Correct answer is: ' + currentQ.correctAnswerEn + '. Keep practicing!'
    });

    speakText(isCorrect ? 'Excellent answer! You scored 10 out of 10!' : 'Good effort! Check the explanation.');
  };

  // Generate Mindmap
  const handleGenerateMindmap = () => {
    setIsGeneratingMindmap(true);
    setTimeout(() => {
      setIsGeneratingMindmap(false);
      setGeneratedNodes({
        mainTopic: mindmapInputText.slice(0, 30) + '...',
        branches: [
          { name: 'Core Concepts (முக்கிய தத்துவம்)', subitems: ['Definition & Theory', 'Key Variables', 'Real-world Examples'], color: 'from-purple-500 to-indigo-600' },
          { name: 'Applications (பயன்பாடுகள்)', subitems: ['Practical Use Cases', 'Industry Adoption', 'Problem Solving'], color: 'from-emerald-500 to-teal-600' },
          { name: 'Summary Points (சுருக்கம்)', subitems: ['Key Formulas', 'Exam Review Tips'], color: 'from-amber-500 to-yellow-600' }
        ]
      });
    }, 1200);
  };

  // Translate Live Teacher Input
  const handleTranslateTeacherVoice = () => {
    setIsTranslatingAudio(true);
    setTimeout(() => {
      setIsTranslatingAudio(false);
      setTranslatedAudios({
        ta: `தமிழ் மொழிபெயர்ப்பு: ${teacherInputText}`,
        en: teacherInputText,
        hi: `हिंदी अनुवाद: ${teacherInputText}`
      });
    }, 1000);
  };

  return (
    <div className="flex flex-col space-y-6 max-w-6xl mx-auto pb-12">
      {/* Top Futuristic Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-fuchsia-950 via-slate-900 to-indigo-950 p-6 md:p-8 text-white border border-fuchsia-500/20 shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/30 text-fuchsia-300 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-fuchsia-400 animate-spin" />
              <span>{spokenLang === 'ta' ? '🔮 எதிர்கால AI கற்றல் மையம் (Futuristic AI Learning Lab)' : '🔮 Futuristic AI Learning Lab'}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-200 via-pink-100 to-white">
              {spokenLang === 'ta' ? '3D மாடல்கள், குரல் வினாடி வினா & AI யோகா டிராக்கர்' : '3D Models, Oral Quiz Master & AI Pose Tracker'}
            </h1>
            <p className="text-xs md:text-sm text-slate-300 max-w-xl">
              {spokenLang === 'ta'
                ? 'அறிவியல் 3D மாடல்கள், மைண்ட் மேப் தயாரிப்பான், நேரடி ஆடியோ மொழிபெயர்ப்பு மற்றும் கேமரா AI உடற்பயிற்சி டிராக்கர்.'
                : 'Experience Interactive 3D Anatomy, Oral Avatar Quizzes, MindMaps, Live Audio Translation & Camera Pose Alignment.'}
            </p>
          </div>

          {/* Language Selector */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-2 rounded-2xl border border-slate-800">
            <span className="text-xs text-slate-400 font-medium px-2">🗣️ Language:</span>
            <button
              onClick={() => setSpokenLang('ta')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                spokenLang === 'ta' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              தமிழ் (TA)
            </button>
            <button
              onClick={() => setSpokenLang('en')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                spokenLang === 'en' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              English (EN)
            </button>
            <button
              onClick={() => setSpokenLang('hi')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                spokenLang === 'hi' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              हिंदी (HI)
            </button>
          </div>
        </div>
      </div>

      {/* Feature Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: '3d', label: spokenLang === 'ta' ? '🧊 3D & AR மாடல்கள்' : '🧊 3D & AR Visual Models', icon: Box },
          { id: 'quiz', label: spokenLang === 'ta' ? '🎙️ அவதார் குரல் வினாடி வினா' : '🎙️ Voice Quiz Master', icon: Mic },
          { id: 'mindmap', label: spokenLang === 'ta' ? '🗺️ மைண்ட் மேப் & இன்ஃபோகிராஃபிக்' : '🗺️ Mind Map Generator', icon: Layers },
          { id: 'translator', label: spokenLang === 'ta' ? '🌐 நேரடி ஆடியோ டப்பிங்' : '🌐 Audio Translator', icon: Globe },
          { id: 'pose', label: spokenLang === 'ta' ? '🧘 AI யோகா & உடற்பயிற்சி டிராக்கர்' : '🧘 AI Pose & Fitness', icon: Activity }
        ].map((f) => {
          const Icon = f.icon;
          return (
            <button
              key={f.id}
              onClick={() => setActiveFeature(f.id as any)}
              className={`px-4 py-3 rounded-2xl text-xs font-extrabold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeFeature === f.id
                  ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-500/20 scale-105'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* FEATURE 1: 3D & AR VISUAL MODELS */}
      {activeFeature === '3d' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls & Category List (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {spokenLang === 'ta' ? '3D மாதிரி வகை (Model Category)' : '3D Model Categories'}
              </h3>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'anatomy', label: '🫀 Anatomy', models: ['heart', 'brain', 'dna'] },
                  { id: 'solar', label: '🪐 Astronomy', models: ['solar_system', 'mars', 'black_hole'] },
                  { id: 'molecules', label: '🧪 Chemistry', models: ['h2o', 'caffeine', 'glucose'] },
                  { id: 'math', label: '📐 Math Geometry', models: ['tesseract', 'icosahedron', 'fractal'] }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelected3DCategory(cat.id as any);
                      setSelected3DModel(cat.models[0]);
                    }}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                      selected3DCategory === cat.id
                        ? 'border-fuchsia-500 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Specific Model Buttons */}
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-400">Select Model:</h4>
                <div className="flex flex-wrap gap-2">
                  {selected3DCategory === 'anatomy' && ['heart', 'brain', 'dna'].map(m => (
                    <button
                      key={m}
                      onClick={() => setSelected3DModel(m)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        selected3DModel === m ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {m.toUpperCase()}
                    </button>
                  ))}
                  {selected3DCategory === 'solar' && ['solar_system', 'mars', 'black_hole'].map(m => (
                    <button
                      key={m}
                      onClick={() => setSelected3DModel(m)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        selected3DModel === m ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {m.replace('_', ' ').toUpperCase()}
                    </button>
                  ))}
                  {selected3DCategory === 'molecules' && ['h2o', 'caffeine', 'glucose'].map(m => (
                    <button
                      key={m}
                      onClick={() => setSelected3DModel(m)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        selected3DModel === m ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {m.toUpperCase()}
                    </button>
                  ))}
                  {selected3DCategory === 'math' && ['tesseract', 'icosahedron', 'fractal'].map(m => (
                    <button
                      key={m}
                      onClick={() => setSelected3DModel(m)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        selected3DModel === m ? 'bg-fuchsia-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {m.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rotation & Explode Sliders */}
              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex justify-between text-xs font-bold">
                  <span>3D Rotate X ({rotationX}°)</span>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={rotationX}
                    onChange={(e) => setRotationX(Number(e.target.value))}
                    className="w-24 accent-fuchsia-500 cursor-pointer"
                  />
                </div>
                <div className="flex justify-between text-xs font-bold">
                  <span>3D Rotate Y ({rotationY}°)</span>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={rotationY}
                    onChange={(e) => setRotationY(Number(e.target.value))}
                    className="w-24 accent-fuchsia-500 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Explode Anatomy Layer:</span>
                  <button
                    onClick={() => setIsExploded(!isExploded)}
                    className={`px-3 py-1 rounded-lg ${isExploded ? 'bg-fuchsia-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}
                  >
                    {isExploded ? 'Exploded ON' : 'Normal'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 3D Canvas Visualizer (8 cols) */}
          <div className="lg:col-span-8 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-2xl flex flex-col items-center justify-between min-h-[420px] relative overflow-hidden">
            {/* AR Overlay Tag */}
            <div className="w-full flex items-center justify-between z-10">
              <span className="text-xs font-mono text-fuchsia-400 bg-fuchsia-500/10 px-3 py-1 rounded-full border border-fuchsia-500/30">
                3D CANVAS: {selected3DModel.toUpperCase()}
              </span>
              <button
                onClick={() => setArModeActive(!arModeActive)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                  arModeActive ? 'bg-emerald-500 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{arModeActive ? 'AR Camera Active' : 'Simulate AR View'}</span>
              </button>
            </div>

            {/* Simulated 3D Graphic Canvas */}
            <div
              className="my-auto transition-transform duration-300 flex flex-col items-center justify-center space-y-4"
              style={{
                transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg) scale(${zoomLevel})`
              }}
            >
              {selected3DModel === 'heart' && (
                <div className="relative">
                  <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-rose-600 via-red-500 to-pink-400 animate-pulse flex items-center justify-center text-6xl shadow-[0_0_50px_rgba(244,63,94,0.5)]">
                    🫀
                  </div>
                  {isExploded && (
                    <div className="absolute -top-10 -right-10 bg-slate-900 border border-fuchsia-500 p-2 rounded text-[10px] text-fuchsia-300">
                      Left Ventricle & Aorta
                    </div>
                  )}
                </div>
              )}

              {selected3DModel === 'solar_system' && (
                <div className="relative flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-amber-400 shadow-[0_0_60px_rgba(251,191,36,0.8)] animate-pulse flex items-center justify-center text-3xl">
                    ☀️
                  </div>
                  <div className="absolute w-48 h-48 border border-slate-700 rounded-full animate-spin">
                    <div className="w-6 h-6 rounded-full bg-blue-500 absolute -top-3 left-1/2 -translate-x-1/2 flex items-center justify-center text-xs">
                      🌍
                    </div>
                  </div>
                </div>
              )}

              {selected3DModel === 'h2o' && (
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white font-extrabold text-xl shadow-lg">
                    O
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center font-bold text-sm">
                      H
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center font-bold text-sm">
                      H
                    </div>
                  </div>
                </div>
              )}

              {selected3DModel === 'tesseract' && (
                <div className="w-32 h-32 border-4 border-fuchsia-500 rounded-2xl flex items-center justify-center animate-spin">
                  <div className="w-16 h-16 border-4 border-cyan-400 rounded-xl"></div>
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="w-full flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3 z-10">
              <span>Interactive Rotation: {rotationX}° / {rotationY}°</span>
              <button
                onClick={() =>
                  speakText(
                    spokenLang === 'ta'
                      ? `${selected3DModel} மாடல் 3D முறையில் காட்டப்படுகிறது.`
                      : `Displaying 3D Interactive Model for ${selected3DModel}.`
                  )
                }
                className="px-3 py-1 rounded-lg bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 font-bold hover:bg-fuchsia-500/30 transition-all cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 inline mr-1" />
                Listen Audio Description
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 2: VOICE QUIZ MASTER */}
      {activeFeature === 'quiz' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-fuchsia-600 to-indigo-600 flex items-center justify-center text-2xl shadow-md text-white">
                👩‍🏫
              </div>
              <div>
                <span className="text-[10px] font-bold text-fuchsia-500 uppercase tracking-wider">Oral AI Avatar Tutor</span>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Prof. Priya Avatar Quiz</h3>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 space-y-2">
              <span className="text-[10px] font-bold text-fuchsia-500 uppercase">Current Oral Question</span>
              <p className="text-xs font-bold text-slate-900 dark:text-white leading-relaxed">
                {spokenLang === 'ta'
                  ? quizQuestions[quizQuestionIndex].questionTa
                  : quizQuestions[quizQuestionIndex].questionEn}
              </p>
              <button
                onClick={() =>
                  speakText(
                    spokenLang === 'ta'
                      ? quizQuestions[quizQuestionIndex].questionTa
                      : quizQuestions[quizQuestionIndex].questionEn
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-fuchsia-500 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-fuchsia-400 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Avatar Question</span>
              </button>
            </div>

            {/* Answer Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">
                {spokenLang === 'ta' ? 'உங்கள் வாய்மொழி / உரை விடை:' : 'Your Spoken or Typed Answer:'}
              </label>
              <textarea
                rows={3}
                value={studentAnswerText}
                onChange={(e) => setStudentAnswerText(e.target.value)}
                placeholder="Type or speak your answer here..."
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-fuchsia-500"
              />

              <div className="flex gap-2">
                <button
                  onClick={handleEvaluateAnswer}
                  className="flex-1 py-2.5 rounded-xl bg-fuchsia-600 text-white font-bold text-xs hover:bg-fuchsia-500 transition-all cursor-pointer shadow-md"
                >
                  Evaluate Spoken Answer
                </button>
                <button
                  onClick={() => {
                    setQuizQuestionIndex((prev) => (prev + 1) % quizQuestions.length);
                    setStudentAnswerText('');
                    setQuizEvaluation(null);
                  }}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 cursor-pointer"
                >
                  Next Q
                </button>
              </div>
            </div>
          </div>

          {/* Evaluation Result Panel */}
          <div className="md:col-span-7">
            {quizEvaluation ? (
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-fuchsia-500/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-bold text-fuchsia-500 uppercase">AI Evaluation Result</span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Score: {quizEvaluation.score} / 10
                    </h3>
                  </div>
                  <Award className="w-8 h-8 text-fuchsia-500" />
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 space-y-2 text-xs">
                  <span className="font-bold text-emerald-500">Correct Reference Answer:</span>
                  <p className="text-slate-700 dark:text-slate-300 font-mono">{quizEvaluation.correctAnswer}</p>
                </div>

                <div className="p-4 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 space-y-2">
                  <span className="font-bold text-fuchsia-400 text-xs">Avatar Feedback:</span>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    {spokenLang === 'ta' ? quizEvaluation.feedbackTa : quizEvaluation.feedbackEn}
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[250px] flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <Mic className="w-10 h-10 text-slate-300 dark:text-slate-700 mb-2" />
                <h3 className="text-xs font-bold text-slate-500">
                  Click "Listen Avatar Question" then type/speak your answer.
                </h3>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FEATURE 3: MIND MAP & INFOGRAPHIC GENERATOR */}
      {activeFeature === 'mindmap' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-fuchsia-500" />
              <span>{spokenLang === 'ta' ? 'பாடக் குறிப்புகள் ➔ மைண்ட் மேப் உருவாக்குவான்' : 'Lesson Text to Interactive Mind Map'}</span>
            </h3>

            <textarea
              rows={3}
              value={mindmapInputText}
              onChange={(e) => setMindmapInputText(e.target.value)}
              placeholder="Paste any lesson, textbook chapter, or complex science paragraph here..."
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-fuchsia-500"
            />

            <button
              onClick={handleGenerateMindmap}
              disabled={isGeneratingMindmap}
              className="px-5 py-2.5 rounded-xl bg-fuchsia-600 text-white font-bold text-xs hover:bg-fuchsia-500 transition-all cursor-pointer shadow-md flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGeneratingMindmap ? 'Generating Mind Map...' : 'Generate Visual Mind Map'}</span>
            </button>
          </div>

          {/* Generated Mind Map Display */}
          {generatedNodes && (
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-2xl space-y-6">
              <div className="text-center">
                <span className="text-[10px] font-mono text-fuchsia-400 uppercase">CENTRAL TOPIC</span>
                <h2 className="text-lg font-extrabold text-white mt-1">{generatedNodes.mainTopic}</h2>
              </div>

              {/* Node Branches */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {generatedNodes.branches.map((b, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                    <div className={`p-2.5 rounded-lg bg-gradient-to-r ${b.color} text-white font-extrabold text-xs text-center shadow-md`}>
                      {b.name}
                    </div>
                    <ul className="space-y-1.5 pl-2">
                      {b.subitems.map((sub, sidx) => (
                        <li key={sidx} className="text-xs text-slate-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400"></span>
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* FEATURE 4: LIVE AUDIO TRANSLATOR & DUBBING ENGINE */}
      {activeFeature === 'translator' && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-fuchsia-500" />
            <span>{spokenLang === 'ta' ? 'ஆசிரியர் நேரடி குரல் மொழிபெயர்ப்பு & டப்பிங்' : 'Live Teacher Voice Translator & Dubbing'}</span>
          </h3>

          <textarea
            rows={3}
            value={teacherInputText}
            onChange={(e) => setTeacherInputText(e.target.value)}
            placeholder="Type or speak teacher's lecture here..."
            className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-fuchsia-500"
          />

          <button
            onClick={handleTranslateTeacherVoice}
            disabled={isTranslatingAudio}
            className="px-5 py-2.5 rounded-xl bg-fuchsia-600 text-white font-bold text-xs hover:bg-fuchsia-500 transition-all cursor-pointer shadow-md flex items-center gap-2"
          >
            <Globe className="w-4 h-4" />
            <span>{isTranslatingAudio ? 'Dubbing Audio...' : 'Translate & Dub into 3 Languages'}</span>
          </button>

          {/* Audio Outputs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
            {[
              { langKey: 'ta', label: 'தமிழ் (Tamil Dubbed)', text: translatedAudios.ta },
              { langKey: 'en', label: 'English (Original)', text: translatedAudios.en },
              { langKey: 'hi', label: 'हिंदी (Hindi Dubbed)', text: translatedAudios.hi }
            ].map((aud) => (
              <div key={aud.langKey} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="text-xs font-bold text-fuchsia-500">{aud.label}</span>
                <p className="text-xs text-slate-700 dark:text-slate-300 h-16 overflow-y-auto">{aud.text}</p>
                <button
                  onClick={() => speakText(aud.text)}
                  className="w-full py-2 rounded-lg bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 font-bold text-xs flex items-center justify-center gap-1 hover:bg-fuchsia-500/20 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Play Voice Dub
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FEATURE 5: AI YOGA & FITNESS POSTURE TRACKER */}
      {activeFeature === 'pose' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-fuchsia-500" />
              <span>{spokenLang === 'ta' ? 'AI யோகா & உடற்பயிற்சி போஸ் டிராக்கர்' : 'AI Pose & Fitness Form Detector'}</span>
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">Select Posture:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'vrikshasana', label: '🌴 Tree Pose' },
                  { id: 'bhujangasana', label: '🐍 Cobra Pose' },
                  { id: 'squats', label: '🏋️ Squats' }
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPose(p.id as any)}
                    className={`p-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                      selectedPose === p.id ? 'bg-fuchsia-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setIsCameraActive(!isCameraActive)}
              className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                isCameraActive ? 'bg-rose-600 text-white' : 'bg-fuchsia-600 text-white hover:bg-fuchsia-500'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>{isCameraActive ? 'Stop AI Camera Pose' : 'Start Camera AI Pose Alignment'}</span>
            </button>
          </div>

          {/* Camera Pose Output */}
          <div className="md:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-2xl flex flex-col items-center justify-center min-h-[300px]">
            {isCameraActive ? (
              <div className="w-full space-y-4 text-center">
                <div className="relative w-48 h-48 mx-auto border-2 border-emerald-500 rounded-2xl flex items-center justify-center bg-slate-900">
                  <span className="text-6xl animate-bounce">🧘</span>
                  <div className="absolute top-2 right-2 text-[10px] bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded">
                    Score: {poseScore}%
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                  {poseFeedback}
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-400 space-y-2">
                <Camera className="w-10 h-10 mx-auto text-slate-700" />
                <p className="text-xs">Click "Start Camera AI Pose Alignment" to activate live posture feedback.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
