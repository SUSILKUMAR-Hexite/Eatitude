'use client';
import { motion } from "framer-motion";

const cardVariants = {
  onScreen: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  offScreen: {
    opacity: 0,
    y: '20%',
  },
};

export const WhileInViewCard = ({
  className,
  children,
  variants = cardVariants,
}: {
  className?: string;
  children: React.ReactNode;
  variants?: any;
}) => {
  return (
    <motion.div
      variants={variants}
      initial="offScreen"
      whileInView="onScreen"
      viewport={{ once: false }}
      className={`card ${className}`}
    >
      {children}
    </motion.div>
  );
};
