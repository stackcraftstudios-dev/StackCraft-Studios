import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface AnimatedLetterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

export function AnimatedLetter({ char, progress, range }: AnimatedLetterProps) {
  const reduceMotion = useReducedMotion();
  const opacity = useTransform(progress, range, [0.75, 1]);

  return (
    <motion.span
      style={reduceMotion ? undefined : { opacity }}
      className="inline-block"
    >
      {char}
    </motion.span>
  );
}

export default AnimatedLetter;
