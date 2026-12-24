import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import {
  BAT_CROPS,
  GHOST_CROPS,
  HOLLOWMERE_ASSETS,
  SPRITE_SHEET_SIZE,
  type GhostCrop,
} from "../../data/hollowmere";

type SpriteProps = {
  crop: GhostCrop;
  x: number;
  y: number;
  width: number;
  kind?: "ghost" | "bat";
  duration?: number;
  offset?: number;
  amplitude?: number;
  className?: string;
};

const cropStyle = (crop: GhostCrop): CSSProperties => ({
  backgroundImage: `url('${HOLLOWMERE_ASSETS.sprites}')`,
  backgroundSize: `${(SPRITE_SHEET_SIZE.width / crop.w) * 100}% ${(SPRITE_SHEET_SIZE.height / crop.h) * 100}%`,
  backgroundPosition: `${(crop.x / (SPRITE_SHEET_SIZE.width - crop.w)) * 100}% ${(crop.y / (SPRITE_SHEET_SIZE.height - crop.h)) * 100}%`,
  backgroundRepeat: "no-repeat",
  aspectRatio: `${crop.w} / ${crop.h}`,
});

const mod = (value: number, divisor: number) => ((value % divisor) + divisor) % divisor;

export function Sprite({
  crop,
  x,
  y,
  width,
  kind = "ghost",
  duration = 12,
  offset = 0,
  amplitude = 2,
  className = "",
}: SpriteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    const art = element?.closest(".hm-art") as HTMLElement | null;
    if (!element || !art) return;

    if (reduceMotion) {
      element.style.transform = "translate(-50%, -50%)";
      return;
    }

    let frame = 0;
    let previous = performance.now();
    let pushX = 0;
    let pushY = 0;
    let cursorX = -10000;
    let cursorY = -10000;
    const phase = offset * Math.PI * 2 + x * 0.17 + y * 0.11;

    const onPointerMove = (event: PointerEvent) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
    };
    const onPointerLeave = () => {
      cursorX = -10000;
      cursorY = -10000;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    const animate = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      const time = now / 1000;
      const rect = art.getBoundingClientRect();

      if (kind === "bat") {
        const progress = mod(time / duration + offset, 1);
        const batX = -8 + progress * 116;
        const batY = y + Math.sin(progress * 9 + offset * 6) * amplitude;
        element.style.left = `${batX}%`;
        element.style.top = `${batY}%`;
        element.style.transform = "translate(-50%, -50%)";
        const down = Math.floor(time * 10) % 2 === 1;
        const frameCrop = down ? BAT_CROPS.down : BAT_CROPS.up;
        const nextStyle = cropStyle(frameCrop);
        element.style.backgroundSize = nextStyle.backgroundSize as string;
        element.style.backgroundPosition = nextStyle.backgroundPosition as string;
      } else {
        const anchorX = rect.left + (rect.width * x) / 100;
        const anchorY = rect.top + (rect.height * y) / 100;
        const dx = anchorX - cursorX;
        const dy = anchorY - cursorY;
        const distance = Math.hypot(dx, dy);
        const targetForce = distance < 260 && distance > 0 ? Math.pow(1 - distance / 260, 1.5) * 90 : 0;
        const targetX = distance > 0 ? (dx / distance) * targetForce : 0;
        const targetY = distance > 0 ? (dy / distance) * targetForce : 0;
        const easing = 1 - Math.exp(-3 * delta);
        pushX += (targetX - pushX) * easing;
        pushY += (targetY - pushY) * easing;
        const driftX = Math.sin(0.35 * time + phase) * 0.012 * rect.width;
        const driftY = Math.sin(0.9 * time + phase) * 0.014 * rect.height;
        const rotation = Math.sin(0.7 * time + phase) * 6 + pushX * 0.05;
        element.style.transform = `translate(-50%, -50%) translate(${driftX + pushX}px, ${driftY + pushY}px) rotate(${rotation}deg)`;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [amplitude, crop, duration, kind, offset, reduceMotion, x, y]);

  const isBat = kind === "bat";
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-sprite={isBat ? "bat" : "ghost"}
      className={`hm-sprite ${isBat ? "hm-bat" : "hm-ghost"} ${className}`}
      style={{
        ...cropStyle(crop),
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}%`,
      }}
    />
  );
}

export function Ghost({
  name,
  x,
  y,
  width,
  offset = 0,
}: {
  name: keyof typeof GHOST_CROPS;
  x: number;
  y: number;
  width: number;
  offset?: number;
}) {
  return <Sprite crop={GHOST_CROPS[name]} x={x} y={y} width={width} offset={offset} />;
}

export function Bat({
  x,
  y,
  width,
  duration,
  offset,
  amplitude,
}: {
  x: number;
  y: number;
  width: number;
  duration: number;
  offset: number;
  amplitude: number;
}) {
  return (
    <Sprite
      crop={BAT_CROPS.up}
      kind="bat"
      x={x}
      y={y}
      width={width}
      duration={duration}
      offset={offset}
      amplitude={amplitude}
    />
  );
}
