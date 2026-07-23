# CV Application UI/UX Redesign - Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the CV application with a cyberpunk theme, sidebar layout, and dynamic Framer Motion animations.

**Architecture:** Complete UI overhaul with separated concerns: layout components (Sidebar, MainContent), reusable UI components (Input, Button, Card), section-specific forms and previews, and centralized state management in App.tsx.

**Tech Stack:** React 19, TypeScript, Framer Motion (motion), Lucide React, Vite

## Global Constraints

- Theme: Cyberpunk épuré (#0a0a0a background, #00f5ff cyan accent, #ff00ff magenta, #8b5cf6 violet)
- Font: Inter (Google Fonts)
- Layout: Sidebar fixe 250px + zone contenu principal
- Animations: Framer Motion (scale, stagger, spring, transitions)
- State: activeSection, isEditMode, generalInfo, practicalExperiences, educationalEntries
- Persistence: Local Storage automatique

---

## Task 1: Setup Colors and Global Styles

**Files:**
- Modify: `src/colors.ts`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: None (foundational task)
- Produces: Colors object with cyberpunk palette, global CSS with Inter font

- [ ] **Step 1: Update colors.ts with cyberpunk palette**

```typescript
export const Colors = {
  // Backgrounds
  bgPrimary: "#0a0a0a",
  bgSidebar: "#111111",
  bgCard: "#1a1a1a",
  
  // Accents
  accentCyan: "#00f5ff",
  accentMagenta: "#ff00ff",
  accentViolet: "#8b5cf6",
  
  // Text
  textPrimary: "#ffffff",
  textSecondary: "#a0a0a0",
  textMuted: "#606060",
  
  // Borders
  borderDefault: "#2a2a2a",
  borderActive: "#00f5ff",
  
  // Glow
  glowCyan: "0 0 10px rgba(0, 245, 255, 0.3)",
  glowMagenta: "0 0 10px rgba(255, 0, 255, 0.3)",
};
```

- [ ] **Step 2: Update index.css with Inter font and global styles**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

*,
*::before,
*::after {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', Arial, Helvetica, sans-serif;
  background-color: #0a0a0a;
  color: #ffffff;
  line-height: 1.5;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
}

h2 {
  font-size: 1.5rem;
  font-weight: 600;
}

small {
  font-size: 0.875rem;
  color: #a0a0a0;
}
```

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
git add src/colors.ts src/index.css
git commit -m "feat: setup cyberpunk color palette and Inter font"
```

---

## Task 2: Create UI Primitives (Input, Button, Card)

**Files:**
- Create: `src/components/ui/Input.tsx`
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Card.tsx`

**Interfaces:**
- Consumes: Colors from `src/colors.ts`
- Produces: Input, Button, Card components with cyberpunk styling

- [ ] **Step 1: Create Input component**

```typescript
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
```

- [ ] **Step 2: Create Button component**

```typescript
import { motion } from "motion/react";
import { Colors } from "../../colors";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
};

export const Button = ({
  children,
  onClick,
  variant = "primary",
  type = "button",
}: ButtonProps) => {
  const isPrimary = variant === "primary";

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        padding: "12px 24px",
        backgroundColor: isPrimary ? Colors.accentCyan : "transparent",
        color: isPrimary ? Colors.bgPrimary : Colors.accentCyan,
        border: `1px solid ${Colors.accentCyan}`,
        borderRadius: "8px",
        fontSize: "1rem",
        fontWeight: 600,
        cursor: "pointer",
        boxShadow: isPrimary ? Colors.glowCyan : "none",
        transition: "all 0.2s ease",
      }}
    >
      {children}
    </motion.button>
  );
};
```

- [ ] **Step 3: Create Card component**

```typescript
import { motion } from "motion/react";
import { Colors } from "../../colors";

type CardProps = {
  children: React.ReactNode;
  animate?: boolean;
};

export const Card = ({ children, animate = true }: CardProps) => {
  const Component = animate ? motion.div : "div";

  return (
    <Component
      {...(animate && {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: "easeOut" },
      })}
      style={{
        backgroundColor: Colors.bgCard,
        border: `1px solid ${Colors.borderDefault}`,
        borderRadius: "12px",
        padding: "24px",
      }}
    >
      {children}
    </Component>
  );
};
```

- [ ] **Step 4: Run build to verify**

Run: `npm run build`
Expected: Build succeeds

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add UI primitive components (Input, Button, Card)"
```

---

## Task 3: Create Navigation Components (NavItem, Sidebar)

**Files:**
- Create: `src/components/navigation/NavItem.tsx`
- Create: `src/components/layout/Sidebar.tsx`

**Interfaces:**
- Consumes: Colors from `src/colors.ts`, Button from `src/components/ui/Button.tsx`
- Produces: NavItem component, Sidebar component

- [ ] **Step 1: Create NavItem component**

