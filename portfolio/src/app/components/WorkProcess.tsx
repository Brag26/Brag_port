import { Search, Pencil, Code, CheckCircle, Rocket } from 'lucide-react';

export default function WorkProcess() {
  const steps = [
    {
      icon: Search,
      title: 'Understand',
      description: 'Deep dive into business requirements, pain points, and existing systems. Map out data flows and identify constraints.',
      details: ['Stakeholder interviews', 'System analysis', 'Requirement documentation']
    },
    {
      icon: Pencil,
      title: 'Design',
      description: 'Architecture planning and workflow design. Define prompt strategies, error handling, and scaling approach.',
      details: ['System architecture', 'Prompt design', 'Cost modeling']
    },
    {
      icon: Code,
      title: 'Build',
      description: 'Develop robust, modular systems with clean code. Focus on reliability, testability, and maintainability.',
      details: ['Iterative development', 'Code reviews', 'Documentation']
    },
    {
      icon: CheckCircle,
      title: 'Test',
      description: 'Rigorous testing for edge cases, failure modes, and performance. Validate against real-world scenarios.',
      details: ['Unit testing', 'Integration tests', 'Load testing']
    },
    {
      icon: Rocket,
      title: 'Deploy',
      description: 'Launch with comprehensive monitoring, logging, and alerting. Ongoing optimization and support.',
      details: ['CI/CD pipeline', 'Monitoring setup', 'Performance tuning']
    }
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-teal-500/5 rounded-full blur-[150px]"></div>

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-20">
          <h2 className="text-white mb-6">How I Work</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A systematic, engineering-first approach to building production AI systems
          </p>
        </div>

        {/* Desktop horizontal flow */}
        <div className="hidden lg:block relative mb-20">
          {/* Connection line */}
          <div className="absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-500/20 to-transparent"></div>
          
          <div className="grid grid-cols-5 gap-6 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative" style={{ 
                animation: `fadeInUp 0.8s ease-out ${index * 0.15}s both` 
              }}>
                {/* Node */}
                <div className="flex justify-center mb-6">
                  <div className="group relative w-40 h-40 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border-2 border-teal-500/40 rounded-3xl flex items-center justify-center hover:scale-110 hover:border-teal-500/60 transition-all duration-500 hover:shadow-xl hover:shadow-teal-500/30 cursor-pointer">
                    {/* Pulse ring */}
                    <div className="absolute inset-0 rounded-3xl border-2 border-teal-500/20 scale-110 group-hover:scale-125 transition-transform duration-500"></div>
                    <div className="absolute inset-0 rounded-3xl border-2 border-teal-500/10 scale-125 group-hover:scale-150 transition-transform duration-700"></div>
                    
                    <step.icon className="w-16 h-16 text-teal-400 relative z-10" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <div className="text-white mb-3 text-xl">{step.title}</div>
                  <p className="text-gray-400 mb-4 leading-relaxed">{step.description}</p>
                  
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="text-gray-500 text-sm flex items-center justify-center gap-2">
                        <div className="w-1 h-1 bg-teal-500 rounded-full"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical flow */}
        <div className="lg:hidden space-y-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border-2 border-teal-500/40 rounded-2xl flex items-center justify-center">
                  <step.icon className="w-10 h-10 text-teal-400" />
                </div>
                
                <div className="flex-1">
                  <div className="text-white mb-2 text-lg">{step.title}</div>
                  <p className="text-gray-400 mb-3 leading-relaxed">{step.description}</p>
                  <ul className="space-y-1">
                    {step.details.map((detail, i) => (
                      <li key={i} className="text-gray-500 text-sm flex items-center gap-2">
                        <div className="w-1 h-1 bg-teal-500 rounded-full"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="ml-10 mt-4 mb-4 w-0.5 h-8 bg-gradient-to-b from-teal-500/40 to-transparent"></div>
              )}
            </div>
          ))}
        </div>

        {/* Principles */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Engineering Mindset',
              description: 'Every decision is backed by technical reasoning, not hype. I build systems that work reliably in production.',
              icon: '⚙️'
            },
            {
              title: 'Clear Communication',
              description: 'Regular updates, transparent progress tracking, and documentation that makes sense to both technical and non-technical stakeholders.',
              icon: '💬'
            },
            {
              title: 'Long-term Thinking',
              description: 'Code is written for maintainability. Systems are designed to scale. Every project is built to last.',
              icon: '🎯'
            }
          ].map((principle, index) => (
            <div 
              key={index}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-teal-500/40 hover:bg-white/[0.07] transition-all"
            >
              <div className="text-4xl mb-4">{principle.icon}</div>
              <h3 className="text-white mb-3">{principle.title}</h3>
              <p className="text-gray-400 leading-relaxed">{principle.description}</p>
            </div>
          ))}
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
