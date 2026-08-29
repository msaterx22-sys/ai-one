import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Award, RotateCcw, Sparkles, BookOpen, ChevronRight, ChevronLeft, Share2, Layers } from 'lucide-react';
import { AppLanguage, QuizData } from '../types';

interface QuizSectionProps {
  lessonTopic?: string;
  lessonContent?: string;
  lang?: AppLanguage;
  onShareQuiz?: (title: string, content: string) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  lessonTopic = 'General Science',
  lessonContent = '',
  lang = 'ta',
  onShareQuiz
}) => {
  const [topicInput, setTopicInput] = useState(lessonTopic);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'mcq' | 'flashcard'>('mcq');

  // Quiz state
  const [userAnswers, setUserAnswers] = useState<{ [qId: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [streakCount, setStreakCount] = useState(0);

  // Flashcard state
  const [currentFlashcardIdx, setCurrentFlashcardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const isTa = lang === 'ta';

  const handleGenerateQuiz = async () => {
    if (!topicInput.trim() || isLoading) return;
    setIsLoading(true);
    setUserAnswers({});
    setShowResults(false);
    setStreakCount(0);
    setCurrentFlashcardIdx(0);
    setIsFlipped(false);

    try {
      const res = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicInput,
          lessonContent: lessonContent || topicInput,
          language: lang,
          numQuestions: 5
        })
      });

      const data = await res.json();
      if (data && data.questions) {
        setQuizData(data);
      }
    } catch (err) {
      console.error('Quiz generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (showResults) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const calculateScore = () => {
    if (!quizData) return 0;
    let correct = 0;
    quizData.questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswerIndex) {
        correct++;
      }
    });
    return correct;
  };

  return (
    <div className="space-y-6">
      {/* Top Generator Input */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>{isTa ? '🎮 AI கேமிஃபைடு குவிஸ் & ஃபிளாஷ் கார்டுகள் (Gamified AI Quiz)' : '🎮 Gamified AI Quiz & 3D Flashcards'}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isTa ? 'பாடங்களை உடனடி வினாடி வினாவாகவும் படிப்பு அட்டைகளாகவும் மாற்றி பயிற்சி செய்யுங்கள்.' : 'Transform any lesson into interactive MCQs and study flashcards.'}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
            <button
              onClick={() => setActiveTab('mcq')}
              className={`px-3 py-1.5 font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'mcq'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              🎯 {isTa ? 'வினாடி வினா (Quiz)' : 'MCQ Quiz'}
            </button>
            <button
              onClick={() => setActiveTab('flashcard')}
              className={`px-3 py-1.5 font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'flashcard'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              🃏 {isTa ? 'படிப்பு அட்டைகள் (Flashcards)' : '3D Flashcards'}
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2">
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder={isTa ? 'பாடத் தலைப்பு (எ.கா: இயற்பியல், வேதியியல்...)' : 'Enter lesson topic...'}
            className="flex-1 w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
          />

          <button
            onClick={handleGenerateQuiz}
            disabled={isLoading || !topicInput.trim()}
            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isLoading ? (isTa ? 'உருவாக்குகிறது...' : 'Generating...') : (isTa ? 'குவிஸ் உருவாக்கு' : 'Generate Quiz')}</span>
          </button>
        </div>
      </div>

      {/* Main Quiz / Flashcard Display Area */}
      {quizData && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                {quizData.topic}
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                {quizData.quizTitle}
              </h4>
            </div>

            {onShareQuiz && (
              <button
                onClick={() => onShareQuiz(quizData.quizTitle, `Check out this interactive quiz on ${quizData.topic}!`)}
                className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isTa ? 'பகரு' : 'Share Quiz'}</span>
              </button>
            )}
          </div>

          {/* Mode 1: MCQ Quiz */}
          {activeTab === 'mcq' && (
            <div className="space-y-6">
              {quizData.questions.map((q, qIndex) => {
                const selected = userAnswers[q.id];
                const isCorrect = selected === q.correctAnswerIndex;

                return (
                  <div key={q.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {qIndex + 1}. {q.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        let btnStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400";

                        if (selected === optIdx) {
                          if (showResults) {
                            btnStyle = isCorrect
                              ? "bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold"
                              : "bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300 font-bold";
                          } else {
                            btnStyle = "bg-amber-500/20 border-amber-500 text-amber-700 dark:text-amber-300 font-bold";
                          }
                        } else if (showResults && optIdx === q.correctAnswerIndex) {
                          btnStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold";
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`p-3 rounded-xl border text-xs text-left transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {selected === optIdx && (
                              <span className="text-[10px] uppercase tracking-wider font-bold">
                                {showResults ? (isCorrect ? '✓ Correct' : '✗ Incorrect') : 'Selected'}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {showResults && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-700 dark:text-amber-300">
                        <span className="font-bold block mb-0.5">💡 {isTa ? 'விளக்கம்:' : 'Explanation:'}</span>
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Submit / Results Bar */}
              <div className="flex items-center justify-between pt-2">
                {!showResults ? (
                  <button
                    onClick={() => setShowResults(true)}
                    disabled={Object.keys(userAnswers).length === 0}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isTa ? 'மதிப்பெண்களைக் காண் (Submit Quiz)' : 'Check Quiz Results'}</span>
                  </button>
                ) : (
                  <div className="w-full p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>
                      <h5 className="text-sm font-bold text-amber-600 dark:text-amber-400">
                        🏆 {isTa ? `உங்கள் மதிப்பெண்: ${calculateScore()} / ${quizData.questions.length}` : `Your Score: ${calculateScore()} / ${quizData.questions.length}`}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {calculateScore() === quizData.questions.length
                          ? (isTa ? 'அருமை! அனைத்து பதில்களும் சரி!' : 'Perfect Score! Well Done!')
                          : (isTa ? 'சிறப்பான முயற்சி! விளக்கங்களை வாசித்துப் பழகுங்கள்.' : 'Good effort! Review the explanations above.')}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setShowResults(false);
                        setUserAnswers({});
                      }}
                      className="px-4 py-2 bg-amber-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{isTa ? 'மீண்டும் தொடங்கு' : 'Retake Quiz'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mode 2: 3D Study Flashcards */}
          {activeTab === 'flashcard' && quizData.flashcards && quizData.flashcards.length > 0 && (
            <div className="space-y-6 flex flex-col items-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Layers className="w-4 h-4 text-amber-500" />
                <span>{isTa ? `அட்டை ${currentFlashcardIdx + 1} / ${quizData.flashcards.length}` : `Flashcard ${currentFlashcardIdx + 1} of ${quizData.flashcards.length}`}</span>
              </div>

              {/* 3D Flip Card Container */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full max-w-md h-64 cursor-pointer perspective-1000"
              >
                <div
                  className={`w-full h-full duration-500 transform-style-3d transition-transform relative rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col items-center justify-center text-center ${
                    isFlipped ? 'rotate-y-180 bg-slate-900 text-white' : 'bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30 text-slate-900 dark:text-white'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500 mb-2">
                    {quizData.flashcards[currentFlashcardIdx].category} • {isFlipped ? (isTa ? 'விடை (Back)' : 'Answer') : (isTa ? 'கேள்வி (Front)' : 'Question')}
                  </span>

                  <p className="text-sm font-bold leading-relaxed px-4">
                    {isFlipped
                      ? quizData.flashcards[currentFlashcardIdx].back
                      : quizData.flashcards[currentFlashcardIdx].front}
                  </p>

                  <span className="text-[10px] text-slate-400 mt-4 italic">
                    {isTa ? '(அட்டையைத் திருப்ப தொடுங்கள்)' : '(Tap card to flip answer)'}
                  </span>
                </div>
              </div>

              {/* Card Controls */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentFlashcardIdx(prev => Math.max(0, prev - 1));
                  }}
                  disabled={currentFlashcardIdx === 0}
                  className="p-3 bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-slate-800 dark:text-slate-200 rounded-xl cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
                >
                  {isFlipped ? (isTa ? 'கேள்வியைப் பார்' : 'Show Question') : (isTa ? 'விடையைப் பார்' : 'Show Answer')}
                </button>

                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentFlashcardIdx(prev => Math.min(quizData.flashcards.length - 1, prev + 1));
                  }}
                  disabled={currentFlashcardIdx === quizData.flashcards.length - 1}
                  className="p-3 bg-slate-100 dark:bg-slate-800 disabled:opacity-40 text-slate-800 dark:text-slate-200 rounded-xl cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
