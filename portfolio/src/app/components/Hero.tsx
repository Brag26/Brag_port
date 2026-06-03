import { ArrowRight, Mail } from 'lucide-react';

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Abstract AI Network Background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1440 800">
          {/* Connection Lines */}
          <line x1="200" y1="150" x2="400" y2="250" stroke="#14b8a6" strokeWidth="2" opacity="0.3" />
          <line x1="400" y1="250" x2="600" y2="200" stroke="#14b8a6" strokeWidth="2" opacity="0.3" />
          <line x1="600" y1="200" x2="800" y2="300" stroke="#14b8a6" strokeWidth="2" opacity="0.3" />
          <line x1="800" y1="300" x2="1000" y2="250" stroke="#14b8a6" strokeWidth="2" opacity="0.3" />
          <line x1="1000" y1="250" x2="1200" y2="350" stroke="#14b8a6" strokeWidth="2" opacity="0.3" />
          
          <line x1="300" y1="450" x2="500" y2="500" stroke="#06b6d4" strokeWidth="2" opacity="0.3" />
          <line x1="500" y1="500" x2="700" y2="450" stroke="#06b6d4" strokeWidth="2" opacity="0.3" />
          <line x1="700" y1="450" x2="900" y2="550" stroke="#06b6d4" strokeWidth="2" opacity="0.3" />
          <line x1="900" y1="550" x2="1100" y2="500" stroke="#06b6d4" strokeWidth="2" opacity="0.3" />
          
          <line x1="400" y1="250" x2="500" y2="500" stroke="#14b8a6" strokeWidth="1" opacity="0.2" />
          <line x1="600" y1="200" x2="700" y2="450" stroke="#14b8a6" strokeWidth="1" opacity="0.2" />
          <line x1="800" y1="300" x2="900" y2="550" stroke="#14b8a6" strokeWidth="1" opacity="0.2" />
          
          {/* Nodes */}
          <circle cx="200" cy="150" r="8" fill="#14b8a6" opacity="0.6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="400" cy="250" r="10" fill="#14b8a6" opacity="0.8">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="600" cy="200" r="6" fill="#06b6d4" opacity="0.6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="800" cy="300" r="12" fill="#14b8a6" opacity="0.9">
            <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="1000" cy="250" r="8" fill="#06b6d4" opacity="0.7">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="1200" cy="350" r="10" fill="#14b8a6" opacity="0.8">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="2.8s" repeatCount="indefinite" />
          </circle>
          
          <circle cx="300" cy="450" r="7" fill="#06b6d4" opacity="0.6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="500" cy="500" r="9" fill="#14b8a6" opacity="0.7">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.7s" repeatCount="indefinite" />
          </circle>
          <circle cx="700" cy="450" r="11" fill="#06b6d4" opacity="0.8">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx="900" cy="550" r="8" fill="#14b8a6" opacity="0.6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="3.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="1100" cy="500" r="10" fill="#06b6d4" opacity="0.9">
            <animate attributeName="opacity" values="0.9;1;0.9" dur="2.6s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full">
          <span className="text-teal-400">Available for new opportunities</span>
        </div>
        
        <h1 className="text-white mb-6 leading-tight">
          Applied AI Prompt Engineer &<br />Automation Builder
        </h1>
        
        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          Building production-ready AI automations that deliver real business value. 
          Specializing in LLMs, voice bots, and intelligent API workflows that scale.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button 
            onClick={scrollToProjects}
            className="group px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white rounded-lg transition-all flex items-center gap-2 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40"
          >
            View Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={scrollToContact}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 rounded-lg transition-all flex items-center gap-2"
          >
            <Mail className="w-5 h-5" />
            Contact
          </button>
        </div>
      </div>
    </section>
  );
}
