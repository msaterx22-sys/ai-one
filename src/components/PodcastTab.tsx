import React, { useState, useEffect } from 'react';
import { AppLanguage, PodcastShow, PodcastDialogue } from '../types';
import {
  Radio,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Share2,
  Copy,
  Check,
  Download,
  Mic,
  Users,
  Music,
  Zap,
  CheckCircle2
} from 'lucide-react';

interface PodcastTabProps {
  lang: AppLanguage;
}

export const PodcastTab: React.FC<PodcastTabProps> = ({ lang }) => {
  const isTa = lang === 'ta';

  // Podcast Configuration State
  const [topicInput, setTopicInput] = useState(
    isTa
      ? 'தமிழ்நாட்டின் விண்வெளி சாதனைகள் மற்றும் சந்திரயான் தொழில்நுட்பம்'
      : 'Space Exploration & ISRO Chandrayaan Achievements Explained'
  );
  const [selectedLanguage, setSelectedLanguage] = useState<AppLanguage>(lang);
  const [hostAName, setHostAName] = useState(isTa ? 'அருண் (Host A)' : 'Arun (Lead Host)');
  const [hostBName, setHostBName] = useState(isTa ? 'கவிதா (Host B)' : 'Kavitha (Tech Expert)');
  const [isGenerating, setIsGenerating] = useState(false);

  // Playback Controls State
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeDialogueIndex, setActiveDialogueIndex] = useState<number | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [copiedScript, setCopiedScript] = useState(false);

  // Current Podcast Episode Script
  const [podcastShow, setPodcastShow] = useState<PodcastShow>({
    id: 'POD-2026-01',
    topic: topicInput,
    title: isTa ? 'விண்வெளியில் தமிழ்நாட்டின் வெற்றிப் பயணம்' : 'Space Tech & Chandrayaan: The AI Podcast',
    language: lang,
    hostAName: isTa ? 'அருண்' : 'Arun',
    hostBName: isTa ? 'கவிதா' : 'Kavitha',
    durationEstimate: '3 mins',
    createdAt: new Date().toLocaleTimeString(),
    script: [
      {
        id: 'd1',
        speaker: 'Host A',
        speakerName: isTa ? 'அருண்' : 'Arun',
        text: isTa
          ? 'வணக்கம் நண்பர்களே! நமது AI பாட்காஸ்டிற்கு உங்களை அன்போடு வரவேற்கிறோம். இன்றைக்கு நாம் பேசப்போகும் தலைப்பு - விண்வெளி ஆராய்ச்சியில் தமிழ்நாட்டின் அபார பங்கு!'
          : 'Welcome listeners to today’s episode! We are diving into an inspiring topic — India & Tamil Nadu’s incredible milestones in space exploration!',
        timestamp: '00:05',
        soundCue: '[Upbeat Electronic BGM]'
      },
      {
        id: 'd2',
        speaker: 'Host B',
        speakerName: isTa ? 'கவிதா' : 'Kavitha',
        text: isTa
          ? 'ஆமாம் அருண்! இஸ்ரோவின் சந்திரயான் மற்றும் ஆதித்யா L1 திட்டங்களில் தமிழ்நாட்டைச் சேர்ந்த முன்னணி விஞ்ஞானிகள் தலைமை தாங்கியது நமக்கெல்லாம் பெருமை அளிக்கிறது.'
          : 'Absolutely Arun! Did you know key ISRO space missions like Chandrayaan and Aditya L1 were spearheaded by visionary scientists hailing from Tamil Nadu?',
        timestamp: '00:22',
        soundCue: '[Excited Tone]'
      },
      {
        id: 'd3',
        speaker: 'Host A',
        speakerName: isTa ? 'அருண்' : 'Arun',
        text: isTa
          ? 'உண்மைதான் கவிதா! மயில்சாமி அண்ணாதுரை, சிவன், மற்றும் வீரமுத்துவேல் போன்ற அறிஞர்களின் உழைப்பு உலகளவிய கவனத்தைப் பெற்றுள்ளது. அடுத்ததாக செயற்கைக்கோள் ஏவுதளம் குலசேகரப்பட்டினத்தில் அமைவதும் பெரிய சாதனை.'
          : 'Exactly Kavitha! From Dr. Annadurai to Veeramuthuvel, their engineering brilliance put us on the lunar map. Plus, the new spaceport at Kulasekarapattinam boosts rocket launches immensely.',
        timestamp: '00:45',
        soundCue: '[Thoughtful Pause]'
      },
      {
        id: 'd4',
        speaker: 'Host B',
        speakerName: isTa ? 'கவிதா' : 'Kavitha',
        text: isTa
          ? 'கண்டிப்பாக! குலசேகரப்பட்டினத்தில் இருந்து ஏவப்படும் சிறிய செயற்கைக்கோள்கள் நமது பள்ளி மற்றும் கல்லூரி மாணவர்களின் விண்வெளி கனவுகளுக்கு சிறகு முளைக்க வைக்கும்.'
          : 'That spaceport allows direct southerly launch trajectories! It drastically lowers fuel costs for small satellite startups and student cubesats.',
        timestamp: '01:10',
        soundCue: '[Inspiring BGM]'
      },
      {
        id: 'd5',
        speaker: 'Host A',
        speakerName: isTa ? 'அருண்' : 'Arun',
        text: isTa
          ? 'அற்புதமான தகவல்கள் கவிதா! இந்த உரையாடலைக் கேட்ட அனைத்து மாணவர்களுக்கும் நன்றி. மீண்டும் அடுத்த AI பாட்காஸ்டில் சந்திப்போம்!'
          : 'Fascinating breakdown Kavitha! Thank you everyone for tuning into our AI Podcast. Keep innovating until next time!',
        timestamp: '01:35',
        soundCue: '[Outro Fade]'
      }
    ]
  });

  // Handle Speech Synthesis Playback
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlayPodcast = () => {
    if (!('speechSynthesis' in window)) {
      alert(isTa ? 'உங்கள் உலாவி குரல் ஒலியை ஆதரிக்கவில்லை.' : 'Speech synthesis is not supported in this browser.');
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setActiveDialogueIndex(null);
      return;
    }

    setIsPlaying(true);
    speakNextDialogue(0);
  };

  const speakNextDialogue = (index: number) => {
    if (index >= podcastShow.script.length) {
      setIsPlaying(false);
      setActiveDialogueIndex(null);
      return;
    }

    setActiveDialogueIndex(index);
    const line = podcastShow.script[index];
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = selectedLanguage === 'ta' ? 'ta-IN' : 'en-US';
    utterance.rate = playbackSpeed;

    // Distinguish voice pitches for Host A vs Host B
    if (line.speaker === 'Host A') {
      utterance.pitch = 1.0;
    } else {
      utterance.pitch = 1.25; // slightly higher pitch for Host B
    }

    utterance.onend = () => {
      speakNextDialogue(index + 1);
    };

    utterance.onerror = () => {
      speakNextDialogue(index + 1);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Generate New AI Podcast Script
  const handleGeneratePodcast = () => {
    if (!topicInput.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      setPodcastShow({
        id: `POD-${Date.now()}`,
        topic: topicInput,
        title: `${topicInput} - AI Conversation`,
        language: selectedLanguage,
        hostAName: hostAName,
        hostBName: hostBName,
        durationEstimate: '2.5 mins',
        createdAt: new Date().toLocaleTimeString(),
        script: [
          {
            id: 'n1',
            speaker: 'Host A',
            speakerName: hostAName,
            text: isTa
              ? `வணக்கம்! இன்றைய அத்தியாயத்தில் நாம் ${topicInput} பற்றிய முக்கிய செய்திகளை ஆலோசிக்க உள்ளோம்.`
              : `Hello everyone! In today's episode, we discuss the core concepts of ${topicInput}.`,
            timestamp: '00:05',
            soundCue: '[Upbeat Intro Music]'
          },
          {
            id: 'n2',
            speaker: 'Host B',
            speakerName: hostBName,
            text: isTa
              ? `வணக்கம்! இந்த தலைப்பு இன்றைய மாணவர்களுக்கும் தொழில்நுட்ப பிரியர்களுக்கும் மிகவும் அவசியமான ஒன்று.`
              : `Hi Arun! This topic is absolutely essential for students, tech enthusiasts, and leaders today.`,
            timestamp: '00:25',
            soundCue: '[Engaged Tone]'
          },
          {
            id: 'n3',
            speaker: 'Host A',
            speakerName: hostAName,
            text: isTa
              ? `ஆமாம்! இதில் கவனிக்க வேண்டிய முக்கியமான விஷயம் என்னவென்றால், இதன் மூலம் நமது உற்பத்தித்திறன் பல மடங்கு அதிகரிக்கிறது.`
              : `Indeed! The most intriguing aspect is how these tools amplify productivity and problem-solving exponentially.`,
            timestamp: '00:50',
            soundCue: '[Analytical Tone]'
          },
          {
            id: 'n4',
            speaker: 'Host B',
            speakerName: hostBName,
            text: isTa
              ? `சரியாகச் சொன்னீர்கள். மேலும் பல புதிய வாய்ப்புகள் இதிலிருந்து உருவாகின்றன. நமது நேயர்களுக்கு இது பயனுள்ளதாக இருக்கும்!`
              : `Spot on! It opens up brand new horizons. Thank you to all our listeners for joining us today!`,
            timestamp: '01:15',
            soundCue: '[Outro Music]'
          }
        ]
      });
      setIsGenerating(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 border border-purple-900/50 text-white shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-inner">
              <Radio className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                  {isTa ? '🎙️ AI Audio Podcast & Lesson Studio' : '🎙️ AI Audio Podcast & Lesson Studio'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold uppercase">
                  Two-Person Audio Synthesis
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isTa
                  ? 'ஏதேனும் உரை அல்லது தலைப்பில் இருந்து இரண்டு நபர் AI உரையாடல் ஆடியோ பாட்காஸ்ட் உருவாக்கவும்.'
                  : 'Turn any topic into an engaging two-person conversational podcast script with realistic voice synthesis.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePlayPodcast}
              className={`px-5 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer ${
                isPlaying
                  ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                  : 'bg-purple-600 hover:bg-purple-500 text-white'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
              <span>
                {isPlaying
                  ? (isTa ? 'ஆடியோ பாட்காஸ்ட் நிறுத்து' : 'Pause Audio Broadcast')
                  : (isTa ? 'பாட்காஸ்ட் ஆடியோவை இயக்கு' : 'Play Full AI Podcast')}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form Setup */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isTa ? 'பாட்காஸ்ட் தலைப்பு & அமைப்புகள்' : 'Podcast Topic & Hosts Setup'}
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'உரையாடல் தலைப்பு (Topic):' : 'Topic or Content Text:'}
              </label>
              <textarea
                rows={3}
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-medium focus:outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isTa ? 'Host A பெயர்:' : 'Host 1 Name:'}
                </label>
                <input
                  type="text"
                  value={hostAName}
                  onChange={(e) => setHostAName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {isTa ? 'Host B பெயர்:' : 'Host 2 Name:'}
                </label>
                <input
                  type="text"
                  value={hostBName}
                  onChange={(e) => setHostBName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleGeneratePodcast}
              disabled={isGenerating}
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>
                {isGenerating
                  ? (isTa ? 'ஸ்கிரிப்ட் உருவாகிறது...' : 'Generating AI Script...')
                  : (isTa ? 'பாட்காஸ்ட் ஸ்கிரிப்ட் உருவாக்கு' : 'Generate 2-Host AI Script')}
              </span>
            </button>
          </div>
        </div>

        {/* Right Script & Player Studio */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            {/* Show Header */}
            <div className="flex flex-wrap items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {podcastShow.title}
                </h3>
                <p className="text-[11px] text-slate-500 font-mono">
                  {podcastShow.script.length} dialogue turns | Est Duration: {podcastShow.durationEstimate}
                </p>
              </div>

              {/* Audio Equalizer Visualizer during playback */}
              {isPlaying && (
                <div className="flex items-end gap-1 h-6 px-3 py-1 bg-purple-950/60 rounded-xl border border-purple-800">
                  <span className="w-1 bg-purple-400 h-3 animate-bounce"></span>
                  <span className="w-1 bg-purple-400 h-5 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1 bg-purple-400 h-2 animate-bounce [animation-delay:0.4s]"></span>
                  <span className="w-1 bg-purple-400 h-6 animate-bounce [animation-delay:0.1s]"></span>
                </div>
              )}
            </div>

            {/* Line-by-Line Dialogue Script Timeline */}
            <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
              {podcastShow.script.map((line, idx) => {
                const isActiveLine = activeDialogueIndex === idx;
                const isHostA = line.speaker === 'Host A';

                return (
                  <div
                    key={line.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isActiveLine
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/50 shadow-md ring-2 ring-purple-500/30'
                        : isHostA
                        ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60'
                        : 'border-slate-200 dark:border-slate-800 bg-indigo-50/50 dark:bg-indigo-950/20'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-2 mb-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                            isHostA
                              ? 'bg-blue-500/20 text-blue-600 dark:text-blue-300 border border-blue-500/30'
                              : 'bg-purple-500/20 text-purple-600 dark:text-purple-300 border border-purple-500/30'
                          }`}
                        >
                          🎙️ {line.speakerName}
                        </span>
                        {line.soundCue && (
                          <span className="text-[10px] font-mono italic text-amber-600 dark:text-amber-400">
                            {line.soundCue}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">{line.timestamp}</span>
                    </div>

                    <p className="text-xs md:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      {line.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