```typescript
import { motion } from "motion/react";
import { Colors } from "../../colors";

type NavItemProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

export const NavItem = ({ label, isActive, onClick }: NavItemProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      style={{
        width: "100%",
        padding: "12px 16px",
        backgroundColor: isActive ? "rgba(0, 245, 255, 0.1)" : "transparent",
        color: isActive ? Colors.accentCyan : Colors.textSecondary,
        border: "none",
        borderLeft: `3px solid ${isActive ? Colors.accentCyan : "transparent"}`,
        borderRadius: "0 8px 8px 0",
        fontSize: "1rem",
        fontWeight: 500,
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.2s ease",
      }}
    >
      {label}
    </motion.button>
  );
};
```

- [ ] **Step 2: Create Sidebar component**

```typescript
import { LayoutDashboard, Eye, Download } from "lucide-react";
import { NavItem } from "../navigation/NavItem";
import { Button } from "../ui/Button";
import { Colors } from "../../colors";

type SidebarProps = {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onPreviewToggle: () => void;
};

const navItems = [
  { id: "general", label: "General" },
  { id: "practical", label: "Practical Experience" },
  { id: "educational", label: "Education" },
];

export const Sidebar = ({
  activeSection,
  onSectionChange,
  onPreviewToggle,
}: SidebarProps) => {
  return (
    <aside
      style={{
        width: "250px",
        height: "100vh",
        backgroundColor: Colors.bgSidebar,
        borderRight: `1px solid ${Colors.borderDefault}`,
        display: "flex",
        flexDirection: "column",
        padding: "24px 16px",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "32px",
          padding: "0 8px",
        }}
      >
        <LayoutDashboard color={Colors.accentCyan} size={24} />
        <span
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: Colors.textPrimary,
          }}
        >
          CV Builder
        </span>
      </div>

      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            label={item.label}
            isActive={activeSection === item.id}
            onClick={() => onSectionChange(item.id)}
          />
        ))}
      </nav>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "auto",
          paddingTop: "24px",
          borderTop: `1px solid ${Colors.borderDefault}`,
        }}
      >
        <Button variant="secondary" onClick={onPreviewToggle}>
          <Eye size={18} style={{ marginRight: "8px" }} />
          Preview CV
        </Button>
        <Button variant="secondary">
          <Download size={18} style={{ marginRight: "8px" }} />
          Export PDF
        </Button>
      </div>
    </aside>
  );
};
```

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
git add src/components/navigation/ src/components/layout/Sidebar.tsx
git commit -m "feat: add navigation components (NavItem, Sidebar)"
```

---

## Task 4: Create Form Components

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

---

## Task 5: Create Preview Components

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

---

## Task 6: Create MainContent and Integrate App

**Files:**
- Create: `src/components/layout/MainContent.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: All components from previous tasks, Types from `src/types.ts`
- Produces: Complete application with integrated state and UI

- [ ] **Step 1: Create MainContent component**

```typescript
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Edit3, Eye } from "lucide-react";
import { Colors } from "../../colors";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { GeneralForm } from "../forms/GeneralForm";
import { PracticalForm } from "../forms/PracticalForm";
import { EducationalForm } from "../forms/EducationalForm";
import { GeneralPreview } from "../preview/GeneralPreview";
import { PracticalPreview } from "../preview/PracticalPreview";
import { EducationalPreview } from "../preview/EducationalPreview";
import type {
  GeneralInformation,
  PracticalInformation,
  EducationalInformation,
} from "../../types";

type MainContentProps = {
  activeSection: string;
  generalInfo: GeneralInformation;
  practicalExperiences: PracticalInformation[];
  educationalEntries: EducationalInformation[];
  onGeneralInfoChange: (data: GeneralInformation) => void;
  onPracticalExperiencesChange: (data: PracticalInformation[]) => void;
  onEducationalEntriesChange: (data: EducationalInformation[]) => void;
};

const sectionTitles: Record<string, string> = {
  general: "General Information",
  practical: "Practical Experience",
  educational: "Education",
};

export const MainContent = ({
  activeSection,
  generalInfo,
  practicalExperiences,
  educationalEntries,
  onGeneralInfoChange,
  onPracticalExperiencesChange,
  onEducationalEntriesChange,
}: MainContentProps) => {
  const [isEditMode, setIsEditMode] = useState(true);

  const renderContent = () => {
    if (!isEditMode) {
      return (
        <motion.div
          key="preview"
          initial={{ opacity: 0, rotateX: -10 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: 10 }}
          transition={{ duration: 0.3 }}
        >
          <GeneralPreview data={generalInfo} />
          <PracticalPreview data={practicalExperiences} />
          <EducationalPreview data={educationalEntries} />
        </motion.div>
      );
    }

    switch (activeSection) {
      case "general":
        return (
          <motion.div
            key="general-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <GeneralForm data={generalInfo} onChange={onGeneralInfoChange} />
          </motion.div>
        );
      case "practical":
        return (
          <motion.div
            key="practical-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <PracticalForm
              data={practicalExperiences}
              onChange={onPracticalExperiencesChange}
            />
          </motion.div>
        );
      case "educational":
        return (
          <motion.div
            key="educational-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <EducationalForm
              data={educationalEntries}
              onChange={onEducationalEntriesChange}
            />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ color: Colors.textPrimary }}>
          {isEditMode ? sectionTitles[activeSection] : "CV Preview"}
        </h2>
        <Button
          variant="secondary"
          onClick={() => setIsEditMode(!isEditMode)}
        >
          {isEditMode ? (
            <>
              <Eye size={18} style={{ marginRight: "8px" }} />
              Preview
            </>
          ) : (
            <>
              <Edit3 size={18} style={{ marginRight: "8px" }} />
              Edit
            </>
          )}
        </Button>
      </div>

      <Card>
        <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
      </Card>
    </div>
  );
};
```

