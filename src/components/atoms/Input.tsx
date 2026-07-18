import type { SetStateAction } from "react";
import type React from "react";

export const Input = ({
  type,
  value,
  setValue,
}: {
  type: string;
  value: string;
  setValue: React.Dispatch<SetStateAction<string>>;
}) => {
  return (
    <>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
      />
    </>
  );
};
