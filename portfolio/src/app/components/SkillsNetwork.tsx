import { useEffect, useRef, useState } from 'react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  category: string;
  color: string;
  connections: string[];
}

export default function SkillsNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes: Node[] = [
    // Center - LLMs
    { id: 'gpt4', label: 'GPT-4', x: 50, y: 30, category: 'LLMs', color: '#14b8a6', connections: ['langchain', 'python', 'fastapi'] },
    { id: 'claude', label: 'Claude', x: 50, y: 50, category: 'LLMs', color: '#14b8a6', connections: ['langchain', 'python'] },
    { id: 'langchain', label: 'LangChain', x: 50, y: 70, category: 'LLMs', color: '#14b8a6', connections: ['python', 'rag'] },
    
    // Left - Automation
    { id: 'make', label: 'Make.com', x: 20, y: 25, category: 'Automation', color: '#06b6d4', connections: ['zapier', 'n8n', 'webhooks'] },
    { id: 'zapier', label: 'Zapier', x: 20, y: 45, category: 'Automation', color: '#06b6d4', connections: ['n8n'] },
    { id: 'n8n', label: 'n8n', x: 20, y: 65, category: 'Automation', color: '#06b6d4', connections: ['webhooks'] },
    { id: 'webhooks', label: 'Webhooks', x: 20, y: 85, category: 'Automation', color: '#06b6d4', connections: [] },
    
    // Right - Voice AI
    { id: 'voiceflow', label: 'Voice Flow', x: 80, y: 25, category: 'Voice AI', color: '#10b981', connections: ['openai', 'twilio'] },
    { id: 'openai', label: 'OpenAI API', x: 80, y: 45, category: 'Voice AI', color: '#10b981', connections: ['twilio'] },
    { id: 'twilio', label: 'Twilio', x: 80, y: 65, category: 'Voice AI', color: '#10b981', connections: [] },
    
    // Bottom Left - Backend
    { id: 'python', label: 'Python', x: 30, y: 85, category: 'Backend', color: '#8b5cf6', connections: ['fastapi', 'nodejs'] },
    { id: 'fastapi', label: 'FastAPI', x: 40, y: 95, category: 'Backend', color: '#8b5cf6', connections: ['postgres'] },
    { id: 'nodejs', label: 'Node.js', x: 50, y: 90, category: 'Backend', color: '#8b5cf6', connections: ['postgres'] },
    
    // Bottom Right - Tools
    { id: 'postgres', label: 'PostgreSQL', x: 60, y: 95, category: 'Tools', color: '#f59e0b', connections: ['supabase'] },
    { id: 'supabase', label: 'Supabase', x: 70, y: 90, category: 'Tools', color: '#f59e0b', connections: ['docker'] },
    { id: 'docker', label: 'Docker', x: 70, y: 85, category: 'Tools', color: '#f59e0b', connections: [] },
    { id: 'rag', label: 'RAG Systems', x: 60, y: 80, category: 'Tools', color: '#f59e0b', connections: ['postgres'] },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const container = canvas.parentElement;
    if (!container) return;

    canvas.width = container.clientWidth;
    canvas.height = 600;

    let animationFrame: number;
    let pulseOffset = 0;

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;

      // Draw connections
      nodes.forEach(node => {
        node.connections.forEach(targetId => {
          const target = nodes.find(n => n.id === targetId);
          if (!target) return;

          const x1 = (node.x / 100) * width;
          const y1 = (node.y / 100) * height;
          const x2 = (target.x / 100) * width;
          const y2 = (target.y / 100) * height;

          // Animated line
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          
          const isHighlighted = hoveredNode === node.id || hoveredNode === target.id;
          ctx.strokeStyle = isHighlighted 
            ? `rgba(20, 184, 166, 0.6)` 
            : `rgba(255, 255, 255, 0.1)`;
          ctx.lineWidth = isHighlighted ? 2 : 1;
          ctx.stroke();

          // Animated dot traveling along the line
          if (isHighlighted) {
            const progress = (pulseOffset % 100) / 100;
            const dotX = x1 + (x2 - x1) * progress;
            const dotY = y1 + (y2 - y1) * progress;

            ctx.beginPath();
            ctx.arc(dotX, dotY, 3, 0, Math.PI * 2);
            ctx.fillStyle = node.color;
            ctx.fill();
          }
        });
      });

      // Draw nodes
      nodes.forEach(node => {
        const x = (node.x / 100) * width;
        const y = (node.y / 100) * height;
        const isHovered = hoveredNode === node.id;
        const isConnected = hoveredNode && nodes.find(n => n.id === hoveredNode)?.connections.includes(node.id);

        // Outer glow
        if (isHovered || isConnected) {
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, 30);
          gradient.addColorStop(0, `${node.color}40`);
          gradient.addColorStop(1, `${node.color}00`);
          ctx.fillStyle = gradient;
          ctx.fillRect(x - 30, y - 30, 60, 60);
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(x, y, isHovered ? 14 : 10, 0, Math.PI * 2);
        ctx.fillStyle = isHovered || isConnected ? node.color : `${node.color}80`;
        ctx.fill();

        // Node border
        ctx.strokeStyle = isHovered ? '#ffffff' : node.color;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();

        // Pulse effect
        if (isHovered) {
          ctx.beginPath();
          ctx.arc(x, y, 14 + Math.sin(pulseOffset / 10) * 3, 0, Math.PI * 2);
          ctx.strokeStyle = `${node.color}40`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Label
        ctx.font = isHovered ? 'bold 13px Inter' : '12px Inter';
        ctx.fillStyle = isHovered ? '#ffffff' : '#d1d5db';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, x, y + 28);
      });

      pulseOffset += 2;
      animationFrame = requestAnimationFrame(draw);
    }

    draw();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      let foundHover = false;
      nodes.forEach(node => {
        const x = (node.x / 100) * canvas.width;
        const y = (node.y / 100) * canvas.height;
        const distance = Math.sqrt((mouseX - x) ** 2 + (mouseY - y) ** 2);

        if (distance < 20) {
          setHoveredNode(node.id);
          foundHover = true;
        }
      });

      if (!foundHover) {
        setHoveredNode(null);
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrame);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [hoveredNode]);

  const categories = [
    { name: 'LLMs', color: '#14b8a6' },
    { name: 'Automation', color: '#06b6d4' },
    { name: 'Voice AI', color: '#10b981' },
    { name: 'Backend', color: '#8b5cf6' },
    { name: 'Tools', color: '#f59e0b' }
  ];

  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white mb-6">Skills Network</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            An interconnected tech stack powering production AI systems
          </p>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {categories.map((cat, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                <span className="text-gray-400 text-sm">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Canvas */}
        <div className="relative bg-gradient-to-br from-slate-900/50 to-slate-800/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
          <canvas
            ref={canvasRef}
            className="w-full cursor-pointer"
            style={{ height: '600px' }}
          />
          
          <div className="text-center mt-6 text-gray-500 text-sm">
            Hover over nodes to explore connections
          </div>
        </div>
      </div>
    </section>
  );
}
