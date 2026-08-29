import React, { useState, useRef } from 'react';
import { AppLanguage, GeneratedImage } from '../types';
import { translations } from '../translations';
import {
  Wand2,
  Image as ImageIcon,
  Download,
  Bookmark,
  Sparkles,
  RefreshCw,
  Check,
  Zap,
  Paperclip,
  X
} from 'lucide-react';

interface ImageTabProps {
  lang: AppLanguage;
  savedImages: GeneratedImage[];
  setSavedImages: React.Dispatch<React.SetStateAction<GeneratedImage[]>>;
}

export const ImageTab: React.FC<ImageTabProps> = ({ lang, savedImages, setSavedImages }) => {
  const t = translations[lang];

  const [prompt, setPrompt] = useState('');
  const [engine, setEngine] = useState<'pollinations' | 'gemini'>('pollinations');
  const [style, setStyle] = useState('photorealistic');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);
  const [refImage, setRefImage] = useState<{ name: string; base64: string; previewUrl: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const styleOptions = [
    { id: 'photorealistic', labelTa: 'இயற்கையான படம்', labelEn: 'Photorealistic', icon: '📸' },
    { id: 'cyberpunk', labelTa: 'நியோன் சைபர்பங்க்', labelEn: 'Cyberpunk Sci-Fi', icon: '🌃' },
    { id: 'anime', labelTa: 'அனிமே பாணி', labelEn: 'Anime Art', icon: '🎨' },
    { id: 'tamil-art', labelTa: 'தமிழ் பாரம்பரிய கலை', labelEn: 'Tamil Heritage Art', icon: '🛕' },
    { id: '3d-render', labelTa: '3D மாடல்', labelEn: '3D Octane Render', icon: '🧊' },
    { id: 'oil-painting', labelTa: 'எண்ணெய் ஓவியம்', labelEn: 'Oil Painting', icon: '🖌️' },
    { id: 'pixel-art', labelTa: 'பிக்சல் ஆர்ட்', labelEn: 'Pixel Art', icon: '👾' },
  ];

  const aspectRatios = [
    { id: '1:1', label: '1:1 (Square)' },
    { id: '16:9', label: '16:9 (Landscape)' },
    { id: '9:16', label: '9:16 (Story/Reels)' },
    { id: '4:3', label: '4:3 (Standard)' },
    { id: '3:4', label: '3:4 (Portrait)' },
  ];

  // Handle Reference Image Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setRefImage({
        name: file.name,
        base64: result.split(',')[1],
        previewUrl: result
      });
    };
    reader.readAsDataURL(file);
  };

  // AI Prompt Enhancer
  const handleEnhancePrompt = async () => {
    if (!prompt.trim() || isEnhancing) return;
    setIsEnhancing(true);

    try {
      const res = await fetch('/api/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, type: 'image', language: lang })
      });
      const data = await res.json();
      if (data.enhancedPrompt) {
        setPrompt(data.enhancedPrompt);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsEnhancing(false);
    }
  };

  // Generate Image
  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);

    const newId = Date.now().toString();

    try {
      let finalImageUrl = '';

      if (engine === 'pollinations') {
        const styledPrompt = `${prompt}, ${style} style, high detail, 8k resolution`;
        const encoded = encodeURIComponent(styledPrompt);
        
        let width = 1024;
        let height = 1024;
        if (aspectRatio === '16:9') { width = 1280; height = 720; }
        else if (aspectRatio === '9:16') { width = 720; height = 1280; }
        else if (aspectRatio === '4:3') { width = 1024; height = 768; }
        else if (aspectRatio === '3:4') { width = 768; height = 1024; }

        finalImageUrl = `https://image.pollinations.ai/prompt/${encoded}?model=flux&width=${width}&height=${height}&seed=${Math.floor(Math.random() * 100000)}&nologo=true`;
      } else {
        const res = await fetch('/api/generate-image-gemini', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt,
            aspectRatio,
            style
          })
        });
        const data = await res.json();
        if (!res.ok && !data.imageUrl) throw new Error(data.error || 'Gemini image creation failed');
        finalImageUrl = data.imageUrl;
      }

      const newImgObj: GeneratedImage = {
        id: newId,
        prompt: prompt,
        style: style,
        aspectRatio: aspectRatio,
        imageUrl: finalImageUrl,
        engine: engine,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setGallery(prev => [newImgObj, ...prev]);
    } catch (err: any) {
      console.error(err);
      alert(`⚠️ ${err.message || 'Image generation failed'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  // Toggle Save Favorite
  const toggleFavorite = (img: GeneratedImage) => {
    const exists = savedImages.some(item => item.id === img.id);
    if (exists) {
      setSavedImages(prev => prev.filter(item => item.id !== img.id));
    } else {
      setSavedImages(prev => [img, ...prev]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-purple-500/10">
        <div className="flex items-center gap-3 mb-2">
          <ImageIcon className="w-6 h-6 text-purple-200" />
          <h2 className="text-xl font-bold">{t.imageTitle}</h2>
        </div>
        <p className="text-xs md:text-sm text-purple-100 max-w-2xl leading-relaxed">
          {t.imageSubtitle}
        </p>
      </div>

      {/* Control Studio Card */}
      <div className="p-5 md:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        {/* Prompt Input & AI Enhancer */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Wand2 className="w-4 h-4 text-purple-500" />
              <span>{lang === 'ta' ? 'பட விளக்கம் (Image Prompt)' : 'Image Description Prompt'}</span>
            </label>

            <button
              onClick={handleEnhancePrompt}
              disabled={!prompt.trim() || isEnhancing}
              className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center gap-1 hover:underline disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isEnhancing ? (lang === 'ta' ? 'மேம்படுகிறது...' : 'Enhancing...') : t.enhancePromptBtn}</span>
            </button>
          </div>

          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder={t.imagePromptPlaceholder}
            rows={3}
            className="w-full p-3.5 text-xs md:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all resize-none"
          />
        </div>

        {/* Reference Image Attachment option */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          <div className="flex items-center gap-2">
            <Paperclip className="w-4 h-4 text-purple-500" />
            <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
              {lang === 'ta' ? 'குறிப்பு படம் / பின்னணி மாற்றியமைக்க' : 'Reference Image (Image-to-Image / Editing)'}
            </span>
          </div>

          {refImage ? (
            <div className="flex items-center gap-2">
              <img src={refImage.previewUrl} alt="ref" className="w-7 h-7 rounded object-cover" />
              <button onClick={() => setRefImage(null)} className="text-slate-400 hover:text-rose-500 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 cursor-pointer"
            >
              {lang === 'ta' ? 'படம் சேர்' : 'Upload Reference'}
            </button>
          )}
        </div>

        {/* Configurations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Engine Selection */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              {t.engineLabel}
            </label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setEngine('pollinations')}
                className={`w-full p-2.5 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                  engine === 'pollinations'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>{t.enginePollinations}</span>
                </div>
                {engine === 'pollinations' && <Check className="w-4 h-4 text-purple-600" />}
              </button>

              <button
                type="button"
                onClick={() => setEngine('gemini')}
                className={`w-full p-2.5 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                  engine === 'gemini'
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-300 font-semibold'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                  <span>{t.engineGemini}</span>
                </div>
                {engine === 'gemini' && <Check className="w-4 h-4 text-purple-600" />}
              </button>
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              {t.aspectLabel}
            </label>
            <div className="flex flex-wrap gap-2">
              {aspectRatios.map(ar => (
                <button
                  key={ar.id}
                  onClick={() => setAspectRatio(ar.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    aspectRatio === ar.id
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {ar.label}
                </button>
              ))}
            </div>
          </div>

          {/* Art Style Presets */}
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 block">
              {t.styleLabel}
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
              {styleOptions.map(st => (
                <button
                  key={st.id}
                  onClick={() => setStyle(st.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                    style === st.id
                      ? 'border-purple-500 bg-purple-600 text-white shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{st.icon}</span>
                  <span>{lang === 'ta' ? st.labelTa : st.labelEn}</span>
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
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs md:text-sm font-semibold rounded-xl shadow-md shadow-purple-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.generatingImage}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{t.generateImageBtn}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Images Gallery */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <span>{lang === 'ta' ? 'உருவாக்கப்பட்ட படங்கள்' : 'Generated Creations'}</span>
          <span className="text-xs font-normal text-slate-500">({gallery.length})</span>
        </h3>

        {gallery.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
            <ImageIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'ta'
                ? 'மேலே உள்ள கட்டத்தில் விவரித்து "படம் உருவாக்கு" பொத்தானை அழுத்தவும்.'
                : 'Enter a description above and click "Generate Image" to create your visual artwork.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map(img => {
              const isFav = savedImages.some(s => s.id === img.id);
              return (
                <div
                  key={img.id}
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-square bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={img.imageUrl}
                      alt={img.prompt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 flex items-center gap-1">
                      <button
                        onClick={() => toggleFavorite(img)}
                        className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                          isFav
                            ? 'bg-rose-500 text-white'
                            : 'bg-black/40 text-white hover:bg-black/70'
                        }`}
                        title={t.saveToFavorites}
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2 italic">
                      "{img.prompt}"
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500">
                      <span className="uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                        {img.engine} • {img.aspectRatio}
                      </span>

                      <a
                        href={img.imageUrl}
                        download={`ai-studio-${img.id}.png`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-purple-600 dark:text-purple-400 hover:underline font-semibold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.downloadImage}</span>
                      </a>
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
