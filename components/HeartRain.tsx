"use client";
import { useEffect, useRef } from "react";

const THEMES = [
  { c1: "#ff4fa3", c2: "#ff9bd2" },
  { c1: "#ff2d55", c2: "#ffb3c7" },
  { c1: "#1f7aff", c2: "#a9d6ff" },
  { c1: "#2a4bff", c2: "#809fff" }, 
  { c1: "#ffffff", c2: "#ffd1e8" },
];

export default function HeartRain({ palette, boost, enabled }: { palette: number; boost: number; enabled: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const heartsRef = useRef<HTMLDivElement[]>([]);
  
  useEffect(() => {
    if (!containerRef.current) return;
    const count = 60;
    
    if (heartsRef.current.length === 0) {
      for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.style.position = "absolute";
        el.style.width = "12px";
        el.style.height = "12px";
        el.style.borderRadius = "50%";
        el.style.top = Math.random() * 100 + "%";
        el.style.left = Math.random() * 100 + "%";
        el.style.opacity = (0.3 + Math.random() * 0.7).toString();
        el.style.transform = `scale(${0.5 + Math.random()})`;
        el.style.transition = "background 1s";
        containerRef.current.appendChild(el);
        heartsRef.current.push(el);
      }
    }
  }, []);

  useEffect(() => {
    const theme = THEMES[palette % THEMES.length];
    heartsRef.current.forEach(el => {
      el.style.background = Math.random() > 0.5 ? theme.c1 : theme.c2;
    });
  }, [palette]);

  useEffect(() => {
    let frameId: number;
    const update = () => {
      if (!enabled) return;
      const speed = 0.5 + boost * 2;
      heartsRef.current.forEach(el => {
        let top = parseFloat(el.style.top);
        top += speed * (0.2 + Math.random() * 0.3);
        if (top > 100) top = -5;
        el.style.top = top + "%";
      });
      frameId = requestAnimationFrame(update);
    };
    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [enabled, boost]);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0" />;
}