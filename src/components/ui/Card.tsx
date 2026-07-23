import { motion } from "motion/react";
import { Colors } from "../../colors";

type CardProps = {
  children: React.ReactNode;
  animate?: boolean;
};

export const Card = ({ children, animate = true }: CardProps) => {
  const Component = animate ? motion.div : "div";

  return (
    <Component
      {...(animate && {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: "easeOut" },
      })}
      style={{
        backgroundColor: Colors.bgCard,
        border: `1px solid ${Colors.borderDefault}`,
        borderRadius: "12px",
        padding: "24px",
      }}
    >
      {children}
    </Component>
  );
};
