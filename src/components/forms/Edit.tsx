import type { SetStateAction } from "react";
import type React from "react";
import type {
  GeneralInformation,
  PracticalInformation,
  EducationalInformation,
} from "../../types";
import { General } from "../sections/General";
import { Button } from "../atoms/Button";
import { Practical } from "../sections/Pratical";
import { Educational } from "../sections/Educational";

export const Edit = ({
  generalInformations,
  setGeneralInformations,
  practicalInformations,
  setPracticalInformations,
  educationalInformations,
  setEducationalInformations,
}: {
  generalInformations: GeneralInformation;
  setGeneralInformations: React.Dispatch<SetStateAction<GeneralInformation>>;
  practicalInformations: PracticalInformation[];
  setPracticalInformations: React.Dispatch<
    SetStateAction<PracticalInformation[]>
  >;
  educationalInformations: EducationalInformation[];
  setEducationalInformations: React.Dispatch<
    SetStateAction<EducationalInformation[]>
  >;
}) => {
  function addPracticalContent() {
    setPracticalInformations((prev) => [
      ...prev,
      {
        companyName: "",
        positionTitle: "",
        dateFrom: new Date(),
        dateUntil: new Date(),
        responsabilities: "",
      },
    ]);
  }

  function addEducationalContent() {
    setEducationalInformations((prev) => [
      ...prev,
      {
        schoolName: "",
        title: "",
        date: new Date(),
      },
    ]);
  }

  return (
    <div
      style={{
        flex: 1,
        padding: "8px",
      }}
    >
      <General
        generalInformation={generalInformations}
        setGeneralInformation={setGeneralInformations}
      />
      {practicalInformations.map((practicalInfo, index) => (
        <Practical
          key={index}
          practicalInformation={practicalInfo}
          setPracticalInformation={(updater) => {
            setPracticalInformations((prev) =>
              prev.map((item, i) =>
                i === index
                  ? typeof updater === "function"
                    ? updater(item)
                    : updater
                  : item,
              ),
            );
          }}
        />
      ))}
      <Button
        content="Add Practical Experience"
        type="button"
        handleClick={addPracticalContent}
      />
      {educationalInformations.map((educationalInfo, index) => (
        <Educational
          key={index}
          educationalInformation={educationalInfo}
          setEducationalInformation={(updater) => {
            setEducationalInformations((prev) =>
              prev.map((item, i) =>
                i === index
                  ? typeof updater === "function"
                    ? updater(item)
                    : updater
                  : item,
              ),
            );
          }}
        />
      ))}
      <Button
        content="Add Educational Experience"
        type="button"
        handleClick={addEducationalContent}
      />
    </div>
  );
};
