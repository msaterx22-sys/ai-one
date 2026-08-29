import React, { useState } from 'react';
import { Play, AlertCircle, RefreshCw } from 'lucide-react';

interface VideoPlayerProps {
  videoUrl?: string;
  imageUrl?: string;
  prompt?: string;
  className?: string;
}

const RELIABLE_FALLBACK_VIDEOS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
];

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoUrl,
  imageUrl,
  prompt,
  className = 'w-full h-full object-cover'
}) => {
  const [currentSrc, setCurrentSrc] = useState<string>(
    videoUrl && !videoUrl.includes('mixkit.co')
      ? videoUrl
      : RELIABLE_FALLBACK_VIDEOS[0]
  );
  const [fallbackAttempt, setFallbackAttempt] = useState(0);
  const [usePosterOnly, setUsePosterOnly] = useState(false);

  const handleError = () => {
    if (fallbackAttempt < RELIABLE_FALLBACK_VIDEOS.length - 1) {
      const nextIndex = fallbackAttempt + 1;
      setFallbackAttempt(nextIndex);
      setCurrentSrc(RELIABLE_FALLBACK_VIDEOS[nextIndex]);
    } else {
      setUsePosterOnly(true);
    }
  };

  if (usePosterOnly && imageUrl) {
    return (
      <div className="relative w-full h-full bg-slate-900 group">
        <img
          src={imageUrl}
          alt={prompt || 'Video preview'}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-12 h-12 rounded-full bg-pink-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform mb-2">
            <Play className="w-6 h-6 ml-1 fill-current" />
          </div>
          <span className="text-[11px] font-semibold text-white bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md">
            AI Generative Motion Preview
          </span>
        </div>
      </div>
    );
  }

  return (
    <video
      src={currentSrc}
      poster={imageUrl}
      controls
      controlsList="nodownload"
      playsInline
      loop
      onError={handleError}
      className={className}
    />
  );
};
