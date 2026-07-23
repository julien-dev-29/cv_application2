import type React from "react";
import type { PracticalInformation } from "../../types";
import type { SetStateAction } from "react";
import { PracticalForm } from "../forms/PraticalForm";
import { motion } from "motion/react";
import { Colors } from "../../colors";

export const Practical = ({
  practicalInformation,
  setPracticalInformation,
}: {
  practicalInformation: PracticalInformation;
  setPracticalInformation: React.Dispatch<SetStateAction<PracticalInformation>>;
}) => {
  return (
    <motion.section
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.2 }}
      style={{
        padding: "25px",
        border: `1px solid ${Colors.greyBorder}`,
        borderRadius: "5px",
      }}
    >
      <PracticalForm
        data={[practicalInformation]}
        onChange={(newData) => setPracticalInformation(newData[0])}
      />
    </motion.section>
  );
};
