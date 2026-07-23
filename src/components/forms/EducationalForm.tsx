import { Input } from "../ui/Input";
import type { EducationalInformation } from "../../types";
import { Colors } from "../../colors";
import { Button } from "../ui/Button";
import { TrashIcon } from "lucide-react";

type EducationalFormProps = {
  data: EducationalInformation[];
  onChange: (data: EducationalInformation[]) => void;
};

export const EducationalForm = ({ data, onChange }: EducationalFormProps) => {
  const handleChange = (
    index: number,
    field: keyof EducationalInformation,
    value: string,
  ) => {
    const newData = [...data];
    newData[index] = { ...newData[index], [field]: value };
    onChange(newData);
  };

  const addEducation = () => {
    onChange([
      ...data,
      {
        schoolName: "",
        title: "",
        date: new Date(),
      },
    ]);
  };

  const deleteEducation = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {data.map((edu, index) => (
        <div
          key={index}
          style={{
            padding: "20px",
            backgroundColor: "rgba(0, 245, 255, 0.05)",
            borderRadius: "8px",
            border: `1px solid ${Colors.borderDefault}`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <h3 style={{ marginBottom: "16px", color: Colors.textSecondary }}>
              Education {index + 1}
            </h3>
            <Button
              type="button"
              variant="destructive"
              onClick={() => deleteEducation(index)}
            >
              <TrashIcon />
            </Button>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <Input
              label="School Name"
              name={`schoolName-${index}`}
              value={edu.schoolName}
              placeholder="MIT"
              onChange={(v) => handleChange(index, "schoolName", v)}
            />
            <Input
              label="Title / Degree"
              name={`title-${index}`}
              value={edu.title}
              placeholder="Computer Science"
              onChange={(v) => handleChange(index, "title", v)}
            />
          </div>
        </div>
      ))}
      <button
        onClick={addEducation}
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
        + Add Education
      </button>
    </div>
  );
};
