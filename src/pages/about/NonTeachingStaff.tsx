import { BookOpen, BriefcaseBusiness, Users } from 'lucide-react';
import { StaffDirectory } from '@/components/about/StaffDirectory';
import { nonTeachingDepartments, nonTeachingStaff } from '@/data/publishedFaculty';

export default function NonTeachingStaff() {
  return (
    <StaffDirectory
      pageTitle="Non-Teaching Staff"
      breadcrumbPath="Non-Teaching Staff"
      heading="Non-Teaching & Administrative Staff"
      subheading="Library, administrative, accounts, and office support staff keeping SJR College for Women running smoothly."
      allLabel="All Staff"
      departments={nonTeachingDepartments}
      members={nonTeachingStaff}
      filterAriaLabel="Filter non-teaching staff by section"
      stats={[
        { icon: Users, value: String(nonTeachingStaff.length), label: 'Supporting Staff' },
        { icon: BookOpen, value: String(nonTeachingStaff.filter(m => m.field === 'Library').length), label: 'Library Staff' },
        { icon: BriefcaseBusiness, value: String(nonTeachingStaff.filter(m => m.field === 'Office').length), label: 'Office & Accounts' },
      ]}
    />
  );
}
