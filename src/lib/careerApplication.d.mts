import { z } from 'zod';

export declare const POSITION_OPTIONS: readonly [
  'Assistant Professor',
  'Associate Professor / Professor',
  'Lecturer',
  'Physical Education Director',
  'Librarian / Library Assistant',
  'Administrative Staff',
  'Office Assistant',
  'Accounts Assistant',
  'Lab Assistant / Technical Staff',
  'Other Supporting Staff',
];
export declare const MAX_RESUME_BYTES: number;
export declare const MAX_PHOTO_BYTES: number;
export declare const careerApplicationSchema: z.ZodTypeAny;

export interface UploadedCareerFile {
  name: string;
  mimeType: string;
  size: number;
  dataBase64: string;
}

export interface CareerApplicationPayload {
  fullName: string;
  email: string;
  contactNumber: string;
  currentAddress: string;
  positionAppliedFor: (typeof POSITION_OPTIONS)[number];
  department: string;
  qualification: string;
  specialisation: string;
  totalExperience: string;
  currentEmployer: string;
  currentSalary?: string;
  expectedSalary: string;
  noticePeriod: string;
  resume: UploadedCareerFile;
  photograph?: UploadedCareerFile;
  coverLetter?: string;
}
