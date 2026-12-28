import { useRef, useState } from 'react';
import { CheckCircle2, FileText, Image as ImageIcon, LoaderCircle, Send, Upload, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  careerApplicationSchema,
  MAX_PHOTO_BYTES,
  MAX_RESUME_BYTES,
  POSITION_OPTIONS,
  type CareerApplicationPayload,
  type UploadedCareerFile,
} from '@/lib/careerApplication.mjs';

const inputStyle =
  'mt-1.5 h-11 w-full rounded-md border border-[#177249]/25 bg-white px-3 text-sm text-[#153b2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#177249] aria-[invalid=true]:border-red-700';
const labelStyle = 'block text-sm font-semibold text-[#153b2a]';
const errorStyle = 'mt-1 text-xs font-medium text-red-700';

const RequiredMark = () => (
  <span className="ml-0.5 text-[#ea580c]" aria-hidden="true">*</span>
);

const readFileAsBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Unable to read selected file.'));
    reader.readAsDataURL(file);
  });

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

type TextFieldKey =
  | 'fullName'
  | 'email'
  | 'contactNumber'
  | 'currentAddress'
  | 'positionAppliedFor'
  | 'department'
  | 'qualification'
  | 'specialisation'
  | 'totalExperience'
  | 'currentEmployer'
  | 'currentSalary'
  | 'expectedSalary'
  | 'noticePeriod'
  | 'coverLetter';

const initialValues: Record<TextFieldKey, string> = {
  fullName: '',
  email: '',
  contactNumber: '',
  currentAddress: '',
  positionAppliedFor: '',
  department: '',
  qualification: '',
  specialisation: '',
  totalExperience: '',
  currentEmployer: '',
  currentSalary: '',
  expectedSalary: '',
  noticePeriod: '',
  coverLetter: '',
};

type FormErrors = Partial<Record<TextFieldKey | 'resume' | 'photograph', string>>;

