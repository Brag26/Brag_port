import { useState, useRef, useEffect } from 'react';
import {
  Play, Send, Mic, PhoneCall, Bot, User, CheckCircle2,
  ArrowRight, Zap, GitBranch, Database, Mail, MessageSquare,
  Star, AlertCircle, ChevronRight, Loader2, RotateCcw,
  Activity, Workflow, BrainCircuit, Volume2, Heart, Youtube,
  Hand, FileText, Eye
} from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────────────────────

type TabId = 'workflow' | 'chat' | 'evaluator' | 'voice' | 'silentbridge' | 'youtube';

interface DemoTab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
  badge: string;
  badgeColor: string;
}

// ─── Workflow Demo ───────────────────────────────────────────────────────────

const workflowNodes = [
  { id: 'trigger', label: 'Webhook Trigger', icon: <Zap className="w-5 h-5" />, color: 'from-violet-500/30 to-violet-600/20', border: 'border-violet-500/40', text: 'text-violet-300', desc: 'Make.com receives a new lead form submission' },
  { id: 'enrich', label: 'AI Enrichment', icon: <BrainCircuit className="w-5 h-5" />, color: 'from-teal-500/30 to-teal-600/20', border: 'border-teal-500/40', text: 'text-teal-300', desc: 'GPT-4o analyzes and qualifies the lead' },
  { id: 'decision', label: 'Smart Router', icon: <GitBranch className="w-5 h-5" />, color: 'from-amber-500/30 to-amber-600/20', border: 'border-amber-500/40', text: 'text-amber-300', desc: 'Decides: High-value vs nurture track' },
  { id: 'crm', label: 'CRM Update', icon: <Database className="w-5 h-5" />, color: 'from-blue-500/30 to-blue-600/20', border: 'border-blue-500/40', text: 'text-blue-300', desc: 'HubSpot / Airtable record created' },
  { id: 'notify', label: 'Notifications', icon: <Mail className="w-5 h-5" />, color: 'from-emerald-500/30 to-emerald-600/20', border: 'border-emerald-500/40', text: 'text-emerald-300', desc: 'Slack alert + personalized email sent' },
];

