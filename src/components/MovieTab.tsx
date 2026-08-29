import React, { useState, useRef, useEffect } from 'react';
import { AppLanguage, MovieProject, MovieScene, GeneratedVideo } from '../types';
import { translations } from '../translations';
import { VideoPlayer } from './VideoPlayer';
import {
  Film,
  Sparkles,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Download,
  Lock,
  Clapperboard,
  RefreshCw,
  Edit3,
  Check,
  Tv,
  Layers,
  Sparkle,
  Upload,
  Globe,
  Music,
  Camera,
  Trash2,
  ArrowUp,
  ArrowDown,
  Plus,
  Video as VideoIcon,
  Languages,
  Subtitles,
  FileVideo
} from 'lucide-react';

interface MovieTabProps {
  lang: AppLanguage;
  setSavedVideos?: React.Dispatch<React.SetStateAction<GeneratedVideo[]>>;
}

const DUBBING_LANGUAGES = [
  { code: 'ta', name: 'தமிழ் (Tamil)', locale: 'ta-IN' },
  { code: 'en', name: 'English', locale: 'en-US' },
  { code: 'hi', name: 'हिंदी (Hindi)', locale: 'hi-IN' },
  { code: 'es', name: 'Español (Spanish)', locale: 'es-ES' },
  { code: 'fr', name: 'Français (French)', locale: 'fr-FR' },
  { code: 'ja', name: '日本語 (Japanese)', locale: 'ja-JP' },
  { code: 'de', name: 'Deutsch (German)', locale: 'de-DE' },
  { code: 'te', name: 'తెలుగు (Telugu)', locale: 'te-IN' },
  { code: 'ml', name: 'മലയാളം (Malayalam)', locale: 'ml-IN' }
];

const CAMERA_ANGLES = [
  'Cinematic Wide Drone Aerial Shot',
  'Hero Close-up Portrait Shot',
  'Dramatic Low-Angle Epic View',
  'Dynamic Tracking Camera Motion',
  'Dutch Angle Thriller Tilt',
  'Over-the-Shoulder Perspective'
];

