import { StaffDirectory } from '@/components/about/StaffDirectory';
import { facultyDepartments, publishedFaculty } from '@/data/publishedFaculty';

export default function Faculties() {
  return (
    <StaffDirectory
      pageTitle="Our Faculty"
      breadcrumbPath="Faculties"
      heading="Faculty Profiles"
      subheading="Dedicated educators and researchers powering SJR College for Women, Rajajinagar."
      allLabel="All Faculty"
      departments={facultyDepartments}
      members={publishedFaculty}
      filterAriaLabel="Filter faculty by department"
    />
  );
}