export const WorkWithUsForm = () => {
  const [values, setValues] = useState<Record<TextFieldKey, string>>(initialValues);
  const [resumeFile, setResumeFile] = useState<UploadedCareerFile | null>(null);
  const [photoFile, setPhotoFile] = useState<UploadedCareerFile | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ reference: string } | { error: string } | null>(null);

  const resumeInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: TextFieldKey, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
    kind: 'resume' | 'photograph',
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const maxBytes = kind === 'resume' ? MAX_RESUME_BYTES : MAX_PHOTO_BYTES;
    const allowedExt =
      kind === 'resume' ? ['.pdf', '.doc', '.docx'] : ['.jpg', '.jpeg', '.png', '.webp'];
    const lowerName = file.name.toLowerCase();

    if (!allowedExt.some(ext => lowerName.endsWith(ext))) {
      setErrors(prev => ({
        ...prev,
        [kind]: `Invalid file type. Allowed formats: ${allowedExt.join(', ')}`,
      }));
      event.target.value = '';
      return;
    }

    if (file.size > maxBytes) {
      setErrors(prev => ({
        ...prev,
        [kind]: `File exceeds ${Math.round(maxBytes / (1024 * 1024))} MB limit.`,
      }));
      event.target.value = '';
      return;
    }

    try {
      const dataBase64 = await readFileAsBase64(file);
      const uploaded: UploadedCareerFile = {
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        size: file.size,
        dataBase64,
      };
      if (kind === 'resume') {
        setResumeFile(uploaded);
      } else {
        setPhotoFile(uploaded);
      }
      setErrors(prev => ({ ...prev, [kind]: undefined }));
    } catch {
      setErrors(prev => ({ ...prev, [kind]: 'Could not read file. Please try another file.' }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult(null);

    const candidatePayload = {
      ...values,
      resume: resumeFile ?? undefined,
      ...(photoFile ? { photograph: photoFile } : {}),
    };

    const parsed = careerApplicationSchema.safeParse(candidatePayload);
    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || '') as keyof FormErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] =
            key === 'resume' && !resumeFile
              ? 'Please upload your Resume / CV (PDF, DOC, or DOCX).'
              : issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(parsed.data as CareerApplicationPayload),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status !== 201 || typeof data.reference !== 'string') {
        throw new Error(data.error || 'Unable to submit application.');
      }

      setValues(initialValues);
      setResumeFile(null);
      setPhotoFile(null);
      if (resumeInputRef.current) resumeInputRef.current.value = '';
      if (photoInputRef.current) photoInputRef.current.value = '';
      setResult({ reference: data.reference });
    } catch (error) {
      setResult({
        error:
          error instanceof Error && error.message
            ? error.message
            : 'We could not submit your application right now. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={isSubmitting} className="space-y-6">
      <p className="text-xs text-[#52645a]">
        Fields marked with <span className="font-bold text-[#ea580c]">*</span> are mandatory.
      </p>

      <fieldset disabled={isSubmitting} className="space-y-6">
        <legend className="sr-only">Job Application Form</legend>

        {/* Section 1: Personal Details */}
        <div className="space-y-4">
          <h3 className="border-b border-[#177249]/15 pb-2 text-base font-bold text-[#177249]">
            Personal Information
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="career-fullName" className={labelStyle}>
                Full Name <RequiredMark />
              </label>
              <Input
                id="career-fullName"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                value={values.fullName}
                onChange={e => updateField('fullName', e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                className={inputStyle}
                placeholder="Enter your full name"
              />
              {errors.fullName && <p className={errorStyle}>{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="career-email" className={labelStyle}>
                Email Address <RequiredMark />
              </label>
              <Input
                id="career-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                value={values.email}
                onChange={e => updateField('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                className={inputStyle}
                placeholder="name@example.com"
              />
              {errors.email && <p className={errorStyle}>{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="career-contactNumber" className={labelStyle}>
                Contact Number <RequiredMark />
              </label>
              <Input
                id="career-contactNumber"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                required
                value={values.contactNumber}
                onChange={e => updateField('contactNumber', e.target.value)}
                aria-invalid={Boolean(errors.contactNumber)}
                className={inputStyle}
                placeholder="+91 98XXXXXXXX"
              />
              {errors.contactNumber && <p className={errorStyle}>{errors.contactNumber}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="career-currentAddress" className={labelStyle}>
                Current Address <RequiredMark />
              </label>
              <Textarea
                id="career-currentAddress"
                rows={2}
                maxLength={400}
                required
                value={values.currentAddress}
                onChange={e => updateField('currentAddress', e.target.value)}
                aria-invalid={Boolean(errors.currentAddress)}
                className="mt-1.5 resize-y border-[#177249]/25 bg-white text-sm text-[#153b2a] focus-visible:ring-[#177249] aria-[invalid=true]:border-red-700"
                placeholder="House/Flat No., Street, Area, City, PIN Code"
              />
              {errors.currentAddress && <p className={errorStyle}>{errors.currentAddress}</p>}
            </div>
          </div>
        </div>

        {/* Section 2: Role & Academic Background */}
        <div className="space-y-4">
          <h3 className="border-b border-[#177249]/15 pb-2 text-base font-bold text-[#177249]">
            Position &amp; Qualifications
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="career-positionAppliedFor" className={labelStyle}>
                Position Applied For <RequiredMark />
              </label>
              <select
                id="career-positionAppliedFor"
                required
                value={values.positionAppliedFor}
                onChange={e => updateField('positionAppliedFor', e.target.value)}
                aria-invalid={Boolean(errors.positionAppliedFor)}
                className={inputStyle}
              >
                <option value="">-- Select Position --</option>
                {POSITION_OPTIONS.map(opt => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.positionAppliedFor && <p className={errorStyle}>{errors.positionAppliedFor}</p>}
            </div>

            <div>
              <label htmlFor="career-department" className={labelStyle}>
                Department / Subject Specialisation <RequiredMark />
              </label>
              <Input
                id="career-department"
                type="text"
                maxLength={120}
                required
                value={values.department}
                onChange={e => updateField('department', e.target.value)}
                aria-invalid={Boolean(errors.department)}
                className={inputStyle}
                placeholder="e.g., Commerce, Computer Science, Library, Administration"
              />
              {errors.department && <p className={errorStyle}>{errors.department}</p>}
            </div>

            <div>
              <label htmlFor="career-qualification" className={labelStyle}>
                Educational Qualification <RequiredMark />
              </label>
              <Input
                id="career-qualification"
                type="text"
                maxLength={150}
                required
                value={values.qualification}
                onChange={e => updateField('qualification', e.target.value)}
                aria-invalid={Boolean(errors.qualification)}
                className={inputStyle}
                placeholder="e.g., M.Com, NET / Ph.D., M.Sc., MBA, MLISc"
              />
              {errors.qualification && <p className={errorStyle}>{errors.qualification}</p>}
            </div>

            <div>
              <label htmlFor="career-specialisation" className={labelStyle}>
                Specialisation <RequiredMark />
              </label>
              <Input
                id="career-specialisation"
                type="text"
                maxLength={150}
                required
                value={values.specialisation}
                onChange={e => updateField('specialisation', e.target.value)}
                aria-invalid={Boolean(errors.specialisation)}
                className={inputStyle}
                placeholder="e.g., Finance & Accounting, Data Analytics, Botany"
              />
              {errors.specialisation && <p className={errorStyle}>{errors.specialisation}</p>}
            </div>
          </div>
        </div>

        {/* Section 3: Experience & Compensation */}
        <div className="space-y-4">
          <h3 className="border-b border-[#177249]/15 pb-2 text-base font-bold text-[#177249]">
            Experience &amp; Availability
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="career-totalExperience" className={labelStyle}>
                Total Work Experience <RequiredMark />
              </label>
              <Input
                id="career-totalExperience"
                type="text"
                maxLength={60}
                required
                value={values.totalExperience}
                onChange={e => updateField('totalExperience', e.target.value)}
                aria-invalid={Boolean(errors.totalExperience)}
                className={inputStyle}
                placeholder="e.g., 5 years / Fresher"
              />
              {errors.totalExperience && <p className={errorStyle}>{errors.totalExperience}</p>}
            </div>

            <div>
              <label htmlFor="career-currentEmployer" className={labelStyle}>
                Current / Previous Employer <RequiredMark />
              </label>
              <Input
                id="career-currentEmployer"
                type="text"
                maxLength={150}
                required
                value={values.currentEmployer}
                onChange={e => updateField('currentEmployer', e.target.value)}
                aria-invalid={Boolean(errors.currentEmployer)}
                className={inputStyle}
                placeholder="Institution / Organisation name (or Fresher)"
              />
              {errors.currentEmployer && <p className={errorStyle}>{errors.currentEmployer}</p>}
            </div>

            <div>
              <label htmlFor="career-currentSalary" className={labelStyle}>
                Current Salary <span className="text-xs font-normal text-[#52645a]">(Optional)</span>
              </label>
              <Input
                id="career-currentSalary"
                type="text"
                maxLength={60}
                value={values.currentSalary}
                onChange={e => updateField('currentSalary', e.target.value)}
                aria-invalid={Boolean(errors.currentSalary)}
                className={inputStyle}
                placeholder="e.g., ₹35,000 / month"
              />
              {errors.currentSalary && <p className={errorStyle}>{errors.currentSalary}</p>}
            </div>

            <div>
              <label htmlFor="career-expectedSalary" className={labelStyle}>
                Expected Salary <RequiredMark />
              </label>
              <Input
                id="career-expectedSalary"
                type="text"
                maxLength={60}
                required
                value={values.expectedSalary}
                onChange={e => updateField('expectedSalary', e.target.value)}
                aria-invalid={Boolean(errors.expectedSalary)}
                className={inputStyle}
                placeholder="e.g., As per UGC / Institution norms"
              />
              {errors.expectedSalary && <p className={errorStyle}>{errors.expectedSalary}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="career-noticePeriod" className={labelStyle}>
                Notice Period / Availability to Join <RequiredMark />
              </label>
              <Input
                id="career-noticePeriod"
                type="text"
                maxLength={80}
                required
                value={values.noticePeriod}
                onChange={e => updateField('noticePeriod', e.target.value)}
                aria-invalid={Boolean(errors.noticePeriod)}
                className={inputStyle}
                placeholder="e.g., Immediate / 15 days / 1 month"
              />
              {errors.noticePeriod && <p className={errorStyle}>{errors.noticePeriod}</p>}
            </div>
          </div>
        </div>

        {/* Section 4: Documents & Cover Letter */}
        <div className="space-y-4">
          <h3 className="border-b border-[#177249]/15 pb-2 text-base font-bold text-[#177249]">
            Documents &amp; Cover Letter
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="career-resume" className={labelStyle}>
                Upload Resume / CV (PDF, DOC, DOCX) <RequiredMark />
              </label>
              <div className="mt-1.5 rounded-lg border border-dashed border-[#177249]/35 bg-white p-3.5">
                <input
                  ref={resumeInputRef}
                  id="career-resume"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={e => handleFileChange(e, 'resume')}
                  className="sr-only"
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => resumeInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-md bg-[#edf5ef] px-3 py-1.5 text-xs font-semibold text-[#177249] transition-colors hover:bg-[#d9ece0]"
                  >
                    <Upload size={14} aria-hidden="true" />
                    {resumeFile ? 'Replace File' : 'Choose Resume'}
                  </button>
                  <span className="text-[11px] text-[#52645a]">Max 5 MB</span>
                </div>
                {resumeFile && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded bg-[#f8fbf8] px-2.5 py-1.5 text-xs text-[#153b2a]">
                    <span className="flex min-w-0 items-center gap-1.5 truncate font-medium">
                      <FileText size={14} className="shrink-0 text-[#177249]" aria-hidden="true" />
                      <span className="truncate">{resumeFile.name}</span>
                      <span className="shrink-0 text-[#52645a]">({formatSize(resumeFile.size)})</span>
                    </span>
                    <button
                      type="button"
                      aria-label="Remove resume"
                      onClick={() => {
                        setResumeFile(null);
                        if (resumeInputRef.current) resumeInputRef.current.value = '';
                      }}
                      className="text-neutral-500 hover:text-red-700"
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
              {errors.resume && <p className={errorStyle}>{errors.resume}</p>}
            </div>

            <div>
              <label htmlFor="career-photograph" className={labelStyle}>
                Upload Recent Photograph <span className="text-xs font-normal text-[#52645a]">(Optional)</span>
              </label>
              <div className="mt-1.5 rounded-lg border border-dashed border-[#177249]/35 bg-white p-3.5">
                <input
                  ref={photoInputRef}
                  id="career-photograph"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  onChange={e => handleFileChange(e, 'photograph')}
                  className="sr-only"
                />
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-md bg-[#edf5ef] px-3 py-1.5 text-xs font-semibold text-[#177249] transition-colors hover:bg-[#d9ece0]"
                  >
                    <Upload size={14} aria-hidden="true" />
                    {photoFile ? 'Replace Photo' : 'Choose Photo'}
                  </button>
                  <span className="text-[11px] text-[#52645a]">JPG/PNG/WEBP · Max 2 MB</span>
                </div>
                {photoFile && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded bg-[#f8fbf8] px-2.5 py-1.5 text-xs text-[#153b2a]">
                    <span className="flex min-w-0 items-center gap-1.5 truncate font-medium">
                      <ImageIcon size={14} className="shrink-0 text-[#177249]" aria-hidden="true" />
                      <span className="truncate">{photoFile.name}</span>
                      <span className="shrink-0 text-[#52645a]">({formatSize(photoFile.size)})</span>
                    </span>
                    <button
                      type="button"
                      aria-label="Remove photograph"
                      onClick={() => {
                        setPhotoFile(null);
                        if (photoInputRef.current) photoInputRef.current.value = '';
                      }}
                      className="text-neutral-500 hover:text-red-700"
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
              {errors.photograph && <p className={errorStyle}>{errors.photograph}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="career-coverLetter" className={labelStyle}>
                Additional Information / Cover Letter{' '}
                <span className="text-xs font-normal text-[#52645a]">(Optional)</span>
              </label>
              <Textarea
                id="career-coverLetter"
                rows={4}
                maxLength={3000}
                value={values.coverLetter}
                onChange={e => updateField('coverLetter', e.target.value)}
                aria-invalid={Boolean(errors.coverLetter)}
                className="mt-1.5 resize-y border-[#177249]/25 bg-white text-sm text-[#153b2a] focus-visible:ring-[#177249] aria-[invalid=true]:border-red-700"
                placeholder="Share a brief note on your teaching philosophy, research, administrative skills, or achievements..."
              />
              {errors.coverLetter && <p className={errorStyle}>{errors.coverLetter}</p>}
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#177249] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0f3222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#177249] disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? (
              <LoaderCircle size={17} className="motion-safe:animate-spin" aria-hidden="true" />
            ) : (
              <Send size={17} aria-hidden="true" />
            )}
            {isSubmitting ? 'Submitting Application…' : 'Submit Application'}
          </button>
        </div>
      </fieldset>

      {result &&
        ('reference' in result ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-[#177249]/25 bg-[#edf5ef] p-4 text-sm text-[#153b2a]"
          >
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#177249]" aria-hidden="true" />
            <div>
              <p className="font-bold">Thank you! Your application has been submitted successfully.</p>
              <p className="mt-1 text-xs leading-relaxed text-[#384c40]">
                Our recruitment administration team will review your profile and reach out if shortlisted.
              </p>
              <p className="mt-1.5 break-all text-xs font-semibold text-[#177249]">
                Reference ID: {result.reference}
              </p>
            </div>
          </div>
        ) : (
          <p role="alert" className="rounded-xl border border-red-700/20 bg-red-50 p-4 text-sm text-red-800">
            {result.error}
          </p>
        ))}
    </form>
  );
};
