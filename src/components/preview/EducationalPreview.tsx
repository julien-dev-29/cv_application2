import { Colors } from "../../colors";
import type { EducationalInformation } from "../../types";

type EducationalPreviewProps = {
  data: EducationalInformation[];
};

export const EducationalPreview = ({ data }: EducationalPreviewProps) => {
  if (data.length === 0 || !data[0].schoolName) {
    return null;
  }

  return (
    <div>
      <h2
        style={{
          color: Colors.accentCyan,
          fontSize: "1.25rem",
          marginBottom: "16px",
          paddingBottom: "8px",
          borderBottom: `1px solid ${Colors.borderDefault}`,
        }}
      >
        Education
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {data.map((edu, index) => (
          <div key={index}>
            <h3 style={{ color: Colors.textPrimary, marginBottom: "4px" }}>
              {edu.title || "Title / Degree"}
            </h3>
            <p style={{ color: Colors.accentCyan }}>{edu.schoolName || "School Name"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