- [ ] **Step 2: Update App.tsx with full integration**

```typescript
import { useState, useEffect } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { MainContent } from "./components/layout/MainContent";
import type {
  GeneralInformation,
  PracticalInformation,
  EducationalInformation,
} from "./types";

const STORAGE_KEY = "cv-builder-data";

type AppData = {
  generalInfo: GeneralInformation;
  practicalExperiences: PracticalInformation[];
  educationalEntries: EducationalInformation[];
};

const defaultData: AppData = {
  generalInfo: {
    name: "",
    email: "",
    phoneNumber: "",
    location: "",
  },
  practicalExperiences: [
    {
      companyName: "",
      positionTitle: "",
      dateFrom: new Date(),
      dateUntil: new Date(),
      responsabilities: "",
    },
  ],
  educationalEntries: [
    {
      schoolName: "",
      title: "",
      date: new Date(),
    },
  ],
};

function App() {
  const [activeSection, setActiveSection] = useState("general");
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        practicalExperiences: parsed.practicalExperiences.map((exp: any) => ({
          ...exp,
          dateFrom: new Date(exp.dateFrom),
          dateUntil: new Date(exp.dateUntil),
        })),
        educationalEntries: parsed.educationalEntries.map((edu: any) => ({
          ...edu,
          date: new Date(edu.date),
        })),
      };
    }
    return defaultData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onPreviewToggle={() => {}}
      />
      <main
        style={{
          flex: 1,
          marginLeft: "250px",
          padding: "32px",
        }}
      >
        <MainContent
          activeSection={activeSection}
          generalInfo={data.generalInfo}
          practicalExperiences={data.practicalExperiences}
          educationalEntries={data.educationalEntries}
          onGeneralInfoChange={(generalInfo) =>
            setData((prev) => ({ ...prev, generalInfo }))
          }
          onPracticalExperiencesChange={(practicalExperiences) =>
            setData((prev) => ({ ...prev, practicalExperiences }))
          }
          onEducationalEntriesChange={(educationalEntries) =>
            setData((prev) => ({ ...prev, educationalEntries }))
          }
        />
      </main>
    </div>
  );
}

export default App;
```

- [ ] **Step 3: Run build to verify**

Run: `npm run build`
Expected: Build succeeds

- [ ] **Step 4: Run dev server to test**

Run: `npm run dev`
Expected: Application loads with cyberpunk theme, sidebar navigation works, forms save to localStorage

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/components/layout/MainContent.tsx
git commit -m "feat: integrate MainContent and App with localStorage persistence"
```

---

## Task 7: Cleanup and Final Polish

**Files:**
- Delete: Old component files (atoms/, molecules/, organisms/, sections/, displays/)
- Modify: `src/App.tsx` (remove old imports if any)

**Interfaces:**
- Consumes: None
- Produces: Clean codebase with only new structure

- [ ] **Step 1: Remove old component directories**

```bash
rm -rf src/components/atoms
rm -rf src/components/molecules
rm -rf src/components/organisms
rm -rf src/components/sections
rm -rf src/components/displays
```

- [ ] **Step 2: Remove unused files**

```bash
rm src/styles.ts
```

- [ ] **Step 3: Verify no broken imports**

Run: `npm run build`
Expected: Build succeeds with no import errors

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: cleanup old components, finalize UI redesign"
```

---

## Summary

| Task | Description | Files Created |
|------|-------------|---------------|
| 1 | Colors and global styles | colors.ts, index.css |
| 2 | UI primitives | Input.tsx, Button.tsx, Card.tsx |
| 3 | Navigation | NavItem.tsx, Sidebar.tsx |
| 4 | Forms | GeneralForm.tsx, PracticalForm.tsx, EducationalForm.tsx |
| 5 | Previews | GeneralPreview.tsx, PracticalPreview.tsx, EducationalPreview.tsx |
| 6 | Integration | MainContent.tsx, App.tsx |
| 7 | Cleanup | Remove old files |

Total: 13 new files, 2 modified files, ~15 deleted files
