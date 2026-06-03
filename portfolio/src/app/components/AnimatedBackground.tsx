import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Floating particles for data flow effect
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
      pulseSpeed: number;
      pulseOffset: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.2;
        const colors = ['#14b8a6', '#06b6d4', '#10b981'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulseOffset = Math.random() * Math.PI * 2;
      }

      update(time: number) {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around edges
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;

        // Pulsing opacity
        this.opacity = 0.2 + Math.sin(time * this.pulseSpeed + this.pulseOffset) * 0.3;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + Math.floor(this.opacity * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Subtle glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Gradient orbs with slow, intelligent movement
    class GradientOrb {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      radius: number;
      color1: string;
      color2: string;
      speedX: number;
      speedY: number;
      offsetX: number;
      offsetY: number;
      angle: number;

      constructor(x: number, y: number, radius: number, color1: string, color2: string) {
        this.baseX = x;
        this.baseY = y;
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color1 = color1;
        this.color2 = color2;
        this.speedX = (Math.random() - 0.5) * 0.0004;
        this.speedY = (Math.random() - 0.5) * 0.0004;
        this.offsetX = Math.random() * Math.PI * 2;
        this.offsetY = Math.random() * Math.PI * 2;
        this.angle = Math.random() * Math.PI * 2;
      }

      update(time: number) {
        // Slow, wave-like movement with circular pattern
        const orbitRadius = 150;
        this.angle += 0.0003;
        this.x = this.baseX + Math.sin(time * this.speedX + this.offsetX) * orbitRadius + Math.cos(this.angle) * 50;
        this.y = this.baseY + Math.cos(time * this.speedY + this.offsetY) * orbitRadius + Math.sin(this.angle) * 50;
      }

      draw(ctx: CanvasRenderingContext2D) {
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.radius
        );
        gradient.addColorStop(0, this.color1);
        gradient.addColorStop(0.5, this.color2);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Wave effect for flowing background
    class Wave {
      amplitude: number;
      frequency: number;
      speed: number;
      offset: number;
      y: number;
      color: string;

      constructor(y: number, amplitude: number, frequency: number, speed: number, color: string) {
        this.y = y;
        this.amplitude = amplitude;
        this.frequency = frequency;
        this.speed = speed;
        this.offset = Math.random() * Math.PI * 2;
        this.color = color;
      }

      draw(ctx: CanvasRenderingContext2D, time: number) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);

        for (let x = 0; x <= canvas.width; x += 10) {
          const y = this.y + Math.sin(x * this.frequency + time * this.speed + this.offset) * this.amplitude;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, this.y - this.amplitude, 0, canvas.height);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(1, 'rgba(10, 13, 26, 0)');

        ctx.fillStyle = gradient;
        ctx.fill();
      }
    }

    // Create particles
    const particles: Particle[] = [];
    for (let i = 0; i < 100; i++) {
      particles.push(new Particle());
    }

    // Create orbs with different colors and sizes
    const orbs: GradientOrb[] = [
      new GradientOrb(
        canvas.width * 0.2, 
        canvas.height * 0.3, 
        650, 
        'rgba(20, 184, 166, 0.12)', 
        'rgba(20, 184, 166, 0.02)'
      ),
      new GradientOrb(
        canvas.width * 0.8, 
        canvas.height * 0.4, 
        550, 
        'rgba(6, 182, 212, 0.12)', 
        'rgba(6, 182, 212, 0.02)'
      ),
      new GradientOrb(
        canvas.width * 0.5, 
        canvas.height * 0.7, 
        600, 
        'rgba(16, 185, 129, 0.10)', 
        'rgba(16, 185, 129, 0.02)'
      ),
      new GradientOrb(
        canvas.width * 0.3, 
        canvas.height * 0.8, 
        500, 
        'rgba(20, 184, 166, 0.10)', 
        'rgba(20, 184, 166, 0.02)'
      ),
      new GradientOrb(
        canvas.width * 0.7, 
        canvas.height * 0.2, 
        520, 
        'rgba(6, 182, 212, 0.11)', 
        'rgba(6, 182, 212, 0.02)'
      ),
      new GradientOrb(
        canvas.width * 0.6, 
        canvas.height * 0.5, 
        480, 
        'rgba(16, 185, 129, 0.09)', 
        'rgba(16, 185, 129, 0.02)'
      ),
    ];

    // Create waves
    const waves: Wave[] = [
      new Wave(canvas.height * 0.7, 60, 0.003, 0.0005, 'rgba(20, 184, 166, 0.03)'),
      new Wave(canvas.height * 0.75, 50, 0.004, 0.0007, 'rgba(6, 182, 212, 0.02)'),
      new Wave(canvas.height * 0.8, 40, 0.005, 0.0006, 'rgba(16, 185, 129, 0.02)'),
    ];

    // Create floating objects (behind orbs)
    class FloatingObject {
      x: number;
      y: number;
      width: number;
      height: number;
      speedX: number;
      speedY: number;
      opacity: number;
      rotation: number;
      rotationSpeed: number;
      type: 'code' | 'terminal' | 'brackets' | 'arrow' | 'brain';
      pulseOffset: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.width = Math.random() * 60 + 40;
        this.height = this.width * 0.7;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.opacity = Math.random() * 0.15 + 0.05;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.002;
        const types: ('code' | 'terminal' | 'brackets' | 'arrow' | 'brain')[] = ['code', 'terminal', 'brackets', 'arrow', 'brain'];
        this.type = types[Math.floor(Math.random() * types.length)];
        this.pulseOffset = Math.random() * Math.PI * 2;
      }

      update(time: number) {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        // Wrap around edges
        if (this.x < -this.width) this.x = canvas.width + this.width;
        if (this.x > canvas.width + this.width) this.x = -this.width;
        if (this.y < -this.height) this.y = canvas.height + this.height;
        if (this.y > canvas.height + this.height) this.y = -this.height;

        // Subtle pulse
        this.opacity = 0.08 + Math.sin(time * 0.01 + this.pulseOffset) * 0.05;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;

        if (this.type === 'code') {
          // Code block
          ctx.strokeStyle = '#14b8a6';
          ctx.lineWidth = 2;
          ctx.strokeRect(-this.width / 2, -this.height / 2, this.width, this.height);
          
          // Code lines
          const lineSpacing = this.height / 5;
          for (let i = 1; i <= 3; i++) {
            ctx.beginPath();
            ctx.moveTo(-this.width / 2 + 10, -this.height / 2 + lineSpacing * i);
            ctx.lineTo(this.width / 2 - 10, -this.height / 2 + lineSpacing * i);
            ctx.strokeStyle = '#14b8a6';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        } else if (this.type === 'terminal') {
          // Terminal window
          ctx.fillStyle = '#14b8a6';
          ctx.fillRect(-this.width / 2, -this.height / 2, this.width, 8);
          ctx.strokeStyle = '#14b8a6';
          ctx.lineWidth = 2;
          ctx.strokeRect(-this.width / 2, -this.height / 2, this.width, this.height);
          
          // Prompt line
          ctx.beginPath();
          ctx.moveTo(-this.width / 2 + 10, 0);
          ctx.lineTo(this.width / 2 - 20, 0);
          ctx.strokeStyle = '#06b6d4';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else if (this.type === 'brackets') {
          // Curly brackets {}
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-this.width / 4, -this.height / 2);
          ctx.lineTo(-this.width / 2, -this.height / 4);
          ctx.lineTo(-this.width / 2, this.height / 4);
          ctx.lineTo(-this.width / 4, this.height / 2);
          ctx.stroke();
          
          ctx.beginPath();
          ctx.moveTo(this.width / 4, -this.height / 2);
          ctx.lineTo(this.width / 2, -this.height / 4);
          ctx.lineTo(this.width / 2, this.height / 4);
          ctx.lineTo(this.width / 4, this.height / 2);
          ctx.stroke();
        } else if (this.type === 'arrow') {
          // Flow arrow
          ctx.strokeStyle = '#06b6d4';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-this.width / 2, 0);
          ctx.lineTo(this.width / 4, 0);
          ctx.stroke();
          
          // Arrowhead
          ctx.beginPath();
          ctx.moveTo(this.width / 4, 0);
          ctx.lineTo(this.width / 4 - 10, -8);
          ctx.moveTo(this.width / 4, 0);
          ctx.lineTo(this.width / 4 - 10, 8);
          ctx.stroke();
        } else if (this.type === 'brain') {
          // Abstract brain/AI node
          ctx.strokeStyle = '#14b8a6';
          ctx.lineWidth = 2;
          
          // Central circle
          ctx.beginPath();
          ctx.arc(0, 0, this.width / 4, 0, Math.PI * 2);
          ctx.stroke();
          
          // Connected nodes
          const nodePositions = [
            { x: -this.width / 3, y: -this.height / 4 },
            { x: this.width / 3, y: -this.height / 4 },
            { x: -this.width / 3, y: this.height / 4 },
            { x: this.width / 3, y: this.height / 4 }
          ];
          
          nodePositions.forEach(pos => {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#14b8a6';
            ctx.fill();
          });
        }

        ctx.restore();
      }
    }

    const floatingObjects: FloatingObject[] = [];
    for (let i = 0; i < 15; i++) {
      floatingObjects.push(new FloatingObject());
    }

    const animate = () => {
      if (!ctx || !canvas) return;

      // Clear with base color
      ctx.fillStyle = '#0a0d1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw waves first (background layer)
      waves.forEach(wave => {
        wave.draw(ctx, time);
      });

      // Update and draw floating objects (behind orbs)
      floatingObjects.forEach(obj => {
        obj.update(time);
        obj.draw(ctx);
      });

      // Update and draw orbs
      orbs.forEach(orb => {
        orb.update(time);
        orb.draw(ctx);
      });

      // Update and draw particles
      particles.forEach(particle => {
        particle.update(time);
        particle.draw(ctx);
      });

      // Draw connection lines between nearby particles
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `rgba(20, 184, 166, ${(1 - distance / 120) * 0.1})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      // Subtle noise texture overlay
      if (time % 4 === 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.02})`;
        for (let i = 0; i < 80; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          ctx.fillRect(x, y, 1, 1);
        }
      }

      // Light sweep effect
      const sweepX = (time * 0.5) % (canvas.width + 400) - 200;
      const sweepGradient = ctx.createLinearGradient(sweepX - 100, 0, sweepX + 100, 0);
      sweepGradient.addColorStop(0, 'rgba(20, 184, 166, 0)');
      sweepGradient.addColorStop(0.5, 'rgba(20, 184, 166, 0.03)');
      sweepGradient.addColorStop(1, 'rgba(20, 184, 166, 0)');
      ctx.fillStyle = sweepGradient;
      ctx.fillRect(sweepX - 100, 0, 200, canvas.height);

      time += 1;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      {/* Canvas for animated gradients */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full"
        style={{ filter: 'blur(60px)' }}
      />
      
      {/* Additional CSS gradient layer for depth */}
      <div className="fixed inset-0 bg-gradient-to-br from-teal-950/20 via-transparent to-cyan-950/20 opacity-60"></div>
      
      {/* Animated gradient overlay */}
      <div 
        className="fixed inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.1) 0%, transparent 50%)',
          animation: 'pulseGlow 8s ease-in-out infinite'
        }}
      ></div>
      
      {/* Subtle grid overlay with animation */}
      <div 
        className="fixed inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(20, 184, 166, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(20, 184, 166, 0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          animation: 'gridMove 20s linear infinite'
        }}
      ></div>

      {/* Vignette effect */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(10, 13, 26, 0.4) 100%)'
        }}
      ></div>

      <style>{`
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(80px, 80px);
          }
        }
      `}</style>
    </>
  );
}