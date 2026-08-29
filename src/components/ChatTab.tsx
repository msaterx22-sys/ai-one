import React, { useState, useRef, useEffect } from 'react';
import { AppLanguage, ChatMessage } from '../types';
import { translations } from '../translations';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { WebAppSandbox } from './WebAppSandbox';
import {
  Send,
  Trash2,
  Copy,
  Check,
  Paperclip,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Code2,
  Sparkles,
  User,
  Bot,
  X,
  Download,
  FileText,
  Play
} from 'lucide-react';

interface ChatTabProps {
  lang: AppLanguage;
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export const ChatTab: React.FC<ChatTabProps> = ({ lang, messages, setMessages }) => {
  const t = translations[lang];
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [attachment, setAttachment] = useState<{
    name: string;
    type: string;
    base64?: string;
    previewUrl?: string;
    textContent?: string;
  } | null>(null);

  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [viewSubTab, setViewSubTab] = useState<'chat' | 'sandbox'>('chat');

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Handle Quick Template Chips
  const handleQuickPrompt = (promptText: string) => {
    setInput(promptText);
  };

  // Handle Document / PDF / Image File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    const isTextDoc =
      file.type.startsWith('text/') ||
      file.name.endsWith('.json') ||
      file.name.endsWith('.csv') ||
      file.name.endsWith('.js') ||
      file.name.endsWith('.ts') ||
      file.name.endsWith('.py') ||
      file.name.endsWith('.md');

    if (isTextDoc) {
      reader.onload = () => {
        const textContent = reader.result as string;
        setAttachment({
          name: file.name,
          type: file.type || 'text/plain',
          textContent: textContent
        });
      };
      reader.readAsText(file);
    } else {
      reader.onload = () => {
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        setAttachment({
          name: file.name,
          type: file.type || 'application/pdf',
          base64: base64Data,
          previewUrl: file.type.startsWith('image/') ? result : undefined
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Speech-to-Text (Web Speech API)
  const toggleSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert(lang === 'ta' ? 'உங்கள் உலாவி குரல் உள்ளீட்டை ஆதரிக்கவில்லை.' : 'Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'ta' ? 'ta-IN' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  // Text to Speech Read Aloud
  const handleSpeak = (text: string, msgId: string) => {
    if ('speechSynthesis' in window) {
      if (speakingId === msgId) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'ta' ? 'ta-IN' : 'en-US';
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);

      setSpeakingId(msgId);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Copy Code/Text
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Download Code Snippet File
  const handleDownloadCode = (text: string) => {
    const codeMatch = text.match(/```(?:\w+)?\n([\s\S]*?)```/);
    const exportContent = codeMatch ? codeMatch[1] : text;

    let fileExt = 'txt';
    if (text.includes('html')) fileExt = 'html';
    else if (text.includes('python') || text.includes('import pandas')) fileExt = 'py';
    else if (text.includes('import React')) fileExt = 'tsx';
    else if (text.includes('{') && text.includes('}')) fileExt = 'json';

    const blob = new Blob([exportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-code-export-${Date.now()}.${fileExt}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Send Chat Message
  const handleSend = async () => {
    if ((!input.trim() && !attachment) || isLoading) return;

    let fullPromptMessage = input;
    if (attachment?.textContent) {
      fullPromptMessage += `\n\n[Uploaded Document: ${attachment.name}]\n${attachment.textContent}`;
    }

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input || `[Document Analysis: ${attachment?.name}]`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachment: attachment ? {
        name: attachment.name,
        type: attachment.type,
        base64: attachment.base64 || '',
        previewUrl: attachment.previewUrl || ''
      } : undefined
    };

    setMessages(prev => [...prev, userMsg]);
    const currentAttachment = attachment;

    setInput('');
    setAttachment(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: fullPromptMessage,
          language: lang,
          history: messages.slice(-10),
          imageBase64: currentAttachment?.base64,
          mimeType: currentAttachment?.type
        })
      });

      const responseBody = await response.text();
      let data: { text?: string; error?: string } = {};

      try {
        data = responseBody ? JSON.parse(responseBody) : {};
      } catch {
        throw new Error(response.ok
          ? 'AI service returned an invalid response.'
          : `AI request failed (${response.status}).`);
      }

      if (!response.ok) {
        throw new Error(data.error || `Failed to get response (${response.status})`);
      }

      const responseText = data.text || 'மன்னிக்கவும், பதில் உருவாக்குவதில் சிக்கல் ஏற்பட்டது.';

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isCode: responseText.includes('```')
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `⚠️ பிழை (Error): ${err.message || 'AI சேவையை அணுக முடியவில்லை.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    { labelTa: 'React Todo App உருவாக்கு', labelEn: 'Build React Todo App', text: 'Tailwind CSS கொண்ட ஒரு React Todo App கூறினை உருவாக்கித் தருக.' },
    { labelTa: 'Python Web Scraper', labelEn: 'Python Scraper Code', text: 'BeautifulSoup பயன்படுத்தி வெப்சைட் டேட்டாவை ஸ்கிரேப் செய்யும் Python நிரலைத் தருக.' },
    { labelTa: 'HTML/CSS Landing Page', labelEn: 'HTML/CSS Hero Section', text: 'ஒரு நவீன Landing Page Hero Section HTML மற்றும் Tailwind CSS குறியீட்டைத் தருக.' },
    { labelTa: 'பள்ளி அறிவிப்பு கடிதம்', labelEn: 'School Circular Notice', text: 'பள்ளி பெற்றோருக்கு அனுப்ப வேண்டிய விடுமுறை சுற்றறிக்கை கடிதம் தயாரித்து தருக.' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 gap-2">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-blue-500" />
          <div>
            <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{t.chatTitle}</h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{t.chatSubtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="p-1 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center gap-1 text-xs font-bold">
            <button
              onClick={() => setViewSubTab('chat')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                viewSubTab === 'chat'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              💬 {lang === 'ta' ? 'சாட் & வினாக்கள்' : 'Chat Studio'}
            </button>
            <button
              onClick={() => setViewSubTab('sandbox')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                viewSubTab === 'sandbox'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{lang === 'ta' ? '🚀 நேரடி சாண்ட்பாக்ஸ்' : 'Live Web Sandbox'}</span>
            </button>
          </div>

          {messages.length > 0 && viewSubTab === 'chat' && (
            <button
              onClick={() => setMessages([])}
              className="flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/50 transition-colors cursor-pointer"
              title={t.clearChat}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.clearChat}</span>
            </button>
          )}
        </div>
      </div>

      {viewSubTab === 'sandbox' ? (
        <div className="flex-1 overflow-y-auto p-4">
          <WebAppSandbox lang={lang} />
        </div>
      ) : (
        <>
          {/* Messages Scroll View */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 my-auto">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-500/20">
              <Bot className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
              {lang === 'ta' ? 'வணக்கம்! நான் உங்கள் AI உதவியாளர்' : 'Welcome to All-in-One AI Studio!'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mb-6 leading-relaxed">
              {lang === 'ta'
                ? 'தமிழ் அல்லது ஆங்கிலத்தில் கேட்கலாம். PDF ஆவணங்கள், குறியீடுகள், பள்ளி அறிவிப்புகள் மற்றும் சந்தேகங்களுக்கு உடனே பதில் பெறலாம்.'
                : 'Ask questions, analyze PDF documents, generate Python/React code, or translate text in Tamil and English.'}
            </p>

            {/* Quick Starters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg w-full">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickPrompt(qp.text)}
                  className="text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-slate-800 hover:border-blue-300 transition-all text-xs text-slate-700 dark:text-slate-300 font-medium flex items-center justify-between cursor-pointer"
                >
                  <span>{lang === 'ta' ? qp.labelTa : qp.labelEn}</span>
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map(msg => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Box */}
              <div
                className={`rounded-2xl p-4 text-xs md:text-sm shadow-sm relative group max-w-full overflow-hidden ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700'
                }`}
              >
                {/* Attachment Preview if any */}
                {msg.attachment && (
                  <div className="mb-2 p-2 rounded-lg bg-black/10 dark:bg-white/10 max-w-xs flex items-center gap-2">
                    {msg.attachment.previewUrl ? (
                      <img
                        src={msg.attachment.previewUrl}
                        alt={msg.attachment.name}
                        className="w-10 h-10 rounded object-cover"
                      />
                    ) : (
                      <FileText className="w-6 h-6 text-blue-400" />
                    )}
                    <span className="text-[11px] font-medium truncate">{msg.attachment.name}</span>
                  </div>
                )}

                {/* Markdown Text */}
                {msg.sender === 'user' ? (
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                ) : (
                  <div className="prose prose-sm dark:prose-invert max-w-none break-words">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                )}

                {/* Actions (Copy, Download Code, Read Aloud) */}
                {msg.sender === 'ai' && (
                  <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="text-[10px] opacity-75">{msg.timestamp}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleSpeak(msg.text, msg.id)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                        title="வாசித்து காட்டு (Read Aloud)"
                      >
                        {speakingId === msg.id ? (
                          <VolumeX className="w-3.5 h-3.5 text-rose-500" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {msg.text.includes('```') && (
                        <button
                          onClick={() => handleDownloadCode(msg.text)}
                          className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-blue-600 dark:text-blue-400 cursor-pointer"
                          title="கோப்பை பதிவிறக்கு (Download Code File)"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        onClick={() => handleCopy(msg.text, msg.id)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                        title={t.copyCode}
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex gap-3 max-w-xl">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl rounded-tl-none bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
              <span>{lang === 'ta' ? 'AI சிந்தித்து பதில் உருவாக்குகிறது...' : 'AI is processing your request...'}</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Listening status badge */}
      {isListening && (
        <div className="px-4 py-1.5 bg-rose-500/10 border-t border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <Mic className="w-3.5 h-3.5" />
            <span>
              {lang === 'ta'
                ? 'பேசுங்கள்... உங்கள் குரல் பதிவாகிறது (Listening...)'
                : 'Listening... Speak now'}
            </span>
          </div>
          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-500/20">
            {lang === 'ta' ? 'தமிழ்' : 'English'}
          </span>
        </div>
      )}

      {/* Attachment Chip preview if loaded */}
      {attachment && (
        <div className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
            <Paperclip className="w-3.5 h-3.5 text-blue-500" />
            <span className="font-medium truncate max-w-xs">{attachment.name}</span>
          </div>
          <button
            onClick={() => setAttachment(null)}
            className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Input Bar */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-1.5 focus-within:ring-2 focus-within:ring-blue-500/30 transition-all">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*,text/*,.pdf,.json,.js,.ts,.py,.doc,.csv"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={t.attachImage}
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <button
            onClick={toggleSpeechRecognition}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              isListening
                ? 'bg-rose-500 text-white animate-pulse'
                : 'text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={t.micTooltip}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder={t.inputPlaceholder}
            className="flex-1 bg-transparent px-2 py-1.5 text-xs md:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
          />

          <button
            onClick={handleSend}
            disabled={(!input.trim() && !attachment) || isLoading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <span>{t.sendBtn}</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
};
