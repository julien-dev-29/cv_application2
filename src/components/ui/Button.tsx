import { motion } from "motion/react";
import { Colors } from "../../colors";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "destructive";
  type?: "button" | "submit" | "reset";
};

export const Button = ({
  children,
  onClick,
  variant = "primary",
  type = "button",
}: ButtonProps) => {
  const isPrimary = variant === "primary";
  const isDestructive = variant === "destructive";
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      style={{
        padding: "12px 24px",
        backgroundColor: isPrimary
          ? Colors.accentCyan
          : isDestructive
            ? Colors.bgDestructive
            : "transparent",
        color: isPrimary
          ? Colors.bgPrimary
          : isDestructive
            ? Colors.textDestructive
            : Colors.accentCyan,
        border: `1px solid ${isDestructive ? Colors.redSolid1 : Colors.accentCyan}`,
        borderRadius: "8px",
        fontSize: "1rem",
        fontWeight: 600,
        cursor: "pointer",
        boxShadow: isPrimary ? Colors.glowCyan : "none",
        transition: "all 0.2s ease",
      }}
    >
      {children}
    </motion.button>
  );
};
