"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  alphaSpeed: number;
  speed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  trail: { x: number; y: number }[];
}

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: Star[] = [];
    const starCount = 300;
    const glowingDots: { x: number; y: number; size: number; alpha: number; speed: number; phase: number }[] = [];
    const glowingDotCount = 15;
    const shootingStars: ShootingStar[] = [];
    let shootingStarTimer = 0;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.8 + 0.2,
        alphaSpeed: Math.random() * 0.005 + 0.002,
        speed: (Math.random() - 0.5) * 0.05,
      });
    }

    for (let i = 0; i < glowingDotCount; i++) {
      glowingDots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 2,
        alpha: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.2 + 0.1,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const addShootingStar = () => {
      shootingStars.push({
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height * 0.3,
        vx: (Math.random() - 0.5) * 8 - 4,
        vy: (Math.random() - 0.5) * 4 + 2,
        alpha: 1,
        trail: [],
      });
    };

    let animationId: number;

    function animate() {
      const cv = canvas!;
      const c = ctx!;
      c.clearRect(0, 0, cv.width, cv.height);

      stars.forEach((star) => {
        star.alpha += star.alphaSpeed * (Math.random() > 0.5 ? 1 : -1);
        if (star.alpha > 1 || star.alpha < 0.1) star.alphaSpeed *= -1;

        c.beginPath();
        c.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        c.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        c.fill();
      });

      glowingDots.forEach((dot) => {
        dot.alpha = 0.1 + Math.sin(Date.now() * 0.001 + dot.phase) * 0.2;
        dot.y += Math.sin(Date.now() * 0.0005 + dot.phase) * 0.1;

        const gradient = c.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, dot.size * 3);
        gradient.addColorStop(0, `rgba(139, 92, 246, ${dot.alpha})`);
        gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
        c.beginPath();
        c.arc(dot.x, dot.y, dot.size * 3, 0, Math.PI * 2);
        c.fillStyle = gradient;
        c.fill();

        c.beginPath();
        c.arc(dot.x, dot.y, dot.size * 0.5, 0, Math.PI * 2);
        c.fillStyle = `rgba(139, 92, 246, ${dot.alpha + 0.3})`;
        c.fill();
      });

      shootingStarTimer++;
      if (shootingStarTimer > 200 + Math.random() * 300) {
        addShootingStar();
        shootingStarTimer = 0;
      }

      shootingStars.forEach((star, i) => {
        star.trail.push({ x: star.x, y: star.y });
        if (star.trail.length > 20) star.trail.shift();

        star.x += star.vx;
        star.y += star.vy;
        star.vy += 0.05;
        star.alpha -= 0.005;

        if (star.alpha <= 0) {
          shootingStars.splice(i, 1);
          return;
        }

        for (let j = 0; j < star.trail.length; j++) {
          const t = j / star.trail.length;
          c.beginPath();
          c.arc(star.trail[j].x, star.trail[j].y, 1.5 * t, 0, Math.PI * 2);
          c.fillStyle = `rgba(180, 140, 255, ${star.alpha * t * 0.5})`;
          c.fill();
        }

        c.beginPath();
        c.arc(star.x, star.y, 2, 0, Math.PI * 2);
        c.fillStyle = `rgba(200, 170, 255, ${star.alpha})`;
        c.fill();
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
