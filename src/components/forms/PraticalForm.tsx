import { Input } from "../ui/Input";
import type { PracticalInformation } from "../../types";
import { Colors } from "../../colors";

type PracticalFormProps = {
  data: PracticalInformation[];
  onChange: (data: PracticalInformation[]) => void;
};

export const PracticalForm = ({ data, onChange }: PracticalFormProps) => {
  const handleChange = (
    index: number,
    field: keyof PracticalInformation,
    value: string
  ) => {
    const newData = [...data];
    newData[index] = { ...newData[index], [field]: value };
    onChange(newData);
  };

  const addExperience = () => {
    onChange([
      ...data,
      {
        companyName: "",
        positionTitle: "",
        dateFrom: new Date(),
        dateUntil: new Date(),
        responsabilities: "",
      },
    ]);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {data.map((exp, index) => (
        <div
          key={index}
          style={{
            padding: "20px",
            backgroundColor: "rgba(0, 245, 255, 0.05)",
            borderRadius: "8px",
            border: `1px solid ${Colors.borderDefault}`,
          }}
        >
          <h3 style={{ marginBottom: "16px", color: Colors.textSecondary }}>
            Experience {index + 1}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Input
              label="Company Name"
              name={`companyName-${index}`}
              value={exp.companyName}
              placeholder="Acme Inc."
              onChange={(v) => handleChange(index, "companyName", v)}
            />
            <Input
              label="Position Title"
              name={`positionTitle-${index}`}
              value={exp.positionTitle}
              placeholder="Software Engineer"
              onChange={(v) => handleChange(index, "positionTitle", v)}
            />
            <Input
              label="Responsibilities"
              name={`responsabilities-${index}`}
              value={exp.responsabilities}
              placeholder="Built amazing things..."
              onChange={(v) => handleChange(index, "responsabilities", v)}
            />
          </div>
        </div>
      ))}
      <button
        onClick={addExperience}
        style={{
          padding: "12px",
          backgroundColor: "transparent",
          border: `1px dashed ${Colors.accentCyan}`,
          borderRadius: "8px",
          color: Colors.accentCyan,
          cursor: "pointer",
          fontSize: "1rem",
        }}
      >
        + Add Experience
      </button>
    </div>
  );
};
