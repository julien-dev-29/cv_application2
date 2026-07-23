import type React from "react";
import type { EducationalInformation } from "../../types";
import type { SetStateAction } from "react";
import { EducationalForm } from "../forms/EducationalForm";
import { motion } from "motion/react";
import { Colors } from "../../colors";

export const Educational = ({
  educationalInformation,
  setEducationalInformation,
}: {
  educationalInformation: EducationalInformation;
  setEducationalInformation: React.Dispatch<
    SetStateAction<EducationalInformation>
  >;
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
      <EducationalForm
        data={[educationalInformation]}
        onChange={(newData) => setEducationalInformation(newData[0])}
      />
    </motion.section>
  );
};
