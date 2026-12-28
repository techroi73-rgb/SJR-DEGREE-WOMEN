import { z } from 'zod';

export const POSITION_OPTIONS = [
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

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

const uploadedFileSchema = (allowedExt, maxBytes, label) =>
  z.strictObject({
    name: z
      .string()
      .trim()
      .min(1, `Upload your ${label}.`)
      .max(180, 'Filename is too long.')
      .refine(
        name => allowedExt.some(ext => name.toLowerCase().endsWith(ext)),
        `Allowed formats: ${allowedExt.join(', ')}`,
      ),
    mimeType: z.string().trim().min(1).max(120),
    size: z.number().int().positive().max(maxBytes, `${label} must be under ${Math.round(maxBytes / (1024 * 1024))} MB.`),
    dataBase64: z
      .string()
      .min(1)
      .max(Math.ceil((maxBytes * 4) / 3) + 64)
      .regex(/^[A-Za-z0-9+/=]+$/, 'Invalid encoded file data.'),
  });

export const careerApplicationSchema = z.strictObject({
  fullName: z.string().trim().min(2, 'Enter your full name.').max(100, 'Use 100 characters or fewer.'),
  email: z.string().trim().max(254, 'Use 254 characters or fewer.').email('Enter a valid email address.'),
  contactNumber: z
    .string()
    .trim()
    .max(30, 'Use 30 characters or fewer.')
    .refine(value => {
      const digits = value.replace(/\D/g, '');
      return /^\+?[\d ().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
    }, 'Enter a valid contact number.'),
  currentAddress: z.string().trim().min(5, 'Enter your current address.').max(400, 'Use 400 characters or fewer.'),
  positionAppliedFor: z.enum(POSITION_OPTIONS, {
    error: 'Select the position you are applying for.',
  }),
  department: z.string().trim().min(2, 'Enter department or subject specialisation.').max(120),
  qualification: z.string().trim().min(2, 'Enter your educational qualification.').max(150),
  specialisation: z.string().trim().min(2, 'Enter your area of specialisation.').max(150),
  totalExperience: z.string().trim().min(1, 'Enter your total work experience.').max(60),
  currentEmployer: z.string().trim().min(2, 'Enter current or previous employer (or Fresher).').max(150),
  currentSalary: z.string().trim().max(60).optional().default(''),
  expectedSalary: z.string().trim().min(1, 'Enter your expected salary.').max(60),
  noticePeriod: z.string().trim().min(1, 'Enter your notice period or availability.').max(80),
  resume: uploadedFileSchema(['.pdf', '.doc', '.docx'], MAX_RESUME_BYTES, 'Resume / CV'),
  photograph: uploadedFileSchema(['.jpg', '.jpeg', '.png', '.webp'], MAX_PHOTO_BYTES, 'Photograph').optional(),
  coverLetter: z.string().trim().max(3000, 'Use 3,000 characters or fewer.').optional().default(''),
});
