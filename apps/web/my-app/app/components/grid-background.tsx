'use client';

import { useEffect, useRef } from 'react';

export function GridBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 主网格 */}
      <div 
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      
      {/* 渐变遮罩 */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(99, 102, 241, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, rgba(168, 85, 247, 0.05) 0%, transparent 50%)
          `,
        }}
      />
      
      {/* 浮动光点 */}
      <FloatingOrbs />
    </div>
  );
}

function FloatingOrbs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orbs = containerRef.current?.querySelectorAll('.orb');
    orbs?.forEach((orb, i) => {
      const el = orb as HTMLElement;
      const duration = 20 + i * 5;
      const delay = i * 2;
      el.style.animation = `float-orb ${duration}s ease-in-out ${delay}s infinite`;
    });
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <style jsx>{`
        @keyframes float-orb {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(50px, -30px) scale(1.1);
          }
          50% {
            transform: translate(0, -60px) scale(1);
          }
          75% {
            transform: translate(-50px, -30px) scale(0.9);
          }
        }
      `}</style>
      
      {/* 大光球 */}
      <div 
        className="orb absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          top: '10%',
          left: '10%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)',
        }}
      />
      <div 
        className="orb absolute w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{
          top: '60%',
          right: '10%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)',
        }}
      />
      <div 
        className="orb absolute w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{
          bottom: '20%',
          left: '30%',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
