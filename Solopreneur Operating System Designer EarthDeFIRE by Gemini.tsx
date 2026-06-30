import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  Cpu, 
  KanbanSquare, 
  Activity,
  Target,
  Play,
  Pause,
  RotateCcw,
  Plus,
  CheckCircle2,
  Circle,
  Brain,
  MessageSquare,
  Zap,
  Globe,
  Database,
  TrendingUp,
  Clock
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const energyData = [
  { day: 'Mon', sleep: 7, focus: 8, mood: 7 },
  { day: 'Tue', sleep: 6, focus: 6, mood: 5 },
  { day: 'Wed', sleep: 8, focus: 9, mood: 8 },
  { day: 'Thu', sleep: 7.5, focus: 8, mood: 7 },
  { day: 'Fri', sleep: 7, focus: 7, mood: 8 },
  { day: 'Sat', sleep: 9, focus: 5, mood: 9 },
  { day: 'Sun', sleep: 8, focus: 6, mood: 8 },
];

const aiWorkforce = [
  { name: 'ChatGPT', role: 'CEO Advisor / Strategy', icon: <Brain className="w-6 h-6 text-purple-400" />, desc: 'Strategy, Monthly OS Reviews, High-level problem solving.' },
  { name: 'Claude', role: 'Writer / Editor', icon: <MessageSquare className="w-6 h-6 text-orange-400" />, desc: 'Content generation, newsletters, course curriculum drafting.' },
  { name: 'Gemini', role: 'Google Workspace + Research', icon: <Globe className="w-6 h-6 text-blue-400" />, desc: 'Deep Web3 research, OCR parsing, financial data synthesis.' },
  { name: 'Grok', role: 'Social Trend Intelligence', icon: <Activity className="w-6 h-6 text-gray-200" />, desc: 'X Premium Plus insights, real-time crypto/KOL sentiment.' },
  { name: 'Hermes', role: 'Operations & Routing', icon: <Zap className="w-6 h-6 text-yellow-400" />, desc: 'Automations, Luma/Eventpop webhooks, Zapier routing.' },
];

export default function EarthOS() {
  const [activeTab, setActiveTab] = useState('command');
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 mins
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Tasks State
  const [top3, setTop3] = useState([
    { id: 1, text: 'Finalize Pico Finance OCR Playbook', done: false },
    { id: 2, text: 'Record $10 AI Automation Course Module', done: false },
    { id: 3, text: 'Review Crypto Wedding KOL ROI Dashboard', done: true }
  ]);

  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = () => { setIsTimerRunning(false); setTimeLeft(25 * 60); };
  
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleTask = (id) => {
    setTop3(top3.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center gap-2">
            <Globe className="w-6 h-6 text-emerald-400" />
            EarthOS <span className="text-xs text-slate-500 font-mono tracking-widest mt-2">v1.0</span>
          </h1>
          <p className="text-xs text-slate-500 mt-2 font-mono">EARTHDEFIRE INC.</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem icon={<LayoutDashboard />} label="Command Center" active={activeTab === 'command'} onClick={() => setActiveTab('command')} />
          <NavItem icon={<Layers />} label="Asset Factory" active={activeTab === 'assets'} onClick={() => setActiveTab('assets')} />
          <NavItem icon={<Cpu />} label="AI Workforce" active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />
          <NavItem icon={<KanbanSquare />} label="Operations" active={activeTab === 'ops'} onClick={() => setActiveTab('ops')} />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-semibold">Priority Filter</p>
            <p className="text-xs italic text-slate-300">"Does this increase an asset, increase revenue, or reduce future workload?"</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        
        {/* Top Header - North Star */}
        <header className="px-8 py-6 border-b border-slate-800/50 backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center">
          <div>
            <h2 className="text-xs text-emerald-500 uppercase tracking-widest font-bold mb-1 flex items-center gap-2">
              <Target className="w-3 h-3" /> Layer 1: North Star
            </h2>
            <p className="text-sm font-medium text-slate-300">Build valuable digital assets that generate sustainable income while minimizing operational workload.</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-mono text-slate-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          </div>
        </header>

        {/* Tab Content Routing */}
        <div className="p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'command' && (
            <CommandCenterView 
              top3={top3} 
              toggleTask={toggleTask} 
              timeLeft={timeLeft} 
              formatTime={formatTime} 
              isTimerRunning={isTimerRunning} 
              toggleTimer={toggleTimer} 
              resetTimer={resetTimer} 
            />
          )}
          {activeTab === 'assets' && <AssetFactoryView />}
          {activeTab === 'ai' && <AIWorkforceView />}
          {activeTab === 'ops' && <OperationsView />}
        </div>
      </main>
    </div>
  );
}


