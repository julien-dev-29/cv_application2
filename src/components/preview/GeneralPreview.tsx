import { Mail, Phone, MapPin } from "lucide-react";
import { Colors } from "../../colors";
import type { GeneralInformation } from "../../types";

type GeneralPreviewProps = {
  data: GeneralInformation;
};

export const GeneralPreview = ({ data }: GeneralPreviewProps) => {
  return (
    <div style={{ textAlign: "center", marginBottom: "32px" }}>
      <h1 style={{ color: Colors.textPrimary, marginBottom: "16px" }}>
        {data.name || "Your Name"}
      </h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        {data.email && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: Colors.textSecondary }}>
            <Mail size={16} color={Colors.accentCyan} />
            {data.email}
          </div>
        )}
        {data.phoneNumber && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: Colors.textSecondary }}>
            <Phone size={16} color={Colors.accentCyan} />
            {data.phoneNumber}
          </div>
        )}
        {data.location && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: Colors.textSecondary }}>
            <MapPin size={16} color={Colors.accentCyan} />
            {data.location}
          </div>
        )}
      </div>
    </div>
  );
};
