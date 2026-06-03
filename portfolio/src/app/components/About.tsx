import { Brain, Workflow, MessageSquare } from 'lucide-react';
import TechStack from './TechStack';

export default function About() {
  const features = [
    {
      icon: Brain,
      title: 'LLM Prompt Engineering',
      description: 'Crafting precise prompts and system architectures for GPT-4, Claude, and custom models to solve complex business problems.'
    },
    {
      icon: Workflow,
      title: 'Automation & APIs',
      description: 'Building robust automation pipelines that connect LLMs, databases, and third-party APIs into seamless workflows.'
    },
    {
      icon: MessageSquare,
      title: 'Voice Bots & Conversational AI',
      description: 'Developing intelligent voice interfaces and chatbots with natural language understanding and context-aware responses.'
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">About</h2>
          <p className="text-gray-400 max-w-3xl mx-auto">
            I specialize in transforming AI concepts into production-ready solutions. 
            With deep expertise in prompt engineering and automation, I build systems 
            that are reliable, scalable, and deliver measurable business impact.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-teal-500/40 hover:bg-white/[0.07] transition-all hover:shadow-lg hover:shadow-teal-500/10"
            >
              <div className="w-14 h-14 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
                <feature.icon className="w-7 h-7 text-teal-400" />
              </div>
              
              <h3 className="text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      <TechStack />
    </section>
  );
}