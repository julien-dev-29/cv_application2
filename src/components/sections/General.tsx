import { useState } from "react";
import type { SetStateAction } from "react";
import type { GeneralInformation } from "../../types";
import { GeneralForm } from "../forms/GeneralForm";
import { GeneralInfo } from "./GeneralInfo";
import { motion } from "motion/react";

export const General = ({
  generalInformation,
  setGeneralInformation,
}: {
  generalInformation: GeneralInformation;
  setGeneralInformation: React.Dispatch<SetStateAction<GeneralInformation>>;
}) => {
  const [editInfo, setEditInfo] = useState(false);
  return (
    <motion.section
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.2 }}
      style={{
        padding: "25px",
        border: "1px solid #3A3A3A",
        borderRadius: "5px",
      }}
    >
      {editInfo ? (
        <GeneralForm
          data={generalInformation}
          onChange={setGeneralInformation}
        />
      ) : (
        <GeneralInfo
          setEditInfo={setEditInfo}
          generalInformation={generalInformation}
        />
      )}
    </motion.section>
  );
};
