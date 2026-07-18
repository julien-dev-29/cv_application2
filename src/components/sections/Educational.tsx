import { motion } from "motion/react";
import { Heading } from "../atoms/Heading";

export const Educational = ({}) => {
  return (
    <motion.section
      initial={{
        scale: 0,
      }}
      animate={{
        scale: 1,
      }}
      transition={{
        duration: 0.3,
      }}
      style={{
        width: "50%",
        margin: "25px auto",
        padding: "25px",
        border: "1px solid #3A3A3A",
        borderRadius: "5px",
      }}
    >
      <Heading level={1} title="Pratical" />
    </motion.section>
  );
};
