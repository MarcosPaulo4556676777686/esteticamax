import { motion } from "framer-motion";

const defaultVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function Reveal({ children, className, delay = 0, as: Component = motion.div }) {
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={defaultVariants}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}
