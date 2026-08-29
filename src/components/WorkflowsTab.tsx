import React, { useState } from 'react';
import { AppLanguage, ScheduledWorkflow } from '../types';
import {
  CalendarClock,
  Sparkles,
  Play,
  CheckCircle2,
  Plus,
  Trash2,
  Clock,
  Calendar,
  Zap,
  RotateCcw,
  FileText,
  Copy,
  Check,
  Download
} from 'lucide-react';

interface WorkflowsTabProps {
  lang: AppLanguage;
}

export const WorkflowsTab: React.FC<WorkflowsTabProps> = ({ lang }) => {
  const isTa = lang === 'ta';

  // Default Scheduled Workflows List
  const [workflows, setWorkflows] = useState<ScheduledWorkflow[]>([
    {
      id: 'wf-1',
      title: isTa ? '🌅 தினமும் காலை பொன்மொழி & தமிழ் சிந்தனை' : '🌅 Daily Morning Motivation & Tamil Wisdom Quote',
      description: isTa ? 'ஒவ்வொரு நாளும் காலை 8 மணிக்கு திருக்குறள் மற்றும் நேர்மறை சிந்தனை அறிக்கை.' : 'Delivers daily Thirukkural & inspiring quotes at 8:00 AM.',
      frequency: 'daily',
      scheduledTime: '08:00 AM',
      promptText: isTa ? 'இன்றைய நாளுக்கான ஒரு திருக்குறள், விளக்கம் மற்றும் நேர்மறை சிந்தனையை வழங்கவும்.' : 'Provide a daily motivational quote with Thirukkural verse and positive lesson.',
      category: 'quote',
      isActive: true,
      executionCount: 14,
      lastRunAt: 'Today, 08:00 AM',
      lastOutput: isTa
        ? '📖 இன்றைய திருக்குறள்:\n"செயற்கரிய செய்வார் பெரியர் சிறியர்\nசெயற்கரிய செய்கலாதார்."\n\n💡 விளக்கம்: செய்வதற்கு அருமையான செயல்களைச் செய்பவரே பெரியோர்; செய்வதற்கு அரிய செயல்களைச் செய்ய முடியாதவர் சிறியோர்.'
        : '📖 Thirukkural Verse:\n"Great minds perform extraordinary feats; ordinary minds hesitate."\n\n💡 Reflection: Focus your daily energy on noble, impactful actions.'
    },
    {
      id: 'wf-2',
      title: isTa ? '📅 வாராந்திர பரீட்சை & திருப்புதல் அட்டவணை' : '📅 Weekly Exam Schedule & Revision Planner',
      description: isTa ? 'ஒவ்வொரு வாரமும் திங்கள் காலை 9 மணிக்கு திருப்புதல் பாடத் திட்டம் உருவாக்குதல்.' : 'Generates a structured subject revision plan every Monday morning.',
      frequency: 'weekly',
      scheduledTime: 'Mon, 09:00 AM',
      promptText: isTa ? '10 ஆம் வகுப்பு மாணவர்களுக்கான வாராந்திர கணித மற்றும் அறிவியல் திருப்புதல் திட்டம் தயார் செய்யவும்.' : 'Draft a weekly 7-day study timetable for Class 10 Board exam revision.',
      category: 'exam',
      isActive: true,
      executionCount: 4,
      lastRunAt: 'Mon, 09:00 AM',
      lastOutput: isTa
        ? '📌 இந்த வார திருப்புதல் திட்டம்:\n• திங்கள்: கணிதம் - இயற்கணிதம் (Algebra)\n• செவ்வாய்: இயற்பியல் - ஒளிவிலகல் (Light Optics)\n• புதன்: வேதியியல் - தனிம வரிசை அட்டவணை'
        : '📌 Weekly Revision Timetable:\n• Mon: Mathematics - Algebra & Polynomials\n• Tue: Physics - Optics & Refraction\n• Wed: Chemistry - Periodic Table'
    },
    {
      id: 'wf-3',
      title: isTa ? '📊 மாதாந்திர கடை விற்பனை & சரக்கு அறிக்கை' : '📊 Monthly Store Sales & Inventory Report',
      description: isTa ? 'மாதத்தின் முதல் நாளில் கடை வரவு செலவு & சரக்கு இருப்பு அறிக்கை தொகுத்தல்.' : 'Automates monthly inventory reorder list and sales margin analytics.',
      frequency: 'monthly',
      scheduledTime: '1st of Month, 10:00 AM',
      promptText: isTa ? 'சூப்பர் மார்க்கெட் கடைக்கான மாதாந்திர விற்பனை மற்றும் புதிய சரக்கு ஆர்டர் பட்டியலை தயார் செய்.' : 'Generate monthly retail store inventory reorder report with profit estimates.',
      category: 'sales',
      isActive: false,
      executionCount: 2,
      lastRunAt: '1st of Last Month',
      lastOutput: isTa
        ? '🛒 மாதாந்திர சரக்கு அறிக்கை:\n• பொன்னி அரிசி - 20 பைகள் ஆர்டர் செய்ய வேண்டும்\n• நல்லெண்ணெய் - 15 லிட்டர் இருப்பு உள்ளது\n• மதிப்பிடப்பட்ட லாப வரம்பு: 12.5%'
        : '🛒 Monthly Inventory Summary:\n• Ponni Rice 10kg - Reorder 20 bags\n• Sesame Oil - 15L in stock\n• Estimated Net Profit Margin: 14.2%'
    }
  ]);

  // Form State for Adding Custom Workflow
  const [newTitle, setNewTitle] = useState('');
  const [newPrompt, setNewPrompt] = useState('');
  const [newFreq, setNewFreq] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [runningWfId, setRunningWfId] = useState<string | null>(null);

  // Trigger Immediate Workflow Execution Test
  const handleRunWorkflow = (id: string) => {
    setRunningWfId(id);
    setTimeout(() => {
      setWorkflows((prev) =>
        prev.map((wf) => {
          if (wf.id === id) {
            return {
              ...wf,
              executionCount: wf.executionCount + 1,
              lastRunAt: 'Just Now',
              lastOutput: isTa
                ? `⚡ [AI தானியங்கி இயக்கம் வெற்றியடைந்தது]:\n${wf.promptText}\n\nமுடிவு: பாடத்திட்டம் மற்றும் தேவையான அறிக்கைகள் வெற்றிகரமாக தயார் செய்யப்பட்டு உங்களது சாட்டில் சேமிக்கப்பட்டுள்ளன!`
                : `⚡ [AI Workflow Live Trigger Success]:\n${wf.promptText}\n\nResult: Content generated successfully and saved to your workspace session!`
            };
          }
          return wf;
        })
      );
      setRunningWfId(null);
    }, 1200);
  };

  const handleToggleActive = (id: string) => {
    setWorkflows((prev) =>
      prev.map((wf) => (wf.id === id ? { ...wf, isActive: !wf.isActive } : wf))
    );
  };

  const handleDeleteWorkflow = (id: string) => {
    setWorkflows((prev) => prev.filter((wf) => wf.id !== id));
  };

  const handleAddWorkflow = () => {
    if (!newTitle.trim() || !newPrompt.trim()) return;

    const newWf: ScheduledWorkflow = {
      id: `wf-${Date.now()}`,
      title: newTitle,
      description: isTa ? 'பயனர் உருவாக்கிய தானியங்கி பணி.' : 'Custom user scheduled automation task.',
      frequency: newFreq,
      scheduledTime: newFreq === 'daily' ? '08:00 AM' : newFreq === 'weekly' ? 'Mon, 09:00 AM' : '1st of Month',
      promptText: newPrompt,
      category: 'custom',
      isActive: true,
      executionCount: 0
    };

    setWorkflows([...workflows, newWf]);
    setNewTitle('');
    setNewPrompt('');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border border-emerald-900/50 text-white shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-inner">
              <CalendarClock className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-extrabold tracking-tight">
                  {isTa ? '⏱️ Scheduled AI Workflows & Task Scheduler' : '⏱️ Scheduled AI Workflows & Task Scheduler'}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold uppercase">
                  Automated Prompts
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isTa
                  ? 'தினசரி பொன்மொழிகள், வாராந்திர தேர்வு திட்டங்கள் மற்றும் மாதாந்திர அறிக்கைகளை தானியங்கியாக அட்டவணைப்படுத்தவும்.'
                  : 'Automate recurring prompts for daily quotes, weekly exam schedules, or monthly inventory reports.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Create Custom Scheduled Task Form */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Plus className="w-4 h-4 text-emerald-500" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isTa ? 'புதிய தானியங்கி பணி அட்டவணை' : 'Create Custom AI Workflow'}
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'பணியின் பெயர் (Workflow Title):' : 'Workflow Title:'}
              </label>
              <input
                type="text"
                placeholder={isTa ? 'எ.கா: தினசரி செய்திச் சுருக்கம்' : 'e.g. Daily Tech & AI News Digest'}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'அதிர்வெண் (Frequency):' : 'Execution Frequency:'}
              </label>
              <select
                value={newFreq}
                onChange={(e) => setNewFreq(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold focus:outline-none"
              >
                <option value="daily">🌅 Daily (தினமும்)</option>
                <option value="weekly">📅 Weekly (வாரம்தோறும்)</option>
                <option value="monthly">📊 Monthly (மாதம்தோறும்)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isTa ? 'AI Prompt கட்டளை:' : 'AI Prompt Request:'}
              </label>
              <textarea
                rows={3}
                placeholder={isTa ? 'AI என்ன செய்ய வேண்டும்...' : 'Describe what the AI should generate...'}
                value={newPrompt}
                onChange={(e) => setNewPrompt(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-medium focus:outline-none resize-none"
              />
            </div>

            <button
              onClick={handleAddWorkflow}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>{isTa ? 'தானியங்கி பணியைச் சேர்' : 'Schedule AI Task'}</span>
            </button>
          </div>
        </div>

        {/* Workflows Active Cards */}
        <div className="lg:col-span-7 space-y-4">
          {workflows.map((wf) => (
            <div
              key={wf.id}
              className={`p-5 rounded-3xl border transition-all ${
                wf.isActive
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 opacity-70'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      {wf.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        wf.frequency === 'daily'
                          ? 'bg-blue-500/20 text-blue-600 dark:text-blue-300'
                          : wf.frequency === 'weekly'
                          ? 'bg-purple-500/20 text-purple-600 dark:text-purple-300'
                          : 'bg-amber-500/20 text-amber-600 dark:text-amber-300'
                      }`}
                    >
                      {wf.frequency} ({wf.scheduledTime})
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">{wf.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(wf.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      wf.isActive
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {wf.isActive ? (isTa ? 'செயலில் (Active)' : 'Active') : (isTa ? 'முடக்கப்பட்டது' : 'Paused')}
                  </button>

                  <button
                    onClick={() => handleDeleteWorkflow(wf.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-3 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-400 text-[10px]">
                    Executions: {wf.executionCount} | Last run: {wf.lastRunAt || 'Never'}
                  </span>

                  <button
                    onClick={() => handleRunWorkflow(wf.id)}
                    disabled={runningWfId === wf.id}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow cursor-pointer disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>
                      {runningWfId === wf.id
                        ? (isTa ? 'இயங்குகிறது...' : 'Executing...')
                        : (isTa ? 'இப்பொழுதே இயக்கு (Run Now)' : 'Run Workflow Now')}
                    </span>
                  </button>
                </div>

                {/* Last Generated Output Card */}
                {wf.lastOutput && (
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-300 whitespace-pre-wrap">
                    {wf.lastOutput}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
