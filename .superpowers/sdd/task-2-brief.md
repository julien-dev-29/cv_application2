# Task 2: Create UI Primitives (Input, Button, Card)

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
