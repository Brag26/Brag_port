export default function SkillsGlass() {
  const skillCategories = [
    {
      category: 'LLMs & Prompt Engineering',
      skills: ['GPT-4', 'Claude', 'LangChain', 'RAG Systems', 'Prompt Optimization']
    },
    {
      category: 'Automation & Integration',
      skills: ['Make.com', 'Zapier', 'n8n', 'API Design', 'Webhook Systems']
    },
    {
      category: 'Voice & Conversational AI',
      skills: ['Voice Flow', 'OpenAI API', 'Speech Recognition', 'Twilio', 'Natural Language Processing']
    },
    {
      category: 'Backend & Infrastructure',
      skills: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Docker']
    }
  ];

  return (
    <section className="py-40 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl text-white mb-6 tracking-tight">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building sophisticated AI systems
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group backdrop-blur-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 rounded-3xl p-10 hover:border-teal-400/30 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/10"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

              <div className="relative">
                <h3 className="text-2xl text-white mb-6 group-hover:text-teal-300 transition-colors">
                  {category.category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:border-teal-400/40 hover:text-teal-300 hover:bg-white/10 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats */}
        <div className="mt-20 grid md:grid-cols-4 gap-6">
          {[
            { value: '4+', label: 'Years Engineering' },
            { value: '50+', label: 'AI Systems Built' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '24/7', label: 'Production Ready' }
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-teal-400/30 transition-all duration-300"
            >
              <div className="text-4xl text-teal-300 mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
