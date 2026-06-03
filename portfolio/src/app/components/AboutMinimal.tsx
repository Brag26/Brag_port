import { ArrowRight } from 'lucide-react';

export default function AboutMinimal() {
  return (
    <section className="py-40 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Intro text */}
        <div className="text-center mb-32">
          <h2 className="text-5xl md:text-6xl text-white mb-8 tracking-tight leading-tight">
            From Core Engineering<br />to Applied AI Systems
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            With a foundation in backend development and systems engineering, 
            I build production-grade LLM systems, automation workflows, and voice AI interfaces 
            that focus on reliability, scalability, and real-world impact.
          </p>
        </div>

        {/* System Flow Diagram */}
        <div className="relative">
          {/* Glassmorphic container */}
          <div className="backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 rounded-3xl p-12 md:p-16 shadow-2xl">
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-500/10 via-transparent to-cyan-500/10 opacity-0 hover:opacity-100 transition-opacity duration-1000"></div>

            <div className="relative">
              <div className="text-center mb-12">
                <h3 className="text-2xl text-white mb-3">System Architecture</h3>
                <p className="text-gray-400">End-to-end AI workflow design</p>
              </div>

              {/* Flow diagram */}
              <div className="flex items-center justify-between gap-4 md:gap-8 flex-wrap md:flex-nowrap">
                {[
                  { label: 'Input', sublabel: 'User request' },
                  { label: 'Prompt', sublabel: 'System logic' },
                  { label: 'Logic', sublabel: 'Processing' },
                  { label: 'AI', sublabel: 'LLM inference' },
                  { label: 'Output', sublabel: 'Structured data' }
                ].map((step, index) => (
                  <div key={index} className="flex items-center flex-1">
                    <div className="flex-1 group">
                      {/* Node */}
                      <div className="relative mb-4">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                        <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 group-hover:bg-white/[0.15] group-hover:border-teal-400/40 transition-all duration-500">
                          <div className="text-2xl md:text-3xl text-white mb-2">{step.label}</div>
                          <div className="text-sm text-gray-400">{step.sublabel}</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    {index < 4 && (
                      <div className="hidden md:flex items-center justify-center px-4 opacity-40">
                        <ArrowRight className="w-6 h-6 text-teal-400" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom note */}
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-2 px-6 py-3 backdrop-blur-xl bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  <span className="text-emerald-300 text-sm">+ Comprehensive error handling & monitoring</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          {[
            {
              title: 'Reliability First',
              description: 'Every system includes comprehensive error handling, fallbacks, and monitoring from day one.'
            },
            {
              title: 'Cost Aware',
              description: 'Optimizing token usage, caching strategies, and API calls to keep systems efficient.'
            },
            {
              title: 'Clean Architecture',
              description: 'Modular, testable code with clear separation of concerns. Built to last.'
            }
          ].map((item, index) => (
            <div 
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.07] hover:border-teal-400/30 transition-all duration-500 group"
            >
              <h3 className="text-white text-xl mb-4 group-hover:text-teal-300 transition-colors">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
