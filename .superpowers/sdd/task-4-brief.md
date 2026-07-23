# Task 4: Create Form Components

**Files:**
- Create: `src/components/forms/GeneralForm.tsx`
- Create: `src/components/forms/PracticalForm.tsx`
- Create: `src/components/forms/EducationalForm.tsx`

**Interfaces:**
- Consumes: Input from `src/components/ui/Input.tsx`, GeneralInformation, PracticalInformation, EducationalInformation from `src/types.ts`
- Produces: Form components for each section

- [ ] **Step 1: Create GeneralForm component**

```typescript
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
```

- [ ] **Step 2: Create PracticalForm component**

```typescript
import { Input } from "../ui/Input";
import type { PracticalInformation } from "../../types";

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
```

- [ ] **Step 3: Create EducationalForm component**

```typescript
import { Input } from "../ui/Input";
import type { EducationalInformation } from "../../types";
import { Colors } from "../../colors";

type EducationalFormProps = {
  data: EducationalInformation[];
  onChange: (data: EducationalInformation[]) => void;
};

export const EducationalForm = ({ data, onChange }: EducationalFormProps) => {
  const handleChange = (
    index: number,
    field: keyof EducationalInformation,
    value: string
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
          <h3 style={{ marginBottom: "16px", color: Colors.textSecondary }}>
            Education {index + 1}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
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
```

- [ ] **Step 4: Run build to verify**

Run: `npm run build`
Expected: Build succeeds

- [ ] **Step 5: Commit**

```bash
git add src/components/forms/
git commit -m "feat: add form components for all sections"
```
