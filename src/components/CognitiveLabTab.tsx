import React, { useState, useEffect, useRef } from 'react';
import { AppLanguage } from '../types';
import {
  Brain,
  Zap,
  Activity,
  Layers,
  Sparkles,
  Eye,
  Compass,
  Cpu,
  Volume2,
  VolumeX,
  RotateCcw,
  Play,
  Pause,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  Send,
  BookOpen,
  Award,
  Flame,
  Radio,
  Sliders,
  Maximize2,
  Box,
  Sun,
  Moon,
  Clock,
  HeartPulse,
  TrendingUp,
  RefreshCw,
  Lightbulb,
  ShieldAlert
} from 'lucide-react';

interface CognitiveLabTabProps {
  lang: AppLanguage;
}

export const CognitiveLabTab: React.FC<CognitiveLabTabProps> = ({ lang }) => {
  const [activeSubTab, setActiveSubTab] = useState<'bci' | 'path' | 'spatial' | 'socratic' | 'bio'>('bci');
  const [uiLang, setUiLang] = useState<'ta' | 'en'>(lang);

  // Sync language when prop changes
  useEffect(() => {
    setUiLang(lang);
  }, [lang]);

  // ================= 1. BCI & BRAINWAVE FOCUS MONITOR STATE =================
  const [bciConnected, setBciConnected] = useState<boolean>(true);
  const [focusScore, setFocusScore] = useState<number>(84);
  const [alphaPower, setAlphaPower] = useState<number>(42);
  const [betaPower, setBetaPower] = useState<number>(78);
  const [thetaPower, setThetaPower] = useState<number>(25);
  const [gammaPower, setGammaPower] = useState<number>(60);
  const [bciSimulating, setBciSimulating] = useState<boolean>(true);

  // Simulated EEG Signal Points for canvas/graph
  const [eegWave, setEegWave] = useState<number[]>(Array.from({ length: 40 }, () => Math.random() * 50 + 25));

  // Auto-fluctuate EEG and Focus Score when simulating
  useEffect(() => {
    if (!bciSimulating) return;
    const interval = setInterval(() => {
      setFocusScore((prev) => {
        const delta = (Math.random() - 0.48) * 6;
        const newScore = Math.min(100, Math.max(20, Math.round(prev + delta)));
        return newScore;
      });

      setBetaPower(Math.min(100, Math.max(10, Math.round(focusScore * 0.9 + Math.random() * 10))));
      setAlphaPower(Math.min(100, Math.max(10, Math.round((100 - focusScore) * 0.6 + Math.random() * 10))));

      setEegWave((prev) => {
        const nextVal = Math.sin(Date.now() / 200) * 20 + Math.random() * 30 + 35;
        return [...prev.slice(1), nextVal];
      });
    }, 800);
    return () => clearInterval(interval);
  }, [bciSimulating, focusScore]);

  // Content Adaptation Based on Focus Level
  const getAdaptedContent = () => {
    if (focusScore >= 80) {
      return {
        mode: 'Deep Hyper-Focus Mode (உயர் கவன நிலை)',
        color: 'from-cyan-500 to-blue-600',
        badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
        summaryTa: 'உங்கள் கவனத்திறன் உச்சகட்டத்தில் உள்ளது (80%+). மேம்பட்ட கோட்பாடுகள், கணிதச் சமன்பாடுகள் மற்றும் நேரடி சிக்கலான சவால்கள் காட்டப்படுகின்றன.',
        summaryEn: 'Peak cognitive engagement detected (80%+). Serving advanced theoretical proofs, multi-variable formulas, and deep problem solving.',
        lessonTitle: 'Quantum Superposition & Wavefunction Collapse (கவாண்டம் மேலமைவு நிலை)',
        contentBody: 'Mathematical state vector |Ψ⟩ = α|0⟩ + β|1⟩ where |α|² + |β|² = 1. When measured via Hermitian operator Ω, the system collapses probabilistically into eigenstate |ψk⟩.'
      };
    } else if (focusScore >= 50) {
      return {
        mode: 'Balanced Adaptive Mode (மிதமான நிலை)',
        color: 'from-emerald-500 to-teal-600',
        badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
        summaryTa: 'உங்கள் கவனத்திறன் மிதமாக உள்ளது (50-79%). முக்கிய விவரிப்புகள், விளக்கப் படங்கள் மற்றும் சுருக்கமான குறிப்புகள் வழங்கப்படுகின்றன.',
        summaryEn: 'Balanced cognitive focus (50-79%). Presenting core concepts with visual diagrams and key structured takeaways.',
        lessonTitle: 'Quantum Superposition Basics (குவாண்டம் அடிப்படை விளக்கம்)',
        contentBody: 'In quantum physics, a particle exists in multiple possible states simultaneously until it is observed or measured. Think of a spinning coin before it lands.'
      };
    } else {
      return {
        mode: 'Bio-Relaxed Micro-Learning Mode (சோர்வு தடுப்பு நிலை)',
        color: 'from-amber-500 to-orange-600',
        badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        summaryTa: 'கவனக்குறைவு அல்லது மூளை சோர்வு கண்டறியப்பட்டது (<50%). எளிய உவமைகள், ஆடியோ விளக்கங்கள் மற்றும் 2 நிமிட மைக்ரோ அட்டைகள் காட்டப்படுகின்றன.',
        summaryEn: 'Fatigue / low focus detected (<50%). Switching to 2-minute micro-learning cards, audio stories, and simple analogies to avoid cognitive burnout.',
        lessonTitle: 'Quick Analogy: The Spinning Coin (சுழலும் நாணயம் உவமை)',
        contentBody: 'Imagine flipping a coin into the air. While spinning, it is both heads and tails at the same time! Once it hits the table, it chooses one state. That is Superposition made simple!'
      };
    }
  };

  const adaptedLesson = getAdaptedContent();

  // ================= 2. DYNAMIC PERSONALIZED LEARNING PATH STATE =================
  const [selectedTopic, setSelectedTopic] = useState<string>('quantum');
  const [learningSpeed, setLearningSpeed] = useState<'slow' | 'medium' | 'fast'>('medium');
  const [preferredFormat, setPreferredFormat] = useState<'text' | 'spatial' | 'audio'>('spatial');

  const topicsList = [
    {
      id: 'quantum',
      titleTa: 'குவாண்டம் இயற்பியல் (Quantum Physics)',
      titleEn: 'Quantum Physics & Mechanics',
      mastery: 88,
      status: 'Mastered',
      recommendationTa: 'அடுத்த பாடம்: குவாண்டம் சிக்கல் (Quantum Entanglement)',
      recommendationEn: 'Next Micro-Lesson: Quantum Entanglement & Teleportation'
    },
    {
      id: 'neuro',
      titleTa: 'நரம்பியல் & மூளை அலைகள் (Neuroscience)',
      titleEn: 'Neuroscience & Synaptic Plasticity',
      mastery: 74,
      status: 'In Progress',
      recommendationTa: 'அடுத்த பாடம்: டோபமைன் & நினைவாற்றல் (Dopamine Circuits)',
      recommendationEn: 'Next Micro-Lesson: Neurotransmitters & Dopamine Pathways'
    },
    {
      id: 'genetics',
      titleTa: 'மூலக்கூறு மரபியல் (CRISPR Genetics)',
      titleEn: 'CRISPR & Molecular Genetics',
      mastery: 60,
      status: 'Developing',
      recommendationTa: 'அடுத்த பாடம்: DNA இரட்டைச்சுருள் அமைத்தல் (DNA Replication)',
      recommendationEn: 'Next Micro-Lesson: DNA Polymerase & Gene Editing'
    },
    {
      id: 'ai_math',
      titleTa: 'செயற்கை நுண்ணறிவு கணிதம் (AI Linear Algebra)',
      titleEn: 'AI & Linear Algebra Vectors',
      mastery: 92,
      status: 'Expert',
      recommendationTa: 'அடுத்த பாடம்: மேட்ரிக்ஸ் மாற்றம் (Eigenvalues & Tensors)',
      recommendationEn: 'Next Micro-Lesson: Tensor Decompositions & Eigenvectors'
    }
  ];

  // ================= 3. SPATIAL HOLOGRAPHIC & AR VISUALIZER STATE =================
  const [spatialModel, setSpatialModel] = useState<'dna' | 'synapse' | 'blackhole' | 'atom'>('dna');
  const [hologramColor, setHologramColor] = useState<'cyan' | 'magenta' | 'emerald' | 'amber'>('cyan');
  const [particleDensity, setParticleDensity] = useState<number>(75);
  const [xrayView, setXrayView] = useState<boolean>(false);
  const [rotationDegree, setRotationDegree] = useState<number>(45);

  // ================= 4. SOCRATIC CRITICAL THINKING COACH STATE =================
  const [socraticTopic, setSocraticTopic] = useState<string>('light_bending');
  const [socraticChat, setSocraticChat] = useState<
    { sender: 'socrates' | 'user'; textTa: string; textEn: string; hint?: string }[]
  >([
    {
      sender: 'socrates',
      textTa: 'வணக்கம்! நான் உங்கள் சாக்ரடீஸ் AI வழிகாட்டி. நேரடி விடையை தருவதற்கு பதிலாக, கேள்விகள் மூலம் உங்கள் சிந்தனையை தூண்டுவேன். முதல் கேள்வி: ஒளி ஏன் ஈர்ப்பு விசை அதிகம் கொண்ட விண்பொருட்களுக்கு அருகே வளையும்?',
      textEn: 'Greetings! I am Socrates, your critical thinking mentor. Rather than giving direct answers, I guide your inquiry. Question 1: Why does light bend when passing near massive cosmic objects?',
      hint: 'Hint: Think about Einstein’s General Relativity and spacetime geometry, not just light moving in straight lines.'
    }
  ]);
  const [userSocraticInput, setUserSocraticInput] = useState<string>('');
  const [thinkingScore, setThinkingScore] = useState<number>(85);

  const handleSendSocraticResponse = () => {
    if (!userSocraticInput.trim()) return;

    const newChat = [
      ...socraticChat,
      {
        sender: 'user' as const,
        textTa: userSocraticInput,
        textEn: userSocraticInput
      }
    ];

    setUserSocraticInput('');
    setSocraticChat(newChat);

    // AI Socrates Guided Reply
    setTimeout(() => {
      setThinkingScore((prev) => Math.min(100, prev + 5));
      setSocraticChat((prev) => [
        ...prev,
        {
          sender: 'socrates' as const,
          textTa: 'அற்புதமான யோசனை! வெளிநேரம் (Spacetime) வளைவதால் ஒளி நேர்கோட்டில் செல்லும் பாதையே வளைகிறது என்று கூறினீர்கள். அப்படியென்றால், நேரமும் அங்கே மெதுவாக செல்லுமா? உங்கள் கருத்து என்ன?',
          textEn: 'Brilliant reflection! You noted that spacetime itself is warped, causing light’s straight path to appear curved. If space is stretched, does time also slow down near extreme gravity? What do you deduce?',
          hint: 'Hint: Gravitational time dilation occurs near massive gravitational wells!'
        }
      ]);
    }, 1200);
  };

  // ================= 5. BIO-ADAPTIVE LEARNING MODE STATE =================
  const [blinkRate, setBlinkRate] = useState<number>(14); // Blinks per min
  const [hrvValue, setHrvValue] = useState<number>(68); // ms HRV
  const [mentalFatigue, setMentalFatigue] = useState<number>(28); // 0-100%
  const [binauralAudioActive, setBinauralAudioActive] = useState<boolean>(false);
  const [binauralFreq, setBinauralFreq] = useState<'alpha' | 'theta' | 'gamma'>('alpha');
  const [twilightMode, setTwilightMode] = useState<boolean>(true);

  // Audio synthesis helper for speech/binaural audio
  const playTTS = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    if (uiLang === 'ta') utterance.lang = 'ta-IN';
    else utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col space-y-6 max-w-6xl mx-auto pb-12">
      {/* Top Futuristic Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-violet-950 to-indigo-950 p-6 md:p-8 text-white border border-violet-500/30 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs font-semibold">
              <Brain className="w-4 h-4 text-violet-400 animate-pulse" />
              <span>
                {uiLang === 'ta'
                  ? '🧠 அடுத்த தலைமுறை மனித கற்றல் & அறிவாற்றல் AI'
                  : '🧠 Next-Gen Human Learning & Cognitive AI'}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-200 via-cyan-200 to-white">
              {uiLang === 'ta'
                ? 'மூளை அலைகள், சாக்ரடீஸ் AI & 3D ஹோலோகிராமிக் கற்றல்'
                : 'BCI Brainwave Tracer, Socrates AI & Spatial Holographics'}
            </h1>
            <p className="text-xs md:text-sm text-slate-300 max-w-xl">
              {uiLang === 'ta'
                ? 'நரம்பியல் கவனம், தானியங்கி பாட வடிவமைப்பு, 3D AR ஹோலோகிராம் மற்றும் சோர்வு தடுப்பு கற்றல் அமைப்புகள்.'
                : 'Adaptive learning path driven by real-time brainwave monitoring, bio-feedback schedule tuning, and spatial 3D concept exploration.'}
            </p>
          </div>

          {/* Quick Stats Widget */}
          <div className="flex items-center gap-3 bg-slate-900/80 backdrop-blur p-3 rounded-2xl border border-slate-800">
            <div className="text-center px-3 border-r border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold block">FOCUS (BCI)</span>
              <span className="text-lg font-extrabold text-cyan-400">{focusScore}%</span>
            </div>
            <div className="text-center px-3 border-r border-slate-800">
              <span className="text-[10px] text-slate-400 font-bold block">FATIGUE</span>
              <span className="text-lg font-extrabold text-emerald-400">{mentalFatigue}%</span>
            </div>
            <div className="text-center px-3">
              <span className="text-[10px] text-slate-400 font-bold block">THINKING</span>
              <span className="text-lg font-extrabold text-violet-400">{thinkingScore}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          {
            id: 'bci',
            label: uiLang === 'ta' ? '📡 BCI மூளை அலை மானிட்டர்' : '📡 BCI Brainwave Focus Monitor',
            icon: Radio
          },
          {
            id: 'path',
            label: uiLang === 'ta' ? '🗺️ தகவமைப்பு கற்றல் பாதை' : '🗺️ Adaptive Learning Path',
            icon: Compass
          },
          {
            id: 'spatial',
            label: uiLang === 'ta' ? '🌌 3D ஹோலோகிராமிக் AR' : '🌌 Spatial Holographic & AR',
            icon: Box
          },
          {
            id: 'socratic',
            label: uiLang === 'ta' ? '🏛️ சாக்ரடீஸ் AI வழிகாட்டி' : '🏛️ Socratic Thinking Coach',
            icon: Lightbulb
          },
          {
            id: 'bio',
            label: uiLang === 'ta' ? '🩺 உடலியல் சோர்வு தடுப்பு' : '🩺 Bio-Adaptive Learning',
            icon: HeartPulse
          }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-4 py-3 rounded-2xl text-xs font-extrabold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                activeSubTab === tab.id
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/20 scale-105'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: BCI & BRAINWAVE FOCUS MONITOR SIMULATION */}
      {activeSubTab === 'bci' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Live EEG Stream & Brainwave Bar Chart (5 cols) */}
          <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping"></div>
                <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
                  {uiLang === 'ta' ? 'மூளை அலை BCI சமிக்ஞை (EEG Stream)' : 'Live BCI Headset Stream'}
                </h3>
              </div>
              <button
                onClick={() => setBciSimulating(!bciSimulating)}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                  bciSimulating ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {bciSimulating ? 'Simulating Live EEG' : 'Paused'}
              </button>
            </div>

            {/* Simulated Live Waveform */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-[10px] font-mono text-slate-400">EEG SPECTRUM WAVEFORM (250Hz)</span>
              <div className="h-20 flex items-end gap-1 overflow-hidden pt-2">
                {eegWave.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-violet-600 via-cyan-400 to-emerald-400 rounded-t transition-all duration-300"
                    style={{ height: `${val}%` }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Brainwave Bands Power Breakdown */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Brainwave Frequency Bands</span>

              {/* Beta Band (Focus) */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-cyan-400">Beta Band (13-30Hz - Deep Focus):</span>
                  <span className="text-white">{betaPower}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${betaPower}%` }}
                  ></div>
                </div>
              </div>

              {/* Alpha Band (Calm Alert) */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-emerald-400">Alpha Band (8-12Hz - Relaxed Alertness):</span>
                  <span className="text-white">{alphaPower}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${alphaPower}%` }}
                  ></div>
                </div>
              </div>

              {/* Gamma Band (Cognitive Processing) */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-violet-400">Gamma Band (&gt;30Hz - Problem Solving):</span>
                  <span className="text-white">{gammaPower}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-violet-400 transition-all duration-500"
                    style={{ width: `${gammaPower}%` }}
                  ></div>
                </div>
              </div>

              {/* Theta Band (Drowsiness/Fatigue) */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-amber-400">Theta Band (4-8Hz - Drowsiness/Fatigue):</span>
                  <span className="text-white">{thetaPower}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-600 to-yellow-400 transition-all duration-500"
                    style={{ width: `${thetaPower}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Manual Focus Adjuster Slider */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-slate-300">Simulate BCI Focus Level:</span>
                <span className="text-cyan-400 font-mono text-sm">{focusScore}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={focusScore}
                onChange={(e) => setFocusScore(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Adapted Lesson Display Engine (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${adaptedLesson.badgeColor}`}>
                  {adaptedLesson.mode}
                </span>
                <button
                  onClick={() => playTTS(adaptedLesson.summaryTa)}
                  className="px-3 py-1.5 rounded-xl bg-violet-600/30 text-violet-300 border border-violet-500/30 text-xs font-bold hover:bg-violet-600/50 cursor-pointer flex items-center gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen Explanation</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">AI Cognitive Adaptation Analysis</span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {uiLang === 'ta' ? adaptedLesson.summaryTa : adaptedLesson.summaryEn}
                </p>
              </div>

              {/* Dynamic Lesson Body */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 space-y-3 shadow-inner">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <h2 className="text-base font-extrabold text-white">{adaptedLesson.lessonTitle}</h2>
                </div>
                <p className="text-xs font-mono text-slate-300 leading-relaxed bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                  {adaptedLesson.contentBody}
                </p>
              </div>
            </div>

            {/* Bottom Real-Time Status */}
            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/40 text-cyan-300 text-xs flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Auto-adjusting text density & formulas every 800ms</span>
              </span>
              <span className="font-mono text-[10px]">STATUS: LIVE BCI ADAPTATION</span>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: DYNAMIC PERSONALIZED LEARNING PATH */}
      {activeSubTab === 'path' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Topic List & Skill Tree (5 cols) */}
          <div className="md:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-violet-400" />
              <span>{uiLang === 'ta' ? 'தகவமைப்பு அறிவுத்திறன் வரைபடம்' : 'Adaptive Skill Proficiency Tracer'}</span>
            </h3>

            <div className="space-y-3">
              {topicsList.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTopic(t.id)}
                  className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedTopic === t.id
                      ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-extrabold text-white">
                      {uiLang === 'ta' ? t.titleTa : t.titleEn}
                    </span>
                    <span className="text-xs font-mono text-cyan-400 font-bold">{t.mastery}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                      style={{ width: `${t.mastery}%` }}
                    ></div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Format Modifier & AI Recommendations (7 cols) */}
          <div className="md:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5">
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-white uppercase tracking-wider block">
                {uiLang === 'ta' ? 'கற்றல் வடிவமைப்பு மாற்றி (Format Modifier)' : 'Dynamic Format Modifier'}
              </span>

              {/* Format Buttons */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'text', label: '📄 Concise Text', icon: BookOpen },
                  { id: 'spatial', label: '🧊 3D Interactive', icon: Box },
                  { id: 'audio', label: '🎙️ Audio Podcast', icon: Radio }
                ].map((fmt) => {
                  const Icon = fmt.icon;
                  return (
                    <button
                      key={fmt.id}
                      onClick={() => setPreferredFormat(fmt.id as any)}
                      className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-2 cursor-pointer transition-all ${
                        preferredFormat === fmt.id
                          ? 'bg-violet-600 text-white border-violet-400 shadow-lg'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{fmt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Micro-Lesson Content according to selected format */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-violet-400 uppercase">Recommended Micro-Lesson</span>
                <span className="text-xs font-mono text-emerald-400">Pacing: Optimal</span>
              </div>

              {preferredFormat === 'text' && (
                <p className="text-xs text-slate-200 leading-relaxed">
                  {uiLang === 'ta'
                    ? 'சுருக்கமான உரை வடிவம்: குவாண்டம் விதிகளின்படி பொருட்கள் ஒரே நேரத்தில் பல நிலைகளில் இருக்கலாம். இது கணினிகளின் வேகத்தை பலமடங்கு உயர்த்துகிறது.'
                    : 'Concise Text Mode: According to quantum principles, subatomic particles can occupy superposition states, unlocking exponentially faster parallel computations.'}
                </p>
              )}

              {preferredFormat === 'spatial' && (
                <div className="p-4 rounded-xl bg-slate-950 border border-violet-500/30 text-center space-y-2">
                  <div className="w-16 h-16 mx-auto rounded-full bg-violet-600/30 border border-violet-400 flex items-center justify-center text-3xl animate-bounce">
                    ⚛️
                  </div>
                  <span className="text-xs font-bold text-cyan-300 block">3D Interactive Atom Superposition Ready</span>
                  <p className="text-[11px] text-slate-400">Drag to rotate spin vectors and observe probability density cloud.</p>
                </div>
              )}

              {preferredFormat === 'audio' && (
                <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">AI Audio Lesson Podcast</span>
                    <span className="text-[10px] text-slate-400">Duration: 2 min • Tamil & English Narration</span>
                  </div>
                  <button
                    onClick={() => playTTS('Welcome to your personalized 2-minute quantum audio lesson.')}
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 cursor-pointer"
                  >
                    Play Audio
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SPATIAL HOLOGRAPHIC & AR VISUALIZER */}
      {activeSubTab === 'spatial' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls Panel (4 cols) */}
          <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <Box className="w-4 h-4 text-cyan-400" />
              <span>{uiLang === 'ta' ? '3D ஹோலோகிராமிக் கட்டுப்பாடுகள்' : 'Spatial Hologram Controls'}</span>
            </h3>

            {/* Model Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400">Select Scientific Model:</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'dna', label: '🧬 DNA Double Helix' },
                  { id: 'synapse', label: '🧠 Neural Synapse' },
                  { id: 'blackhole', label: '🕳️ Black Hole Horizon' },
                  { id: 'atom', label: '⚛️ Quantum Particle' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSpatialModel(m.id as any)}
                    className={`p-2.5 rounded-xl text-xs font-bold text-left cursor-pointer transition-all ${
                      spatialModel === m.id
                        ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Hologram Color Shader */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="text-xs font-bold text-slate-400">Hologram Color Shader:</label>
              <div className="flex gap-2">
                {['cyan', 'magenta', 'emerald', 'amber'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setHologramColor(c as any)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold capitalize cursor-pointer ${
                      hologramColor === c ? 'bg-violet-600 text-white' : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-300">Rotate 360° ({rotationDegree}°)</span>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={rotationDegree}
                  onChange={(e) => setRotationDegree(Number(e.target.value))}
                  className="w-24 accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-300">X-Ray Internal Slice:</span>
                <button
                  onClick={() => setXrayView(!xrayView)}
                  className={`px-3 py-1 rounded-lg text-xs ${xrayView ? 'bg-cyan-500 text-slate-950 font-extrabold' : 'bg-slate-900 text-slate-400'}`}
                >
                  {xrayView ? 'X-Ray Active' : 'Off'}
                </button>
              </div>
            </div>
          </div>

          {/* 3D Holographic Spatial Projection Area (8 cols) */}
          <div className="lg:col-span-8 bg-slate-950 p-6 rounded-2xl border border-violet-500/30 shadow-2xl min-h-[400px] flex flex-col items-center justify-between relative overflow-hidden">
            {/* Sci-Fi Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:30px_30px] opacity-20"></div>

            {/* Top Banner Tag */}
            <div className="w-full flex justify-between items-center z-10">
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800">
                HOLOGRAM: {spatialModel.toUpperCase()} PROJECTION
              </span>
              <span className="text-[10px] text-slate-400 font-mono">AR CAMERA SPATIAL GRID</span>
            </div>

            {/* Simulated 3D Model Graphic */}
            <div
              className="my-auto transition-transform duration-500 z-10 flex flex-col items-center space-y-4"
              style={{ transform: `rotateY(${rotationDegree}deg)` }}
            >
              {spatialModel === 'dna' && (
                <div className="relative flex flex-col items-center gap-2">
                  <div className="text-7xl animate-pulse">🧬</div>
                  <div className="text-xs font-mono text-cyan-300 bg-slate-900/80 px-3 py-1 rounded-full border border-cyan-500/40">
                    Adenine (A) = Thymine (T) Base Pairs
                  </div>
                </div>
              )}

              {spatialModel === 'synapse' && (
                <div className="relative flex items-center justify-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-violet-600/40 border-2 border-violet-400 flex items-center justify-center text-3xl animate-pulse">
                    ⚡
                  </div>
                  <div className="text-xs font-mono text-violet-300">Neurotransmitter Vesicle Synaptic Cleft</div>
                </div>
              )}

              {spatialModel === 'blackhole' && (
                <div className="relative flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-black border-4 border-amber-400 shadow-[0_0_80px_rgba(251,191,36,0.8)] animate-spin flex items-center justify-center text-white text-2xl">
                    🌌
                  </div>
                </div>
              )}

              {spatialModel === 'atom' && (
                <div className="w-28 h-28 border-4 border-cyan-400 rounded-full flex items-center justify-center animate-spin">
                  <div className="w-8 h-8 rounded-full bg-cyan-400 animate-ping"></div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="w-full flex justify-between items-center z-10 pt-4 border-t border-slate-900">
              <span className="text-xs text-slate-400">Projection Angle: {rotationDegree}°</span>
              <button
                onClick={() => playTTS(`Displaying 3D Spatial Hologram for ${spatialModel}`)}
                className="px-4 py-2 rounded-xl bg-violet-600 text-white font-bold text-xs hover:bg-violet-500 cursor-pointer"
              >
                Listen Audio Hologram Guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: SOCRATIC CRITICAL THINKING COACH */}
      {activeSubTab === 'socratic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Socrates Mentor Info (4 cols) */}
          <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-violet-600 flex items-center justify-center text-2xl shadow-lg">
                🏛️
              </div>
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">AI Critical Thinking Coach</span>
                <h3 className="text-sm font-extrabold text-white">Socrates Guided Mentor</h3>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {uiLang === 'ta'
                ? 'சாக்ரடீஸ் AI நேரடி பதில்களைத் தருவதில்லை. கேள்வி மேலாண்மை மூலம் மாணவர்களை தாங்களாகவே யோசித்து பதில் கண்டுபிடிக்க வைக்கிறது.'
                : 'Socrates AI never hands out raw answers. Instead, it guides you through structured inquiry so you discover solutions through your own logic.'}
            </p>

            {/* Score Badge */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Critical Thinking Clarity Score</span>
              <div className="flex items-center justify-between">
                <span className="text-xl font-extrabold text-amber-400">{thinkingScore} / 100</span>
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
            </div>
          </div>

          {/* Socratic Conversation View (8 cols) */}
          <div className="lg:col-span-8 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col justify-between min-h-[420px] space-y-4">
            {/* Chat History */}
            <div className="space-y-3 overflow-y-auto max-h-[300px] pr-2">
              {socraticChat.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl space-y-2 text-xs leading-relaxed ${
                    msg.sender === 'socrates'
                      ? 'bg-slate-900 border border-amber-500/30 text-slate-200'
                      : 'bg-violet-600/30 border border-violet-500/40 text-white ml-8'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[10px] uppercase tracking-wider text-amber-400">
                      {msg.sender === 'socrates' ? '🏛️ Socrates AI' : '👤 Student'}
                    </span>
                  </div>
                  <p>{uiLang === 'ta' ? msg.textTa : msg.textEn}</p>
                  {msg.hint && (
                    <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{msg.hint}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex gap-2 pt-2 border-t border-slate-800">
              <input
                type="text"
                value={userSocraticInput}
                onChange={(e) => setUserSocraticInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendSocraticResponse()}
                placeholder="Respond to Socrates inquiry..."
                className="flex-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={handleSendSocraticResponse}
                className="px-5 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 cursor-pointer flex items-center gap-1"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: BIO-ADAPTIVE LEARNING MODE */}
      {activeSubTab === 'bio' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bio-metric Monitor (5 cols) */}
          <div className="md:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-emerald-400" />
              <span>{uiLang === 'ta' ? 'உடலியல் சோர்வு கண்காணிப்பு' : 'Bio-metric Engagement Metrics'}</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 block font-bold">BLINK FREQUENCY</span>
                <span className="text-base font-extrabold text-cyan-400">{blinkRate} / min</span>
                <span className="text-[10px] text-slate-400 block">Normal Blink Rate</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 block font-bold">HRV VARIABILITY</span>
                <span className="text-base font-extrabold text-emerald-400">{hrvValue} ms</span>
                <span className="text-[10px] text-slate-400 block">Optimal Recovery</span>
              </div>
            </div>

            {/* Fatigue Gauge */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-slate-300">Mental Fatigue Index:</span>
                <span className="text-emerald-400 font-mono text-sm">{mentalFatigue}% (Low)</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-amber-400"
                  style={{ width: `${mentalFatigue}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Schedule Optimizer & Ambient Audio (7 cols) */}
          <div className="md:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-5">
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-white uppercase tracking-wider block">
                {uiLang === 'ta' ? 'சுற்றுச்சூழல் & ஒலி இசை அமைப்பு' : 'Bio-Adaptive Ambient Sound & Lighting'}
              </span>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTwilightMode(!twilightMode)}
                  className={`p-4 rounded-xl border text-xs font-bold text-left cursor-pointer transition-all ${
                    twilightMode ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <Moon className="w-5 h-5 mb-2 text-amber-400" />
                  <span>{twilightMode ? 'Twilight Blue-Light Filter ON' : 'Normal Light'}</span>
                </button>

                <button
                  onClick={() => setBinauralAudioActive(!binauralAudioActive)}
                  className={`p-4 rounded-xl border text-xs font-bold text-left cursor-pointer transition-all ${
                    binauralAudioActive ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <Volume2 className="w-5 h-5 mb-2 text-emerald-400" />
                  <span>{binauralAudioActive ? 'Binaural 10Hz Alpha Waves ON' : 'Start Binaural Beats'}</span>
                </button>
              </div>
            </div>

            {/* Smart Burst Timer */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-bold text-white block">Recommended Study Burst Duration</span>
                <span className="text-[10px] text-slate-400">25 min Focus • 5 min Bio-Rest</span>
              </div>
              <span className="text-xl font-mono font-extrabold text-cyan-400">25:00</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
