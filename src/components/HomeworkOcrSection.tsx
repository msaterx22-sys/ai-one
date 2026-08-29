import React, { useState } from 'react';
import { FileSearch, Upload, CheckCircle2, XCircle, AlertCircle, Sparkles, RefreshCw, Award, Share2 } from 'lucide-react';
import { AppLanguage, HomeworkEvaluation } from '../types';

interface HomeworkOcrSectionProps {
  lang?: AppLanguage;
  onShareResult?: (title: string, text: string) => void;
}

export const HomeworkOcrSection: React.FC<HomeworkOcrSectionProps> = ({
  lang = 'ta',
  onShareResult
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [subject, setSubject] = useState<string>('Mathematics');
  const [evaluation, setEvaluation] = useState<HomeworkEvaluation | null>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);

  const isTa = lang === 'ta';

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type || 'image/jpeg');
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEvaluate = async () => {
    if (!selectedImage || isEvaluating) return;
    setIsEvaluating(true);

    try {
      const base64Data = selectedImage.split(',')[1] || selectedImage;

      const res = await fetch('/api/evaluate-homework', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType,
          subject,
          language: lang
        })
      });

      const data = await res.json();
      if (data && data.corrections) {
        setEvaluation(data);
      }
    } catch (err) {
      console.error("Homework OCR evaluation error:", err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FileSearch className="w-5 h-5 text-indigo-500" />
              <span>{isTa ? '📝 கையெழுத்து வீட்டுப்பாடம் & கணக்கு OCR திருத்தும் கருவி' : '📝 Handwritten Homework & Math OCR Checker'}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isTa ? 'மாணவர்களின் கையெழுத்துப் பக்கத்தை புகைப்படம் எடுத்து பதிவேற்றி உடனடி திருத்தம் பெறுங்கள்.' : 'Upload handwritten student worksheets or math problems for step-by-step AI grading.'}
            </p>
          </div>

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="p-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none"
          >
            <option value="Mathematics">🔢 கணிதம் (Mathematics)</option>
            <option value="Science">🧪 அறிவியல் (Science)</option>
            <option value="Tamil Language">📚 தமிழ் பாடங்கள்</option>
            <option value="English Language">📖 English Grammar</option>
          </select>
        </div>

        {/* Dropzone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 bg-slate-50 dark:bg-slate-950/60 hover:border-indigo-500 transition-all">
            {selectedImage ? (
              <div className="relative w-full max-h-56 overflow-hidden rounded-xl border border-slate-700">
                <img src={selectedImage} alt="Worksheet" className="w-full h-full object-contain" />
              </div>
            ) : (
              <>
                <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-2xl">
                  <Upload className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {isTa ? 'கையெழுத்துப் பக்கத்தைப் பதிவேற்றுக' : 'Upload Worksheet Image'}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {isTa ? 'PNG, JPG அல்லது WEBP புகைப்படங்கள்' : 'Supports JPG, PNG photos of handwritten papers'}
                  </p>
                </div>
              </>
            )}

            <label className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl cursor-pointer transition-all">
              <span>{selectedImage ? (isTa ? 'வேறு படத்தை மாற்று' : 'Change Image') : (isTa ? 'புகைப்படம் தேர்வு செய்' : 'Choose File')}</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>

          <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-800/60 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                ✨ {isTa ? 'OCR பகுப்பாய்வு அம்சம்' : 'Multimodal AI Evaluation'}
              </span>
              <h4 className="text-xs font-bold text-white">
                {isTa ? 'AI ஆசிரியர் மதிப்பீடு & படிமுறை திருத்தங்கள்' : 'AI Step-by-Step Problem Corrections'}
              </h4>
              <p className="text-[11px] text-indigo-200/80 leading-relaxed">
                {isTa
                  ? 'கையெழுத்து எழுத்துகளைத் துல்லியமாகப் படித்து, தவறான விடைகளுக்கான சரியான கணக்கீட்டுப் படிகளை தமிழில் வழங்கும்.'
                  : 'Reads handwritten text, evaluates answers, calculates total grade score out of 100, and provides step-by-step corrections.'}
              </p>
            </div>

            <button
              onClick={handleEvaluate}
              disabled={!selectedImage || isEvaluating}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              {isEvaluating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{isEvaluating ? (isTa ? 'மதிப்பீடு செய்யப்படுகிறது...' : 'Evaluating Paper...') : (isTa ? 'தாளை திருத்தி மதிப்பெண் வழங்' : 'Evaluate & Grade Paper')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {evaluation && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-3">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-2xl">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{isTa ? 'மதிப்பீட்டு அறிக்கை (Evaluation Report)' : 'Evaluation Grade Report'}</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/30">
                    {evaluation.overallScore} ({evaluation.gradeBadge})
                  </span>
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isTa ? `பாடம்: ${evaluation.subject}` : `Subject: ${evaluation.subject}`}
                </p>
              </div>
            </div>

            {onShareResult && (
              <button
                onClick={() => onShareResult(`Homework Evaluation - ${evaluation.overallScore}`, `${evaluation.teacherFeedback}`)}
                className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isTa ? 'அறிக்கையைப் பகிர்க' : 'Share Report'}</span>
              </button>
            )}
          </div>

          {/* Teacher Feedback Banner */}
          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-700 dark:text-indigo-300">
            <span className="font-bold block mb-1">👩‍🏫 {isTa ? 'ஆசிரியர் பின்னூட்டம் (Teacher Feedback):' : 'AI Teacher Feedback:'}</span>
            <p className="leading-relaxed">"{evaluation.teacherFeedback}"</p>
          </div>

          {/* OCR Extracted Text */}
          {evaluation.ocrExtractedText && (
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                🔍 {isTa ? 'கையெழுத்திலிருந்து எடுக்கப்பட்ட உரை (Extracted OCR Text):' : 'Extracted Handwritten Text:'}
              </span>
              <p className="text-slate-700 dark:text-slate-300 italic">"{evaluation.ocrExtractedText}"</p>
            </div>
          )}

          {/* Corrections Breakdown */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              {isTa ? 'கேள்வி வாரியாக படிமுறை திருத்தங்கள் (Detailed Corrections):' : 'Question-by-Question Step-by-Step Corrections:'}
            </h5>

            <div className="space-y-3">
              {evaluation.corrections.map((corr, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {corr.questionNum}. {corr.question}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${
                      corr.isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {corr.isCorrect ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {corr.isCorrect ? (isTa ? 'சரி (Correct)' : 'Correct') : (isTa ? 'தவறு (Needs Correction)' : 'Needs Correction')}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-500 font-bold block mb-0.5">{isTa ? 'மாணவர் எழுதிய விடை:' : 'Student Answer:'}</span>
                      <span className="text-slate-800 dark:text-slate-200">{corr.studentAnswer}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mb-0.5">{isTa ? 'சரியான விடை:' : 'Correct Answer:'}</span>
                      <span className="text-emerald-700 dark:text-emerald-300 font-bold">{corr.correctAnswer}</span>
                    </div>
                  </div>

                  {corr.explanation && (
                    <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-xs text-indigo-700 dark:text-indigo-300">
                      <span className="font-bold block mb-0.5">📐 {isTa ? 'படிமுறை விளக்கம்:' : 'Step-by-Step Explanation:'}</span>
                      <p>{corr.explanation}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
