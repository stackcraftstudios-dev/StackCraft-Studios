import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

type FallKind = "ghost" | "lava";
type ParticleKind = "wisp" | "mote" | "spray" | "bubble" | "shimmer";

type Box = { x: number; y: number; w: number; h: number };

type FallCanvasProps = {
  kind?: FallKind;
  speed?: number;
  body?: boolean;
  className?: string;
  style?: CSSProperties;
};

type Streak = {
  x: number;
  phase: number;
  width: number;
  length: number;
  velocity: number;
  opacity: number;
  sprite: number;
};

const makeFallSprite = (kind: FallKind, second: boolean) => {
  const sprite = document.createElement("canvas");
  sprite.width = 8;
  sprite.height = 160;
  const context = sprite.getContext("2d");
  if (!context) return sprite;
  const gradient = context.createLinearGradient(0, 0, 0, 160);
  if (kind === "ghost") {
    if (second) {
      gradient.addColorStop(0, "rgba(232, 196, 126,0)");
      gradient.addColorStop(0.5, "rgba(243, 210, 142,.8)");
      gradient.addColorStop(1, "rgba(178, 122, 50,0)");
    } else {
      gradient.addColorStop(0, "rgba(247, 243, 234,0)");
      gradient.addColorStop(0.35, "rgba(247, 243, 234,.95)");
      gradient.addColorStop(1, "rgba(210, 166, 94,0)");
    }
  } else if (second) {
    gradient.addColorStop(0, "rgba(178, 122, 50,0)");
    gradient.addColorStop(0.5, "rgba(232, 196, 126,.9)");
    gradient.addColorStop(1, "rgba(178, 122, 50,0)");
  } else {
    gradient.addColorStop(0, "rgba(232, 196, 126,0)");
    gradient.addColorStop(0.4, "rgba(243, 210, 142,1)");
    gradient.addColorStop(1, "rgba(178, 122, 50,0)");
  }
  context.fillStyle = gradient;
  context.fillRect(0, 0, 8, 160);
  return sprite;
};

const isNearViewport = (canvas: HTMLCanvasElement) => {
  const rect = canvas.getBoundingClientRect();
  return (
    rect.bottom >= -50 &&
    rect.top <= window.innerHeight + 50 &&
    rect.right >= -50 &&
    rect.left <= window.innerWidth + 50
  );
};

export function FallCanvas({
  kind = "ghost",
  speed = 1,
  body = false,
  className = "",
  style,
}: FallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const sprites = [makeFallSprite(kind, false), makeFallSprite(kind, true)];
    let width = 0;
    let height = 0;
    let streaks: Streak[] = [];
    let frame = 0;

    const setup = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count =
        kind === "ghost"
          ? Math.max(4, Math.round(width / 2.2) * 2)
          : Math.max(6, Math.round(width / 3) * 3);
      streaks = Array.from({ length: Math.min(count, 220) }, () => {
        const length = kind === "ghost" ? 60 + Math.random() * 220 : 30 + Math.random() * 70;
        return {
          x: kind === "ghost" ? Math.random() * width : width * (0.25 + Math.random() * 0.5),
          phase: Math.random() * (height + length),
          width: kind === "ghost" ? 0.8 + Math.random() * 3.2 : 1 + Math.random() * 2.2,
          length,
          velocity:
            kind === "ghost" ? 420 + Math.random() * 340 : 195 + Math.random() * 155,
          opacity: 0.18 + Math.random() * 0.55,
          sprite: Math.random() < 0.45 ? 0 : 1,
        };
      });
    };

    const drawWaterBody = () => {
      if (!body) return;
      const gradient = context.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, "rgba(178, 122, 50,0)");
      gradient.addColorStop(0.18, "rgba(210, 166, 94,.7)");
      gradient.addColorStop(0.5, "rgba(243, 210, 142,.96)");
      gradient.addColorStop(0.82, "rgba(210, 166, 94,.7)");
      gradient.addColorStop(1, "rgba(178, 122, 50,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      drawWaterBody();
      streaks.forEach((streak) => {
        const lengthSpan = height + streak.length;
        const y =
          ((time * streak.velocity * speed + streak.phase) % lengthSpan) -
          streak.length;
        const edge = kind === "ghost" ? 1 - Math.pow(Math.abs(streak.x / width - 0.5) * 2, 2) * 0.6 : 1;
        context.globalAlpha = streak.opacity * edge;
        const sprite = sprites[streak.sprite];
        context.drawImage(sprite, streak.x, y, streak.width, streak.length);
        context.drawImage(sprite, streak.x, y - lengthSpan, streak.width, streak.length);
      });
      context.globalAlpha = 1;
    };

    setup();
    const observer = new ResizeObserver(() => {
      setup();
      if (reduceMotion) draw(0);
    });
    observer.observe(canvas);
    const stillFrame = () => {
      setup();
      draw(0);
    };

    if (reduceMotion) {
      stillFrame();
      return () => observer.disconnect();
    }

    const animate = (now: number) => {
      if (isNearViewport(canvas)) draw(now / 1000);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [body, kind, reduceMotion, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`hm-fall ${className}`}
      style={style}
    />
  );
}

