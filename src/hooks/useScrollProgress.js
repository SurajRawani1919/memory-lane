import { useScroll, useSpring } from 'framer-motion';

/**
 * How far down the page the reader has scrolled, from 0 to 1.
 * Returns a motion value, so it can drive a style (e.g. scaleX)
 * without re-rendering the component on every scroll frame.
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  return useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
}
