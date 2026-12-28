import {
  Atom, BookOpen, BriefcaseBusiness, Calculator, ChartNoAxesCombined, Code2,
  Dumbbell, FlaskConical, Landmark, Languages, Leaf, NotebookPen, PawPrint, Sigma,
} from 'lucide-react';
import {
  BusinessDepartmentView,
  HumanitiesDepartmentView,
  SciencesDepartmentView,
  SportsDepartmentView,
  type DeptViewProps,
} from '@/components/departments/DepartmentViews';
import { SectionPageLayout } from '@/components/layout/SectionPageLayout';
import { departmentDetails, departmentReports } from '@/data/departmentDetails';
import { departmentEnrichment } from '@/data/departmentMedia';
import { availableProgrammes } from '@/data/institute';
import { departmentNames, type DepartmentSlug } from '@/data/navigation/departmentsMenuData';
import { publishedFaculty } from '@/data/publishedFaculty';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const departmentIcons = {
  physics: Atom,
  chemistry: FlaskConical,
  mathematics: Sigma,
  botany: Leaf,
  zoology: PawPrint,
  'computer-science': Code2,
  english: NotebookPen,
  'kannada-optional-kannada': Languages,
  hindi: Languages,
  sanskrit: BookOpen,
  history: Landmark,
  economics: ChartNoAxesCombined,
  commerce: Calculator,
  'business-administration': BriefcaseBusiness,
  mcom: ChartNoAxesCombined,
  'physical-education': Dumbbell,
};

const viewByArea: Record<'sciences' | 'humanities' | 'business' | 'sports', React.ComponentType<DeptViewProps>> = {
  sciences: SciencesDepartmentView,
  humanities: HumanitiesDepartmentView,
  business: BusinessDepartmentView,
  sports: SportsDepartmentView,
};

export default function DepartmentPage({ slug }: { slug: DepartmentSlug }) {
  useScrollReveal();
  const name = departmentNames[slug];
  const department = departmentDetails[slug];
  const enrichment = departmentEnrichment[slug];
  const Icon = departmentIcons[slug];

  const faculty = publishedFaculty.filter(member =>
    enrichment.facultyFields.includes(member.field),
  );
  const programme = availableProgrammes.find(item => item.href === department.programme);
  const reportUrl = departmentReports[department.activity.report];
  const View = viewByArea[department.area];

  return (
    <SectionPageLayout
      section={{ label: 'Departments', href: '/departments' }}
      pageTitle={name}
      breadcrumbPath={name}
      showFloatingApply={false}
    >
      <View
        slug={slug}
        name={name}
        Icon={Icon}
        department={department}
        enrichment={enrichment}
        faculty={faculty}
        programme={programme}
        reportUrl={reportUrl}
      />
    </SectionPageLayout>
  );
}
