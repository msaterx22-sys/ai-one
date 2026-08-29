import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, X, MessageSquare, RefreshCw, Send } from 'lucide-react';
import { AppLanguage } from '../types';

interface VoiceAssistantWidgetProps {
  lang?: AppLanguage;
}

export const VoiceAssistantWidget: React.FC<VoiceAssistantWidgetProps> = ({ lang = 'ta' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [spokenLanguage, setSpokenLanguage] = useState<'ta' | 'en' | 'hi'>(lang === 'ta' ? 'ta' : 'en');
  const [transcript, setTranscript] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const recognitionRef = useRef<any>(null);
  const isTa = lang === 'ta';

  useEffect(() => {
    // Initialize Web Speech Recognition if available
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const current = event.resultIndex;
        const text = event.results[current][0].transcript;
        setTranscript(text);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const handleToggleListening = () => {
    if (!recognitionRef.current) {
      alert(isTa ? "உங்கள் உலாவியில் குரல் அறிதல் ஆதரிக்கப்படவில்லை. டைப் செய்து பேசுங்கள்." : "Speech recognition not supported in this browser. You can type your query.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      recognitionRef.current.lang = spokenLanguage === 'ta' ? 'ta-IN' : spokenLanguage === 'hi' ? 'hi-IN' : 'en-US';
      recognitionRef.current.start();
    }
  };

  const handleSendVoiceQuery = async (queryText?: string) => {
    const textToSend = queryText || transcript;
    if (!textToSend || !textToSend.trim() || isLoading) return;

    const userMsg = textToSend.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setTranscript('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/voice-assistant-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userSpeech: userMsg,
          language: spokenLanguage,
          conversationHistory: messages
        })
      });

      const data = await response.json();
      const reply = data.replyText || (isTa ? 'மன்னிக்கவும், மீண்டும் ஒருமுறை முயற்சி செய்க.' : 'Sorry, please try again.');

      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
      speakReplyAloud(reply);
    } catch (err) {
      console.error('Voice assistant error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const speakReplyAloud = (replyText: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(replyText);
    utterance.lang = spokenLanguage === 'ta' ? 'ta-IN' : spokenLanguage === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button at Bottom Right */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2 group border border-white/20"
        >
          <div className="relative flex items-center justify-center">
            <Mic className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <span className="text-xs font-bold hidden sm:inline">
            {isTa ? 'AI குரல் ஆசிரியர்' : 'AI Voice Tutor'}
          </span>
        </button>
      )}

      {/* Floating Active Voice Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-100 animate-fadeIn">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl border border-indigo-500/30">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span>{isTa ? 'AI குரல் உரையாடல் ஆசிரியர்' : 'AI Voice Assistant Tutor'}</span>
                </h4>
                <p className="text-[10px] text-indigo-300">
                  {isTa ? 'நேரலை குரல் வழி கற்றல் (Live Voice Mode)' : 'Real-Time Conversational AI'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <select
                value={spokenLanguage}
                onChange={(e: any) => setSpokenLanguage(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-[10px] font-bold rounded-lg px-2 py-1 text-slate-200 focus:outline-none"
              >
                <option value="ta">தமிழ்</option>
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
              </select>

              <button
                onClick={() => {
                  stopSpeaking();
                  setIsOpen(false);
                }}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Glowing Voice Orb Animation */}
          <div className="p-6 bg-slate-950 flex flex-col items-center justify-center space-y-3 border-b border-slate-800">
            <div className="relative flex items-center justify-center">
              {/* Pulsing visual rings */}
              <div
                className={`absolute w-24 h-24 rounded-full transition-all duration-500 ${
                  isListening
                    ? 'bg-rose-500/20 animate-ping'
                    : isSpeaking
                    ? 'bg-indigo-500/20 animate-pulse'
                    : 'bg-indigo-500/5'
                }`}
              />
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all ${
                  isListening
                    ? 'bg-rose-600 shadow-rose-600/50 scale-110'
                    : isSpeaking
                    ? 'bg-indigo-600 shadow-indigo-600/50'
                    : 'bg-slate-800 border border-slate-700'
                }`}
              >
                {isListening ? (
                  <Mic className="w-8 h-8 text-white animate-bounce" />
                ) : isSpeaking ? (
                  <Volume2 className="w-8 h-8 text-white animate-pulse" />
                ) : (
                  <Sparkles className="w-8 h-8 text-indigo-400" />
                )}
              </div>
            </div>

            <p className="text-xs font-semibold text-slate-300 text-center">
              {isListening
                ? (isTa ? 'கேட்கிறது... பேசுங்கள்...' : 'Listening... Speak now...')
                : isSpeaking
                ? (isTa ? 'AI ஆசிரியர் பேசுகிறார்...' : 'AI Tutor is speaking...')
                : isLoading
                ? (isTa ? 'சிந்திக்கிறது...' : 'Thinking...')
                : (isTa ? 'மைக்ரோஃபோனைத் தொட்டு கேள்வி கேட்கவும்' : 'Tap mic to ask anything aloud')}
            </p>
          </div>

          {/* Conversation Stream */}
          <div className="p-4 h-48 overflow-y-auto space-y-3 text-xs bg-slate-900/90 scrollbar-thin">
            {messages.length === 0 ? (
              <div className="text-center text-slate-500 py-6 italic text-[11px]">
                {isTa ? '“வணக்கம்! நான் உங்கள் AI ஆசிரியர். ஏதேனும் கேள்விகளைக் கேட்கலாம்.”' : '“Hello! Ask me any question about your lessons or business scripts.”'}
              </div>
            ) : (
              messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      m.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-none'
                        : 'bg-slate-800 text-slate-200 border border-slate-700/80 rounded-bl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Interim Transcript / Input Bar */}
          <div className="p-3 bg-slate-950 border-t border-slate-800 space-y-2">
            {transcript && (
              <p className="text-[11px] text-amber-300 italic px-2">
                "{transcript}"
              </p>
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleListening}
                className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                  isListening ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                type="text"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder={isTa ? 'அல்லது இங்கே டைப் செய்க...' : 'Type or speak query...'}
                onKeyDown={(e) => e.key === 'Enter' && handleSendVoiceQuery()}
                className="flex-1 bg-slate-900 border border-slate-800 text-xs text-white rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
              />

              <button
                onClick={() => handleSendVoiceQuery()}
                disabled={!transcript.trim() || isLoading}
                className="p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition-all cursor-pointer"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
