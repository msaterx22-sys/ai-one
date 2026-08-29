import React, { useState, useEffect } from 'react';
import { AppTab, AppLanguage, ChatMessage, GeneratedImage, GeneratedVideo } from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ChatTab } from './components/ChatTab';
import { ImageTab } from './components/ImageTab';
import { VideoTab } from './components/VideoTab';
import { MovieTab } from './components/MovieTab';
import { ExamTab } from './components/ExamTab';
import { FuturisticLabTab } from './components/FuturisticLabTab';
import { CognitiveLabTab } from './components/CognitiveLabTab';
import { ChessTab } from './components/ChessTab';
import { SportsTab } from './components/SportsTab';
import { BusinessTab } from './components/BusinessTab';
import { ErpTab } from './components/ErpTab';
import { EbookTab } from './components/EbookTab';
import { PodcastTab } from './components/PodcastTab';
import { WorkflowsTab } from './components/WorkflowsTab';
import { SecurityTab } from './components/SecurityTab';
import { SafetyTab } from './components/SafetyTab';
import { TemplatesTab } from './components/TemplatesTab';
import { SavedTab } from './components/SavedTab';
import { VoiceAssistantWidget } from './components/VoiceAssistantWidget';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [lang, setLang] = useState<AppLanguage>('ta');
  const [activeTab, setActiveTab] = useState<AppTab>('chat');
  const [darkMode, setDarkMode] = useState<boolean>(true);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [savedImages, setSavedImages] = useState<GeneratedImage[]>([]);
  const [savedVideos, setSavedVideos] = useState<GeneratedVideo[]>([]);

  // Apply dark mode class to root document html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle using a prompt template from Templates tab
  const handleUseTemplate = (promptText: string, targetTab: AppTab) => {
    setActiveTab(targetTab);
    // If target tab is chat, add to input or start chat
    if (targetTab === 'chat') {
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        sender: 'user',
        text: promptText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, userMsg]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* App Header */}
      <Header
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          lang={lang}
        />

        {/* Tab View Container */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'chat' && (
                <ChatTab
                  lang={lang}
                  messages={chatMessages}
                  setMessages={setChatMessages}
                />
              )}

              {activeTab === 'image' && (
                <ImageTab
                  lang={lang}
                  savedImages={savedImages}
                  setSavedImages={setSavedImages}
                />
              )}

              {activeTab === 'video' && (
                <VideoTab
                  lang={lang}
                  savedVideos={savedVideos}
                  setSavedVideos={setSavedVideos}
                />
              )}

              {activeTab === 'movie' && (
                <MovieTab
                  lang={lang}
                  setSavedVideos={setSavedVideos}
                />
              )}

              {activeTab === 'exam' && (
                <ExamTab
                  lang={lang}
                />
              )}

              {activeTab === 'futuristic' && (
                <FuturisticLabTab
                  lang={lang}
                />
              )}

              {activeTab === 'cognitive' && (
                <CognitiveLabTab
                  lang={lang}
                />
              )}

              {activeTab === 'chess' && (
                <ChessTab
                  lang={lang}
                />
              )}

              {activeTab === 'sports' && (
                <SportsTab
                  lang={lang}
                />
              )}

              {activeTab === 'business' && (
                <BusinessTab
                  lang={lang}
                />
              )}

              {activeTab === 'erp' && (
                <ErpTab
                  lang={lang}
                />
              )}

              {activeTab === 'ebook' && (
                <EbookTab
                  lang={lang}
                />
              )}

              {activeTab === 'podcast' && (
                <PodcastTab
                  lang={lang}
                />
              )}

              {activeTab === 'workflows' && (
                <WorkflowsTab
                  lang={lang}
                />
              )}

              {activeTab === 'security' && (
                <SecurityTab
                  lang={lang}
                />
              )}

              {activeTab === 'safety' && (
                <SafetyTab
                  lang={lang}
                />
              )}

              {activeTab === 'templates' && (
                <TemplatesTab
                  lang={lang}
                  onUseTemplate={handleUseTemplate}
                />
              )}

              {activeTab === 'saved' && (
                <SavedTab
                  lang={lang}
                  savedImages={savedImages}
                  setSavedImages={setSavedImages}
                  savedVideos={savedVideos}
                  setSavedVideos={setSavedVideos}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Real-Time Conversational AI Voice Tutor Assistant */}
      <VoiceAssistantWidget lang={lang} />
    </div>
  );
}
