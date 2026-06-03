import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import VoiceCallModal from './VoiceCallModal';

export default function HeroSection() {
  const [showVoiceModal, setShowVoiceModal] = useState(false);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* Status badge */}
        <div 
          className="inline-flex items-center gap-3 mb-10 px-6 py-3 rounded-full backdrop-blur-xl bg-white/5 border border-white/10"
          style={{ animation: 'fadeInUp 1s ease-out 0.2s both' }}
        >
          <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
          <span className="text-teal-300 text-sm tracking-wide">
            Available for opportunities
          </span>
        </div>

        {/* Main headline */}
        <h1 
          className="text-7xl md:text-8xl lg:text-9xl text-white mb-8 tracking-tight leading-[0.95]"
          style={{
            animation: 'fadeInUp 1s ease-out 0.4s both',
            textShadow: '0 0 60px rgba(20, 184, 166, 0.3)'
          }}
        >
          <span className="block mb-4">Bragadeesh</span>
          <span className="block bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
            AI Prompt Engineer
          </span>
          <span className="block text-6xl md:text-7xl lg:text-8xl mt-4 text-white/90">
            & Automation Builder
          </span>
        </h1>

        {/* Supporting text */}
        <p 
          className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto mb-16 leading-relaxed"
          style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}
        >
          Building production-ready AI systems that deliver real business value.<br />
          Specializing in LLMs, automation pipelines, and intelligent voice workflows.
        </p>

        {/* CTAs */}
        <div 
          className="flex items-center justify-center gap-6 flex-wrap"
          style={{ animation: 'fadeInUp 1s ease-out 0.8s both' }}
        >
          {/* View Projects */}
          <button
            onClick={scrollToProjects}
            className="group px-10 py-5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white rounded-2xl transition-all duration-300 flex items-center gap-3 shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105 backdrop-blur-xl"
          >
            <span className="text-lg">View Projects</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Talk to Sree (Vapi) */}
          <button
            onClick={() => setShowVoiceModal(true)}
            className="group px-10 py-5 bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-teal-400/50 rounded-2xl transition-all duration-300 flex items-center gap-3 backdrop-blur-xl"
          >
            <MessageCircle className="w-6 h-6 text-teal-300" />
            <span className="text-lg">Talk to Sree</span>
          </button>

          {/* Contact */}
          <button
            onClick={scrollToContact}
            className="px-10 py-5 backdrop-blur-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-teal-400/50 rounded-2xl transition-all duration-300 flex items-center gap-3"
          >
            <Mail className="w-6 h-6" />
            <span className="text-lg">Contact</span>
          </button>
        </div>

        {/* Scroll indicator */}
        <div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-40"
          style={{
            animation: 'fadeInUp 1s ease-out 1s both, float 3s ease-in-out infinite'
          }}
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/40 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <VoiceCallModal isOpen={showVoiceModal} onClose={() => setShowVoiceModal(false)} />

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(10px);
          }
        }
      `}</style>
    </section>
  );
}