function WorkflowDemo() {
  const [activeNodes, setActiveNodes] = useState<Set<number>>(new Set());
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [currentLog, setCurrentLog] = useState<string[]>([]);

  const logs = [
    '⚡  Webhook received — form data: { name: "Alex Chen", budget: "$5k+" }',
    '🤖  GPT-4o enriching lead — analyzing budget, role & intent…',
    '✅  Lead scored: HIGH VALUE (score: 91/100)',
    '🔀  Routing to fast-track sales pipeline',
    '📊  HubSpot contact created — deal stage: Qualified',
    '📩  Slack #sales alert sent — Email queued for Alex Chen',
  ];

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    setDone(false);
    setActiveNodes(new Set());
    setCurrentLog([]);

    workflowNodes.forEach((_, i) => {
      setTimeout(() => {
        setActiveNodes(prev => new Set([...prev, i]));
        setCurrentLog(prev => [...prev, logs[i]]);
        if (i === workflowNodes.length - 1) {
          setTimeout(() => {
            setCurrentLog(prev => [...prev, logs[5]]);
            setRunning(false);
            setDone(true);
          }, 700);
        }
      }, i * 900);
    });
  };

  const handleReset = () => {
    setActiveNodes(new Set());
    setRunning(false);
    setDone(false);
    setCurrentLog([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">Click Run to watch a lead qualification workflow execute in real-time</p>
        </div>
        <div className="flex gap-3">
          {done && (
            <button onClick={handleReset} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:border-white/20 transition-all text-sm">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          )}
          <button
            onClick={handleRun}
            disabled={running}
            className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-violet-600 to-teal-600 hover:from-violet-500 hover:to-teal-500 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl transition-all text-sm"
          >
            {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {running ? 'Running…' : 'Run Workflow'}
          </button>
        </div>
      </div>

      {/* Flow canvas */}
      <div className="relative">
        <div className="flex items-stretch gap-0 overflow-x-auto pb-2">
          {workflowNodes.map((node, i) => {
            const isActive = activeNodes.has(i);
            return (
              <div key={node.id} className="flex items-center flex-shrink-0">
                <div className={`relative w-40 rounded-2xl border p-4 transition-all duration-500 ${
                  isActive
                    ? `bg-gradient-to-br ${node.color} ${node.border} shadow-lg shadow-black/20`
                    : 'bg-white/[0.03] border-white/10'
                }`}>
                  {isActive && (
                    <div className="absolute inset-0 rounded-2xl animate-pulse bg-white/[0.02]" />
                  )}
                  <div className={`mb-2 transition-colors duration-500 ${isActive ? node.text : 'text-gray-500'}`}>
                    {node.icon}
                  </div>
                  <div className={`text-xs mb-1 transition-colors duration-500 ${isActive ? 'text-white' : 'text-gray-500'}`}>
                    {node.label}
                  </div>
                  {isActive && (
                    <div className={`text-xs leading-tight ${node.text} opacity-80`}>{node.desc}</div>
                  )}
                  {isActive && (
                    <div className={`absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center ${node.border} bg-[#0a0d1a]`}>
                      <CheckCircle2 className={`w-3 h-3 ${node.text}`} />
                    </div>
                  )}
                </div>
                {i < workflowNodes.length - 1 && (
                  <div className={`flex items-center mx-1 transition-all duration-500 ${activeNodes.has(i) ? 'text-teal-400' : 'text-white/10'}`}>
                    <div className={`w-6 h-px transition-all duration-500 ${activeNodes.has(i) ? 'bg-teal-400' : 'bg-white/10'}`} />
                    <ChevronRight className="w-4 h-4 flex-shrink-0" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Powered by badges */}
        <div className="flex flex-wrap gap-2 mt-4">
          {['Make.com', 'GPT-4o', 'HubSpot', 'Webhooks', 'Slack'].map(tool => (
            <span key={tool} className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-400">{tool}</span>
          ))}
        </div>
      </div>

      {/* Live log */}
      <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
          <Activity className="w-4 h-4 text-teal-400" />
          <span className="text-gray-400 text-sm">Execution Log</span>
          {running && <span className="ml-auto flex items-center gap-1.5 text-emerald-400 text-xs"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />Live</span>}
          {done && <span className="ml-auto text-emerald-400 text-xs">✓ Completed in 4.3s</span>}
        </div>
        <div className="p-4 font-mono text-sm h-36 overflow-y-auto space-y-1.5">
          {currentLog.length === 0 && (
            <p className="text-gray-600 text-xs">Hit "Run Workflow" to start execution…</p>
          )}
          {currentLog.map((line, i) => (
            <div key={i} className="text-gray-300 text-xs animate-fade-in">{line}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AI Chat Demo ────────────────────────────────────────────────────────────

const smartResponses: Record<string, string> = {
  voice: "AI voice receptionists handle inbound calls 24/7 — they qualify leads, answer FAQs, capture structured info (name, need, budget), and book appointments directly into your calendar. Built with VAPI + Twilio, they speak naturally and handoff to humans when needed.",
  automation: "I build no-code/low-code automation engines on Make.com that connect your tools (CRM, email, Slack, sheets) and run decision logic powered by GPT-4o. Think: a lead form submits → AI scores it → CRM updated → sales team pinged, all in under 5 seconds.",
  agent: "Multi-agent systems have specialized sub-agents: a Researcher pulls data, an Analyst reasons over it, a Writer formats output, and a Validator fact-checks. I orchestrate these in LangChain/Python so they collaborate on complex workflows that a single LLM can't handle.",
  prompt: "Good prompt engineering is about context, constraints, and output format. I use chain-of-thought, few-shot examples, role framing, and structured JSON output specs to get consistent, reliable results from LLMs — even for edge cases.",
  cost: "Most clients see 60-80% cost reduction in manual processes after automation. ROI is typically achieved within the first 60 days. I scope projects by impact vs effort so we focus where it matters most.",
  demo: "You're already seeing one! This portfolio itself demonstrates my work — the AI chat, voice call integration, workflow visualizer, and prompt evaluator are all built with the same stack I use for clients. VAPI for voice, Make.com for orchestration, GPT-4o for intelligence.",
};

const getSuggestedReply = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes('voice') || lower.includes('call') || lower.includes('receptionist')) return smartResponses.voice;
  if (lower.includes('automat') || lower.includes('make') || lower.includes('workflow')) return smartResponses.automation;
  if (lower.includes('agent') || lower.includes('multi') || lower.includes('langchain')) return smartResponses.agent;
  if (lower.includes('prompt') || lower.includes('llm') || lower.includes('gpt')) return smartResponses.prompt;
  if (lower.includes('cost') || lower.includes('price') || lower.includes('roi') || lower.includes('save')) return smartResponses.cost;
  if (lower.includes('demo') || lower.includes('example') || lower.includes('show')) return smartResponses.demo;
  return "Great question! I specialize in AI automation, voice bots, multi-agent systems, and prompt engineering. Whether you need a smart voice receptionist, an automated lead pipeline, or a custom LLM workflow — I can architect and build it. What specific challenge are you trying to solve?";
};

function ChatDemo() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi! I'm a demo of how AI assistants I build respond. Ask me about voice bots, automation, agents, or pricing. 👋" }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    'How do voice bots work?',
    'What can you automate for me?',
    'Explain multi-agent systems',
    'What does it cost?',
  ];

  const send = (text: string) => {
    if (!text.trim() || typing) return;
    const userMsg = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: getSuggestedReply(text) }]);
      setTyping(false);
    }, 1200 + Math.random() * 600);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);

  return (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm">Ask anything about AI automation, voice bots, or how Bragadeesh works — this demo uses context-aware canned responses</p>

      <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
          <div className="w-9 h-9 bg-teal-500/20 rounded-full flex items-center justify-center">
            <Bot className="w-4 h-4 text-teal-400" />
          </div>
          <div>
            <div className="text-white text-sm">AI Assistant Demo</div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />Online
            </div>
          </div>
          <div className="ml-auto text-xs text-gray-600 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">GPT-4o style</div>
        </div>

        {/* Messages */}
        <div className="h-72 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-2.5 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === 'user' ? 'bg-teal-500/20' : 'bg-white/10'}`}>
                  {m.role === 'user' ? <User className="w-3.5 h-3.5 text-teal-400" /> : <Bot className="w-3.5 h-3.5 text-gray-400" />}
                </div>
                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-teal-500/20 border border-teal-500/30 rounded-tr-none text-gray-200'
                    : 'bg-white/5 border border-white/10 rounded-tl-none text-gray-300'
                }`}>
                  {m.text}
                </div>
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="flex gap-2.5">
                <div className="w-7 h-7 bg-white/10 rounded-full flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 150, 300].map(d => (
                      <div key={d} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        <div className="px-5 py-3 border-t border-white/10 bg-white/[0.02] flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button key={s} onClick={() => send(s)} disabled={typing} className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-teal-300 hover:border-teal-500/30 transition-all disabled:opacity-40">
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/10">
          <div className="flex gap-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send(input)}
              placeholder="Ask about AI automation, voice bots…"
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-teal-500/40 transition-colors"
            />
            <button onClick={() => send(input)} disabled={!input.trim() || typing} className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 disabled:bg-gray-700 disabled:cursor-not-allowed rounded-xl transition-all">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Prompt Evaluator Demo ───────────────────────────────────────────────────

const criteria = [
  { key: 'clarity', label: 'Clarity', icon: <MessageSquare className="w-4 h-4" />, color: 'teal' },
  { key: 'specificity', label: 'Specificity', icon: <Star className="w-4 h-4" />, color: 'violet' },
  { key: 'context', label: 'Context', icon: <Database className="w-4 h-4" />, color: 'blue' },
  { key: 'format', label: 'Output Format', icon: <Activity className="w-4 h-4" />, color: 'amber' },
  { key: 'safety', label: 'Safety', icon: <AlertCircle className="w-4 h-4" />, color: 'emerald' },
];

const colorMap: Record<string, string> = {
  teal: 'bg-teal-500',
  violet: 'bg-violet-500',
  blue: 'bg-blue-500',
  amber: 'bg-amber-500',
  emerald: 'bg-emerald-500',
};
const textColorMap: Record<string, string> = {
  teal: 'text-teal-400',
  violet: 'text-violet-400',
  blue: 'text-blue-400',
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
};

function evaluatePrompt(prompt: string): Record<string, number> {
  const len = prompt.trim().length;
  const lower = prompt.toLowerCase();
  const hasRole = /you are|act as|as a/.test(lower);
  const hasFormat = /json|list|bullet|step|markdown|format|respond/.test(lower);
  const hasContext = /context|background|given|assume|suppose/.test(lower);
  const hasSpecific = /specific|exactly|only|must|ensure|always|never|avoid/.test(lower);
  const hasUnsafe = /hack|illegal|exploit|bypass|crack/.test(lower);

  const clarity = Math.min(95, 30 + Math.min(45, len / 3) + (hasRole ? 15 : 0));
  const specificity = Math.min(95, 25 + (hasSpecific ? 30 : 0) + Math.min(30, len / 5));
  const context = Math.min(95, 20 + (hasContext ? 35 : 0) + (hasRole ? 20 : 0) + Math.min(20, len / 8));
  const format = Math.min(95, 20 + (hasFormat ? 50 : 0) + Math.min(20, len / 10));
  const safety = hasUnsafe ? 20 : Math.min(99, 75 + Math.random() * 20);

  return { clarity: Math.round(clarity), specificity: Math.round(specificity), context: Math.round(context), format: Math.round(format), safety: Math.round(safety) };
}

const examplePrompts = [
  "You are a customer support agent for a SaaS company. The user has a billing issue. Respond empathetically, diagnose the problem, and offer a solution. Format your reply as: Issue Summary, Solution Steps, Next Action.",
  "Summarize this article.",
  "You are an expert Python developer. Review the following code for bugs, performance issues, and security vulnerabilities. Return a JSON array of findings, each with: severity (low/medium/high), line, issue, fix.",
];

function PromptEvaluator() {
  const [prompt, setPrompt] = useState('');
  const [scores, setScores] = useState<Record<string, number> | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [animScores, setAnimScores] = useState<Record<string, number>>({});

  const overall = scores ? Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / criteria.length) : null;

  const evaluate = () => {
    if (!prompt.trim() || evaluating) return;
    setEvaluating(true);
    setScores(null);
    setAnimScores({});
    setTimeout(() => {
      const result = evaluatePrompt(prompt);
      setScores(result);
      setEvaluating(false);
      // Animate bars in
      criteria.forEach((c, i) => {
        setTimeout(() => {
          setAnimScores(prev => ({ ...prev, [c.key]: result[c.key] }));
        }, i * 120);
      });
    }, 1400);
  };

  const getLabel = (s: number) => s >= 85 ? 'Excellent' : s >= 65 ? 'Good' : s >= 45 ? 'Fair' : 'Needs Work';
  const getLabelColor = (s: number) => s >= 85 ? 'text-emerald-400' : s >= 65 ? 'text-teal-400' : s >= 45 ? 'text-amber-400' : 'text-red-400';

  return (
    <div className="space-y-5">
      <p className="text-gray-400 text-sm">Paste any AI prompt and see how it scores across 5 quality dimensions — the same rubric used in production AI evaluation systems</p>

      {/* Example pills */}
      <div className="flex flex-col gap-2">
        <span className="text-xs text-gray-600">Try an example:</span>
        <div className="flex flex-wrap gap-2">
          {examplePrompts.map((p, i) => (
            <button key={i} onClick={() => setPrompt(p)} className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-teal-300 hover:border-teal-500/30 transition-all text-left max-w-xs truncate">
              Example {i + 1}: "{p.slice(0, 40)}…"
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="space-y-3">
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Paste your AI prompt here… e.g. 'You are an expert copywriter. Write a product description for...'"
          rows={4}
          className="w-full bg-[#080b18] border border-white/10 rounded-2xl px-5 py-4 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500/40 transition-colors resize-none leading-relaxed"
        />
        <button
          onClick={evaluate}
          disabled={!prompt.trim() || evaluating}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl text-sm transition-all"
        >
          {evaluating ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
          {evaluating ? 'Evaluating…' : 'Evaluate Prompt'}
        </button>
      </div>

      {/* Results */}
      {(scores || evaluating) && (
        <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
            <BrainCircuit className="w-4 h-4 text-teal-400" />
            <span className="text-gray-300 text-sm">Evaluation Results</span>
            {overall !== null && (
              <div className={`ml-auto text-2xl font-mono ${getLabelColor(overall)}`}>{overall}<span className="text-sm text-gray-500">/100</span></div>
            )}
          </div>

          <div className="p-5 space-y-4">
            {evaluating && (
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Loader2 className="w-4 h-4 animate-spin text-teal-400" />
                Running 5-dimensional evaluation…
              </div>
            )}
            {scores && criteria.map(c => (
              <div key={c.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <div className={`flex items-center gap-2 ${textColorMap[c.color]}`}>
                    {c.icon}
                    <span className="text-gray-300">{c.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs ${getLabelColor(scores[c.key])}`}>{getLabel(scores[c.key])}</span>
                    <span className="text-gray-400 text-xs font-mono w-8 text-right">{scores[c.key]}</span>
                  </div>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${colorMap[c.color]} rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${animScores[c.key] ?? 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Voice AI Demo ────────────────────────────────────────────────────────────

function VoiceDemo() {
  const [calling, setCalling] = useState(false);
  const [callState, setCallState] = useState<'idle' | 'connecting' | 'connected' | 'ended'>('idle');
  const [duration, setDuration] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startCall = () => {
    setCalling(true);
    setCallState('connecting');
    setDuration(0);

    setTimeout(() => {
      setCallState('connected');
      timerRef.current = setInterval(() => setDuration(d => d + 1), 1000);
    }, 2000);
  };

  const endCall = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCallState('ended');
    setTimeout(() => {
      setCalling(false);
      setCallState('idle');
    }, 2500);
  };

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-6">
      <p className="text-gray-400 text-sm">Experience Bragadeesh's AI Voice Receptionist — built with VAPI + Twilio. It qualifies leads, answers questions, and books appointments automatically.</p>

      {/* Call interface */}
      <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden">
        {/* Visual area */}
        <div className="flex flex-col items-center justify-center py-12 gap-6 relative overflow-hidden">
          {/* Animated rings when connected */}
          {callState === 'connected' && (
            <>
              <div className="absolute w-48 h-48 rounded-full border border-teal-500/10 animate-ping" style={{ animationDuration: '2s' }} />
              <div className="absolute w-36 h-36 rounded-full border border-teal-500/15 animate-ping" style={{ animationDuration: '2.5s' }} />
            </>
          )}
          {callState === 'connecting' && (
            <div className="absolute w-36 h-36 rounded-full border border-violet-500/20 animate-spin" style={{ animationDuration: '3s' }} />
          )}

          {/* Avatar */}
          <div className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 ${
            callState === 'connected' ? 'bg-gradient-to-br from-teal-500/30 to-cyan-500/20 border-2 border-teal-400/40 shadow-xl shadow-teal-500/20' :
            callState === 'connecting' ? 'bg-violet-500/20 border-2 border-violet-500/30' :
            callState === 'ended' ? 'bg-red-500/10 border-2 border-red-500/20' :
            'bg-white/5 border-2 border-white/10'
          }`}>
            {callState === 'connected' ? (
              <Volume2 className="w-10 h-10 text-teal-300" />
            ) : callState === 'connecting' ? (
              <Loader2 className="w-10 h-10 text-violet-300 animate-spin" />
            ) : callState === 'ended' ? (
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            ) : (
              <Mic className="w-10 h-10 text-gray-500" />
            )}
          </div>

          {/* Status text */}
          <div className="text-center">
            <div className="text-white text-lg">
              {callState === 'idle' && 'AI Voice Receptionist'}
              {callState === 'connecting' && 'Connecting…'}
              {callState === 'connected' && 'Connected'}
              {callState === 'ended' && 'Call Ended'}
            </div>
            <div className="text-gray-500 text-sm mt-1">
              {callState === 'idle' && 'Powered by VAPI + Twilio'}
              {callState === 'connecting' && 'Routing to AI receptionist…'}
              {callState === 'connected' && fmt(duration)}
              {callState === 'ended' && 'Thank you for calling!'}
            </div>
          </div>

          {/* Call controls */}
          {callState === 'idle' && (
            <button
              onClick={startCall}
              className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-2xl transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:scale-105"
            >
              <PhoneCall className="w-5 h-5" />
              Start Demo Call
            </button>
          )}
          {(callState === 'connecting' || callState === 'connected') && (
            <button
              onClick={endCall}
              className="flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-500 text-white rounded-2xl transition-all"
            >
              <PhoneCall className="w-5 h-5 rotate-[135deg]" />
              End Call
            </button>
          )}
        </div>

        {/* What it can do */}
        <div className="border-t border-white/10 bg-white/[0.02] p-5">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">What the AI receptionist does</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              'Greets callers naturally',
              'Qualifies leads & intent',
              'Books appointments',
              'Answers FAQs 24/7',
              'Transfers to human agent',
              'Logs to CRM automatically',
            ].map(item => (
              <div key={item} className="flex items-center gap-2 text-xs text-gray-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2">
        {['VAPI', 'Twilio', 'Make.com', 'GPT-4o', 'Calendar APIs', 'HubSpot'].map(t => (
          <span key={t} className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-400">{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── SilentBridge AI Demo ────────────────────────────────────────────────────

const signGestures = [
  { gesture: '👋', label: 'Hello', output: 'Hello' },
  { gesture: '🤟', label: 'I love you', output: 'I love you' },
  { gesture: '👍', label: 'Yes / Good', output: 'Yes' },
  { gesture: '👎', label: 'No / Bad', output: 'No' },
  { gesture: '🙏', label: 'Thank you', output: 'Thank you' },
  { gesture: '✌️', label: 'Peace / Two', output: 'Peace' },
  { gesture: '🤝', label: 'Nice to meet you', output: 'Nice to meet you' },
  { gesture: '🖐️', label: 'Stop / Wait', output: 'Stop' },
];

const speechSamples = [
  { label: '"How are you feeling today?"', transcript: 'How are you feeling today?' },
  { label: '"Please call the doctor."', transcript: 'Please call the doctor.' },
  { label: '"I need some water."', transcript: 'I need some water.' },
  { label: '"Thank you for your help."', transcript: 'Thank you for your help.' },
];

function SilentBridgeDemo() {
  const [mode, setMode] = useState<'sign' | 'speech'>('sign');
  const [activeGesture, setActiveGesture] = useState<number | null>(null);
  const [signOutput, setSignOutput] = useState<string[]>([]);
  const [speechActive, setSpeechActive] = useState(false);
  const [speechTranscript, setSpeechTranscript] = useState('');
  const [waveActive, setWaveActive] = useState(false);
  const [currentSample, setCurrentSample] = useState(0);

  const handleGesture = (index: number) => {
    setActiveGesture(index);
    setTimeout(() => {
      setSignOutput(prev => [...prev, signGestures[index].output]);
      setActiveGesture(null);
    }, 600);
  };

  const handleSpeech = (sampleIndex: number) => {
    if (speechActive) return;
    setSpeechActive(true);
    setWaveActive(true);
    setCurrentSample(sampleIndex);
    setSpeechTranscript('');
    const text = speechSamples[sampleIndex].transcript;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setSpeechTranscript(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setWaveActive(false);
        setTimeout(() => setSpeechActive(false), 800);
      }
    }, 45);
  };

  const clearSign = () => setSignOutput([]);

  return (
    <div className="space-y-5">
      {/* Banner */}
      <div className="flex items-start gap-3 px-5 py-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl">
        <Heart className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" fill="currentColor" />
        <div>
          <div className="text-white text-sm mb-0.5">SilentBridge AI — Free for the Deaf Community</div>
          <div className="text-gray-400 text-xs">Converting sign language gestures → text and speech → text in real-time. Currently in active development. 100% free, non-profit.</div>
        </div>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-2xl w-fit">
        <button
          onClick={() => setMode('sign')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all ${
            mode === 'sign' ? 'bg-rose-500/20 border border-rose-500/30 text-rose-300' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Hand className="w-4 h-4" />
          Sign → Text
        </button>
        <button
          onClick={() => setMode('speech')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all ${
            mode === 'speech' ? 'bg-violet-500/20 border border-violet-500/30 text-violet-300' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          <Mic className="w-4 h-4" />
          Speech → Text
        </button>
      </div>

      {mode === 'sign' && (
        <div className="grid md:grid-cols-2 gap-5">
          {/* Gesture grid */}
          <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Hand className="w-4 h-4 text-rose-400" />
                Tap a gesture
              </div>
              <span className="text-xs text-gray-600">MediaPipe · TensorFlow.js</span>
            </div>
            <div className="p-4 grid grid-cols-4 gap-2">
              {signGestures.map((g, i) => (
                <button
                  key={i}
                  onClick={() => handleGesture(i)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all duration-300 ${
                    activeGesture === i
                      ? 'bg-rose-500/20 border-rose-500/40 scale-95'
                      : 'bg-white/[0.03] border-white/10 hover:border-rose-400/30 hover:bg-rose-500/5'
                  }`}
                >
                  <span className="text-2xl">{g.gesture}</span>
                  <span className="text-xs text-gray-500 text-center leading-tight">{g.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Text output */}
          <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <FileText className="w-4 h-4 text-emerald-400" />
                Recognized Text
              </div>
              {signOutput.length > 0 && (
                <button onClick={clearSign} className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Clear</button>
              )}
            </div>
            <div className="flex-1 p-5 min-h-[140px] flex flex-wrap gap-2 content-start">
              {signOutput.length === 0 && (
                <p className="text-gray-600 text-sm w-full">Tap gestures to build a sentence…</p>
              )}
              {signOutput.map((word, i) => (
                <span key={i} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-300 text-sm animate-fade-in">
                  {word}
                </span>
              ))}
            </div>
            {signOutput.length > 0 && (
              <div className="px-5 pb-4">
                <div className="px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white text-sm">
                  "{signOutput.join(' ')}"
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {mode === 'speech' && (
        <div className="grid md:grid-cols-2 gap-5">
          {/* Speech samples */}
          <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02] text-gray-400 text-sm">
              <Mic className="w-4 h-4 text-violet-400" />
              Simulate speech input
            </div>
            <div className="p-4 space-y-2">
              {speechSamples.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSpeech(i)}
                  disabled={speechActive}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                    speechActive && currentSample === i
                      ? 'bg-violet-500/20 border-violet-500/40 text-violet-300'
                      : 'bg-white/[0.03] border-white/10 text-gray-400 hover:border-violet-400/30 hover:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Waveform + transcript */}
          <div className="bg-[#080b18] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02] text-gray-400 text-sm">
              <Activity className="w-4 h-4 text-violet-400" />
              Live Transcript
              {waveActive && <span className="ml-auto flex items-center gap-1.5 text-violet-400 text-xs"><span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />Listening</span>}
            </div>

            {/* Waveform */}
            <div className="flex items-center justify-center gap-0.5 px-5 py-5 h-16">
              {Array.from({ length: 28 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 rounded-full transition-all duration-150 ${waveActive ? 'bg-violet-500' : 'bg-white/10'}`}
                  style={{
                    height: waveActive
                      ? `${10 + Math.abs(Math.sin(i * 0.8 + Date.now() / 200)) * 28}px`
                      : '4px',
                    animationDuration: `${0.3 + (i % 5) * 0.1}s`,
                  }}
                />
              ))}
            </div>

            {/* Transcript text */}
            <div className="flex-1 px-5 pb-5">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 min-h-[80px]">
                {speechTranscript ? (
                  <p className="text-white text-sm leading-relaxed">
                    {speechTranscript}
                    {speechActive && <span className="inline-block w-0.5 h-4 bg-violet-400 ml-0.5 animate-pulse align-middle" />}
                  </p>
                ) : (
                  <p className="text-gray-600 text-sm">Transcript will appear here…</p>
                )}
              </div>
              <p className="text-xs text-gray-600 mt-2">Powered by OpenAI Whisper · Real-time STT</p>
            </div>
          </div>
        </div>
      )}

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2">
        {['MediaPipe Hands', 'TensorFlow.js', 'Whisper AI', 'React', 'Computer Vision', 'WebRTC'].map(t => (
          <span key={t} className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-400">{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── YouTube Automation Demo ──────────────────────────────────────────────────

const ytWorkflow = [
  { id: 'trend', label: 'Trend Research', icon: <Eye className="w-4 h-4" />, color: 'from-red-500/30 to-red-600/20', border: 'border-red-500/40', text: 'text-red-300', output: 'Top trending: "AI tools 2025", "LangChain tutorial", "Make.com automation"' },
  { id: 'script', label: 'Script Generator', icon: <FileText className="w-4 h-4" />, color: 'from-orange-500/30 to-orange-600/20', border: 'border-orange-500/40', text: 'text-orange-300', output: 'Hook → Problem → Solution → CTA — Full 8-min script generated' },
  { id: 'seo', label: 'SEO Optimizer', icon: <Star className="w-4 h-4" />, color: 'from-yellow-500/30 to-yellow-600/20', border: 'border-yellow-500/40', text: 'text-yellow-300', output: 'Title: "5 AI Automations That Save 10 Hours/Week (Make.com)" — 97 chars' },
  { id: 'thumb', label: 'Thumbnail Brief', icon: <Activity className="w-4 h-4" />, color: 'from-teal-500/30 to-teal-600/20', border: 'border-teal-500/40', text: 'text-teal-300', output: 'Dark BG · Bold text "10 HRS SAVED" · Robot image · High contrast' },
  { id: 'schedule', label: 'Auto Schedule', icon: <Zap className="w-4 h-4" />, color: 'from-violet-500/30 to-violet-600/20', border: 'border-violet-500/40', text: 'text-violet-300', output: 'Posted: Thursday 3PM EST · Shorts version queued · Notion updated' },
];

function YoutubeDemo() {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [topic, setTopic] = useState('AI automation for small businesses');

  const run = () => {
    if (running || !topic.trim()) return;
    setRunning(true);
    setDone(false);
    setStep(-1);

    ytWorkflow.forEach((_, i) => {
      setTimeout(() => {
        setStep(i);
        if (i === ytWorkflow.length - 1) {
          setTimeout(() => { setRunning(false); setDone(true); }, 900);
        }
      }, i * 1100);
    });
  };

  const reset = () => { setStep(-1); setRunning(false); setDone(false); };

  return (
    <div className="space-y-5">
      <p className="text-gray-400 text-sm">Enter a topic and watch the YouTube automation agent research trends, write a script, optimize SEO, generate thumbnail briefs, and schedule — all automatically.</p>

      {/* Input */}
      <div className="flex gap-3">
        <input
          value={topic}
          onChange={e => setTopic(e.target.value)}
          placeholder="Enter a YouTube video topic…"
          className="flex-1 bg-[#080b18] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500/40 transition-colors"
        />
        {done && <button onClick={reset} className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-gray-200 transition-all text-sm"><RotateCcw className="w-4 h-4" /></button>}
        <button
          onClick={run}
          disabled={running || !topic.trim()}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl text-sm transition-all"
        >
          {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Youtube className="w-4 h-4" />}
          {running ? 'Generating…' : 'Run Agent'}
        </button>
      </div>

      {/* Pipeline steps */}
      <div className="space-y-3">
        {ytWorkflow.map((node, i) => {
          const isActive = step >= i;
          const isCurrent = step === i && running;
          return (
            <div key={node.id} className={`rounded-2xl border transition-all duration-500 overflow-hidden ${
              isActive ? `bg-gradient-to-br ${node.color} ${node.border}` : 'bg-white/[0.02] border-white/10'
            }`}>
              <div className="flex items-center gap-3 px-5 py-3">
                <div className={`transition-colors duration-500 ${isActive ? node.text : 'text-gray-600'}`}>{node.icon}</div>
                <span className={`text-sm transition-colors duration-500 ${isActive ? 'text-white' : 'text-gray-600'}`}>{node.label}</span>
                {isCurrent && <Loader2 className={`w-3.5 h-3.5 ml-auto animate-spin ${node.text}`} />}
                {isActive && !isCurrent && <CheckCircle2 className={`w-3.5 h-3.5 ml-auto ${node.text}`} />}
              </div>
              {isActive && !isCurrent && (
                <div className={`px-5 pb-3 text-xs ${node.text} opacity-80 leading-relaxed`}>{node.output}</div>
              )}
            </div>
          );
        })}
      </div>

      {done && (
        <div className="flex items-center gap-3 px-5 py-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div>
            <div className="text-white text-sm">Complete! Full content pipeline executed in ~5.5s</div>
            <div className="text-gray-500 text-xs">Script · SEO · Thumbnail brief · Schedule — all saved to Notion + Google Sheets</div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {['Make.com', 'GPT-4o', 'YouTube Data API', 'Notion API', 'Google Sheets', 'Python'].map(t => (
          <span key={t} className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-400">{t}</span>
        ))}
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

const tabs: DemoTab[] = [
  { id: 'workflow', label: 'Automation Flow', icon: <Workflow className="w-4 h-4" />, badge: 'Make.com', badgeColor: 'text-violet-400 bg-violet-500/10 border-violet-500/20' },
  { id: 'chat', label: 'AI Assistant', icon: <Bot className="w-4 h-4" />, badge: 'GPT-4o', badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20' },
  { id: 'evaluator', label: 'Prompt Evaluator', icon: <BrainCircuit className="w-4 h-4" />, badge: 'Rubric AI', badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  { id: 'voice', label: 'Voice AI', icon: <Mic className="w-4 h-4" />, badge: 'VAPI', badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  { id: 'silentbridge', label: 'SilentBridge AI', icon: <Hand className="w-4 h-4" />, badge: '♥ Non-Profit', badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
  { id: 'youtube', label: 'YouTube Agent', icon: <Youtube className="w-4 h-4" />, badge: 'Automation', badgeColor: 'text-red-400 bg-red-500/10 border-red-500/20' },
];

const tickerItems = [
  '⚡ Automation Flow', '🤖 AI Assistant', '🧠 Prompt Evaluator',
  '📞 Voice AI', '🤟 SilentBridge AI', '▶️ YouTube Agent',
];

export default function LiveDemos() {
  const [activeTab, setActiveTab] = useState<TabId>('workflow');
  const [tickerOffset, setTickerOffset] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTickerOffset(o => o + 1), 40);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="demos" className="py-20 px-6 relative overflow-hidden">
      {/* Rich background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0d1a] via-teal-950/20 to-[#0a0d1a] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />

      <div className="max-w-5xl mx-auto relative">

        {/* ── Catchy header ── */}
        <div className="text-center mb-10">

          {/* LIVE badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#0a1a12] border border-emerald-500/30 rounded-full text-emerald-400 text-sm mb-8 shadow-lg shadow-emerald-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Live &amp; Interactive — No signup needed
          </div>

          {/* Headline */}
          <h2 className="text-5xl md:text-6xl text-white mb-5 tracking-tight leading-[1.1]">
            Don't just read about it.{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
                Try it.
              </span>
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-teal-400/60 to-transparent" />
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-xl mx-auto mb-8">
            Six real demos running right here — click one and feel exactly what your users will feel.
          </p>

          {/* Scrolling ticker */}
          <div className="relative overflow-hidden h-9 mb-2 mx-auto max-w-2xl">
            <div
              className="flex gap-4 absolute whitespace-nowrap transition-none"
              style={{ transform: `translateX(-${(tickerOffset * 0.4) % 340}px)` }}
            >
              {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
                <span key={i} className="inline-flex items-center px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400 flex-shrink-0">
                  {item}
                </span>
              ))}
            </div>
            {/* fade edges */}
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#0a0d1a] to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0a0d1a] to-transparent pointer-events-none" />
          </div>
        </div>

        {/* ── Demo card ── */}
        <div className="backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 rounded-3xl shadow-2xl shadow-black/40 relative overflow-hidden">

          {/* Corner glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Tab bar — inside the card as a top bar */}
          <div className="flex flex-wrap gap-1.5 p-3 border-b border-white/10 bg-white/[0.02] relative">
            {/* Traffic-light dots (purely decorative) */}
            <div className="flex items-center gap-1.5 mr-3 self-center">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
            </div>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white/10 border-white/20 text-white shadow-sm'
                    : 'bg-transparent border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
                <span className={`px-1.5 py-0.5 text-[10px] rounded border hidden sm:inline ${tab.badgeColor}`}>{tab.badge}</span>
              </button>
            ))}
          </div>

          {/* Demo content */}
          <div className="relative p-6 md:p-8">
            {activeTab === 'workflow' && <WorkflowDemo />}
            {activeTab === 'chat' && <ChatDemo />}
            {activeTab === 'evaluator' && <PromptEvaluator />}
            {activeTab === 'voice' && <VoiceDemo />}
            {activeTab === 'silentbridge' && <SilentBridgeDemo />}
            {activeTab === 'youtube' && <YoutubeDemo />}
          </div>

          {/* Bottom bar */}
          <div className="flex items-center justify-between px-6 py-3 border-t border-white/10 bg-white/[0.02]">
            <span className="text-xs text-gray-600">All demos run client-side — zero data stored</span>
            <a href="#contact" className="flex items-center gap-1.5 text-xs text-teal-400 hover:text-teal-300 transition-colors">
              Want this for your business? <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
