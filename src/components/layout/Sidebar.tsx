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
