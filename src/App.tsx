import { useState } from "react";
import { Input } from "./components/atoms/Input";
import { Nav } from "./components/organisms/Nav";
import { Educational } from "./components/sections/Educational";

function App() {
  const [value, setValue] = useState("");
  const [currentSection, setCurrentSection] = useState(<Educational />);

  return (
    <div>
      <Nav
        setCurrentSection={setCurrentSection}
        currentSection={currentSection}
      />
      <h1>App</h1>
      <p>{value}</p>
      <Input type="text" value={value} setValue={setValue} />
      {currentSection}
    </div>
  );
}

export default App;