// --- 1. Command Center (Daily Execution & Energy) ---
function CommandCenterView({ top3, toggleTask, timeLeft, formatTime, isTimerRunning, toggleTimer, resetTimer }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Execution Engine (Left Col) */}
      <div className="lg:col-span-2 space-y-8">
        
        {/* Today's Top 3 */}
        <section className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-white">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Today's Top 3
            </h3>
            <button className="text-slate-400 hover:text-white transition-colors"><Plus className="w-5 h-5" /></button>
          </div>
          <div className="space-y-3">
            {top3.map(task => (
              <div 
                key={task.id} 
                onClick={() => toggleTask(task.id)}
                className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all border ${task.done ? 'bg-slate-800/30 border-slate-800 opacity-50' : 'bg-slate-800/80 border-slate-700 hover:border-emerald-500/50'}`}
              >
                {task.done ? <CheckCircle2 className="text-emerald-400 w-6 h-6" /> : <Circle className="text-slate-500 w-6 h-6" />}
                <span className={`text-lg ${task.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>{task.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Energy System Chart */}
        <section className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-xl">
          <h3 className="text-xl font-bold flex items-center gap-2 text-white mb-6">
            <Activity className="w-5 h-5 text-cyan-400" /> Personal Energy System
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 10]} hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Line type="monotone" dataKey="focus" stroke="#2dd4bf" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} name="Focus (Deep Work)" />
                <Line type="monotone" dataKey="sleep" stroke="#818cf8" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} name="Sleep Quality" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Right Column: Deep Work & Admin */}
      <div className="space-y-8">
        
        {/* Deep Work Timer */}
        <section className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Clock className="w-32 h-32" />
          </div>
          <h3 className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-4 relative z-10">Deep Work Engine</h3>
          <div className="text-6xl font-mono font-bold text-white mb-8 relative z-10 tracking-tighter">
            {formatTime(timeLeft)}
          </div>
          <div className="flex gap-4 relative z-10">
            <button 
              onClick={toggleTimer}
              className={`p-4 rounded-full flex items-center justify-center transition-all ${isTimerRunning ? 'bg-amber-500/20 text-amber-500 hover:bg-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'}`}
            >
              {isTimerRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>
            <button 
              onClick={resetTimer}
              className="p-4 rounded-full bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition-all"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
          </div>
        </section>

        {/* Daily Flow Checklist */}
        <section className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
          <h3 className="text-lg font-bold text-white mb-4">Daily Flow</h3>
          <div className="space-y-3 relative before:absolute before:inset-0 before:ml-3 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
            {['Inbox Zero', 'AI Briefing', 'Deep Work Block 1', 'Content Creation', 'Review & Shutdown'].map((step, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-6 h-6 rounded-full border border-slate-600 bg-slate-900 text-slate-500 text-xs font-bold z-10 shrink-0">
                  {i + 1}
                </div>
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-lg bg-slate-800/30 border border-slate-700/50 ml-4 md:ml-0 md:mr-4 md:odd:ml-4 md:odd:mr-0">
                  <span className="text-sm text-slate-300">{step}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// --- 2. Asset Factory (The Paradigm Shift) ---
function AssetFactoryView() {
  const assets = [
    { title: 'Audience Asset', icon: <Globe className="text-blue-400"/>, desc: 'Followers, email list, community', value: '45,200', metric: 'Total Reach' },
    { title: 'Knowledge Asset', icon: <Database className="text-purple-400"/>, desc: 'Playbooks, prompt libraries', value: '12', metric: 'Active Systems' },
    { title: 'Product Asset', icon: <Layers className="text-orange-400"/>, desc: 'Courses, templates, paid tools', value: '$3.5k', metric: 'MRR' },
    { title: 'Automation Asset', icon: <Zap className="text-yellow-400"/>, desc: 'Workflows reducing future effort', value: '18 hrs', metric: 'Saved/Week' },
    { title: 'Financial Asset', icon: <TrendingUp className="text-emerald-400"/>, desc: 'Investments, cash reserves', value: 'Healthy', metric: 'Runway' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-2xl p-8 backdrop-blur-md">
        <h2 className="text-3xl font-bold text-white mb-2">The Asset Factory</h2>
        <p className="text-indigo-200 max-w-3xl text-lg">Shift focus from temporary activities to compounding leverage. Every hour spent should contribute to growing one of these five fundamental pillars.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {assets.map((asset, idx) => (
          <div key={idx} className="bg-slate-900/80 border border-slate-700 hover:border-slate-500 transition-colors rounded-2xl p-6 group">
            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              {asset.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-1">{asset.title}</h3>
            <p className="text-xs text-slate-400 mb-6 h-8">{asset.desc}</p>
            <div className="pt-4 border-t border-slate-800">
              <span className="block text-2xl font-bold text-white mb-1">{asset.value}</span>
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">{asset.metric}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 3. AI Workforce (Executive Org Chart) ---
function AIWorkforceView() {
  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white">AI Executive Board</h2>
        <p className="text-slate-400 mt-2">Zero overlap. Total delegation. Each model owns a specific department.</p>
      </div>

      {/* CEO / Human */}
      <div className="flex justify-center mb-8 relative">
        <div className="bg-emerald-900/30 border border-emerald-500/50 p-6 rounded-2xl text-center w-64 z-10 backdrop-blur-sm">
          <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
             <Target className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold text-white">You (CEO)</h3>
          <p className="text-xs text-emerald-400/80 uppercase tracking-widest mt-1">Vision & Allocation</p>
        </div>
        {/* Connector Line Down */}
        <div className="absolute top-full left-1/2 w-px h-16 bg-slate-700 -translate-x-1/2 -z-0"></div>
      </div>

      {/* AI Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative pt-8">
         {/* Horizontal connector line */}
         <div className="absolute top-0 left-1/2 w-[80%] h-px bg-slate-700 -translate-x-1/2 hidden lg:block"></div>
         
        {aiWorkforce.map((ai, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-700 rounded-xl p-5 hover:bg-slate-800 transition-colors relative">
            {/* Vertical connector to main horizontal line */}
            <div className="absolute -top-8 left-1/2 w-px h-8 bg-slate-700 -translate-x-1/2 hidden lg:block"></div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-slate-950 rounded-lg shadow-inner">
                {ai.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-200">{ai.name}</h4>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{ai.role}</p>
              <p className="text-sm text-slate-400 leading-relaxed">{ai.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 4. Operations (Simplified Pipelines) ---
function OperationsView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Content Factory */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[700px]">
        <div className="p-6 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
           <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <KanbanSquare className="text-blue-400" /> Content Factory
              </h3>
              <p className="text-sm text-slate-400 mt-1">From Idea to Published Asset</p>
           </div>
           <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"><Plus className="w-5 h-5"/></button>
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
           {/* Mock Content Pipeline items */}
           <PipelineItem title="Web3 Compliance Guide" status="Drafting" aiOwner="Claude" color="bg-orange-500" />
           <PipelineItem title="Pico Finance Twitter Thread" status="Editing" aiOwner="Claude" color="bg-orange-500" />
           <PipelineItem title="AI Tools for KOLs (YouTube)" status="Research" aiOwner="Gemini" color="bg-blue-500" />
           <PipelineItem title="Q3 Market Sentiment Report" status="Idea" aiOwner="Grok" color="bg-gray-400" />
        </div>
      </div>

      {/* Sales / CRM Pipeline */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[700px]">
        <div className="p-6 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
           <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="text-emerald-400" /> Sales & CRM
              </h3>
              <p className="text-sm text-slate-400 mt-1">Pipeline Tracking</p>
           </div>
           <button className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-lg transition-colors"><Plus className="w-5 h-5"/></button>
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
           <PipelineItem title="Enterprise Consult: Tech Startup" status="Proposal" value="$5,000" color="bg-emerald-500" />
           <PipelineItem title="Cohort 4: Automation Basics" status="Interested" value="$1,500" color="bg-emerald-500" />
           <PipelineItem title="1-on-1: Thai OCR Integration" status="Conversation" value="$800" color="bg-emerald-500" />
        </div>
      </div>
    </div>
  );
}

// Helper component for Pipelines
function PipelineItem({ title, status, aiOwner, value, color }) {
  return (
    <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer group">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors">{title}</h4>
        {value && <span className="text-emerald-400 font-mono text-sm">{value}</span>}
      </div>
      <div className="flex items-center gap-3 text-xs">
        <span className="px-2 py-1 rounded-md bg-slate-950 text-slate-300 font-mono">{status}</span>
        {aiOwner && (
          <span className="flex items-center gap-1 text-slate-400">
            <span className={`w-2 h-2 rounded-full ${color}`}></span> {aiOwner}
          </span>
        )}
      </div>
    </div>
  );
}

// Helper component for Sidebar items
function NavItem({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active 
          ? 'bg-slate-800 text-white shadow-sm border border-slate-700' 
          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
      }`}
    >
      {React.cloneElement(icon, { className: `w-5 h-5 ${active ? 'text-emerald-400' : ''}` })}
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
}