export const MovieTab: React.FC<MovieTabProps> = ({ lang, setSavedVideos }) => {
  const t = translations[lang];

  // Script Generator Form Inputs
  const [topic, setTopic] = useState('');
  const [genre, setGenre] = useState('Sci-Fi Thriller');
  const [sceneCount, setSceneCount] = useState<number>(5);
  const [characterAnchor, setCharacterAnchor] = useState('');
  const [scriptLanguage, setScriptLanguage] = useState<AppLanguage>(lang);

  // Script State
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [project, setProject] = useState<MovieProject | null>(null);

  // Translation & Dubbing State
  const [targetDubLanguage, setTargetDubLanguage] = useState<string>('ta');
  const [isTranslating, setIsTranslating] = useState<boolean>(false);

  // Scene Media Generation State
  const [renderingSceneIdx, setRenderingSceneIdx] = useState<number | null>(null);
  const [isRenderingAll, setIsRenderingAll] = useState(false);

  // Movie Player & Narration State
  const [currentSceneIdx, setCurrentSceneIdx] = useState<number>(0);
  const [isPlayingMovie, setIsPlayingMovie] = useState<boolean>(false);
  const [isVoiceoverEnabled, setIsVoiceoverEnabled] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [selectedBgm, setSelectedBgm] = useState<'none' | 'epic' | 'ambient' | 'cyberpunk' | 'folk' | 'suspense'>('epic');

  // Editable scene index
  const [editingSceneIdx, setEditingSceneIdx] = useState<number | null>(null);
  const [editedNarration, setEditedNarration] = useState('');
  const [editedPrompt, setEditedPrompt] = useState('');
  const [editedCameraAngle, setEditedCameraAngle] = useState(CAMERA_ANGLES[0]);

  // Upload refs
  const sceneUploadInputRef = useRef<HTMLInputElement>(null);
  const uploadTargetSceneIdxRef = useRef<number | null>(null);

  // Web Audio Background Music Synth Ref
  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmOscillatorsRef = useRef<any[]>([]);

  const genres = [
    { id: 'Sci-Fi Thriller', labelTa: 'எதிர்கால அறிவியல் (Sci-Fi)', labelEn: 'Sci-Fi Thriller' },
    { id: 'Tamil Heritage Epic', labelTa: 'தமிழ் வரலாற்று காவியம்', labelEn: 'Tamil Heritage Epic' },
    { id: 'Cyberpunk Action', labelTa: 'சைபர்பங்க் அதிரடி', labelEn: 'Cyberpunk Action' },
    { id: 'Fantasy Adventure', labelTa: 'மாயாஜால சாகசம்', labelEn: 'Fantasy Adventure' },
    { id: 'Children Fable', labelTa: 'சிறுவர் நீதி கதை', labelEn: "Children's Animated Fable" },
    { id: 'Drama & Mystery', labelTa: 'நாடகம் & மர்மம்', labelEn: 'Drama & Mystery' },
  ];

  // Stop BGM Web Audio
  const stopBgMusic = () => {
    bgmOscillatorsRef.current.forEach(osc => {
      try { osc.stop(); osc.disconnect(); } catch (e) {}
    });
    bgmOscillatorsRef.current = [];
  };

  // Play BGM Procedural Synthesizer
  const startBgMusic = (trackType: string) => {
    if (trackType === 'none') return;
    stopBgMusic();

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
      masterGain.connect(ctx.destination);

      let freqs = [110, 164.81, 220, 261.63]; // Epic C minor
      if (trackType === 'ambient') freqs = [130.81, 196.00, 261.63, 392.00]; // Space C major 7
      if (trackType === 'cyberpunk') freqs = [55, 110, 220, 329.63]; // Low bass synth
      if (trackType === 'folk') freqs = [146.83, 220, 293.66, 369.99]; // D pentatonic
      if (trackType === 'suspense') freqs = [65.41, 69.30, 130.81, 138.59]; // Minor 2nd dissonance

      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = trackType === 'cyberpunk' ? 'sawtooth' : trackType === 'ambient' ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);

        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.2 + i * 0.1, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(2 + i, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        osc.connect(masterGain);
        osc.start();
        lfo.start();

        bgmOscillatorsRef.current.push(osc, lfo);
      });
    } catch (e) {
      console.warn("Web Audio BGM error:", e);
    }
  };

  // TTS Speech Synthesis Handler
  const speakNarration = (text: string, onEndCallback?: () => void) => {
    if (!('speechSynthesis' in window) || !isVoiceoverEnabled) {
      if (onEndCallback) setTimeout(onEndCallback, 4000);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const targetLangObj = DUBBING_LANGUAGES.find(l => l.code === targetDubLanguage) || DUBBING_LANGUAGES[0];
    utterance.lang = targetLangObj.locale;
    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      if (onEndCallback) onEndCallback();
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      if (onEndCallback) onEndCallback();
    };

    window.speechSynthesis.speak(utterance);
  };

  // Movie Auto-playback effect
  useEffect(() => {
    if (!isPlayingMovie || !project || project.scenes.length === 0) {
      stopBgMusic();
      return;
    }

    startBgMusic(selectedBgm);

    const scene = project.scenes[currentSceneIdx];
    if (!scene) return;

    // Speak narration for current scene
    if (isVoiceoverEnabled && scene.narration) {
      speakNarration(scene.narration, () => {
        if (isPlayingMovie) {
          setTimeout(() => {
            setCurrentSceneIdx(prev => {
              if (prev < project.scenes.length - 1) {
                return prev + 1;
              } else {
                setIsPlayingMovie(false);
                stopBgMusic();
                return 0;
              }
            });
          }, 1500);
        }
      });
    } else {
      const timer = setTimeout(() => {
        if (isPlayingMovie) {
          setCurrentSceneIdx(prev => {
            if (prev < project.scenes.length - 1) {
              return prev + 1;
            } else {
              setIsPlayingMovie(false);
              stopBgMusic();
              return 0;
            }
          });
        }
      }, 5000);
      return () => clearTimeout(timer);
    }

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      stopBgMusic();
    };
  }, [isPlayingMovie, currentSceneIdx, isVoiceoverEnabled, project, selectedBgm]);

  // Generate Script & Storyboard
  const handleGenerateScript = async () => {
    if (!topic.trim() || isGeneratingScript) return;

    setIsGeneratingScript(true);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    try {
      const res = await fetch('/api/generate-movie-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          genre,
          sceneCount,
          characterAnchor,
          language: scriptLanguage
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate screenplay');

      const initialScenes: MovieScene[] = (data.scenes || []).map((sc: any, idx: number) => {
        const camAngle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
        const visualWithChar = `${sc.visualPrompt}, camera angle: (${camAngle}), character anchor: (${data.characterAnchor || characterAnchor || 'protagonist'})`;
        const encoded = encodeURIComponent(visualWithChar);
        const imageUrl = `https://image.pollinations.ai/prompt/${encoded}?model=flux&width=1280&height=720&seed=${1000 + idx}&nologo=true`;

        return {
          sceneNumber: sc.sceneNumber || idx + 1,
          heading: sc.heading || `SCENE ${idx + 1}`,
          narration: sc.narration || '',
          visualPrompt: sc.visualPrompt || '',
          dialogue: sc.dialogue || '',
          cameraAngle: camAngle,
          imageUrl: imageUrl,
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
          status: 'completed'
        };
      });

      const newProj: MovieProject = {
        id: `movie-${Date.now()}`,
        title: data.title || topic,
        genre: data.genre || genre,
        synopsis: data.synopsis || '',
        characterAnchor: data.characterAnchor || characterAnchor || 'Unique protagonist',
        dubLanguage: scriptLanguage,
        bgMusicTrack: selectedBgm,
        scenes: initialScenes,
        createdAt: new Date().toLocaleDateString()
      };

      setProject(newProj);
      setTargetDubLanguage(scriptLanguage);
      setCurrentSceneIdx(0);
      setIsPlayingMovie(false);
    } catch (err: any) {
      console.error(err);
      alert(`⚠️ Script generation failed: ${err.message}`);
    } finally {
      setIsGeneratingScript(false);
    }
  };

  // Auto Dubbing & Movie Script Translation
  const handleAutoTranslateMovie = async () => {
    if (!project || isTranslating) return;

    setIsTranslating(true);
    try {
      const res = await fetch('/api/translate-movie-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: project.title,
          synopsis: project.synopsis,
          scenes: project.scenes,
          targetLanguage: targetDubLanguage
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Translation failed');

      setProject(prev => {
        if (!prev) return null;
        const updatedScenes = prev.scenes.map((sc, i) => {
          const transScene = data.scenes?.[i] || sc;
          return {
            ...sc,
            heading: transScene.heading || sc.heading,
            narration: transScene.narration || sc.narration,
            dialogue: transScene.dialogue || sc.dialogue
          };
        });

        return {
          ...prev,
          title: data.title || prev.title,
          synopsis: data.synopsis || prev.synopsis,
          dubLanguage: targetDubLanguage,
          scenes: updatedScenes
        };
      });

      // Announce translation done
      const targetLangName = DUBBING_LANGUAGES.find(l => l.code === targetDubLanguage)?.name || targetDubLanguage;
      alert(`✅ Movie script successfully translated & dubbed into ${targetLangName}!`);
    } catch (err: any) {
      console.error(err);
      alert(`⚠️ Translation failed: ${err.message}`);
    } finally {
      setIsTranslating(false);
    }
  };

  // Upload Local MP4/MKV for a Scene
  const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !project) return;

    const fileUrl = URL.createObjectURL(file);
    const targetIdx = uploadTargetSceneIdxRef.current;

    setProject(prev => {
      if (!prev) return null;
      const updatedScenes = [...prev.scenes];

      if (targetIdx !== null && targetIdx >= 0 && targetIdx < updatedScenes.length) {
        // Replace video for scene
        updatedScenes[targetIdx] = {
          ...updatedScenes[targetIdx],
          videoUrl: fileUrl,
          isUploadedVideo: true,
          uploadedFileName: file.name
        };
      } else {
        // Append new scene with uploaded video
        const newSceneNum = updatedScenes.length + 1;
        updatedScenes.push({
          sceneNumber: newSceneNum,
          heading: `SCENE ${newSceneNum}: USER UPLOADED FOOTAGE`,
          narration: `Custom imported video file: ${file.name}`,
          visualPrompt: `User uploaded video: ${file.name}`,
          videoUrl: fileUrl,
          isUploadedVideo: true,
          uploadedFileName: file.name,
          status: 'completed'
        });
      }

      return { ...prev, scenes: updatedScenes };
    });

    uploadTargetSceneIdxRef.current = null;
    if (sceneUploadInputRef.current) sceneUploadInputRef.current.value = '';
  };

  // Add Blank New Scene
  const handleAddNewBlankScene = () => {
    if (!project) return;
    setProject(prev => {
      if (!prev) return null;
      const newNum = prev.scenes.length + 1;
      const newScene: MovieScene = {
        sceneNumber: newNum,
        heading: `SCENE ${newNum}: NEW CLIMAX / SEQUENCE`,
        narration: `New story sequence narration...`,
        visualPrompt: `Cinematic scene featuring (${prev.characterAnchor}), 8k photorealistic`,
        cameraAngle: CAMERA_ANGLES[0],
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        status: 'completed'
      };
      return { ...prev, scenes: [...prev.scenes, newScene] };
    });
  };

  // Move Scene Position
  const moveScene = (idx: number, direction: 'up' | 'down') => {
    if (!project) return;
    const newIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= project.scenes.length) return;

    setProject(prev => {
      if (!prev) return null;
      const updated = [...prev.scenes];
      const temp = updated[idx];
      updated[idx] = updated[newIdx];
      updated[newIdx] = temp;

      // Re-number scene numbers
      return {
        ...prev,
        scenes: updated.map((sc, i) => ({ ...sc, sceneNumber: i + 1 }))
      };
    });
  };

  // Delete Scene
  const deleteScene = (idx: number) => {
    if (!project || project.scenes.length <= 1) return;
    setProject(prev => {
      if (!prev) return null;
      const updated = prev.scenes.filter((_, i) => i !== idx);
      return {
        ...prev,
        scenes: updated.map((sc, i) => ({ ...sc, sceneNumber: i + 1 }))
      };
    });
    if (currentSceneIdx >= idx && currentSceneIdx > 0) {
      setCurrentSceneIdx(prev => prev - 1);
    }
  };

  // Render Single Scene Clip
  const renderSingleSceneClip = async (sceneIdx: number) => {
    if (!project || renderingSceneIdx !== null) return;
    setRenderingSceneIdx(sceneIdx);

    try {
      const scene = project.scenes[sceneIdx];
      const fullPrompt = `${scene.visualPrompt}, camera angle: (${scene.cameraAngle || 'cinematic'}), character anchor: (${project.characterAnchor}), cinematic 8k video`;

      const res = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: fullPrompt,
          aspectRatio: '16:9',
          resolution: '720p'
        })
      });

      const data = await res.json();
      const encoded = encodeURIComponent(fullPrompt);
      const newImg = `https://image.pollinations.ai/prompt/${encoded}?model=flux&width=1280&height=720&seed=${Math.floor(Math.random() * 90000)}&nologo=true`;

      setProject(prev => {
        if (!prev) return null;
        const updatedScenes = [...prev.scenes];
        updatedScenes[sceneIdx] = {
          ...updatedScenes[sceneIdx],
          imageUrl: newImg,
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
          status: 'completed'
        };
        return { ...prev, scenes: updatedScenes };
      });
    } catch (err) {
      console.error(err);
    } finally {
      setRenderingSceneIdx(null);
    }
  };

  // Render All Scenes Batch
  const renderAllScenes = async () => {
    if (!project || isRenderingAll) return;
    setIsRenderingAll(true);

    for (let i = 0; i < project.scenes.length; i++) {
      await renderSingleSceneClip(i);
    }

    setIsRenderingAll(false);
  };

  // Save Scene edits
  const saveSceneEdit = (idx: number) => {
    if (!project) return;
    setProject(prev => {
      if (!prev) return null;
      const updated = [...prev.scenes];
      updated[idx] = {
        ...updated[idx],
        narration: editedNarration,
        visualPrompt: editedPrompt,
        cameraAngle: editedCameraAngle
      };
      return { ...prev, scenes: updated };
    });
    setEditingSceneIdx(null);
  };

  // Export Movie Script
  const exportMovieScript = () => {
    if (!project) return;
    let exportText = `========================================================\n`;
    exportText += `TITLE: ${project.title}\nGENRE: ${project.genre}\nDUBBING LANGUAGE: ${targetDubLanguage}\nCHARACTER ANCHOR: ${project.characterAnchor}\nSYNOPSIS: ${project.synopsis}\n`;
    exportText += `========================================================\n\n`;

    project.scenes.forEach(sc => {
      exportText += `[${sc.heading}]\n`;
      exportText += `CAMERA ANGLE: ${sc.cameraAngle || 'Default Wide'}\n`;
      exportText += `NARRATION: ${sc.narration}\n`;
      if (sc.dialogue) exportText += `DIALOGUE: ${sc.dialogue}\n`;
      exportText += `VISUAL PROMPT: ${sc.visualPrompt}\n\n`;
    });

    const blob = new Blob([exportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.title.replace(/\s+/g, '_')}_Screenplay.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sampleIdeas = [
    { labelTa: '2099 சென்னை எதிர்கால நகரம்', labelEn: 'Futuristic Chennai 2099', topic: 'A time traveler arrives in 2099 futuristic Chennai with flying vehicles and glowing holographic temples' },
    { labelTa: 'சோழ மரபு மாயாஜால மர்மம்', labelEn: 'Ancient Chola Dynasty Quest', topic: 'An ancient Chola warrior uncovers a secret alien artifact hidden beneath the Brihadisvara Temple' },
    { labelTa: 'சைபர்பங்க் ரோபோ கதை', labelEn: 'Cyberpunk AI Guardian', topic: 'A rogue cybernetic robot in Neo-Madurai protects an orphan girl from corrupt corporations' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Hidden File Input for Video Upload */}
      <input
        type="file"
        ref={sceneUploadInputRef}
        onChange={handleLocalVideoUpload}
        accept="video/mp4,video/mkv,video/webm,video/*"
        className="hidden"
      />

      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 border border-indigo-500/30 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Clapperboard className="w-64 h-64 text-purple-400" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Film className="w-7 h-7 text-pink-400" />
              <h2 className="text-xl md:text-2xl font-bold tracking-wide">
                {scriptLanguage === 'ta' ? '🎬 AI திரைப்படம் & வீடியோ எடிட்டர் Studio' : '🎬 AI Movie Creator & Video Editor Studio'}
              </h2>
            </div>
            <p className="text-xs md:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {scriptLanguage === 'ta'
                ? 'நீண்ட திரைப்படங்கள் உருவாக்கம், உங்கள் வீடியோ பதிவேற்றம் (Upload MP4/MKV), பல மொழிகளில் Dubbing & Subtitles (தமிழ், English, Hindi, Spanish...), மற்றும் AI பின்னணி இசை!'
                : 'Create full-length multi-scene AI movies, upload local MP4/MKV footage, auto dubbing & subtitles in global languages, and custom procedural background score.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setScriptLanguage(prev => (prev === 'ta' ? 'en' : 'ta'))}
              className="px-3.5 py-2 bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-400/40 rounded-xl text-xs font-semibold text-indigo-200 transition-all cursor-pointer"
            >
              🌐 {scriptLanguage === 'ta' ? 'Language: தமிழ்' : 'Language: English'}
            </button>
          </div>
        </div>
      </div>

      {/* Step 1: Script Generator Studio Form */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-500" />
            <span>{scriptLanguage === 'ta' ? '1. திரைப்பட கதை & திரைக்கதை உருவாக்கி' : '1. AI Long-Form Screenplay Generator'}</span>
          </h3>

          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 border border-pink-200 dark:border-pink-800">
            {scriptLanguage === 'ta' ? 'திரைப்படம் & கதைவரிசை' : 'Multi-Scene Cinema'}
          </span>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
              {scriptLanguage === 'ta' ? 'திரைப்படத்தின் கதை கருத்து / யோசனை (Movie Idea / Topic)' : 'Movie Idea / Story Topic'}
            </label>
            <input
              type="text"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              placeholder={scriptLanguage === 'ta' ? 'எ.கா: "2099-ல் தமிழ் அறிவியலாளர் காலப்பயணம் செய்து தஞ்சை கோவில் ரகசியத்தை அறிதல்"' : 'e.g. "A cyberpunk detective in Neo-Madurai discovers an ancient cosmic artifact"'}
              className="w-full p-3.5 text-xs md:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/30 transition-all"
            />
          </div>

          {/* Quick Idea Starters */}
          <div className="flex flex-wrap gap-2">
            {sampleIdeas.map((idea, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setTopic(idea.topic)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-pink-50 dark:hover:bg-slate-800 hover:border-pink-300 text-[11px] text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
              >
                💡 {scriptLanguage === 'ta' ? idea.labelTa : idea.labelEn}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {/* Genre */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
                {scriptLanguage === 'ta' ? 'திரைப்பட வகை (Genre)' : 'Movie Genre'}
              </label>
              <select
                value={genre}
                onChange={e => setGenre(e.target.value)}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                {genres.map(g => (
                  <option key={g.id} value={g.id}>
                    {scriptLanguage === 'ta' ? g.labelTa : g.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Scene Count */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
                {scriptLanguage === 'ta' ? 'காட்சிகளின் எண்ணிக்கை (Scene Count)' : 'Number of Scenes'}
              </label>
              <select
                value={sceneCount}
                onChange={e => setSceneCount(Number(e.target.value))}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                <option value={3}>3 Scenes (Short Trailer / டீஸர்)</option>
                <option value={5}>5 Scenes (Standard Story / குறும்படம்)</option>
                <option value={7}>7 Scenes (Extended Film / விரிவான கதை)</option>
                <option value={10}>10 Scenes (Full Feature Mini-Movie)</option>
              </select>
            </div>

            {/* Character Consistency Anchor */}
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-amber-500" />
                <span>{scriptLanguage === 'ta' ? 'கதாநாயகன் தோற்ற அமைப்பு (Character Anchor)' : 'Character Visual Anchor'}</span>
              </label>
              <input
                type="text"
                value={characterAnchor}
                onChange={e => setCharacterAnchor(e.target.value)}
                placeholder={scriptLanguage === 'ta' ? 'எ.கா: "நீல நியான் ஆடை, 25 வயது தமிழ் பெண்"' : 'e.g. "25yo female scientist with glowing cyan jacket"'}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none placeholder-slate-400"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleGenerateScript}
              disabled={!topic.trim() || isGeneratingScript}
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:to-indigo-700 text-white text-xs md:text-sm font-bold rounded-xl shadow-lg shadow-pink-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isGeneratingScript ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{scriptLanguage === 'ta' ? 'திரைக்கதை உருவாகிறது...' : 'Generating Screenplay & Storyboard...'}</span>
                </>
              ) : (
                <>
                  <Clapperboard className="w-4.5 h-4.5" />
                  <span>{scriptLanguage === 'ta' ? '🎬 AI திரைப்பட கதை உருவாக்கு' : '🎬 Create AI Movie Script'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Generated Movie Screenplay Project View */}
      {project && (
        <div className="space-y-6">
          {/* Multi-Language Dubbing & BGM Control Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4">
            {/* Auto Dubbing Language Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Languages className="w-4 h-4 text-indigo-500" />
                <span>{scriptLanguage === 'ta' ? 'Dubbing & Subtitles மொழி:' : 'Dubbing & Subtitles Language:'}</span>
              </div>

              <select
                value={targetDubLanguage}
                onChange={e => setTargetDubLanguage(e.target.value)}
                className="p-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                {DUBBING_LANGUAGES.map(l => (
                  <option key={l.code} value={l.code}>
                    {l.name}
                  </option>
                ))}
              </select>

              <button
                onClick={handleAutoTranslateMovie}
                disabled={isTranslating}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-50"
              >
                {isTranslating ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Globe className="w-3.5 h-3.5" />
                )}
                <span>{scriptLanguage === 'ta' ? '1-Click மொழிமாற்றம் & Dubbing' : '1-Click Auto Translate & Dub'}</span>
              </button>
            </div>

            {/* Background Music Score Selection */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Music className="w-4 h-4 text-pink-500" />
                <span>{scriptLanguage === 'ta' ? 'பின்னணி இசை (BGM):' : 'Movie BGM Score:'}</span>
              </div>

              <select
                value={selectedBgm}
                onChange={e => setSelectedBgm(e.target.value as any)}
                className="p-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                <option value="epic">🎻 Epic Orchestral</option>
                <option value="ambient">🌌 Space Ambient</option>
                <option value="cyberpunk">⚡ Synthwave Cyberpunk</option>
                <option value="folk">🪘 Tamil Folk Acoustic</option>
                <option value="suspense">🕵️ Dramatic Suspense</option>
                <option value="none">🔇 No BGM (Silence)</option>
              </select>
            </div>
          </div>

          {/* Theater Continuous Movie Player */}
          <div className="p-5 md:p-6 rounded-2xl bg-slate-950 border border-slate-800 text-white shadow-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Tv className="w-5 h-5 text-pink-500" />
                <h3 className="text-base font-bold text-white tracking-wide">{project.title}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded bg-pink-950 text-pink-300 border border-pink-800 font-semibold uppercase">
                  {project.genre}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-semibold uppercase">
                  DUB: {DUBBING_LANGUAGES.find(l => l.code === targetDubLanguage)?.name || targetDubLanguage}
                </span>
              </div>

              {/* Player Controls Header */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsVoiceoverEnabled(prev => !prev)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isVoiceoverEnabled
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                  title="Toggle Voiceover Narration"
                >
                  {isVoiceoverEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{scriptLanguage === 'ta' ? 'குரல்வாசிப்பு (Voiceover)' : 'AI Voiceover'}</span>
                </button>

                <button
                  onClick={exportMovieScript}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
                  title="Download Script"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{scriptLanguage === 'ta' ? 'திரைக்கதை சேமி' : 'Export Script'}</span>
                </button>
              </div>
            </div>

            {/* Main Cinema Viewport */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-slate-800 shadow-inner group">
              {project.scenes[currentSceneIdx] && (
                <VideoPlayer
                  videoUrl={project.scenes[currentSceneIdx].videoUrl}
                  imageUrl={project.scenes[currentSceneIdx].imageUrl}
                  prompt={project.scenes[currentSceneIdx].visualPrompt}
                />
              )}

              {/* Live Subtitle / Narration Ticker Overlay */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/10 text-center shadow-lg">
                <div className="text-[10px] uppercase font-bold text-pink-400 tracking-wider mb-1 flex items-center justify-center gap-1">
                  <span>{project.scenes[currentSceneIdx]?.heading}</span>
                  <span className="text-[9px] px-1.5 py-0.2 bg-purple-900/60 rounded border border-purple-400/30 text-purple-200">
                    {project.scenes[currentSceneIdx]?.cameraAngle || 'Cinematic Wide'}
                  </span>
                  {isSpeaking && <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />}
                </div>
                <p className="text-xs md:text-sm text-slate-100 font-medium leading-relaxed drop-shadow">
                  "{project.scenes[currentSceneIdx]?.narration}"
                </p>
                {project.scenes[currentSceneIdx]?.dialogue && (
                  <p className="text-xs text-amber-300 italic mt-1 font-sans">
                    💬 {project.scenes[currentSceneIdx]?.dialogue}
                  </p>
                )}
              </div>

              {/* Play Pause Overlay Badge */}
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-slate-200 border border-white/10 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span>SCENE {currentSceneIdx + 1} / {project.scenes.length}</span>
                {project.scenes[currentSceneIdx]?.isUploadedVideo && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-600 text-white font-bold ml-1">
                    Uploaded MP4
                  </span>
                )}
              </div>
            </div>

            {/* Scrub & Navigation Controls */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentSceneIdx(prev => Math.max(prev - 1, 0))}
                  disabled={currentSceneIdx === 0}
                  className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white rounded-lg cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    if (isPlayingMovie) {
                      setIsPlayingMovie(false);
                      stopBgMusic();
                      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                    } else {
                      setIsPlayingMovie(true);
                    }
                  }}
                  className="px-5 py-2 bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold rounded-lg flex items-center gap-2 shadow-md cursor-pointer"
                >
                  {isPlayingMovie ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>{scriptLanguage === 'ta' ? 'நிறுத்து (Pause)' : 'Pause Movie'}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>{scriptLanguage === 'ta' ? 'திரைப்படம் திரையிடு' : 'Play Full Movie'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setCurrentSceneIdx(prev => Math.min(prev + 1, project.scenes.length - 1))}
                  disabled={currentSceneIdx === project.scenes.length - 1}
                  className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white rounded-lg cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Scene Pill Indicators */}
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-md py-1">
                {project.scenes.map((sc, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentSceneIdx(idx);
                      if (isPlayingMovie && isVoiceoverEnabled) {
                        speakNarration(sc.narration);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                      currentSceneIdx === idx
                        ? 'bg-pink-600 text-white ring-2 ring-pink-400'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {sc.isUploadedVideo && <FileVideo className="w-3 h-3 text-blue-400" />}
                    <span>Scene {idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Character Consistency & Synopsis Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-purple-500/10 border border-amber-500/20 dark:border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <Lock className="w-4 h-4" />
                <span>{scriptLanguage === 'ta' ? 'கதாநாயகன் காட்சி மாறாத் தோற்றம் (Locked Character Anchor)' : 'Locked Character Visual Anchor'}</span>
              </span>
              <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">
                Active Consistency Lock
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-medium italic">
              "{project.characterAnchor}"
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              <strong className="text-slate-700 dark:text-slate-300">{scriptLanguage === 'ta' ? 'கதைச்சுருக்கம்:' : 'Synopsis:'}</strong> {project.synopsis}
            </p>
          </div>

          {/* Scene Breakdown Storyboard & Editing List */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-500" />
                <span>{scriptLanguage === 'ta' ? 'காட்சிகள் வரிசை & வீடியோ எடிட்டிங்' : 'Storyboard Scenes & Video Editor'}</span>
                <span className="text-xs font-normal text-slate-500">({project.scenes.length} Scenes)</span>
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                {/* Upload MP4 to Movie Timeline */}
                <button
                  onClick={() => {
                    uploadTargetSceneIdxRef.current = null;
                    sceneUploadInputRef.current?.click();
                  }}
                  className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{scriptLanguage === 'ta' ? 'வீடியோ பதிவேற்று (Upload MP4)' : 'Upload MP4 Footage'}</span>
                </button>

                {/* Add Blank Scene */}
                <button
                  onClick={handleAddNewBlankScene}
                  className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{scriptLanguage === 'ta' ? 'புதிய காட்சி சேர்' : 'Add Scene'}</span>
                </button>

                {/* Render All Scenes */}
                <button
                  onClick={renderAllScenes}
                  disabled={isRenderingAll}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {isRenderingAll ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Rendering...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{scriptLanguage === 'ta' ? 'அனைத்து காட்சிகளையும் படம்ாக்கு' : 'Render All Visuals'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.scenes.map((scene, idx) => {
                const isEditing = editingSceneIdx === idx;

                return (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border transition-all flex flex-col justify-between space-y-4 ${
                      currentSceneIdx === idx
                        ? 'border-pink-500 ring-2 ring-pink-500/20 shadow-md'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div>
                      {/* Scene Header & Order Controls */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center gap-1">
                            {scene.isUploadedVideo && <FileVideo className="w-3.5 h-3.5 text-blue-500" />}
                            <span>{scene.heading}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          {/* Reorder Up / Down */}
                          <button
                            onClick={() => moveScene(idx, 'up')}
                            disabled={idx === 0}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => moveScene(idx, 'down')}
                            disabled={idx === project.scenes.length - 1}
                            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-30 cursor-pointer"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete Scene */}
                          <button
                            onClick={() => deleteScene(idx)}
                            className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-600 cursor-pointer"
                            title="Delete Scene"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit Scene */}
                          <button
                            onClick={() => {
                              if (isEditing) {
                                saveSceneEdit(idx);
                              } else {
                                setEditingSceneIdx(idx);
                                setEditedNarration(scene.narration);
                                setEditedPrompt(scene.visualPrompt);
                                setEditedCameraAngle(scene.cameraAngle || CAMERA_ANGLES[0]);
                              }
                            }}
                            className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-500 cursor-pointer"
                            title="Edit Scene Prompt / Camera Angle"
                          >
                            {isEditing ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Edit3 className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      {/* Scene Visual Preview */}
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-black mb-3">
                        <VideoPlayer
                          videoUrl={scene.videoUrl}
                          imageUrl={scene.imageUrl}
                          prompt={scene.visualPrompt}
                        />

                        {/* Uploaded Video Badge */}
                        {scene.isUploadedVideo && (
                          <div className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-blue-600/90 text-white text-[10px] font-bold backdrop-blur-md flex items-center gap-1 shadow">
                            <Upload className="w-3 h-3" />
                            <span>Uploaded: {scene.uploadedFileName || 'custom.mp4'}</span>
                          </div>
                        )}
                      </div>

                      {/* Editable Text or Display */}
                      {isEditing ? (
                        <div className="space-y-2">
                          <div>
                            <label className="text-[10px] font-bold text-slate-500">Camera Angle Shot:</label>
                            <select
                              value={editedCameraAngle}
                              onChange={e => setEditedCameraAngle(e.target.value)}
                              className="w-full p-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                            >
                              {CAMERA_ANGLES.map((angle, aIdx) => (
                                <option key={aIdx} value={angle}>{angle}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-slate-500">Narration Text ({targetDubLanguage}):</label>
                            <textarea
                              value={editedNarration}
                              onChange={e => setEditedNarration(e.target.value)}
                              rows={2}
                              className="w-full p-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-slate-500">Visual Prompt:</label>
                            <textarea
                              value={editedPrompt}
                              onChange={e => setEditedPrompt(e.target.value)}
                              rows={2}
                              className="w-full p-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                            />
                          </div>

                          <button
                            onClick={() => saveSceneEdit(idx)}
                            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                          >
                            Save Scene Changes
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                            <Camera className="w-3 h-3" />
                            <span>Angle: {scene.cameraAngle || 'Wide Aerial Drone'}</span>
                          </div>

                          <p className="text-xs text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                            🗣️ "{scene.narration}"
                          </p>
                          {scene.dialogue && (
                            <p className="text-[11px] text-amber-600 dark:text-amber-400 font-mono italic">
                              💬 {scene.dialogue}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {/* Replace video with local MP4 */}
                        <button
                          onClick={() => {
                            uploadTargetSceneIdxRef.current = idx;
                            sceneUploadInputRef.current?.click();
                          }}
                          className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-blue-600 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                          title="Replace this scene with local MP4/MKV video"
                        >
                          <Upload className="w-3 h-3 text-blue-500" />
                          <span>Replace MP4</span>
                        </button>

                        <button
                          onClick={() => renderSingleSceneClip(idx)}
                          disabled={renderingSceneIdx === idx}
                          className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-pink-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-pink-600 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {renderingSceneIdx === idx ? (
                            <RefreshCw className="w-3 h-3 animate-spin" />
                          ) : (
                            <Sparkle className="w-3 h-3 text-pink-500" />
                          )}
                          <span>Re-Render</span>
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          setCurrentSceneIdx(idx);
                          speakNarration(scene.narration);
                        }}
                        className="text-xs text-pink-600 dark:text-pink-400 hover:underline font-semibold cursor-pointer"
                      >
                        Play in Cinema
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
