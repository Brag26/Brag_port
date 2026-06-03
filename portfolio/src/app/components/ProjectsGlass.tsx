import { TrendingUp, Heart } from 'lucide-react';

export default function ProjectsGlass() {
  const projects = [
    {
      title: 'SilentBridge AI',
      client: 'Non-Profit · Free for the Deaf Community',
      description: 'Building SilentBridge AI — a free web app for the Deaf and hard-of-hearing community that converts sign language gestures to text in real-time and transcribes speech to text simultaneously, breaking communication barriers without any cost to users.',
      impact: ['Sign → Text (real-time)', 'Speech → Text', 'Zero cost to users'],
      tags: ['Computer Vision', 'MediaPipe', 'Whisper AI', 'React', 'TensorFlow.js'],
      highlight: true,
      badge: '♥ Non-Profit'
    },
    {
      title: 'YouTube Automation Agent',
      client: 'Content Intelligence System',
      description: 'Built an AI agent that fully automates YouTube content workflows — from trend research and script generation to SEO-optimized titles, descriptions, tags, thumbnail briefs, and posting schedules — all orchestrated through a single automation pipeline.',
      impact: ['End-to-end automation', 'SEO optimized output', 'Multi-platform ready'],
      tags: ['Make.com', 'GPT-4o', 'YouTube API', 'Python', 'Webhooks'],
      highlight: false,
      badge: '⚡ New'
    },
    {
      title: 'AI Voice Receptionist for Businesses',
      client: 'Production-Ready System',
      description: 'Building a production-grade AI voice receptionist that manages inbound and outbound calls, qualifies callers, captures structured information, and integrates seamlessly with scheduling and CRM systems.',
      impact: ['Real-time conversations', 'Call direction handling', 'CRM integration'],
      tags: ['Voice AI', 'LLMs', 'Make.com', 'Twilio', 'Calendar APIs'],
      highlight: false, badge: undefined
    },
    {
      title: 'Multi-Agent AI Workflow Orchestrator',
      client: 'Complex Business Workflows',
      description: 'Designing a multi-agent AI system where specialized agents collaborate to research, reason, validate, and generate structured outputs for complex business workflows.',
      impact: ['70-80% time reduction', 'Structured outputs', 'Agent collaboration'],
      tags: ['LLMs', 'Agent Orchestration', 'Python', 'LangChain'],
      highlight: false, badge: undefined
    },
    {
      title: 'Enterprise AI Automation Engine',
      client: 'Reusable Framework',
      description: 'Developing a reusable automation framework that combines LLMs with Make.com to handle document processing, decision logic, approvals, and notifications across business workflows.',
      impact: ['Cost efficiency', 'Human-in-the-loop', 'Scalable pipelines'],
      tags: ['Make.com', 'OpenAI API', 'Webhooks', 'JSON'],
      highlight: false, badge: undefined
    },
    {
      title: 'AI Evaluation & Prompt Quality System',
      client: 'Production Monitoring',
      description: 'Building an internal AI evaluation system to assess responses across accuracy, relevance, safety, and formatting — designed for real-world AI quality assurance and production monitoring.',
      impact: ['Prompt evaluation', 'Response scoring', 'Failure detection'],
      tags: ['LLMs', 'Python', 'Evaluation Rubrics', 'Structured Scoring'],
      highlight: false, badge: undefined
    },
    {
      title: 'AI-Powered Backend Operations Assistant',
      client: 'System Integration',
      description: 'Creating an AI assistant that integrates directly into backend systems to assist with operational queries, data lookups, workflow explanations, and system debugging.',
      impact: ['Natural language queries', 'Context-aware', 'Secure data access'],
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'LLMs'],
      highlight: false, badge: undefined
    },
    {
      title: 'Web-Based AR Experience Platform',
      client: 'Browser-Based AR',
      description: 'Building a browser-based Augmented Reality platform that allows users to visualize 3D objects and environments directly on mobile and desktop without installing native apps.',
      impact: ['Markerless WebAR', 'Real-time 3D', 'Cross-device stable'],
      tags: ['WebAR', 'Three.js', 'WebGL', 'GLTF/GLB'],
      highlight: false, badge: undefined
    },
    {
      title: 'AR Food Visualization for Catering & Events',
      client: 'Prototype / In Progress',
      description: 'Developing an AR-based food visualization system that allows clients to preview catering menus and dish presentations in real-world scale using mobile devices.',
      impact: ['Realistic 3D models', 'Table-scale placement', 'Fast asset switching'],
      tags: ['WebAR', 'GLB Models', 'Three.js', 'Mobile Optimization'],
      highlight: false, badge: undefined
    }
  ];

  return (
    <section id="projects" className="py-40 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl text-white mb-6 tracking-tight">
            Selected Work
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Production AI systems solving real business problems with measurable impact
          </p>
        </div>

        {/* Projects grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative backdrop-blur-2xl bg-gradient-to-br border rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl ${
                project.highlight
                  ? 'from-rose-500/[0.08] to-violet-500/[0.05] border-rose-400/20 hover:border-rose-400/40 hover:shadow-rose-500/10'
                  : 'from-white/[0.07] to-white/[0.02] border-white/10 hover:border-teal-400/30 hover:shadow-teal-500/10'
              }`}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-br ${
                project.highlight ? 'from-rose-500/5 via-transparent to-violet-500/5' : 'from-teal-500/5 via-transparent to-cyan-500/5'
              }`}></div>

              <div className="relative p-10 md:p-12">
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className={`text-3xl transition-colors ${
                          project.highlight ? 'text-white group-hover:text-rose-300' : 'text-white group-hover:text-teal-300'
                        }`}>
                          {project.title}
                        </h3>
                        {project.badge && (
                          <span className={`px-3 py-1 text-xs rounded-full border ${
                            project.highlight
                              ? 'text-rose-300 bg-rose-500/10 border-rose-500/30'
                              : 'text-amber-300 bg-amber-500/10 border-amber-500/30'
                          }`}>
                            {project.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-gray-400 text-lg">{project.client}</div>
                    </div>
                    {project.highlight && (
                      <Heart className="w-6 h-6 text-rose-400 flex-shrink-0 mt-1" fill="currentColor" />
                    )}
                  </div>

                  <p className="text-xl text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Impact metrics */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {project.impact.map((metric, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-2 px-5 py-3 backdrop-blur-xl rounded-xl border ${
                        project.highlight
                          ? 'bg-rose-500/10 border-rose-500/20'
                          : 'bg-emerald-500/10 border-emerald-500/20'
                      }`}
                    >
                      <TrendingUp className={`w-4 h-4 ${project.highlight ? 'text-rose-400' : 'text-emerald-400'}`} />
                      <span className={project.highlight ? 'text-rose-300' : 'text-emerald-300'}>{metric}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-4xl text-white mb-4 tracking-tight">How I Work</h3>
            <p className="text-gray-400 text-lg">
              A systematic approach to building reliable AI systems
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { step: 'Understand', desc: 'Deep dive into requirements' },
              { step: 'Design', desc: 'Architecture & prompts' },
              { step: 'Build', desc: 'Clean, modular code' },
              { step: 'Test', desc: 'Edge cases & validation' },
              { step: 'Deploy', desc: 'Monitoring & optimization' }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] hover:border-teal-400/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-teal-300">{index + 1}</span>
                </div>
                <div className="text-white mb-2">{item.step}</div>
                <div className="text-gray-400 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}