import { Search, Pencil, Code, CheckCircle, Rocket } from 'lucide-react';

export default function HowIWork() {
  const steps = [
    {
      icon: Search,
      title: 'Understand',
      description: 'Deep dive into business requirements and pain points'
    },
    {
      icon: Pencil,
      title: 'Design',
      description: 'Architecture planning and workflow mapping'
    },
    {
      icon: Code,
      title: 'Build',
      description: 'Develop robust, scalable automation systems'
    },
    {
      icon: CheckCircle,
      title: 'Test',
      description: 'Rigorous testing for reliability and edge cases'
    },
    {
      icon: Rocket,
      title: 'Deploy',
      description: 'Launch with monitoring and ongoing optimization'
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">How I Work</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A systematic approach to building reliable AI solutions
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-500/30 to-transparent"></div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex w-24 h-24 bg-white/5 border-2 border-teal-500/40 rounded-2xl items-center justify-center mb-4 relative z-10 hover:bg-teal-500/10 hover:border-teal-500/60 transition-all hover:scale-105">
                  <step.icon className="w-10 h-10 text-teal-400" />
                </div>
                <h3 className="text-white mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
