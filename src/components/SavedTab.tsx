import React from 'react';
import { AppLanguage, GeneratedImage, GeneratedVideo } from '../types';
import { translations } from '../translations';
import { VideoPlayer } from './VideoPlayer';
import { Bookmark, Download, Trash2, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';

interface SavedTabProps {
  lang: AppLanguage;
  savedImages: GeneratedImage[];
  setSavedImages: React.Dispatch<React.SetStateAction<GeneratedImage[]>>;
  savedVideos: GeneratedVideo[];
  setSavedVideos: React.Dispatch<React.SetStateAction<GeneratedVideo[]>>;
}

export const SavedTab: React.FC<SavedTabProps> = ({
  lang,
  savedImages,
  setSavedImages,
  savedVideos,
  setSavedVideos
}) => {
  const t = translations[lang];

  const removeImage = (id: string) => {
    setSavedImages(prev => prev.filter(item => item.id !== id));
  };

  const removeVideo = (id: string) => {
    setSavedVideos(prev => prev.filter(item => item.id !== id));
  };

  const isEmpty = savedImages.length === 0 && savedVideos.length === 0;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-lg shadow-emerald-500/10">
        <div className="flex items-center gap-3 mb-2">
          <Bookmark className="w-6 h-6 text-emerald-200" />
          <h2 className="text-xl font-bold">{t.savedTitle}</h2>
        </div>
        <p className="text-xs md:text-sm text-emerald-100 max-w-2xl leading-relaxed">
          {t.savedSubtitle}
        </p>
      </div>

      {isEmpty ? (
        <div className="p-16 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
          <Bookmark className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.noSaved}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Saved Images */}
          {savedImages.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-purple-500" />
                <span>{lang === 'ta' ? 'சேமிக்கப்பட்ட படங்கள்' : 'Saved Images'}</span>
                <span className="text-xs font-normal text-slate-500">({savedImages.length})</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedImages.map(img => (
                  <div
                    key={img.id}
                    className="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
                  >
                    <div className="aspect-square bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
                      <img src={img.imageUrl} alt={img.prompt} className="w-full h-full object-cover" />
                      <button
                        onClick={() => removeImage(img.id)}
                        className="absolute top-2 right-2 p-2 bg-rose-600 text-white rounded-full hover:bg-rose-700 transition-colors shadow-md cursor-pointer"
                        title="நீக்கு (Delete)"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-3 space-y-2">
                      <p className="text-xs text-slate-700 dark:text-slate-300 italic line-clamp-2">
                        "{img.prompt}"
                      </p>
                      <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <span>{img.engine}</span>
                        <a
                          href={img.imageUrl}
                          download={`saved-${img.id}.png`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
                        >
                          <Download className="w-3 h-3" />
                          <span>{t.downloadImage}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Saved Videos */}
          {savedVideos.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <VideoIcon className="w-4 h-4 text-pink-500" />
                <span>{lang === 'ta' ? 'சேமிக்கப்பட்ட வீடியோக்கள்' : 'Saved Videos'}</span>
                <span className="text-xs font-normal text-slate-500">({savedVideos.length})</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedVideos.map(vid => (
                  <div
                    key={vid.id}
                    className="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
                  >
                    <div className="aspect-video bg-black relative">
                      <VideoPlayer videoUrl={vid.videoUrl} imageUrl={vid.imageUrl} prompt={vid.prompt} />
                      <button
                        onClick={() => removeVideo(vid.id)}
                        className="absolute top-2 right-2 p-2 bg-rose-600 text-white rounded-full hover:bg-rose-700 transition-colors shadow-md cursor-pointer"
                        title="நீக்கு (Delete)"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-3 space-y-2">
                      <p className="text-xs text-slate-700 dark:text-slate-300 italic line-clamp-2">
                        "{vid.prompt}"
                      </p>
                      <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <span>{vid.resolution}</span>
                        {vid.videoUrl && (
                          <a
                            href={vid.videoUrl}
                            download={`saved-video-${vid.id}.mp4`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline cursor-pointer"
                          >
                            <Download className="w-3 h-3" />
                            <span>{t.downloadImage}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
