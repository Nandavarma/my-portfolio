"use client";

import { useEffect, useRef } from "react";

interface FlowNode {
  x: number;
  y: number;
  baseY: number;
  z: number;      
  speed: number;  
  phase: number;  
  opacity: number;
}

export default function HeroFlowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationId: number;
    let ambient: FlowNode[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    const spawnAmbient = (xPos?: number): FlowNode => {
      const h = canvas.height || window.innerHeight;
      const z = Math.random() * 0.8 + 0.2; 
      const x = xPos !== undefined ? xPos : -50 - Math.random() * 100;
      return {
        x, y: 0, baseY: Math.random() * h, z,
        speed: (0.3 + Math.random() * 0.4) * z, 
        phase: Math.random() * Math.PI * 2,
        opacity: xPos !== undefined ? z * 0.4 : 0, 
      };
    };

    const initAmbient = () => {
      ambient = [];
      const w = canvas.width || window.innerWidth;
      for (let i = 0; i < 80; i++) {
        ambient.push(spawnAmbient(Math.random() * w));
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < ambient.length; i++) {
        const n = ambient[i];
        n.x += n.speed;
        n.y = n.baseY + Math.sin(time * 0.001 + n.phase) * (25 * n.z);
        
        if (n.opacity < n.z * 0.4 && n.x > 0) n.opacity += 0.005;
        if (canvas.width - n.x < 150) n.opacity = Math.max(0, n.opacity - 0.01);
        if (n.x > canvas.width + 100) ambient[i] = spawnAmbient();
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < ambient.length; i++) {
        const n1 = ambient[i];
        if (n1.opacity <= 0.01) continue;
        let connections = 0;
        for (let j = i + 1; j < ambient.length; j++) {
          if (connections >= 2) break;
          const n2 = ambient[j];
          if (n2.opacity <= 0.01 || Math.abs(n1.z - n2.z) > 0.35) continue;

          const dist = Math.sqrt(Math.pow(n1.x - n2.x, 2) + Math.pow(n1.y - n2.y, 2));
          if (dist < 150) {
            connections++;
            const linkOpacity = (1 - dist / 150) * 0.5 * Math.min(n1.opacity, n2.opacity) * ((n1.z + n2.z) / 2);
            ctx.beginPath(); ctx.moveTo(n1.x, n1.y); ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(255, 107, 107, ${linkOpacity})`;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < ambient.length; i++) {
        const n = ambient[i];
        if (n.opacity <= 0.01) continue;
        ctx.beginPath(); ctx.arc(n.x, n.y, 1.5 * n.z + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 107, 107, ${n.opacity})`; ctx.fill();
        
        ctx.beginPath(); ctx.arc(n.x, n.y, 4 * n.z + 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 107, 107, ${n.opacity * 0.2})`; ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    let startTimeout = setTimeout(() => {
      resize();
      initAmbient();
      animationId = requestAnimationFrame(draw);
    }, 100);

    const observer = new ResizeObserver(() => resize());
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    return () => {
      clearTimeout(startTimeout);
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none", zIndex: 0 }}
    />
  );
}
