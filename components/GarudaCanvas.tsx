"use client";

import { useEffect, useRef } from "react";

// --- Types ---
interface GarudaNode {
  relX: number;
  relY: number;
  type: "spine" | "spike" | "skull" | "eye" | "beak";
  size: number;
  t: number;   
  nx: number;  
  ny: number;  
}

function getCatmullRomPoint(t: number, p0: any, p1: any, p2: any, p3: any) {
  const v0x = (p2.x - p0.x) * 0.5;
  const v1x = (p3.x - p1.x) * 0.5;
  const t2 = t * t;
  const t3 = t * t2;
  const x = (2 * p1.x - 2 * p2.x + v0x + v1x) * t3 + (-3 * p1.x + 3 * p2.x - 2 * v0x - v1x) * t2 + v0x * t + p1.x;
  
  const v0y = (p2.y - p0.y) * 0.5;
  const v1y = (p3.y - p1.y) * 0.5;
  const y = (2 * p1.y - 2 * p2.y + v0y + v1y) * t3 + (-3 * p1.y + 3 * p2.y - 2 * v0y - v1y) * t2 + v0y * t + p1.y;
  
  const dx = 3*(2 * p1.x - 2 * p2.x + v0x + v1x)*t2 + 2*(-3 * p1.x + 3 * p2.x - 2 * v0x - v1x)*t + v0x;
  const dy = 3*(2 * p1.y - 2 * p2.y + v0y + v1y)*t2 + 2*(-3 * p1.y + 3 * p2.y - 2 * v0y - v1y)*t + v0y;
  const len = Math.sqrt(dx*dx + dy*dy);
  
  return { 
    x, y, 
    dirX: dx/len, dirY: dy/len, 
    normalX: -dy/len, normalY: dx/len 
  };
}

