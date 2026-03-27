"use client";

import { useEffect, useRef } from "react";

interface GarudaNode {
  x: number;
  y: number;
  dx: number;
  dy: number;
  nx: number;
  ny: number;
}

export default function GarudaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;

    // Setup Segment Nodes
    const SEGMENTS = 28; // Decreased length by 30%
    const SEGMENT_LENGTH = 12; // Standard joint distance
    const nodes: GarudaNode[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        width = parent.offsetWidth;
        height = parent.offsetHeight;
        canvas.width = width;
        canvas.height = height;
      }
    };

    const initNodes = () => {
      // Start deep off-screen so the dragon slithers into view
      const startX = -300;
      const startY = height * 0.3 + Math.random() * (height * 0.4);
      for (let i = 0; i < SEGMENTS; i++) {
        nodes[i] = {
          x: startX - i * SEGMENT_LENGTH,
          y: startY,
          nx: 0,
          ny: 1,
          dx: 1,
          dy: 0,
        };
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Move Target (Wandering Lissajous Curve to simulate hunting/swimming)
      const timeSec = time * 0.0005;
      // Beautiful complex wandering path extending far off-screen
      const targetX =
        width / 2 +
        Math.sin(timeSec * 0.5) * (width * 0.75) +
        Math.cos(timeSec * 0.9) * (width * 0.35);
      const targetY =
        height / 2 +
        Math.cos(timeSec * 0.6) * (height * 0.65) +
        Math.sin(timeSec * 1.1) * (height * 0.25);

      // 2. Head chases Target smoothly
      const head = nodes[0];
      const hdx = targetX - head.x;
      const hdy = targetY - head.y;

      // Limit speed so it slithers elegantly
      const distToTarget = Math.sqrt(hdx * hdx + hdy * hdy);
      const speed = Math.min(distToTarget * 0.05, 3.0); // max speed 3s

      if (distToTarget > 0) {
        head.x += (hdx / distToTarget) * speed;
        head.y += (hdy / distToTarget) * speed;
      }

      // 3. Update all nodes using Forward Kinematics (Follow The Leader)
      for (let i = 1; i < SEGMENTS; i++) {
        const prev = nodes[i - 1];
        const curr = nodes[i];

        const dx = prev.x - curr.x;
        const dy = prev.y - curr.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0) {
          const diff = dist - SEGMENT_LENGTH;
          // Pull node towards the previous one
          curr.x += (dx / dist) * diff * 0.7; // spring tension
          curr.y += (dy / dist) * diff * 0.7;
        }

        // Calculate Forward / Normal for rendering
        const ndx = prev.x - curr.x;
        const ndy = prev.y - curr.y;
        const nlen = Math.sqrt(ndx * ndx + ndy * ndy);

        if (nlen > 0.01) {
          curr.dx = ndx / nlen;
          curr.dy = ndy / nlen;
          curr.nx = -curr.dy;
          curr.ny = curr.dx;
        }
      }

      // Also update Head's direction manually since it doesn't have a 'curr'
      const hdirX = nodes[0].x - nodes[1].x;
      const hdirY = nodes[0].y - nodes[1].y;
      const hl = Math.sqrt(hdirX * hdirX + hdirY * hdirY);
      if (hl > 0.01) {
        head.dx = hdirX / hl;
        head.dy = hdirY / hl;
        head.nx = -head.dy;
        head.ny = head.dx;
      }

      // 4. Extract rendering points with an overlaid sine wave for undulation
      const R = nodes.map((n, i) => {
        const t = i / (SEGMENTS - 1);
        const dampen = Math.min(1, t * 5); // head is stable, body wiggles
        const wave = Math.sin(timeSec * 8 - t * 20) * 12 * dampen;
        return {
          x: n.x + n.nx * wave,
          y: n.y + n.ny * wave,
          dx: n.dx,
          dy: n.dy,
          nx: n.nx,
          ny: n.ny,
        };
      });

      // 5. Draw Garuda
      const baseOpacity = 0.5 + Math.sin(time * 0.002) * 0.2;
      const spikeColor = `rgba(255, 107, 107, ${baseOpacity})`;
      const spineColor = `rgba(255, 107, 107, ${baseOpacity + 0.3})`;
      const glowColor = `rgba(255, 107, 107, 0.15)`;

      // Draw Spine Links
      ctx.beginPath();
      ctx.moveTo(R[0].x, R[0].y);
      for (let i = 1; i < SEGMENTS; i++) {
        ctx.lineTo(R[i].x, R[i].y);
      }
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = spineColor;
      ctx.stroke();

      const scale = 0.85;

      for (let i = 0; i < SEGMENTS; i++) {
        const n = R[i];
        const t = i / (SEGMENTS - 1);
        const size = Math.max(1, 4 - t * 3) * scale;

        // Draw Spikes
        if (i > 3 && i < SEGMENTS - 5 && i % 3 === 0) {
          const finLength = ((1 - t) * 45 + 15) * scale;
          const vxL = n.nx - n.dx * 0.5;
          const vyL = n.ny - n.dy * 0.5;
          const vxR = -n.nx - n.dx * 0.5;
          const vyR = -n.ny - n.dy * 0.5;

          const magL = Math.sqrt(vxL * vxL + vyL * vyL);
          const magR = Math.sqrt(vxR * vxR + vyR * vyR);

          const pLX = n.x + (vxL / magL) * finLength;
          const pLY = n.y + (vyL / magL) * finLength;
          const pRX = n.x + (vxR / magR) * finLength;
          const pRY = n.y + (vyR / magR) * finLength;

          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pLX, pLY);
          ctx.lineWidth = 1;
          ctx.strokeStyle = spikeColor;
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pRX, pRY);
          ctx.stroke();

          ctx.fillStyle = spikeColor;
          ctx.beginPath();
          ctx.arc(pLX, pLY, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(pRX, pRY, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Spine dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, size + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = spineColor;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(n.x, n.y, size * 2 + 2, 0, Math.PI * 2);
        ctx.fillStyle = glowColor;
        ctx.fill();
      }

      // --- Head ---
      const h = R[0];
      const fX = h.dx;
      const fY = h.dy;
      const uX = h.nx;
      const uY = h.ny;

      const drawHLink = (x1: number, y1: number, x2: number, y2: number) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineWidth = 1.0;
        ctx.strokeStyle = spikeColor;
        ctx.stroke();
      };

      const drawHDot = (ox: number, oy: number, sz: number) => {
        const x = h.x + ox;
        const y = h.y + oy;
        ctx.beginPath();
        ctx.arc(x, y, sz * scale, 0, Math.PI * 2);
        ctx.fillStyle = spineColor;
        ctx.fill();
        return { x, y };
      };

      const sTop = drawHDot(
        -fX * 5 - uX * 25 * scale,
        -fY * 5 - uY * 25 * scale,
        2,
      );
      const sBot = drawHDot(
        -fX * 5 + uX * 20 * scale,
        -fY * 5 + uY * 20 * scale,
        2,
      );
      const sBack = drawHDot(-fX * 25 * scale, -fY * 25 * scale, 2);

      drawHLink(h.x, h.y, sTop.x, sTop.y);
      drawHLink(h.x, h.y, sBot.x, sBot.y);
      drawHLink(sTop.x, sTop.y, sBack.x, sBack.y);
      drawHLink(sBot.x, sBot.y, sBack.x, sBack.y);
      drawHLink(h.x, h.y, sBack.x, sBack.y);

      const eye = drawHDot(
        fX * 8 * scale - uX * 12 * scale,
        fY * 8 * scale - uY * 12 * scale,
        4,
      );
      drawHLink(h.x, h.y, eye.x, eye.y);
      drawHLink(sTop.x, sTop.y, eye.x, eye.y);

      const bT1 = drawHDot(
        fX * 40 * scale - uX * 10 * scale,
        fY * 40 * scale - uY * 10 * scale,
        1.5,
      );
      const bT2 = drawHDot(
        fX * 90 * scale - uX * 5 * scale,
        fY * 90 * scale - uY * 5 * scale,
        1.0,
      );
      drawHLink(sTop.x, sTop.y, bT1.x, bT1.y);
      drawHLink(bT1.x, bT1.y, bT2.x, bT2.y);
      drawHLink(eye.x, eye.y, bT1.x, bT1.y);

      const bB1 = drawHDot(
        fX * 35 * scale + uX * 10 * scale,
        fY * 35 * scale + uY * 10 * scale,
        1.5,
      );
      const bB2 = drawHDot(
        fX * 85 * scale + uX * 5 * scale,
        fY * 85 * scale + uY * 5 * scale,
        1.0,
      );
      drawHLink(sBot.x, sBot.y, bB1.x, bB1.y);
      drawHLink(bB1.x, bB1.y, bB2.x, bB2.y);
      drawHLink(h.x, h.y, bB1.x, bB1.y);

      // Eye Glow
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, 4 * scale, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 30, 30, 1)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 50, 50, 0.4)";
      ctx.fill();

      animationId = requestAnimationFrame(draw);
    };

    let startTimeout = setTimeout(() => {
      resize();
      initNodes();
      animationId = requestAnimationFrame(draw);
    }, 100);

    const observer = new ResizeObserver(() => resize());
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
