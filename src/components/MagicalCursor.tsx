import { useEffect, useRef } from 'react';

export const MagicalCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Array<{ x: number; y: number; vx: number; vy: number; life: number }>>([]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const canvas = trailRef.current;
    if (!cursor || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      // Create particles
      for (let i = 0; i < 2; i++) {
        particles.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 1,
        });
      }

      // Limit particles
      if (particles.current.length > 100) {
        particles.current = particles.current.slice(-100);
      }
    };

    const animate = () => {
      // Smooth cursor follow
      mouseX += (targetX - mouseX) * 0.2;
      mouseY += (targetY - mouseY) * 0.2;

      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;

      // Clear canvas with fade effect
      ctx.fillStyle = 'rgba(14, 16, 26, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.current = particles.current.filter((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.02;

        if (particle.life <= 0) return false;

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          10 * particle.life
        );
        gradient.addColorStop(0, `rgba(157, 126, 219, ${particle.life * 0.8})`);
        gradient.addColorStop(0.5, `rgba(78, 201, 219, ${particle.life * 0.4})`);
        gradient.addColorStop(1, `rgba(157, 126, 219, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 8 * particle.life, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={trailRef}
        className="fixed inset-0 pointer-events-none z-40"
        style={{ mixBlendMode: 'screen' }}
      />
      <div
        ref={cursorRef}
        className="fixed w-8 h-8 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="w-full h-full rounded-full border-2 border-primary glow-primary animate-pulse" />
        <div className="absolute inset-0 w-2 h-2 m-auto rounded-full bg-secondary glow-secondary" />
      </div>
    </>
  );
};
