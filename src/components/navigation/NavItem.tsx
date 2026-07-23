import { motion } from "motion/react";
import { Colors } from "../../colors";

type NavItemProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

export const NavItem = ({ label, isActive, onClick }: NavItemProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      style={{
        width: "100%",
        padding: "12px 16px",
        backgroundColor: isActive ? "rgba(0, 245, 255, 0.1)" : "transparent",
        color: isActive ? Colors.accentCyan : Colors.textSecondary,
        border: "none",
        borderLeft: `3px solid ${isActive ? Colors.accentCyan : "transparent"}`,
        borderRadius: "0 8px 8px 0",
        fontSize: "1rem",
        fontWeight: 500,
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.2s ease",
      }}
    >
      {label}
    </motion.button>
  );
};
