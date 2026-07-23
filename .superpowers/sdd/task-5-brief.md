# Task 5: Create Preview Components

**Files:**
- Create: `src/components/preview/GeneralPreview.tsx`
- Create: `src/components/preview/PracticalPreview.tsx`
- Create: `src/components/preview/EducationalPreview.tsx`

**Interfaces:**
- Consumes: GeneralInformation, PracticalInformation, EducationalInformation from `src/types.ts`
- Produces: Preview components for each section

- [ ] **Step 1: Create GeneralPreview component**

```typescript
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
```

- [ ] **Step 2: Create PracticalPreview component**

```typescript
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
```

- [ ] **Step 3: Create EducationalPreview component**

```typescript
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
```

- [ ] **Step 4: Run build to verify**

Run: `npm run build`
Expected: Build succeeds

- [ ] **Step 5: Commit**

```bash
git add src/components/preview/
git commit -m "feat: add preview components for all sections"
```
