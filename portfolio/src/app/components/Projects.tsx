import { ExternalLink } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  const projects = [
    {
      title: 'Customer Support AI Agent',
      problem: 'E-commerce company struggling with 1000+ daily support tickets, slow response times, and inconsistent answers.',
      solution: 'Built a GPT-4 powered support bot with RAG integration to company knowledge base, reducing response time by 85% and handling 70% of tickets autonomously.',
      tools: ['GPT-4', 'LangChain', 'Pinecone', 'FastAPI', 'Slack API'],
      impact: '85% faster responses, 70% automation rate',
      visualType: 'dashboard'
    },
    {
      title: 'Voice Bot for Appointment Scheduling',
      problem: 'Healthcare clinic spending 20 hours/week on phone appointment scheduling, leading to staff burnout.',
      solution: 'Developed conversational AI voice bot integrated with calendar systems, handling natural language scheduling requests 24/7 with 95% success rate.',
      tools: ['Voice Flow', 'OpenAI API', 'Google Calendar', 'Twilio', 'Webhooks'],
      impact: '90% reduction in manual scheduling',
      visualType: 'conversation'
    },
    {
      title: 'Automated Content Pipeline',
      problem: 'Marketing agency needed to scale content creation without compromising quality or brand voice.',
      solution: 'Created end-to-end automation using LLMs for content generation, fact-checking, SEO optimization, and multi-platform publishing with human-in-the-loop review.',
      tools: ['Claude', 'Make.com', 'Airtable', 'WordPress API', 'Custom Prompts'],
      impact: '5x increase in content output',
      visualType: 'workflow'
    },
    {
      title: 'Multi-Agent Research Assistant',
      problem: 'Investment firm required comprehensive market research across multiple data sources, taking analysts 10+ hours per report.',
      solution: 'Engineered multi-agent LLM system that autonomously gathers, analyzes, and synthesizes data from APIs, news sources, and databases into structured reports.',
      tools: ['GPT-4', 'LangChain', 'Python', 'News APIs', 'PostgreSQL'],
      impact: '80% time savings on research',
      visualType: 'analytics'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real-world AI implementations that solve actual business problems
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-teal-500/40 transition-all hover:shadow-xl hover:shadow-teal-500/10"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Project Info */}
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-white group-hover:text-teal-400 transition-colors">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-teal-400 transition-colors opacity-0 group-hover:opacity-100" />
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <span className="text-teal-400">Problem:</span>
                      <p className="text-gray-400 mt-1">{project.problem}</p>
                    </div>
                    
                    <div>
                      <span className="text-cyan-400">Solution:</span>
                      <p className="text-gray-400 mt-1">{project.solution}</p>
                    </div>

                    <div className="inline-block px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                      <span className="text-emerald-400">Impact: {project.impact}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, toolIndex) => (
                      <span 
                        key={toolIndex}
                        className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visual */}
                <div className="flex items-center justify-center">
                  <ProjectVisual type={project.visualType} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}