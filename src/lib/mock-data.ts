import { BackgroundCheckResult } from "./types";

export const mockBackgroundCheckResults: BackgroundCheckResult[] = [
  {
    id: "1",
    status: "completed",
    creditScore: 750,
    criminalRecords: [
      {
        id: "cr1",
        type: "Traffic Violation",
        date: "2022-03-15",
        location: "Los Angeles, CA",
        description: "Speeding ticket",
        status: "convicted",
      },
    ],
    employmentHistory: [
      {
        id: "emp1",
        company: "Tech Corp",
        position: "Software Engineer",
        startDate: "2020-01-01",
        endDate: "2023-12-31",
        verified: true,
      },
    ],
    educationHistory: [
      {
        id: "edu1",
        institution: "University of California",
        degree: "Bachelor of Science in Computer Science",
        graduationDate: "2019-05-15",
        verified: true,
      },
    ],
    references: [
      {
        id: "ref1",
        name: "John Smith",
        relationship: "Former Manager",
        contact: "john.smith@techcorp.com",
        verified: true,
      },
    ],
  },
  {
    id: "2",
    status: "completed",
    creditScore: 680,
    criminalRecords: [],
    employmentHistory: [
      {
        id: "emp2",
        company: "Marketing Inc",
        position: "Marketing Manager",
        startDate: "2018-06-01",
        verified: true,
      },
    ],
    educationHistory: [
      {
        id: "edu2",
        institution: "State University",
        degree: "MBA",
        graduationDate: "2017-12-20",
        verified: true,
      },
    ],
    references: [
      {
        id: "ref2",
        name: "Sarah Johnson",
        relationship: "Colleague",
        contact: "sarah.johnson@marketinginc.com",
        verified: true,
      },
    ],
  },
];

export function getMockBackgroundCheck(ssn: string): BackgroundCheckResult | null {
  // Simple mock logic - in real app, this would call an actual background check service
  const result = mockBackgroundCheckResults.find(r => r.id === ssn.replace(/-/g, "").slice(-1));
  return result || null;
}