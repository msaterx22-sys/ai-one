import React, { useState } from 'react';
import { Share2, MessageCircle, Copy, Check, X, Twitter, Facebook, Linkedin, Globe } from 'lucide-react';
import { AppLanguage } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  text: string;
  url?: string;
  lang?: AppLanguage;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  title,
  text,
  url,
  lang = 'ta'
}) => {
  const [copied, setCopied] = useState(false);
  const isTa = lang === 'ta';

  if (!isOpen) return null;

  const currentUrl = url || window.location.href;
  const fullShareText = `${title}\n\n${text}\n\n${currentUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullShareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareToWhatsApp = () => {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(fullShareText)}`;
    window.open(waUrl, '_blank');
  };

  const shareToTwitter = () => {
    const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title}\n${text}`)}&url=${encodeURIComponent(currentUrl)}`;
    window.open(twUrl, '_blank');
  };

  const shareToLinkedIn = () => {
    const liUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`;
    window.open(liUrl, '_blank');
  };

  const shareToFacebook = () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    window.open(fbUrl, '_blank');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: currentUrl
        });
      } catch (err) {
        console.log('Share canceled:', err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-5 text-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              {isTa ? '1-கிளிக் பகிர்தல் (WhatsApp & Social Share)' : '1-Click WhatsApp & Social Share'}
            </h3>
            <p className="text-xs text-slate-400">
              {isTa ? 'உங்கள் AI ஆக்கங்களை வாட்ஸ்அப் மற்றும் சமூக வலைதளங்களில் பகிருங்கள்.' : 'Instantly share your generated content, scripts & notices.'}
            </p>
          </div>
        </div>

        {/* Preview Box */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <p className="text-xs font-bold text-indigo-400">{title}</p>
          <p className="text-xs text-slate-300 line-clamp-3 italic">"{text}"</p>
        </div>

        {/* Direct Action Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* WhatsApp Direct */}
          <button
            onClick={shareToWhatsApp}
            className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp Share</span>
          </button>

          {/* Web Native Share */}
          <button
            onClick={handleNativeShare}
            className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>{isTa ? 'மொபைல் பகிர்வு' : 'Mobile Share'}</span>
          </button>
        </div>

        {/* Secondary Social Channels */}
        <div className="flex items-center justify-around pt-2 border-t border-slate-800 text-slate-400">
          <button
            onClick={shareToTwitter}
            className="flex flex-col items-center gap-1 hover:text-cyan-400 transition-colors text-[10px] font-semibold cursor-pointer"
          >
            <div className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-cyan-400">
              <Twitter className="w-4 h-4" />
            </div>
            <span>X / Twitter</span>
          </button>

          <button
            onClick={shareToLinkedIn}
            className="flex flex-col items-center gap-1 hover:text-blue-400 transition-colors text-[10px] font-semibold cursor-pointer"
          >
            <div className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-blue-400">
              <Linkedin className="w-4 h-4" />
            </div>
            <span>LinkedIn</span>
          </button>

          <button
            onClick={shareToFacebook}
            className="flex flex-col items-center gap-1 hover:text-blue-500 transition-colors text-[10px] font-semibold cursor-pointer"
          >
            <div className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-blue-500">
              <Facebook className="w-4 h-4" />
            </div>
            <span>Facebook</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex flex-col items-center gap-1 hover:text-amber-400 transition-colors text-[10px] font-semibold cursor-pointer"
          >
            <div className="p-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-400">
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </div>
            <span>{copied ? (isTa ? 'நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTa ? 'பிரதியை நகலெடு' : 'Copy Text')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
