export default function TechStack() {
  const technologies = [
    { name: 'OpenAI', logo: '🤖' },
    { name: 'Claude', logo: '🧠' },
    { name: 'LangChain', logo: '⛓️' },
    { name: 'Python', logo: '🐍' },
    { name: 'FastAPI', logo: '⚡' },
    { name: 'Node.js', logo: '💚' },
    { name: 'PostgreSQL', logo: '🐘' },
    { name: 'Docker', logo: '🐳' },
  ];

  return (
    <div className="py-12 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-gray-400">Trusted Tech Stack</p>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:border-teal-500/40 hover:bg-white/[0.07] transition-all"
            >
              <span className="text-2xl">{tech.logo}</span>
              <span className="text-gray-300 group-hover:text-teal-400 transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
