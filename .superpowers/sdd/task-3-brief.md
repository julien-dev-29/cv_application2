# Task 3: Create Navigation Components (NavItem, Sidebar)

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
