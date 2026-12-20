import {
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

const ScrollProgress = () => {

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  return (

    <motion.div

      aria-hidden="true"

      style={{
        scaleX,
        transformOrigin: "left",
      }}

      className="fixed top-0 left-0 right-0
      h-1 z-[100]
      bg-gradient-to-r
      from-cyan-400
      via-blue-500
      to-purple-500
      pointer-events-none"
    />

  );

};

export default ScrollProgress;