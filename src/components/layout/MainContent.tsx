import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Edit3, Eye } from "lucide-react";
import { Colors } from "../../colors";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { GeneralForm } from "../forms/GeneralForm";
import { PracticalForm } from "../forms/PraticalForm";
import { EducationalForm } from "../forms/EducationalForm";
import { GeneralPreview } from "../preview/GeneralPreview";
import { PracticalPreview } from "../preview/PracticalPreview";
import { EducationalPreview } from "../preview/EducationalPreview";
import type {
  GeneralInformation,
  PracticalInformation,
  EducationalInformation,
} from "../../types";

type MainContentProps = {
  activeSection: string;
  generalInfo: GeneralInformation;
  practicalExperiences: PracticalInformation[];
  educationalEntries: EducationalInformation[];
  onGeneralInfoChange: (data: GeneralInformation) => void;
  onPracticalExperiencesChange: (data: PracticalInformation[]) => void;
  onEducationalEntriesChange: (data: EducationalInformation[]) => void;
};

const sectionTitles: Record<string, string> = {
  general: "General Information",
  practical: "Practical Experience",
  educational: "Education",
};

export const MainContent = ({
  activeSection,
  generalInfo,
  practicalExperiences,
  educationalEntries,
  onGeneralInfoChange,
  onPracticalExperiencesChange,
  onEducationalEntriesChange,
}: MainContentProps) => {
  const [isEditMode, setIsEditMode] = useState(true);

  const renderContent = () => {
    if (!isEditMode) {
      return (
        <motion.div
          key="preview"
          initial={{ opacity: 0, rotateX: -10 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: 10 }}
          transition={{ duration: 0.3 }}
        >
          <GeneralPreview data={generalInfo} />
          <PracticalPreview data={practicalExperiences} />
          <EducationalPreview data={educationalEntries} />
        </motion.div>
      );
    }

    switch (activeSection) {
      case "general":
        return (
          <motion.div
            key="general-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <GeneralForm data={generalInfo} onChange={onGeneralInfoChange} />
          </motion.div>
        );
      case "practical":
        return (
          <motion.div
            key="practical-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <PracticalForm
              data={practicalExperiences}
              onChange={onPracticalExperiencesChange}
            />
          </motion.div>
        );
      case "educational":
        return (
          <motion.div
            key="educational-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <EducationalForm
              data={educationalEntries}
              onChange={onEducationalEntriesChange}
            />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ color: Colors.textPrimary }}>
          {isEditMode ? sectionTitles[activeSection] : "CV Preview"}
        </h2>
        <Button
          variant="secondary"
          onClick={() => setIsEditMode(!isEditMode)}
        >
          {isEditMode ? (
            <>
              <Eye size={18} style={{ marginRight: "8px" }} />
              Preview
            </>
          ) : (
            <>
              <Edit3 size={18} style={{ marginRight: "8px" }} />
              Edit
            </>
          )}
        </Button>
      </div>

      <Card>
        <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
      </Card>
    </div>
  );
};
