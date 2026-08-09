import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
  angle: number;
}

export const BackgroundParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobile = window.innerWidth < 768 || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);

    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, radius: 220, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX;
        mouse.targetY = e.touches[0].clientY;
        mouse.active = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    if (isMobile) {
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    const particleColors = [
      'rgba(0, 240, 255, ',
      'rgba(59, 130, 246, ',
      'rgba(168, 85, 247, ',
      'rgba(255, 255, 255, '
    ];

    let particles: Particle[] = [];
    const count = isMobile
      ? Math.min(Math.floor((width * height) / 24000), 35)
      : Math.min(Math.floor((width * height) / 12000), 100);

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const radius = Math.random() * 2 + 1;
        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * (isMobile ? 0.3 : 0.6),
          vy: (Math.random() - 0.5) * (isMobile ? 0.3 : 0.6),
          radius,
          baseRadius: radius,
          color: particleColors[Math.floor(Math.random() * particleColors.length)],
          alpha: Math.random() * 0.6 + 0.2,
          pulseSpeed: Math.random() * 0.02 + 0.005,
          angle: Math.random() * Math.PI * 2
        });
      }
    };

    initParticles();

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse position interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // Draw subtle futuristic cyber grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.012)';
      ctx.lineWidth = 1;
      const gridSize = isMobile ? 90 : 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw cursor interactive halo forcefield
      if (mouse.x > 0 && mouse.y > 0 && mouse.active) {
        const haloGrad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius
        );
        haloGrad.addColorStop(0, 'rgba(0, 240, 255, 0.08)');
        haloGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.03)');
        haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
        ctx.fillStyle = haloGrad;
        ctx.fill();
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.angle += p.pulseSpeed;
        p.x += p.vx + Math.sin(p.angle) * 0.15;
        p.y += p.vy + Math.cos(p.angle) * 0.15;

        // Bounce borders
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Dynamic Push & Coalesce Mouse Vector Interaction
        if (mouse.x > 0 && mouse.y > 0) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const normDist = dist / mouse.radius;
            const angle = Math.atan2(dy, dx);

            if (normDist < 0.35) {
              // Inner core: gently push away (repulsion)
              const pushForce = (0.35 - normDist) * 8;
              p.x -= Math.cos(angle) * pushForce;
              p.y -= Math.sin(angle) * pushForce;
            } else {
              // Outer ring: gently pull towards / coalesce in orbit
              const pullForce = (1 - normDist) * 1.2;
              p.x += Math.cos(angle) * pullForce;
              p.y += Math.sin(angle) * pullForce;
            }

            // Expand particle size & brightness when interacting
            p.radius = p.baseRadius * (1 + (1 - normDist) * 1.5);

            // Connect nearby particle directly to cursor with glowing laser line
            if (dist < mouse.radius * 0.75) {
              const laserAlpha = (1 - dist / (mouse.radius * 0.75)) * 0.25;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle = `rgba(0, 240, 255, ${laserAlpha})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          } else {
            p.radius += (p.baseRadius - p.radius) * 0.05;
          }
        } else {
          p.radius += (p.baseRadius - p.radius) * 0.05;
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        if (!isMobile) {
          ctx.shadowBlur = p.radius * 3;
          ctx.shadowColor = p.color + '0.8)';
        }
        ctx.fill();
        if (!isMobile) {
          ctx.shadowBlur = 0;
        }

        // Draw connections between nearby particles
        const maxDist = isMobile ? 80 : 115;
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pdx = p.x - p2.x;
          const pdy = p.y - p2.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

          if (pdist < maxDist) {
            const lineAlpha = (1 - pdist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (isMobile) {
        window.removeEventListener('touchmove', handleTouchMove);
      }
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
};
