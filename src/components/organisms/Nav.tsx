import type React from "react";
import { NavLink } from "../molecules/NavLink";
import type { ReactElement, SetStateAction } from "react";

type NavLink = {
  name: string;
};

const navLinks: NavLink[] = [
  {
    name: "educational",
  },
  {
    name: "pratical",
  },
  {
    name: "general",
  },
];

export const Nav = ({
  setCurrentSection,
}: {
  currentSection: ReactElement;
  setCurrentSection: React.Dispatch<SetStateAction<React.ReactElement>>;
}) => {
  return (
    <nav
      style={{
        margin: "12px auto",
        padding: "25px",
        width: "33%",
        backgroundColor: "#222222",
        borderRadius: "5px",
        border: "1px solid #3A3A3A",
      }}
    >
      <ul
        style={{
          display: "flex",
          listStyleType: "none",
          justifyContent: "space-evenly",
        }}
      >
        {navLinks.map((n, index) => (
          <NavLink
            setCurrentSection={setCurrentSection}
            name={n.name}
            key={index}
          />
        ))}
      </ul>
    </nav>
  );
};
