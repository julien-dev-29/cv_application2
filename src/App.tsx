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
