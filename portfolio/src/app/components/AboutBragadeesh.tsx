export default function AboutBragadeeshSundararajan() {
  return (
    <section id="about" className="py-32 px-6 relative">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-teal-500/5 rounded-full blur-[100px]"></div>

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-6">
            <span className="text-teal-400">About Bragadeesh Sundararajan</span>
          </div>
          
          <h2 className="text-white mb-8">
            From Core Engineering<br />to Applied AI Systems
          </h2>
          
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            With a foundation in backend development and systems engineering, I've transitioned into the applied AI space — 
            building production-grade LLM systems, automation workflows, and voice AI interfaces. 
            I focus on reliability, scalability, and real-world impact, not just demos.
          </p>
        </div>

        {/* Floating expertise cards */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connection lines */}
          <svg className="hidden md:block absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <line x1="33%" y1="50%" x2="50%" y2="50%" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5" opacity="0.3">
              <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
            </line>
            <line x1="50%" y1="50%" x2="67%" y2="50%" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5" opacity="0.3">
              <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
            </line>
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>

          {[
            {
              title: 'Prompt Engineering',
              description: 'Architecting precise prompts and system instructions for GPT-4, Claude, and custom models',
              icon: '🧠',
              gradient: 'from-teal-500/20 to-cyan-500/20',
              border: 'border-teal-500/30'
            },
            {
              title: 'Automation Systems',
              description: 'Building end-to-end automation pipelines connecting LLMs, APIs, and databases',
              icon: '⚡',
              gradient: 'from-cyan-500/20 to-blue-500/20',
              border: 'border-cyan-500/30'
            },
            {
              title: 'Voice AI Workflows',
              description: 'Developing conversational interfaces with natural language understanding and context',
              icon: '🎙️',
              gradient: 'from-emerald-500/20 to-teal-500/20',
              border: 'border-emerald-500/30'
            }
          ].map((card, index) => (
            <div 
              key={index}
              className={`relative group p-8 bg-gradient-to-br ${card.gradient} backdrop-blur-sm border ${card.border} rounded-2xl hover:scale-105 transition-all duration-500 hover:shadow-xl hover:shadow-teal-500/20`}
              style={{ 
                animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`,
                zIndex: 1
              }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 rounded-2xl transition-all duration-500"></div>
              
              <div className="relative">
                <div className="text-5xl mb-6">{card.icon}</div>
                <h3 className="text-white mb-4">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy section */}
        <div className="mt-24 p-10 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
          <div className="text-center mb-8">
            <h3 className="text-white mb-4">Builder Philosophy</h3>
            <p className="text-gray-400 max-w-3xl mx-auto">
              Strong system thinker who understands end-to-end flows: input → logic → AI → output → failure handling. 
              Every system I build is designed for reliability, cost-awareness, and clean architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: 'Reliability', value: '99.9%' },
              { label: 'Scalability', value: 'Cloud-native' },
              { label: 'Cost-aware', value: 'Optimized' },
              { label: 'Clean Code', value: 'Production-ready' }
            ].map((item, index) => (
              <div key={index} className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-teal-400 text-2xl mb-2">{item.value}</div>
                <div className="text-gray-400 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
