import { useScroll, useSpring } from 'framer-motion';

export const useScrollAnimation = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return { scaleX };
};

export const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export const cardHover = {
  y: -6,
  boxShadow: "0 0 30px rgba(0, 255, 209, 0.15)",
  borderColor: "rgba(0, 255, 209, 0.4)",
  transition: { duration: 0.25 },
};
