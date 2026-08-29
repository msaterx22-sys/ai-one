import React, { useState, useEffect, useRef } from 'react';
import { AppLanguage } from '../types';
import {
  Code2,
  Play,
  RotateCcw,
  Smartphone,
  Monitor,
  Maximize2,
  Sparkles,
  Terminal,
  Copy,
  Check,
  CheckCircle2
} from 'lucide-react';

interface WebAppSandboxProps {
  lang: AppLanguage;
  initialCode?: string;
}

export const WebAppSandbox: React.FC<WebAppSandboxProps> = ({ lang, initialCode }) => {
  const isTa = lang === 'ta';

  // Sample Preset Web Applications
  const presets = [
    {
      id: 'calculator',
      name: isTa ? '🧮 தமிழ் கணிப்பான் (Calculator)' : '🧮 Interactive Calculator',
      code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #fff; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
    .calc { background: #1e293b; padding: 24px; border-radius: 24px; border: 1px solid #334155; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.5); width: 280px; }
    .display { background: #0f172a; font-size: 28px; text-align: right; padding: 16px; border-radius: 16px; margin-bottom: 20px; font-mono; border: 1px solid #334155; color: #38bdf8; min-height: 40px; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    button { padding: 16px; font-size: 18px; font-weight: bold; border-radius: 12px; border: none; background: #334155; color: #fff; cursor: pointer; transition: all 0.1s; }
    button:hover { background: #475569; transform: scale(1.05); }
    button.op { background: #2563eb; color: #fff; }
    button.eq { background: #16a34a; grid-column: span 2; }
    button.clear { background: #dc2626; }
  </style>
</head>
<body>
  <div class="calc">
    <div style="font-size:12px; color:#94a3b8; font-weight:bold; margin-bottom:8px;">TAMIL AI STUDIO CALC</div>
    <div id="display" class="display">0</div>
    <div class="grid">
      <button class="clear" onclick="clearDisplay()">C</button>
      <button class="op" onclick="appendOp('/')">÷</button>
      <button class="op" onclick="appendOp('*')">×</button>
      <button class="op" onclick="appendOp('-')">-</button>
      <button onclick="appendNum('7')">7</button>
      <button onclick="appendNum('8')">8</button>
      <button onclick="appendNum('9')">9</button>
      <button class="op" onclick="appendOp('+')">+</button>
      <button onclick="appendNum('4')">4</button>
      <button onclick="appendNum('5')">5</button>
      <button onclick="appendNum('6')">6</button>
      <button onclick="appendNum('1')">1</button>
      <button onclick="appendNum('2')">2</button>
      <button onclick="appendNum('3')">3</button>
      <button onclick="appendNum('0')">0</button>
      <button class="eq" onclick="calculate()">=</button>
    </div>
  </div>
  <script>
    let expr = '';
    function update() { document.getElementById('display').innerText = expr || '0'; }
    function appendNum(n) { expr += n; update(); }
    function appendOp(o) { expr += o; update(); }
    function clearDisplay() { expr = ''; update(); }
    function calculate() {
      try { expr = eval(expr).toString(); } catch(e) { expr = 'Error'; }
      update();
    }
  </script>
</body>
</html>`
    },
    {
      id: 'todo',
      name: isTa ? '📝 பணிகள் பட்டியல் (Todo List)' : '📝 Task Planner & Todo App',
      code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: system-ui, sans-serif; background: #090d16; color: #f8fafc; padding: 24px; max-width: 400px; margin: 0 auto; }
    h2 { font-size: 20px; color: #38bdf8; margin-top: 0; }
    .input-box { display: flex; gap: 8px; margin-bottom: 20px; }
    input { flex: 1; padding: 12px; border-radius: 12px; border: 1px solid #334155; background: #1e293b; color: #fff; font-size: 14px; }
    button { padding: 12px 18px; border-radius: 12px; border: none; background: #0284c7; color: #fff; font-weight: bold; cursor: pointer; }
    ul { list-style: none; padding: 0; margin: 0; }
    li { background: #1e293b; padding: 12px 16px; border-radius: 12px; border: 1px solid #334155; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; }
    .done { text-decoration: line-through; opacity: 0.5; }
  </style>
</head>
<body>
  <h2>📝 My Task List</h2>
  <div class="input-box">
    <input id="taskInput" placeholder="Add new task..." />
    <button onclick="addTask()">Add</button>
  </div>
  <ul id="taskList"></ul>
  <script>
    let tasks = ['Complete AI Assignment', 'Read Tamil E-Book', 'Submit Project Code'];
    function render() {
      const ul = document.getElementById('taskList');
      ul.innerHTML = '';
      tasks.forEach((t, i) => {
        const li = document.createElement('li');
        li.innerHTML = \`<span>\${t}</span><button onclick="removeTask(\${i})" style="padding:4px 8px; background:#ef4444; font-size:12px;">✕</button>\`;
        ul.appendChild(li);
      });
    }
    function addTask() {
      const val = document.getElementById('taskInput').value;
      if(val) { tasks.push(val); document.getElementById('taskInput').value = ''; render(); }
    }
    function removeTask(i) { tasks.splice(i, 1); render(); }
    render();
  </script>
</body>
</html>`
    }
  ];

  const [code, setCode] = useState<string>(initialCode || presets[0].code);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [copiedCode, setCopiedCode] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Refresh Sandbox iframe
  const refreshSandbox = () => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = code;
    }
  };

  useEffect(() => {
    refreshSandbox();
  }, [code]);

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 border border-blue-900/50 text-white shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
            <Play className="w-5 h-5 fill-blue-400" />
          </div>
          <div>
            <h2 className="text-base font-extrabold">
              {isTa ? '🚀 நேரடி இன்டராக்டிவ் வெப் ஆப் சாண்ட்பாக்ஸ்' : '🚀 Instant Interactive Web App Sandbox'}
            </h2>
            <p className="text-xs text-slate-300">
              {isTa ? 'HTML/CSS/JS குறியீடுகளை உடனுக்குடன் உலாவியிலேயே இயக்கிப் பார்க்கலாம்.' : 'Render live interactive HTML, CSS & JavaScript apps directly inside your browser.'}
            </p>
          </div>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2">
          {presets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setCode(preset.code)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 cursor-pointer"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Editor & Preview Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Code Editor Area */}
        <div className="lg:col-span-6 p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs">
            <div className="flex items-center gap-2 text-slate-300 font-bold">
              <Code2 className="w-4 h-4 text-blue-400" />
              <span>HTML5 / JS / CSS Source Code</span>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(code);
                setCopiedCode(true);
                setTimeout(() => setCopiedCode(false), 2000);
              }}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold rounded-lg flex items-center gap-1 cursor-pointer"
            >
              {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCode ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <textarea
            rows={14}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full p-3 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Live Interactive Preview Iframe */}
        <div className="lg:col-span-6 p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Live Rendered Web App</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewportMode('desktop')}
                className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                  viewportMode === 'desktop' ? 'bg-blue-600 text-white border-blue-500' : 'text-slate-400 border-slate-700'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewportMode('mobile')}
                className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                  viewportMode === 'mobile' ? 'bg-blue-600 text-white border-blue-500' : 'text-slate-400 border-slate-700'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={refreshSandbox}
                className="p-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Sandboxed Iframe Box */}
          <div className="flex justify-center bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden min-h-[340px]">
            <iframe
              ref={iframeRef}
              title="Interactive Web App Preview"
              srcDoc={code}
              sandbox="allow-scripts allow-modals allow-forms"
              className={`h-[340px] border-none transition-all ${
                viewportMode === 'mobile' ? 'w-[320px]' : 'w-full'
              }`}
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};