export default function GarudaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationId: number;
    let gNodes: GarudaNode[] = [];
    let gLinks: [number, number][] = [];
    let CX = 0;
    let CY = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
      }
      CX = canvas.width / 2;
      CY = canvas.height / 2;
    };

    const buildGaruda = () => {
      gNodes = [];
      gLinks = [];
      
      const scale = 0.85; 
      
      // Waypoints looping beautifully behind the UI card dimensions
      const waypoints = [
        {x: -160 * scale, y: -230 * scale}, // Head resting top-left
        {x:   80 * scale, y: -250 * scale}, // Arching over the top edge
        {x:  230 * scale, y: -100 * scale}, // Wrapping down the right side
        {x:  220 * scale, y:  140 * scale}, // Bottom right sweep
        {x:   60 * scale, y:  260 * scale}, // Under the bottom edge
        {x: -200 * scale, y:  180 * scale}, // Up the left side
        {x: -280 * scale, y:   50 * scale}, // Poking out mid-left
        {x: -400 * scale, y:  150 * scale}, // Tail sweeping away
        {x: -550 * scale, y:  250 * scale}, // Escaping bounds
      ];
      const pts = [waypoints[0], ...waypoints, waypoints[waypoints.length-1]];
      
      const getPt = (t: number) => {
        const numSections = waypoints.length - 1;
        let p = t * numSections;
        let index = Math.floor(p);
        let weight = p - index;
        if (index >= numSections) { index = numSections - 1; weight = 1; }
        return getCatmullRomPoint(weight, pts[index], pts[index+1], pts[index+2], pts[index+3]);
      };

      const addNode = (rx: number, ry: number, type: GarudaNode["type"], size: number, t: number, nx: number, ny: number) => {
        gNodes.push({ relX: rx, relY: ry, type, size, t, nx, ny });
        return gNodes.length - 1;
      };

      const SEGMENTS = 50;
      for (let i = 0; i < SEGMENTS; i++) {
        const t = i / (SEGMENTS - 1);
        const pt = getPt(t);
        const size = Math.max(1, 4 - t * 3) * scale;
        const nIdx = addNode(pt.x, pt.y, "spine", size, t, pt.normalX, pt.normalY);
        if (i > 0) gLinks.push([nIdx - 1, nIdx]);

        // Spikes/Fins (shortened for cleanly framing the UI without chaos)
        if (i >= 2 && i < SEGMENTS - 3 && i % 4 === 0) {
          const finLength = ((1 - t) * 30 + 10) * scale; // shorter spikes
          const backX = pt.dirX * 0.5;
          const backY = pt.dirY * 0.5;
          const vxL = pt.normalX + backX;
          const vyL = pt.normalY + backY;
          const vxR = -pt.normalX + backX;
          const vyR = -pt.normalY + backY;

          const lIdx = addNode(pt.x + vxL * finLength, pt.y + vyL * finLength, "spike", 1 * scale, t, vxL, vyL);
          gLinks.push([nIdx, lIdx]);
          
          const rIdx = addNode(pt.x + vxR * finLength, pt.y + vyR * finLength, "spike", 1 * scale, t, vxR, vyR);
          gLinks.push([nIdx, rIdx]);
        }
      }

      // --- Head (Garuda Skull) ---
      const headPt = getPt(0);
      const fX = -headPt.dirX;
      const fY = -headPt.dirY;
      const uX = -headPt.normalX;
      const uY = -headPt.normalY;

      const hBase = 0; // Skull root
      
      const addHNode = (ox: number, oy: number, type: GarudaNode["type"], size: number) => {
        return addNode(headPt.x + ox, headPt.y + oy, type, size * scale, 0, headPt.normalX, headPt.normalY);
      };

      const sTop = addHNode(-fX*5 + uX*25 * scale, -fY*5 + uY*25 * scale, "skull", 2);
      const sBot = addHNode(-fX*5 - uX*20 * scale, -fY*5 - uY*20 * scale, "skull", 2);
      const sBack = addHNode(-fX*25 * scale, -fY*25 * scale, "skull", 2);

      gLinks.push([hBase, sTop]);
      gLinks.push([hBase, sBot]);
      gLinks.push([sTop, sBack]);
      gLinks.push([sBot, sBack]);
      gLinks.push([hBase, sBack]);

      const eyeNode = addHNode(fX*8 * scale + uX*12 * scale, fY*8 * scale + uY*12 * scale, "eye", 4);
      gLinks.push([hBase, eyeNode]);
      gLinks.push([sTop, eyeNode]);

      const beakT1 = addHNode(fX*40 * scale + uX*10 * scale, fY*40 * scale + uY*10 * scale, "beak", 1.5);
      const beakT2 = addHNode(fX*90 * scale + uX*5 * scale,  fY*90 * scale + uY*5 * scale, "beak", 1.0);
      gLinks.push([sTop, beakT1]);
      gLinks.push([beakT1, beakT2]);
      gLinks.push([eyeNode, beakT1]);

      const beakB1 = addHNode(fX*35 * scale - uX*10 * scale, fY*35 * scale - uY*10 * scale, "beak", 1.5);
      const beakB2 = addHNode(fX*85 * scale - uX*5 * scale,  fY*85 * scale - uY*5 * scale, "beak", 1.0);
      gLinks.push([sBot, beakB1]);
      gLinks.push([beakB1, beakB2]);
      gLinks.push([hBase, beakB1]);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gComputed = gNodes.map((n) => {
        const dampen = Math.min(1, n.t * 5); 
        const wave = Math.sin(time * 0.003 - n.t * 15) * 12 * dampen; 
        return {
          x: CX + n.relX + n.nx * wave,
          y: CY + n.relY + n.ny * wave,
          node: n
        };
      });

      const baseOpacity = 0.6 + Math.sin(time * 0.001) * 0.1;
      
      for (let i = 0; i < gLinks.length; i++) {
        const [a, b] = gLinks[i];
        const p1 = gComputed[a];
        const p2 = gComputed[b];
        
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        
        const isSpine = p1.node.type === "spine" && p2.node.type === "spine";
        ctx.lineWidth = isSpine ? 1.5 : 1.0;
        
        const alpha = isSpine ? baseOpacity + 0.2 : baseOpacity - 0.2;
        ctx.strokeStyle = `rgba(255, 107, 107, ${alpha})`;
        ctx.stroke();
      }

      for (let i = 0; i < gComputed.length; i++) {
        const { x, y, node } = gComputed[i];
        ctx.beginPath();
        ctx.arc(x, y, node.size + 0.5, 0, Math.PI * 2);
        
        if (node.type === "eye") {
          ctx.fillStyle = "rgba(255, 30, 30, 1)";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x, y, 10, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 50, 50, 0.4)";
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 107, 107, ${baseOpacity + 0.2})`;
          ctx.fill();
          if (node.type === "spine" || node.type === "skull") {
            ctx.beginPath();
            ctx.arc(x, y, node.size * 2 + 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 107, 107, 0.2)`;
            ctx.fill();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    let startTimeout = setTimeout(() => {
      resize();
      buildGaruda();
      animationId = requestAnimationFrame(draw);
    }, 100);

    const observer = new ResizeObserver(() => {
      resize();
      buildGaruda(); 
    });
    
    if (canvas.parentElement) {
       observer.observe(canvas.parentElement);
    }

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
