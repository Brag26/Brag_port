import { Sparkles, Gauge, Target, Zap } from 'lucide-react';

export default function StatsShowcase() {
  const stats = [
    {
      icon: Sparkles,
      value: '50+',
      label: 'AI Automations Deployed',
      color: 'teal'
    },
    {
      icon: Gauge,
      value: '85%',
      label: 'Average Efficiency Gain',
      color: 'cyan'
    },
    {
      icon: Target,
      value: '98%',
      label: 'Client Satisfaction',
      color: 'emerald'
    },
    {
      icon: Zap,
      value: '24/7',
      label: 'Uptime Guarantee',
      color: 'purple'
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Background decoration */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <svg width="800" height="400" viewBox="0 0 800 400">
            <defs>
              <linearGradient id="grid-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 40}
                y1="0"
                x2={i * 40}
                y2="400"
                stroke="url(#grid-gradient)"
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 40}
                x2="800"
                y2={i * 40}
                stroke="url(#grid-gradient)"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-teal-500/40 transition-all hover:shadow-lg hover:shadow-teal-500/10"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/5 group-hover:to-cyan-500/5 rounded-2xl transition-all"></div>
              
              <div className="relative">
                <div className={`w-12 h-12 bg-${stat.color}-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-${stat.color}-500/20 transition-colors`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
                
                <div className={`text-white mb-2 text-4xl font-bold bg-gradient-to-br from-${stat.color}-400 to-${stat.color}-600 bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
