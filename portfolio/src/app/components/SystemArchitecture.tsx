import { ArrowRight, Terminal, Cpu, Zap, Database } from 'lucide-react';

export default function SystemArchitecture() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(circle, #14b8a6 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }}></div>

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-20">
          <h2 className="text-white mb-6">System Architecture</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            How I architect AI systems from input to output
          </p>
        </div>

        {/* System Flow Diagram */}
        <div className="relative">
          {/* Desktop flow */}
          <div className="hidden lg:flex items-center justify-between gap-6 mb-24">
            {[
              { icon: Terminal, label: 'Input', sublabel: 'User Request', color: 'teal' },
              { icon: Cpu, label: 'Prompt Logic', sublabel: 'System Design', color: 'cyan' },
              { icon: Zap, label: 'LLM Processing', sublabel: 'AI Inference', color: 'emerald' },
              { icon: Database, label: 'Output', sublabel: 'Structured Data', color: 'blue' },
              { icon: ArrowRight, label: 'Error Handling', sublabel: 'Reliability Layer', color: 'purple' }
            ].map((step, index) => (
              <div key={index} className="flex items-center gap-6 flex-1">
                <div className="flex-1 group">
                  <div className={`relative p-6 bg-gradient-to-br from-${step.color}-500/10 to-${step.color}-500/5 border border-${step.color}-500/30 rounded-2xl backdrop-blur-sm group-hover:scale-105 transition-all duration-500 hover:shadow-xl hover:shadow-${step.color}-500/20`}>
                    {/* Pulse animation */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-500/0 via-teal-500/5 to-teal-500/0 animate-pulse"></div>
                    
                    <div className="relative">
                      <div className={`w-16 h-16 bg-${step.color}-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-${step.color}-500/30 transition-colors`}>
                        <step.icon className={`w-8 h-8 text-${step.color}-400`} />
                      </div>
                      <div className="text-center">
                        <div className="text-white mb-1">{step.label}</div>
                        <div className="text-gray-500 text-sm">{step.sublabel}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {index < 4 && (
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-6 h-6 text-teal-400/50" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile flow */}
          <div className="lg:hidden space-y-6 mb-16">
            {[
              { icon: Terminal, label: 'Input', sublabel: 'User Request', color: 'teal' },
              { icon: Cpu, label: 'Prompt Logic', sublabel: 'System Design', color: 'cyan' },
              { icon: Zap, label: 'LLM Processing', sublabel: 'AI Inference', color: 'emerald' },
              { icon: Database, label: 'Output', sublabel: 'Structured Data', color: 'blue' },
              { icon: ArrowRight, label: 'Error Handling', sublabel: 'Reliability Layer', color: 'purple' }
            ].map((step, index) => (
              <div key={index}>
                <div className={`p-6 bg-gradient-to-br from-${step.color}-500/10 to-${step.color}-500/5 border border-${step.color}-500/30 rounded-2xl backdrop-blur-sm`}>
                  <div className={`w-14 h-14 bg-${step.color}-500/20 rounded-xl flex items-center justify-center mb-4`}>
                    <step.icon className={`w-7 h-7 text-${step.color}-400`} />
                  </div>
                  <div className="text-white mb-1">{step.label}</div>
                  <div className="text-gray-500 text-sm">{step.sublabel}</div>
                </div>
                {index < 4 && (
                  <div className="flex justify-center py-2">
                    <ArrowRight className="w-6 h-6 text-teal-400/50 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Key principles */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Failure Handling First',
                description: 'Every system includes comprehensive error handling, fallbacks, and monitoring from day one.',
                icon: '🛡️'
              },
              {
                title: 'Cost-Aware Design',
                description: 'Optimizing token usage, caching strategies, and API calls to keep systems efficient and scalable.',
                icon: '💰'
              },
              {
                title: 'Clean Architecture',
                description: 'Modular, testable code with clear separation of concerns. Built for long-term maintenance.',
                icon: '🏗️'
              }
            ].map((principle, index) => (
              <div 
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-teal-500/40 hover:bg-white/[0.07] transition-all"
              >
                <div className="text-4xl mb-4">{principle.icon}</div>
                <h3 className="text-white mb-3">{principle.title}</h3>
                <p className="text-gray-400 leading-relaxed">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
