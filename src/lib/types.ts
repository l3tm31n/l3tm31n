export interface BackgroundCheckResult {
  id: string;
  status: "pending" | "completed" | "failed";
  creditScore?: number;
  criminalRecords?: CriminalRecord[];
  employmentHistory?: EmploymentRecord[];
  educationHistory?: EducationRecord[];
  references?: Reference[];
}

export interface CriminalRecord {
  id: string;
  type: string;
  date: string;
  location: string;
  description: string;
  status: "convicted" | "dismissed" | "pending";
}

export interface EmploymentRecord {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  verified: boolean;
}

export interface EducationRecord {
  id: string;
  institution: string;
  degree: string;
  graduationDate: string;
  verified: boolean;
}

export interface Reference {
  id: string;
  name: string;
  relationship: string;
  contact: string;
  verified: boolean;
}