type ParticleCanvasProps = {
  kind: ParticleKind;
  count: number;
  box?: Box;
  className?: string;
};

type Particle = {
  u: number;
  v: number;
  r: number;
  phase: number;
  speed: number;
};

const mod = (value: number, divisor: number) => ((value % divisor) + divisor) % divisor;

export function ParticleCanvas({ kind, count, box, className = "" }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const region = box ?? { x: 0, y: 0, w: 100, h: 100 };
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;

    const setup = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: count }, () => ({
        u: Math.random(),
        v: Math.random(),
        r: Math.random(),
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
      }));
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      const bx = (region.x / 100) * width;
      const by = (region.y / 100) * height;
      const bw = (region.w / 100) * width;
      const bh = (region.h / 100) * height;

      particles.forEach((particle) => {
        let x = bx + particle.u * bw;
        let y = by + particle.v * bh;
        let radius = 1 + particle.r * 2;
        let alpha = 0.5;
        let color = "243,210,142";

        if (kind === "wisp") {
          const v = 0.35 + mod(particle.v - time * 0.02 * particle.speed - 0.35, 0.65);
          x = bx + (particle.u + Math.sin(time + particle.phase) * 0.012) * bw;
          y = by + v * bh;
          radius = 0.8 + particle.r * 1.8;
          alpha = Math.min(1, (1 - v) / 0.25) * (0.35 + Math.abs(Math.sin(2 * time + particle.phase)) * 0.65);
        } else if (kind === "mote") {
          const v = mod(particle.v - time * 0.008 * particle.speed, 1);
          x = bx + (particle.u + Math.sin(time * 0.7 + particle.phase) * 0.02) * bw;
          y = by + v * bh;
          radius = 0.6 + particle.r * 1.4;
          alpha = 0.25 + particle.r * 0.5;
          color = "232,196,126";
        } else if (kind === "spray") {
          const life = mod(time * particle.speed * 0.8 + particle.phase, 1);
          x = bx + particle.u * bw + (particle.r - 0.5) * 0.6 * bw * life;
          y = by + particle.v * bh + life * life * 0.9 * bh;
          radius = 0.7 + particle.r * 1.6;
          alpha = 1 - life;
          color = "247,243,234";
        } else if (kind === "bubble") {
          const life = mod(time * particle.speed * 0.16 + particle.phase, 1);
          x = bx + (particle.u + Math.sin(1.4 * time + particle.phase) * 0.03) * bw;
          y = by + (1 - life) * bh;
          radius = Math.max(1, (2 + particle.r * 7) * (width / 1440));
          alpha = Math.sin(life * Math.PI) * 0.9;
          const gradient = context.createRadialGradient(
            x - radius * 0.3,
            y - radius * 0.3,
            0,
            x,
            y,
            radius,
          );
          gradient.addColorStop(0, `rgba(243, 210, 142,${alpha})`);
          gradient.addColorStop(0.45, `rgba(210, 166, 94,${alpha * 0.55})`);
          gradient.addColorStop(1, "rgba(210, 166, 94,0)");
          context.fillStyle = gradient;
          context.beginPath();
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = `rgba(247, 243, 234,${alpha * 0.65})`;
          context.beginPath();
          context.arc(x - radius * 0.3, y - radius * 0.3, Math.max(0.5, radius * 0.16), 0, Math.PI * 2);
          context.fill();
          return;
        } else {
          const spread = 0.3 + particle.v * 0.7;
          x = bx + (particle.u + Math.sin(time + particle.phase) * 0.015 * spread) * bw;
          y = by + particle.v * bh;
          alpha = Math.max(0, Math.sin(time * (1.2 + particle.r * 2) + particle.phase)) * 0.8;
          const length = (12 + particle.r * 20) * (0.5 + spread);
          context.fillStyle = `rgba(247, 243, 234,${alpha})`;
          context.fillRect(x - length / 2, y, length, 1.2);
          return;
        }

        context.fillStyle = `rgba(${color},${Math.max(0, alpha)})`;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
    };

    setup();
    const observer = new ResizeObserver(() => {
      setup();
      if (reduceMotion) draw(0);
    });
    observer.observe(canvas);
    if (reduceMotion) {
      draw(0);
      return () => observer.disconnect();
    }

    const animate = (now: number) => {
      if (isNearViewport(canvas)) draw(now / 1000);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [box, count, kind, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`hm-particles ${className}`}
    />
  );
}
