import { Colors } from "../../colors";
import type { PracticalInformation } from "../../types";

type PracticalPreviewProps = {
  data: PracticalInformation[];
};

export const PracticalPreview = ({ data }: PracticalPreviewProps) => {
  if (data.length === 0 || !data[0].companyName) {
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
        Practical Experience
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {data.map((exp, index) => (
          <div key={index}>
            <h3 style={{ color: Colors.textPrimary, marginBottom: "4px" }}>
              {exp.positionTitle || "Position Title"}
            </h3>
            <p style={{ color: Colors.accentCyan, marginBottom: "8px" }}>
              {exp.companyName || "Company Name"}
            </p>
            {exp.responsabilities && (
              <p style={{ color: Colors.textSecondary }}>{exp.responsabilities}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
