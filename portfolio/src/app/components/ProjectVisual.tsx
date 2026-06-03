import { TrendingUp, MessageCircle, Zap, BarChart3 } from 'lucide-react';

interface ProjectVisualProps {
  type: 'dashboard' | 'conversation' | 'workflow' | 'analytics';
}

export default function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === 'dashboard') {
    return (
      <div className="w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl border border-white/10 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-white mb-1">Support Dashboard</div>
            <div className="text-gray-400 text-sm">Real-time metrics</div>
          </div>
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-teal-400 text-2xl mb-1">70%</div>
            <div className="text-gray-400 text-sm">Auto-resolved</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-cyan-400 text-2xl mb-1">85%</div>
            <div className="text-gray-400 text-sm">Faster</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-emerald-400 text-2xl mb-1">1,247</div>
            <div className="text-gray-400 text-sm">Tickets/day</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-purple-400 text-2xl mb-1">4.8</div>
            <div className="text-gray-400 text-sm">Satisfaction</div>
          </div>
        </div>

        {/* Chart Visualization */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-teal-400" />
            <div className="text-gray-300 text-sm">Response Time Trend</div>
          </div>
          <div className="flex items-end justify-between gap-1 h-20">
            {[40, 55, 35, 65, 45, 30, 20, 25, 15, 18, 12, 10].map((height, i) => (
              <div key={i} className="flex-1 bg-gradient-to-t from-teal-500 to-cyan-500 rounded-t opacity-60" style={{ height: `${height}%` }}></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'conversation') {
    return (
      <div className="w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl border border-white/10 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <div className="w-10 h-10 bg-teal-500/20 rounded-full flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <div className="text-white">AI Voice Assistant</div>
            <div className="text-gray-400 text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
              Active call
            </div>
          </div>
        </div>

        {/* Conversation Flow */}
        <div className="space-y-4">
          <div className="flex justify-end">
            <div className="bg-teal-500/20 border border-teal-500/30 rounded-lg rounded-tr-none px-4 py-2 max-w-[80%]">
              <p className="text-gray-300 text-sm">I'd like to book an appointment for next Tuesday</p>
            </div>
          </div>

          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 rounded-lg rounded-tl-none px-4 py-2 max-w-[80%]">
              <p className="text-gray-300 text-sm">I can help with that! What time works best for you?</p>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="bg-teal-500/20 border border-teal-500/30 rounded-lg rounded-tr-none px-4 py-2 max-w-[80%]">
              <p className="text-gray-300 text-sm">Around 2 PM if available</p>
            </div>
          </div>

          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 rounded-lg rounded-tl-none px-4 py-2 max-w-[80%]">
              <p className="text-gray-300 text-sm">Perfect! I've booked you for Tuesday at 2:00 PM. Confirmation sent.</p>
            </div>
          </div>
        </div>

        {/* Voice Waveform */}
        <div className="mt-6 flex items-center justify-center gap-1 h-12 bg-white/5 border border-white/10 rounded-lg px-4">
          {[3, 8, 5, 12, 7, 10, 6, 9, 4, 11, 6, 8, 5, 7, 4].map((height, i) => (
            <div 
              key={i} 
              className="w-1 bg-gradient-to-t from-teal-500 to-cyan-500 rounded-full transition-all"
              style={{ 
                height: `${height * 4}px`,
                animation: `pulse ${1 + Math.random()}s ease-in-out infinite`
              }}
            ></div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'workflow') {
    return (
      <div className="w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl border border-white/10 p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <Zap className="w-5 h-5 text-teal-400" />
          <div className="text-white">Content Automation Pipeline</div>
        </div>

        {/* Workflow Steps */}
        <div className="space-y-3">
          {[
            { label: 'Topic Research', status: 'complete', color: 'emerald' },
            { label: 'AI Content Generation', status: 'complete', color: 'emerald' },
            { label: 'Fact Checking', status: 'complete', color: 'emerald' },
            { label: 'SEO Optimization', status: 'active', color: 'teal' },
            { label: 'Human Review', status: 'pending', color: 'gray' },
            { label: 'Multi-Platform Publishing', status: 'pending', color: 'gray' }
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`
                w-8 h-8 rounded-lg flex items-center justify-center border
                ${step.status === 'complete' ? 'bg-emerald-500/20 border-emerald-500/40' : ''}
                ${step.status === 'active' ? 'bg-teal-500/20 border-teal-500/40 animate-pulse' : ''}
                ${step.status === 'pending' ? 'bg-white/5 border-white/10' : ''}
              `}>
                {step.status === 'complete' && (
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {step.status === 'active' && (
                  <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                )}
                {step.status === 'pending' && (
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                )}
              </div>
              <div className="flex-1">
                <div className={`text-sm ${step.status === 'pending' ? 'text-gray-500' : 'text-gray-300'}`}>
                  {step.label}
                </div>
              </div>
              {i < 5 && (
                <div className="absolute left-10 mt-10 w-0.5 h-3 bg-white/10"></div>
              )}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <div className="text-teal-400 text-lg">243</div>
            <div className="text-gray-400 text-xs">Articles/month</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <div className="text-cyan-400 text-lg">5x</div>
            <div className="text-gray-400 text-xs">Output increase</div>
          </div>
        </div>
      </div>
    );
  }

  // Analytics type
  return (
    <div className="w-full max-w-md bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl border border-white/10 p-6 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-teal-400" />
          <div className="text-white">Research Analytics</div>
        </div>
        <div className="text-emerald-400 text-sm">+80% efficiency</div>
      </div>

      {/* Data Sources */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {['News APIs', 'Database', 'Web Scraping'].map((source, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-2 text-center">
            <div className="text-teal-400 text-lg">{[47, 124, 89][i]}</div>
            <div className="text-gray-400 text-xs">{source}</div>
          </div>
        ))}
      </div>

      {/* Agent Activity */}
      <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-4">
        <div className="text-gray-300 text-sm mb-3">Multi-Agent Activity</div>
        <div className="space-y-2">
          {[
            { agent: 'Data Collector', progress: 100, color: 'emerald' },
            { agent: 'Analyzer', progress: 85, color: 'teal' },
            { agent: 'Synthesizer', progress: 60, color: 'cyan' },
            { agent: 'Report Writer', progress: 30, color: 'purple' }
          ].map((agent, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{agent.agent}</span>
                <span>{agent.progress}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r from-${agent.color}-500 to-${agent.color}-400 rounded-full transition-all`}
                  style={{ width: `${agent.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights Count */}
      <div className="flex items-center justify-between bg-teal-500/10 border border-teal-500/20 rounded-lg p-3">
        <div className="text-gray-300 text-sm">Insights Generated</div>
        <div className="text-teal-400 text-xl">1,247</div>
      </div>
    </div>
  );
}
