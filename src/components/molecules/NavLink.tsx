import { motion } from "motion/react";
import React, { useState, type ReactElement, type SetStateAction } from "react";
import { Pratical } from "../sections/Pratical";
import { Educational } from "../sections/Educational";
import { General } from "../sections/General";

export const NavLink = ({
  name,
  setCurrentSection,
}: {
  name: string;
  setCurrentSection: React.Dispatch<SetStateAction<ReactElement>>;
}) => {
  const [hover, setHover] = useState(false);
  const handleClick = () => {
    switch (name) {
      case "pratical":
        setCurrentSection(<Pratical />);
        break;
      case "educational":
        setCurrentSection(<Educational />);
        break;
      case "general":
        setCurrentSection(<General />);
        break;
      default:
        break;
    }
  };
  return (
    <li>
      <motion.button
        onClick={() => handleClick()}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        whileTap={{
          scale: 0.95,
        }}
        style={{
          width: "100%",
          padding: "5px 10px",
          backgroundColor: hover ? "#606060" : "#6E6E6E",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
        type="button"
      >
        {name}
      </motion.button>
    </li>
  );
};
