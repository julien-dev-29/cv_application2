import { Input } from "../ui/Input";
import type { GeneralInformation } from "../../types";

type GeneralFormProps = {
  data: GeneralInformation;
  onChange: (data: GeneralInformation) => void;
};

export const GeneralForm = ({ data, onChange }: GeneralFormProps) => {
  const handleChange = (field: keyof GeneralInformation, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <Input
        label="Full Name"
        name="name"
        value={data.name}
        placeholder="John Doe"
        onChange={(v) => handleChange("name", v)}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        value={data.email}
        placeholder="john@example.com"
        onChange={(v) => handleChange("email", v)}
      />
      <Input
        label="Phone"
        name="phoneNumber"
        type="tel"
        value={data.phoneNumber}
        placeholder="+1 234 567 890"
        onChange={(v) => handleChange("phoneNumber", v)}
      />
      <Input
        label="Location"
        name="location"
        value={data.location}
        placeholder="New York, USA"
        onChange={(v) => handleChange("location", v)}
      />
    </div>
  );
};
