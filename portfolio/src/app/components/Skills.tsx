export default function Skills() {
  const skillCategories = [
    {
      category: 'LLMs',
      skills: ['GPT-4', 'Claude', 'LangChain', 'Prompt Engineering', 'RAG Systems']
    },
    {
      category: 'Automation',
      skills: ['Make.com', 'Zapier', 'n8n', 'Workflow Design', 'API Integration']
    },
    {
      category: 'Voice AI',
      skills: ['Voice Flow', 'Conversational Design', 'Speech Recognition', 'TTS Systems']
    },
    {
      category: 'Backend',
      skills: ['Python', 'Node.js', 'FastAPI', 'REST APIs', 'WebSockets']
    },
    {
      category: 'Tools',
      skills: ['Supabase', 'PostgreSQL', 'Airtable', 'Git', 'Docker']
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">Skills & Technologies</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building sophisticated AI-powered systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="p-6 bg-white/5 border border-white/10 rounded-xl"
            >
              <h3 className="text-teal-400 mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:border-teal-500/40 hover:text-teal-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
