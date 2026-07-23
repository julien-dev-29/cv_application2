import { useState } from "react";
import { Colors } from "../../colors";

type InputProps = {
  label: string;
  name: string;
  value: string;
  type?: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export const Input = ({
  label,
  name,
  value,
  type = "text",
  placeholder,
  onChange,
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        htmlFor={name}
        style={{
          fontSize: "0.875rem",
          fontWeight: 500,
          color: Colors.textMuted,
        }}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        style={{
          padding: "12px",
          backgroundColor: Colors.bgCard,
          border: `1px solid ${isFocused ? Colors.accentCyan : Colors.borderDefault}`,
          borderRadius: "8px",
          color: Colors.textPrimary,
          fontSize: "1rem",
          outline: "none",
          boxShadow: isFocused ? Colors.glowCyan : "none",
          transition: "all 0.2s ease",
        }}
      />
    </div>
  );
};
