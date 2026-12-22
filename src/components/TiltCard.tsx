import {
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, {
    stiffness: 180,
    damping: 24,
    mass: 0.4,
  });
  const springRotateY = useSpring(rotateY, {
    stiffness: 180,
    damping: 24,
    mass: 0.4,
  });

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const horizontal = (event.clientX - rect.left) / rect.width - 0.5;
    const vertical = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(horizontal * 12);
    rotateX.set(vertical * -12);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { rotateX: 10, rotateY: -10, y: 20 }}
      whileInView={{ rotateX: 0, rotateY: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1000, transformStyle: "preserve-3d" }}
      className={className}
    >
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        onBlur={resetTilt}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformPerspective: 900,
                transformStyle: "preserve-3d",
              }
        }
        className="h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default TiltCard;
