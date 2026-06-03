import { Mail, Github, Linkedin, Twitter, Calendar } from 'lucide-react';

export default function ContactFooter() {
  return (
    <section id="contact" className="py-32 px-6 relative">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-teal-500/10 to-transparent rounded-full blur-[120px]"></div>

      <div className="max-w-5xl mx-auto relative">
        {/* Main CTA */}
        <div className="text-center mb-16">
          <h2 className="text-white mb-6">Let's Build Something Real</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed mb-12">
            I'm available for full-time opportunities and select freelance projects. 
            If you're looking for someone who can architect, build, and deploy production-ready AI systems — 
            let's talk.
          </p>

          {/* Primary contact */}
          <div className="flex items-center justify-center gap-4 mb-12 flex-wrap">
            <a 
              href="mailto:bragadeeshsundararajan@rocketmail.com"
              className="group px-10 py-5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white rounded-xl transition-all flex items-center gap-3 shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105"
            >
              <Mail className="w-6 h-6" />
              <span className="text-lg">bragadeeshsundararajan@rocketmail.com</span>
            </a>
            
            <a 
              href="https://calendly.com/your-link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-teal-500/50 rounded-xl transition-all flex items-center gap-3 backdrop-blur-sm"
            >
              <Calendar className="w-6 h-6" />
              <span className="text-lg">Schedule a Call</span>
            </a>
          </div>
        </div>

        {/* Availability status */}
        <div className="mb-16 p-8 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl backdrop-blur-sm text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-emerald-400 text-lg">Currently Available</span>
          </div>
          <p className="text-gray-300">
            Open to full-time roles and consulting projects starting Q1 2026
          </p>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-16">
          {[
            { icon: Github, label: 'GitHub', url: 'https://github.com/Brag26' },
            { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/bragadeesh-s-46354051' },
            { icon: Twitter, label: 'X', url: 'https://x.com/Brag_26' }
          ].map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-14 h-14 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 rounded-xl flex items-center justify-center transition-all hover:scale-110"
              aria-label={social.label}
            >
              <social.icon className="w-6 h-6 text-gray-400 group-hover:text-teal-400 transition-colors" />
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12"></div>

        {/* Footer info */}
        <div className="text-center">
          <div className="text-white mb-4 text-xl">Bragadeesh</div>
          <p className="text-gray-500 mb-8">
            Applied AI Prompt Engineer & Automation Builder
          </p>
          
          <div className="flex items-center justify-center gap-8 flex-wrap text-gray-500 text-sm mb-8">
            <span>Core Engineering Background</span>
            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
            <span>Backend Development</span>
            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
            <span>Applied AI Systems</span>
          </div>

          <div className="text-gray-600 text-sm">
            © 2026 Bragadeesh. Built with React, TypeScript & Tailwind CSS.
            <br />
            Deployed on production-grade infrastructure with 99.9% uptime.
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute top-20 right-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
    </section>
  );
}
