"use client";

import React, { useEffect, useRef } from "react";

interface GridSymbol {
  anchorX: number;
  anchorY: number;
  size: number;
  color: string;
  opacity: number;
  phaseX: number;
  phaseY: number;
  speedX: number;
  speedY: number;
  ampX: number;
  ampY: number;
  rotBase: number;
  rotAmp: number;
  kind: number;
}

const ACCENT_COLORS = [
  "#0071e3", // Primary blue
  "#5e5ce6", // Indigo
  "#0fa37c", // Mint
  "#d97706", // Amber
];

function drawSymbol(
  ctx: CanvasRenderingContext2D,
  kind: number,
  size: number
) {
  const s = size * 0.5;
  ctx.beginPath();
  switch (kind) {
    case 0: {
      // Code brackets < >
      ctx.moveTo(-s * 0.45, -s * 0.55);
      ctx.lineTo(-s * 0.95, 0);
      ctx.lineTo(-s * 0.45, s * 0.55);
      ctx.moveTo(s * 0.45, -s * 0.55);
      ctx.lineTo(s * 0.95, 0);
      ctx.lineTo(s * 0.45, s * 0.55);
      ctx.stroke();
      break;
    }
    case 1: {
      // Rounded square tile / pill outline
      const r = s * 0.38;
      ctx.roundRect(-s * 0.72, -s * 0.72, s * 1.44, s * 1.44, r);
      ctx.stroke();
      break;
    }
    case 2: {
      // Plus / crosshair node
      ctx.moveTo(0, -s * 0.7);
      ctx.lineTo(0, s * 0.7);
      ctx.moveTo(-s * 0.7, 0);
      ctx.lineTo(s * 0.7, 0);
      ctx.stroke();
      break;
    }
    case 3: {
      // 4-point spark / diamond
      ctx.moveTo(0, -s * 0.85);
      ctx.quadraticCurveTo(0, 0, s * 0.85, 0);
      ctx.quadraticCurveTo(0, 0, 0, s * 0.85);
      ctx.quadraticCurveTo(0, 0, -s * 0.85, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s * 0.85);
      ctx.stroke();
      break;
    }
    case 4: {
      // Double ring / target node
      ctx.arc(0, 0, s * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      // Pulse / lightning bolt
      ctx.moveTo(s * 0.12, -s * 0.85);
      ctx.lineTo(-s * 0.55, s * 0.08);
      ctx.lineTo(0, s * 0.08);
      ctx.lineTo(-s * 0.12, s * 0.85);
      ctx.lineTo(s * 0.55, -s * 0.08);
      ctx.lineTo(0, -s * 0.08);
      ctx.closePath();
      ctx.stroke();
      break;
    }
  }
}

export function AmbientGlassCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reduceMotion = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastWidth = width;
    let lastHeight = height;
    let symbols: GridSymbol[] = [];
    let rafId = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    // Seeded pseudo-random for balanced deterministic placement
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const buildGrid = () => {
      seed = 1337;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Stratified jittered cell grid so icons never clump
      const cellSize = width < 680 ? 150 : 190;
      const cols = Math.max(3, Math.ceil(width / cellSize));
      const rows = Math.max(4, Math.ceil(height / cellSize));
      const cellW = width / cols;
      const cellH = height / rows;

      const items: GridSymbol[] = [];
      let idx = 0;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          // Jitter strictly within inner 60% of each cell
          const jx = (0.2 + rand() * 0.6) * cellW;
          const jy = (0.2 + rand() * 0.6) * cellH;
          items.push({
            anchorX: c * cellW + jx,
            anchorY: r * cellH + jy,
            size: (width < 680 ? 14 : 18) + rand() * 8,
            color: ACCENT_COLORS[idx % ACCENT_COLORS.length],
            opacity: 0.12 + rand() * 0.02, // 0.12 - 0.14
            phaseX: rand() * Math.PI * 2,
            phaseY: rand() * Math.PI * 2,
            speedX: 0.00028 + rand() * 0.00022,
            speedY: 0.00024 + rand() * 0.0002,
            ampX: 5 + rand() * 6,
            ampY: 6 + rand() * 7,
            rotBase: (rand() - 0.5) * 0.45,
            rotAmp: 0.08 + rand() * 0.06,
            kind: (idx + Math.floor(rand() * 2)) % 6,
          });
          idx++;
        }
      }

      symbols = items;
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < symbols.length; i++) {
        const s = symbols[i];
        const dx = reduceMotion ? 0 : Math.sin(time * s.speedX + s.phaseX) * s.ampX;
        const dy = reduceMotion ? 0 : Math.cos(time * s.speedY + s.phaseY) * s.ampY;
        const rot = s.rotBase + (reduceMotion ? 0 : Math.sin(time * 0.00022 + s.phaseX) * s.rotAmp);

        ctx.save();
        ctx.translate(s.anchorX + dx, s.anchorY + dy);
        ctx.rotate(rot);
        ctx.strokeStyle = s.color;
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.opacity;
        drawSymbol(ctx, s.kind, s.size);
        ctx.restore();
      }
    };

    const tick = (time: number) => {
      render(time);
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    buildGrid();
    render(0);
    if (!reduceMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextW = window.innerWidth;
        const nextH = window.innerHeight;
        // Ignore tiny mobile URL-bar height shifts
        const widthChanged = Math.abs(nextW - lastWidth) > 2;
        const heightChangedSignificantly = Math.abs(nextH - lastHeight) > 120;
        if (!widthChanged && !heightChangedSignificantly) return;

        lastWidth = nextW;
        lastHeight = nextH;
        buildGrid();
        render(performance.now());
      }, 180);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (reduceMotion) {
        render(0);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
