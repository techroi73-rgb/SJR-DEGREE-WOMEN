import { SectionPageLayout } from '@/components/layout/SectionPageLayout';
import {
  BBAView,
  BCAView,
  BComView,
  BDAView,
  BScView,
  MComView,
  type ProgrammeViewProps,
} from '@/components/academics/ProgrammeViews';
import { courseDetails } from '@/data/courseDetails';
import { programmeTitle, type AvailableProgramme } from '@/data/institute';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const viewById: Record<AvailableProgramme['id'], React.ComponentType<ProgrammeViewProps>> = {
  bsc: BScView,
  bcom: BComView,
  bba: BBAView,
  bca: BCAView,
  bda: BDAView,
  mcom: MComView,
};

export default function CoursePage({ programme }: { programme: AvailableProgramme }) {
  useScrollReveal();
  const course = courseDetails[programme.id];
  const title = programmeTitle(programme);
  const View = viewById[programme.id];

  return (
    <SectionPageLayout
      section={{ label: 'Academics', href: '/academics' }}
      pageTitle={title}
      breadcrumbPath={programme.name}
      showFloatingApply={false}
    >
      <View programme={programme} course={course} />
    </SectionPageLayout>
  );
}
