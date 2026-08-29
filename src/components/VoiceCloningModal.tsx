import React, { useState, useRef } from 'react';
import { Mic, Square, Play, Volume2, Check, X, Sparkles, Radio, RefreshCw } from 'lucide-react';
import { AppLanguage, ClonedVoice } from '../types';

interface VoiceCloningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVoiceCreated: (voice: ClonedVoice) => void;
  lang?: AppLanguage;
}

export const VoiceCloningModal: React.FC<VoiceCloningModalProps> = ({
  isOpen,
  onClose,
  onVoiceCreated,
  lang = 'ta'
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [voiceName, setVoiceName] = useState('My Custom Voice');
  const [targetLang, setTargetLang] = useState<'ta' | 'en' | 'hi'>('ta');
  const [pitch, setPitch] = useState(1.1);
  const [rate, setRate] = useState(1.0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPlayingSample, setIsPlayingSample] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);

  const isTa = lang === 'ta';

  if (!isOpen) return null;

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingSeconds(0);

      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 15) {
            stopRecording();
            return 15;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      alert(isTa ? "மைக்ரோஃபோன் அணுகல் தேவை." : "Microphone access is required for voice cloning.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const handleTestClonedVoice = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const samplePhrase = targetLang === 'ta'
      ? `வணக்கம்! இது எனது சொந்த குரல் மாதிரி. AI Studio மூலமாக உருவாக்கப்பட்டது.`
      : targetLang === 'hi'
      ? `नमस्ते! यह मेरी अपनी आवाज का सैंपल है।`
      : `Hello! This is my custom cloned voice powered by AI Studio.`;

    const utterance = new SpeechSynthesisUtterance(samplePhrase);
    utterance.lang = targetLang === 'ta' ? 'ta-IN' : targetLang === 'hi' ? 'hi-IN' : 'en-US';
    utterance.pitch = pitch;
    utterance.rate = rate;

    utterance.onstart = () => setIsPlayingSample(true);
    utterance.onend = () => setIsPlayingSample(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleSaveVoice = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const newVoice: ClonedVoice = {
        id: 'voice_' + Date.now(),
        name: voiceName,
        sampleAudioUrl: audioUrl || undefined,
        recordedDate: new Date().toLocaleDateString(),
        pitch,
        rate,
        language: targetLang
      };

      onVoiceCreated(newVoice);
      setIsProcessing(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-5 text-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              {isTa ? 'சொந்த குரல் குளோனிங் (AI Voice Cloning)' : 'Personal AI Voice Cloning'}
            </h3>
            <p className="text-xs text-slate-400">
              {isTa ? '10 வினாடிகள் உங்கள் குரலை பதிவு செய்து AI அவதார்களுக்கு உங்கள் சொந்த குரலை பொருத்துங்கள்.' : 'Record 10s of your voice to train custom avatar speech in Tamil, English & Hindi.'}
            </p>
          </div>
        </div>

        {/* Step 1: Record Voice */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 text-center">
          <p className="text-xs font-semibold text-slate-300">
            {isTa ? '🗣️ கீழே உள்ள உரையை தெளிவாக வாசியுங்கள்:' : '🗣️ Read the sample sentence aloud clearly:'}
          </p>

          <p className="p-3 bg-slate-900 rounded-lg text-xs italic text-indigo-300 border border-indigo-500/20">
            {targetLang === 'ta'
              ? '“வணக்கம்! நான் AI Studio பயனாளர். எனது குரல் மூலம் பாடங்களையும் கருத்துகளையும் உருவாக்க தயாராக உள்ளேன்.”'
              : targetLang === 'hi'
              ? '“नमस्ते! मैं AI Studio का उपयोग कर रहा हूँ। मेरी आवाज़ से कंटेंट बनाएँ।”'
              : '“Hello! I am using AI Studio. Record my personal voice to synthesize smart lessons and avatar videos.”'}
          </p>

          {/* Record Button & Pulse Spectrum */}
          <div className="flex flex-col items-center justify-center py-2 space-y-2">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="p-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Mic className="w-6 h-6 animate-pulse" />
                <span className="text-xs font-bold px-1">{isTa ? 'பதிவு செய்யத் தொடங்கு' : 'Start Recording'}</span>
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="p-4 rounded-full bg-amber-600 hover:bg-amber-500 text-white shadow-lg shadow-amber-600/30 transition-all cursor-pointer flex items-center justify-center gap-2 animate-bounce"
              >
                <Square className="w-6 h-6" />
                <span className="text-xs font-bold px-1">{isTa ? `நிறுத்து (${recordingSeconds}s / 15s)` : `Stop (${recordingSeconds}s / 15s)`}</span>
              </button>
            )}

            {isRecording && (
              <div className="flex items-center gap-1.5 py-1">
                <Radio className="w-4 h-4 text-rose-500 animate-ping" />
                <span className="text-xs font-bold text-rose-400">{isTa ? 'குரல் பதிவு செய்யப்படுகிறது...' : 'Recording voice sample...'}</span>
              </div>
            )}
          </div>
        </div>

        {/* Step 2: Voice Customization Parameters */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              {isTa ? 'குரல் பெயர் (Voice Label)' : 'Voice Preset Name'}
            </label>
            <input
              type="text"
              value={voiceName}
              onChange={(e) => setVoiceName(e.target.value)}
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs font-semibold text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">
              {isTa ? 'முதன்மை மொழி (Language)' : 'Primary Language'}
            </label>
            <select
              value={targetLang}
              onChange={(e: any) => setTargetLang(e.target.value)}
              className="w-full p-2 bg-slate-950 border border-slate-800 rounded-lg text-xs font-semibold text-white focus:outline-none"
            >
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>
          </div>
        </div>

        {/* Sliders for Pitch & Modulation */}
        <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
          <div>
            <label className="font-semibold text-slate-300 flex justify-between mb-1">
              <span>{isTa ? 'சுருதி (Pitch):' : 'Pitch:'}</span>
              <span className="text-indigo-400 font-bold">{pitch}x</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="1.8"
              step="0.05"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="w-full accent-indigo-500"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-300 flex justify-between mb-1">
              <span>{isTa ? 'வேகம் (Speed):' : 'Speed:'}</span>
              <span className="text-indigo-400 font-bold">{rate}x</span>
            </label>
            <input
              type="range"
              min="0.75"
              max="1.5"
              step="0.05"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="w-full accent-indigo-500"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            onClick={handleTestClonedVoice}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-purple-400" />
            <span>{isPlayingSample ? (isTa ? 'பேசுகிறது...' : 'Speaking...') : (isTa ? 'குரலைச் சோதி' : 'Test Voice')}</span>
          </button>

          <button
            onClick={handleSaveVoice}
            disabled={isProcessing}
            className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg flex items-center gap-1.5 cursor-pointer"
          >
            {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
            <span>{isTa ? 'குரலை சேமி (Save Cloned Voice)' : 'Save Cloned Voice'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
