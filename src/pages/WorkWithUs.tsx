import { Award, BookOpen, Briefcase, CheckCircle2, Mail, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { WorkWithUsForm } from '@/components/WorkWithUsForm';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { instituteContact, instituteName } from '@/data/institute';

const highlights = [
  {
    icon: Award,
    title: '35+ Years of Excellence',
    description: 'Established in 1990 and completed NAAC 4th cycle (2023–2028) in Rajajinagar, Bengaluru.',
  },
  {
    icon: BookOpen,
    title: 'Academic & Research Culture',
    description: 'Supportive environment for faculty publications, seminars, and student mentoring.',
  },
  {
    icon: Users,
    title: 'Teaching & Non-Teaching Roles',
    description: 'Opportunities across Humanities, Commerce, Management, Sciences, Library, and Administration.',
  },
];

const WorkWithUs = () => (
  <div className="min-h-screen bg-white">
    <Header />
    <div className="internal-page-breadcrumb border-b border-[#177249]/15 bg-[#177249]/5">
      <div className="container mx-auto px-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="text-[#177249] hover:underline">
                <Link to="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Work With Us</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>

    <main>
      <section className="internal-page-hero text-center" aria-labelledby="work-with-us-title">
        <div className="mx-auto max-w-5xl px-4">
          <h1 id="work-with-us-title" className="font-bold tracking-tight">
            Work With Us
          </h1>
          <p className="mt-2 text-base font-medium text-white/95 sm:text-lg">
            Build Your Career in Higher Education &amp; Institutional Excellence
          </p>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-white" aria-hidden="true" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
        {/* Intro & Key Highlights */}
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <div className="mb-3 h-1 w-12 rounded-full bg-[#ff8c00]" aria-hidden="true" />
            <h2 className="text-2xl font-bold tracking-tight text-[#153b2a] sm:text-3xl">
              Join {instituteName}, Rajajinagar
            </h2>
            <p className="mt-4 leading-relaxed text-[#43534a]">
              {instituteName} invites dedicated, qualified educators, researchers, librarians, and administrative
              professionals to be part of our mission of empowering young women through quality higher education.
            </p>
            <p className="mt-3 leading-relaxed text-[#43534a]">
              We value academic integrity, student-centred mentoring, and collaborative teamwork. Interested candidates
              may submit their profile and resume online using the application form below for review by the institution&apos;s
              administration.
            </p>
          </div>

          <ul className="space-y-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex items-start gap-3.5 rounded-xl border border-[#d6e6dc] border-l-4 border-l-[#ff8c00] bg-[#f8fbf8] p-4 shadow-2xs"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#177249]/10 text-[#177249]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-[#153b2a]">{title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#43534a]">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Application Form + Recruitment Help Sidebar */}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section
            aria-labelledby="application-form-heading"
            className="rounded-2xl border border-[#d6e6dc] border-t-4 border-t-[#ff8c00] bg-[#fbfdfb] p-5 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#177249] text-white">
                <Briefcase size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 id="application-form-heading" className="text-xl font-bold text-[#153b2a] sm:text-2xl">
                  Online Job Application Form
                </h2>
                <p className="text-xs text-[#52645a] sm:text-sm">
                  Complete all mandatory details and attach your latest Resume / CV.
                </p>
              </div>
            </div>

            <WorkWithUsForm />
          </section>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-[#d6e6dc] bg-white p-6 shadow-xs">
              <h3 className="text-lg font-bold text-[#153b2a]">Application Guidelines</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#43534a]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>Keep your Resume / CV ready in PDF, DOC, or DOCX format (up to 5 MB).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>Mention UGC-NET / KSET / Ph.D. details clearly under Qualification if applicable.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#177249]" aria-hidden="true" />
                  <span>Save your Reference ID after submitting for any follow-up with the college office.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#d6e6dc] bg-[#153b2a] p-6 text-white shadow-sm">
              <h3 className="text-lg font-bold">Recruitment Enquiries</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-green-100/85">
                For queries regarding faculty or administrative openings, contact the college office:
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
                <p className="flex items-start gap-2.5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#ffcf80]" aria-hidden="true" />
                  <span>{instituteContact.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail size={16} className="shrink-0 text-[#ffcf80]" aria-hidden="true" />
                  <a href="mailto:ao@sjrc.edu.in" className="break-all hover:underline">
                    ao@sjrc.edu.in
                  </a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>

    <Footer />
  </div>
);

export default WorkWithUs;
