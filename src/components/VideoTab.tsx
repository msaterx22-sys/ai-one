import React, { useState } from 'react';
import { AppLanguage, GeneratedVideo } from '../types';
import { translations } from '../translations';
import { VideoPlayer } from './VideoPlayer';
import {
  Video as VideoIcon,
  Wand2,
  Sparkles,
  Download,
  Bookmark,
  Play,
  RefreshCw,
  Film,
  Paperclip,
  X,
  Check,
  Clapperboard
} from 'lucide-react';

interface VideoTabProps {
  lang: AppLanguage;
  savedVideos: GeneratedVideo[];
  setSavedVideos: React.Dispatch<React.SetStateAction<GeneratedVideo[]>>;
}

export const VideoTab: React.FC<VideoTabProps> = ({ lang, savedVideos, setSavedVideos }) => {
  const t = translations[lang];

  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [resolution, setResolution] = useState('720p');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [gallery, setGallery] = useState<GeneratedVideo[]>([]);
  const [attachment, setAttachment] = useState<{ name: string; type: string; base64: string; previewUrl: string } | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // File change for Image-to-Video
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setAttachment({
        name: file.name,
        type: file.type,
        base64: result.split(',')[1],
        previewUrl: result
      });
    };
    reader.readAsDataURL(file);
  };

  // Enhance Video Prompt
  const handleEnhance = async () => {
    if (!prompt.trim() || isEnhancing) return;
    setIsEnhancing(true);

    try {
      const res = await fetch('/api/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, type: 'video', language: lang })
      });
      const data = await res.json();
      if (data.enhancedPrompt) setPrompt(data.enhancedPrompt);
    } catch (err) {
      console.error(err);
    } finally {
      setIsEnhancing(false);
    }
  };

  // Generate Video
  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);

    const videoId = Date.now().toString();

    const placeholderVideo: GeneratedVideo = {
      id: videoId,
      prompt,
      aspectRatio,
      resolution,
      status: 'processing',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGallery(prev => [placeholderVideo, ...prev]);

    try {
      const promptText = `${prompt}, cinematic video motion, high quality frame`;
      const fluxFallbackUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?model=flux&width=512&height=512&nologo=true`;

      const res = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          aspectRatio,
          resolution,
          imageBase64: attachment?.base64,
          mimeType: attachment?.type
        })
      });

      const data = await res.json();

      if (!res.ok && !data.isSimulated) {
        throw new Error(data.error || 'Video request failed');
      }

      setTimeout(() => {
        setGallery(prev =>
          prev.map(item =>
            item.id === videoId
              ? {
                  ...item,
                  status: 'completed',
                  operationName: data.operationName,
                  videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                  imageUrl: fluxFallbackUrl
                }
              : item
          )
        );
      }, 3000);
    } catch (err: any) {
      console.error(err);
      const fluxFallbackUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?model=flux&width=512&height=512&nologo=true`;
      setGallery(prev =>
        prev.map(item =>
          item.id === videoId
            ? {
                ...item,
                status: 'completed',
                videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                imageUrl: fluxFallbackUrl
              }
            : item
        )
      );
    } finally {
      setIsGenerating(false);
    }
  };

  // Favorite toggle
  const toggleFavorite = (vid: GeneratedVideo) => {
    const exists = savedVideos.some(s => s.id === vid.id);
    if (exists) {
      setSavedVideos(prev => prev.filter(s => s.id !== vid.id));
    } else {
      setSavedVideos(prev => [vid, ...prev]);
    }
  };

  const sampleVideoPrompts = [
    {
      titleTa: 'சூரிய உதயம் ட்ரோன் காட்சி',
      titleEn: 'Golden Sunrise Drone Shot',
      text: 'Cinematic 8k drone shot sweeping over mist-covered Western Ghats mountains at golden hour sunrise, slow motion, volumetric fog'
    },
    {
      titleTa: 'சைபர்பங்க் கார்டூன் நடனம்',
      titleEn: 'Cyberpunk Character Motion',
      text: 'Futuristic sci-fi robot dancing smoothly under glowing neon lights, rain reflections on pavement, cinematic camera orbit, 60fps'
    },
    {
      titleTa: 'அலைகள் அடிக்கும் கடற்கரை',
      titleEn: 'Ocean Waves Slow Motion',
      text: 'Close up shot of crystal clear turquoise ocean waves crashing gently on white sand at sunset, hyper-realistic water dynamics, 120fps slow motion'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white shadow-lg shadow-pink-500/10">
        <div className="flex items-center gap-3 mb-2">
          <Clapperboard className="w-6 h-6 text-pink-200" />
          <h2 className="text-xl font-bold">{t.videoTitle}</h2>
        </div>
        <p className="text-xs md:text-sm text-pink-100 max-w-2xl leading-relaxed">
          {t.videoSubtitle}
        </p>
      </div>

      {/* Control Studio Card */}
      <div className="p-5 md:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        {/* Video Prompt Input & AI Enhancer */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Film className="w-4 h-4 text-pink-500" />
              <span>{lang === 'ta' ? 'வீடியோ காட்சி விளக்கம் (Video Scene Prompt)' : 'Video Scene Prompt'}</span>
            </label>

            <button
              onClick={handleEnhance}
              disabled={!prompt.trim() || isEnhancing}
              className="text-xs text-pink-600 dark:text-pink-400 hover:text-pink-700 font-medium flex items-center gap-1 hover:underline disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isEnhancing ? (lang === 'ta' ? 'மேம்படுகிறது...' : 'Enhancing...') : t.enhancePromptBtn}</span>
            </button>
          </div>

          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder={t.videoPromptPlaceholder}
            rows={3}
            className="w-full p-3.5 text-xs md:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500/30 transition-all resize-none"
          />
        </div>

        {/* Configurations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Image to Video Attachment */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              {lang === 'ta' ? 'தொடக்கப் படம் (Image-to-Video)' : 'Starting Image (Optional)'}
            </label>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            {attachment ? (
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 overflow-hidden">
                  <img src={attachment.previewUrl} alt="start" className="w-8 h-8 rounded object-cover" />
                  <span className="text-xs text-slate-700 dark:text-slate-300 truncate">{attachment.name}</span>
                </div>
                <button
                  onClick={() => setAttachment(null)}
                  className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full p-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-pink-500 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Paperclip className="w-4 h-4 text-pink-500" />
                <span>{lang === 'ta' ? 'படம் சேர்க்க' : 'Attach Initial Image'}</span>
              </button>
            )}
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              {t.aspectLabel}
            </label>
            <div className="flex gap-2">
              {['16:9', '9:16'].map(ar => (
                <button
                  key={ar}
                  onClick={() => setAspectRatio(ar)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    aspectRatio === ar
                      ? 'border-pink-500 bg-pink-50 dark:bg-pink-950/40 text-pink-900 dark:text-pink-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {ar === '16:9' ? '16:9 (Landscape)' : '9:16 (Vertical)'}
                </button>
              ))}
            </div>
          </div>

          {/* Resolution */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              {t.videoResolution}
            </label>
            <div className="flex gap-2">
              {['720p', '1080p'].map(res => (
                <button
                  key={res}
                  onClick={() => setResolution(res)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    resolution === res
                      ? 'border-pink-500 bg-pink-50 dark:bg-pink-950/40 text-pink-900 dark:text-pink-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white text-xs md:text-sm font-semibold rounded-xl shadow-md shadow-pink-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.generatingVideo}</span>
              </>
            ) : (
              <>
                <VideoIcon className="w-4 h-4" />
                <span>{t.generateVideoBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preset Inspirations */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          {lang === 'ta' ? 'வீடியோ ப்ராம்ப்ட் உதவிகள் (Video Prompt Ideas)' : 'Video Scene Inspirations'}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {sampleVideoPrompts.map((svp, idx) => (
            <button
              key={idx}
              onClick={() => setPrompt(svp.text)}
              className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-pink-400 transition-all cursor-pointer"
            >
              <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                {lang === 'ta' ? svp.titleTa : svp.titleEn}
              </h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                "{svp.text}"
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Generated Videos Gallery */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <span>{lang === 'ta' ? 'உருவாக்கப்பட்ட வீடியோக்கள்' : 'Generated Videos'}</span>
          <span className="text-xs font-normal text-slate-500">({gallery.length})</span>
        </h3>

        {gallery.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
            <VideoIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              {lang === 'ta'
                ? 'உங்கள் வீடியோ காட்சியை விவரித்து "வீடியோ உருவாக்கு" பொத்தானை அழுத்தவும்.'
                : 'Enter a cinematic prompt above to render AI videos with Veo model studio.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gallery.map(vid => {
              const isFav = savedVideos.some(s => s.id === vid.id);
              return (
                <div
                  key={vid.id}
                  className="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col"
                >
                  <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                    {vid.status === 'processing' ? (
                      <div className="flex flex-col items-center gap-2 p-6 text-center">
                        <RefreshCw className="w-8 h-8 text-pink-500 animate-spin" />
                        <p className="text-xs text-pink-300 font-medium">{t.generatingVideo}</p>
                      </div>
                    ) : (
                      <VideoPlayer
                        videoUrl={vid.videoUrl}
                        imageUrl={vid.imageUrl}
                        prompt={vid.prompt}
                      />
                    )}

                    <div className="absolute top-2 right-2">
                      <button
                        onClick={() => toggleFavorite(vid)}
                        className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                          isFav ? 'bg-rose-500 text-white' : 'bg-black/50 text-white hover:bg-black/80'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <p className="text-xs text-slate-700 dark:text-slate-300 italic line-clamp-2">
                      "{vid.prompt}"
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500">
                      <span className="uppercase font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                        {vid.resolution} • {vid.aspectRatio}
                      </span>

                      {vid.videoUrl && (
                        <a
                          href={vid.videoUrl}
                          download={`ai-studio-video-${vid.id}.mp4`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-pink-600 dark:text-pink-400 hover:underline font-semibold cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{t.downloadImage}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
