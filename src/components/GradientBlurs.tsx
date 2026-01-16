import { motion } from "framer-motion";

export const GradientBlurs = () => {
  return (
    <>
      <motion.div
        className="gradient-blur gradient-blur-primary w-[500px] h-[500px] -top-32 -left-32"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="gradient-blur gradient-blur-secondary w-[400px] h-[400px] top-1/3 -right-20"
        animate={{
          x: [0, -40, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      <motion.div
        className="gradient-blur gradient-blur-primary w-[300px] h-[300px] bottom-20 left-1/4"
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />
    </>
  );
};
