import { Mail, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-white mb-4">Let's Build Something</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Available for opportunities and select freelance projects. 
            Let's discuss how AI automation can transform your business.
          </p>
        </div>

        <div className="flex items-center justify-center gap-6 flex-wrap mb-16">
          <a 
            href="mailto:hello@example.com"
            className="group px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white rounded-lg transition-all flex items-center gap-3 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40"
          >
            <Mail className="w-5 h-5" />
            hello@example.com
          </a>
          
          <a 
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 rounded-lg transition-all flex items-center gap-3"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
          
          <a 
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 rounded-lg transition-all flex items-center gap-3"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
        </div>

        <div className="text-center pt-12 border-t border-white/10">
          <p className="text-gray-500">
            © 2026 Applied AI Engineer. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}
