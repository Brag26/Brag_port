import { ExternalLink, TrendingUp } from 'lucide-react';

export default function CaseStudies() {
  const cases = [
    {
      title: 'Enterprise Support AI Agent',
      client: 'E-commerce Platform',
      challenge: 'Company handling 1000+ daily support tickets with 12-hour average response time and inconsistent quality.',
      approach: 'Architected GPT-4 powered agent with RAG integration to company knowledge base. Built custom prompt chains for ticket classification, response generation, and escalation logic. Implemented failure handling and human-in-loop review.',
      outcome: '85% faster response time, 70% autonomous resolution rate, 94% customer satisfaction score',
      metrics: [
        { label: 'Response Time', before: '12h', after: '1.8h', improvement: '85%' },
        { label: 'Automation Rate', before: '0%', after: '70%', improvement: '+70%' },
        { label: 'Customer Satisfaction', before: '3.2/5', after: '4.7/5', improvement: '+47%' }
      ],
      tech: ['GPT-4', 'LangChain', 'Pinecone', 'FastAPI', 'Slack API', 'PostgreSQL'],
      workflow: [
        { step: 'Ticket Ingestion', desc: 'Multi-channel input processing' },
        { step: 'Classification', desc: 'Intent & urgency analysis' },
        { step: 'Knowledge Retrieval', desc: 'RAG from company docs' },
        { step: 'Response Generation', desc: 'Context-aware replies' },
        { step: 'Quality Check', desc: 'Validation & escalation logic' }
      ]
    },
    {
      title: 'Voice AI Appointment System',
      client: 'Healthcare Clinic Network',
      challenge: 'Staff spending 20+ hours/week on phone scheduling. High call volume leading to missed appointments and burnout.',
      approach: 'Developed conversational AI voice bot with natural language understanding, calendar integration, and SMS confirmations. Built comprehensive error handling for unclear inputs and edge cases.',
      outcome: '90% reduction in manual scheduling, 24/7 availability, 95% booking success rate',
      metrics: [
        { label: 'Manual Hours', before: '20h/week', after: '2h/week', improvement: '90%' },
        { label: 'Availability', before: '9-5', after: '24/7', improvement: '3x' },
        { label: 'Success Rate', before: '78%', after: '95%', improvement: '+22%' }
      ],
      tech: ['Voice Flow', 'OpenAI Whisper', 'Google Calendar API', 'Twilio', 'PostgreSQL'],
      workflow: [
        { step: 'Voice Input', desc: 'Speech-to-text processing' },
        { step: 'Intent Recognition', desc: 'NLU for booking requests' },
        { step: 'Availability Check', desc: 'Real-time calendar sync' },
        { step: 'Confirmation', desc: 'SMS & email notifications' },
        { step: 'Error Recovery', desc: 'Clarification & retry logic' }
      ]
    },
    {
      title: 'Multi-Agent Research Platform',
      client: 'Investment Research Firm',
      challenge: 'Analysts spending 10+ hours per market report gathering data from multiple sources. Inconsistent methodology.',
      approach: 'Engineered multi-agent LLM system with specialized agents for data collection, analysis, and synthesis. Implemented parallel processing, result validation, and structured output generation.',
      outcome: '80% time savings, 5x report throughput, standardized research methodology',
      metrics: [
        { label: 'Time per Report', before: '10h', after: '2h', improvement: '80%' },
        { label: 'Reports/Week', before: '8', after: '40', improvement: '5x' },
        { label: 'Data Sources', before: '3-5', after: '20+', improvement: '4x' }
      ],
      tech: ['GPT-4', 'LangChain', 'Python', 'News APIs', 'PostgreSQL', 'Redis'],
      workflow: [
        { step: 'Agent Orchestration', desc: 'Task distribution system' },
        { step: 'Data Collection', desc: 'Multi-source aggregation' },
        { step: 'Parallel Analysis', desc: 'Agent-based processing' },
        { step: 'Synthesis', desc: 'Report generation' },
        { step: 'Validation', desc: 'Fact-checking pipeline' }
      ]
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-6">
            <span className="text-teal-400">Case Studies</span>
          </div>
          <h2 className="text-white mb-6">Production AI Systems</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Real-world implementations solving actual business problems with measurable impact
          </p>
        </div>

        <div className="space-y-12">
          {cases.map((caseStudy, index) => (
            <div 
              key={index}
              className="group bg-gradient-to-br from-slate-900/50 to-slate-800/50 border border-white/10 rounded-3xl overflow-hidden hover:border-teal-500/40 transition-all hover:shadow-2xl hover:shadow-teal-500/10"
            >
              {/* Header */}
              <div className="p-8 border-b border-white/10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-white mb-2 group-hover:text-teal-400 transition-colors">
                      {caseStudy.title}
                    </h3>
                    <div className="text-gray-400">{caseStudy.client}</div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-teal-400 transition-colors opacity-0 group-hover:opacity-100" />
                </div>

                {/* Metrics highlight */}
                <div className="flex gap-4 flex-wrap">
                  {caseStudy.metrics.map((metric, i) => (
                    <div key={i} className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400">{metric.improvement} {metric.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 p-8">
                {/* Left: Details */}
                <div className="space-y-6">
                  <div>
                    <div className="text-teal-400 mb-2">Challenge</div>
                    <p className="text-gray-300 leading-relaxed">{caseStudy.challenge}</p>
                  </div>

                  <div>
                    <div className="text-cyan-400 mb-2">Approach</div>
                    <p className="text-gray-300 leading-relaxed">{caseStudy.approach}</p>
                  </div>

                  <div>
                    <div className="text-emerald-400 mb-2">Outcome</div>
                    <p className="text-gray-300 leading-relaxed">{caseStudy.outcome}</p>
                  </div>

                  {/* Tech stack */}
                  <div>
                    <div className="text-gray-400 mb-3 text-sm">Technology Stack</div>
                    <div className="flex flex-wrap gap-2">
                      {caseStudy.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-300 text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Workflow Diagram */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="text-gray-300 mb-6">System Workflow</div>
                  <div className="space-y-4">
                    {caseStudy.workflow.map((step, i) => (
                      <div key={i} className="relative">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-10 h-10 bg-teal-500/20 border border-teal-500/40 rounded-lg flex items-center justify-center">
                            <span className="text-teal-400">{i + 1}</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-white mb-1">{step.step}</div>
                            <div className="text-gray-400 text-sm">{step.desc}</div>
                          </div>
                        </div>
                        {i < caseStudy.workflow.length - 1 && (
                          <div className="absolute left-5 top-12 w-0.5 h-8 bg-gradient-to-b from-teal-500/40 to-transparent"></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Metrics table */}
              <div className="p-8 bg-white/5 border-t border-white/10">
                <div className="grid md:grid-cols-3 gap-6">
                  {caseStudy.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className="text-gray-400 mb-3 text-sm">{metric.label}</div>
                      <div className="flex items-center justify-center gap-4">
                        <div className="text-gray-500">{metric.before}</div>
                        <div className="text-teal-400">→</div>
                        <div className="text-teal-400 text-xl">{metric.after}</div>
                      </div>
                      <div className="text-emerald-400 text-sm mt-2">{metric.improvement} improvement</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
