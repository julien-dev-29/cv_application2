export type GeneralInformation = {
  name: string;
  email: string;
  location: string;
  phoneNumber: string;
};

export type PracticalInformation = {
  companyName: string;
  positionTitle: string;
  dateFrom: Date;
  dateUntil: Date;
  responsabilities: string;
};

export type EducationalInformation = {
  schoolName: string;
  title: string;
  date: Date;
};

export type Resume = {
  generalInformations: GeneralInformation;
  practicalInformations: PracticalInformation[];
  educationalInformations: EducationalInformation[];
};
