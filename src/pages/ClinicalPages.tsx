import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  ShieldCheck,
  Microscope,
  Stethoscope,
} from 'lucide-react';
import { useRouter, usePageSEO } from '../context/RouterContext';
import {
  MEDIA,
  CLINIC_INFO,
  VETERINARY_SERVICES,
  DOCTOR_PROFILES,
  CARE_JOURNEY_STEPS,
} from '../data/clinicData';
import { SafeImage, CompanionLineArt, SculpturalContourAccent } from '../components/Graphics';

/* ============================================================================
   ABOUT THE CLINIC (/about)
============================================================================ */
export function AboutPage() {
  const { navigate } = useRouter();
  usePageSEO(
    'About Verbena Veterinary Clinic | Compassionate Modern Pet Care',
    'Discover Verbena Veterinary Clinic’s calm-handling philosophy, clinical transparency, and lifelong approach to canine and feline healthcare.'
  );

  return (
    <div>
      {/* Editorial Asymmetric Hero */}
      <section className="bg-[#F2F5F6] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-[#4A7172]">About Our Practice</p>
            <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#331E36] leading-[1.1]">
              Built Around Calm Clinical Care and Honest Conversations.
            </h1>
            <p className="text-base md:text-lg text-[#260F26]/75 leading-relaxed max-w-xl">
              Verbena Veterinary Clinic was conceived to elevate companion animal medicine beyond
              rushed exam rooms—pairing thorough veterinary science with spaces and handling habits
              that genuinely put dogs and cats at ease.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/book-appointment')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
              >
                <span>Book a Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/doctors')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#331E36]/20 text-[#331E36] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
              >
                <span>Meet Our Doctors</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden mask-pebble-soft aspect-[4/3] shadow-sm">
              <SafeImage
                src={MEDIA.welcomeVetCare}
                alt="Veterinarian greeting a retriever calmly in a bright consultation room"
                eager
                containerClassName="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Philosophy & Standards */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-[#9B6A6C]">Our Philosophy</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#331E36] leading-tight">
                Three Standards That Guide Every Appointment.
              </h2>
              <CompanionLineArt className="w-64 pt-4" />
            </div>

            <div className="lg:col-span-7 divide-y divide-[#93A8AC]/25 border-t border-[#93A8AC]/25">
              {[
                {
                  num: '01',
                  title: 'Low-Stress, Pet-Paced Examinations',
                  body: 'Whether examining a shy cat inside the base of its carrier or sitting on a cushioned floor mat with a large dog, we let body language guide the pace of care.',
                },
                {
                  num: '02',
                  title: 'Evidence-Based Clinical Transparency',
                  body: 'We explain every diagnostic step, discuss conservative and advanced options openly, and provide clear written estimates before proceeding.',
                },
                {
                  num: '03',
                  title: 'Verified Integrity in Everything We Publish',
                  body: CLINIC_INFO.verificationNotice,
                },
              ].map((item) => (
                <div key={item.num} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <span className="sm:col-span-2 text-sm font-bold text-[#679293] tabular-nums">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="text-xl font-bold text-[#331E36]">{item.title}</h3>
                    <p className="text-sm md:text-base text-[#260F26]/75 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Waiting Lounge Feature */}
      <section className="bg-[#331E36] text-white py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 overflow-hidden rounded-3xl aspect-[16/10]">
            <SafeImage
              src={MEDIA.facilityWaitingLounge}
              alt="Sunlit architectural clinic reception and calm waiting lounge"
              containerClassName="w-full h-full"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm font-medium text-[#93A8AC]">Clinic Architecture</p>
            <h2 className="text-3xl font-bold leading-tight">
              A Calm First Impression Before the Exam Even Begins.
            </h2>
            <p className="text-sm md:text-base text-white/80 leading-relaxed">
              Natural daylight, curved acoustic surfaces, separate dog and cat zones, and quiet
              consultation suites are not aesthetic luxuries—they measurably reduce stress
              responses in companion animals.
            </p>
            <button
              type="button"
              onClick={() => navigate('/facilities')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#679293] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
            >
              <span>Explore Clinic Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   OUR VETERINARY DOCTORS (/doctors)
============================================================================ */
export function DoctorsPage() {
  const { navigate } = useRouter();
  const [department, setDepartment] = useState<string>('All');
  const departments = ['All', 'Preventive & General', 'Feline Care', 'Surgery & Dental'];

  usePageSEO(
    'Our Veterinary Doctors | Verbena Veterinary Clinic',
    'Meet the companion animal veterinary roles behind preventive medicine, feline diagnostics, dentistry, and surgical care at Verbena Veterinary Clinic.'
  );

  const filtered =
    department === 'All'
      ? DOCTOR_PROFILES
      : DOCTOR_PROFILES.filter((d) => d.department === department);

  return (
    <div>
      <section className="bg-white pt-14 pb-12 border-b border-[#93A8AC]/25">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-medium text-[#4A7172]">Veterinary Team</p>
            <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#331E36] leading-[1.1]">
              Dedicated Clinicians Committed to Gentle Medicine.
            </h1>
            <p className="text-base text-[#260F26]/75 leading-relaxed">
              Every clinician profile below outlines real areas of veterinary care. Individual names,
              degrees, and statutory veterinary registrations are published strictly once verified
              for clinic launch.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2F5F6] rounded-xl self-start lg:self-auto">
            {departments.map((dept) => {
              const active = department === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'bg-[#331E36] text-white' : 'text-[#331E36]/75 hover:bg-white'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F2F5F6]/50 py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 space-y-12">
          {filtered.map((doc, idx) => (
            <article
              key={doc.slug}
              className="bg-white border border-[#93A8AC]/25 rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden rounded-t-[8rem] rounded-b-2xl aspect-[3/3.7]">
                  <SafeImage
                    src={doc.portrait}
                    alt={doc.portraitAlt}
                    objectPosition="object-top"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>

              <div className={`lg:col-span-8 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-xs font-semibold text-[#9B6A6C]">{doc.department}</p>
                <h2 className="text-2xl md:text-3xl font-bold text-[#331E36]">{doc.roleTitle}</h2>
                <p className="text-xs text-[#260F26]/60 italic">{doc.credentialsNotice}</p>
                <p className="text-base text-[#260F26]/80 leading-relaxed">{doc.shortBio}</p>
                <p className="text-sm text-[#260F26]/70 leading-relaxed">{doc.fullPhilosophy}</p>

                <div className="pt-2">
                  <p className="text-xs font-semibold text-[#4A7172] mb-2.5">Areas of Clinical Focus</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#331E36]">
                    {doc.areasOfExpertise.map((area) => (
                      <div key={area} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#679293] shrink-0" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#93A8AC]/25 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => navigate(`/doctors/${doc.slug}`)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
                  >
                    <span>View Full Profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/book-appointment', {
                        serviceSlug: doc.preferredServiceSlug,
                        doctorRole: doc.roleTitle,
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#331E36]/20 text-[#331E36] text-sm font-semibold hover:bg-[#F2F5F6] transition-colors cursor-pointer"
                  >
                    <span>Book Consultation</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   INDIVIDUAL DOCTOR PROFILE (/doctors/:slug)
============================================================================ */
export function DoctorProfilePage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const doctor = DOCTOR_PROFILES.find((d) => d.slug === slug) || DOCTOR_PROFILES[0];

  usePageSEO(
    `${doctor.roleTitle} | Verbena Veterinary Clinic`,
    doctor.shortBio
  );

  return (
    <div className="bg-white py-12 md:py-20">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <button
          type="button"
          onClick={() => navigate('/doctors')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4A7172] hover:text-[#331E36] transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Veterinary Team</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-t-[10rem] rounded-b-3xl aspect-[3/3.8] bg-[#F2F5F6]">
              <SafeImage
                src={doctor.portrait}
                alt={doctor.portraitAlt}
                eager
                objectPosition="object-top"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="mt-6 p-6 rounded-2xl bg-[#F2F5F6] space-y-3">
              <p className="text-xs font-semibold text-[#9B6A6C]">Verification Standard</p>
              <p className="text-xs text-[#260F26]/75 leading-relaxed">
                {doctor.credentialsNotice}. Statutory licensing numbers and university degrees are
                displayed only from verified clinic records.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3 pb-6 border-b border-[#93A8AC]/25">
              <p className="text-sm font-medium text-[#4A7172]">{doctor.department}</p>
              <h1 className="text-3xl md:text-4xl font-bold text-[#331E36] leading-tight">
                {doctor.roleTitle}
              </h1>
              <p className="text-base md:text-lg text-[#260F26]/80 leading-relaxed pt-2">
                {doctor.shortBio}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-[#331E36]">Clinical Approach</h2>
              <p className="text-base text-[#260F26]/75 leading-relaxed">{doctor.fullPhilosophy}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div className="space-y-3">
                <h3 className="text-base font-bold text-[#331E36]">Areas of Expertise</h3>
                <ul className="space-y-2.5 text-sm text-[#260F26]/80">
                  {doctor.areasOfExpertise.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#679293] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-base font-bold text-[#331E36]">Typical Consultations</h3>
                <ul className="space-y-2.5 text-sm text-[#260F26]/80">
                  {doctor.consultationFocus.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Stethoscope className="w-4 h-4 text-[#9B6A6C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-[#331E36] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold">Request a Consultation</h3>
                <p className="text-sm text-white/75 mt-1">
                  Pre-select this clinical focus when scheduling your pet’s visit.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('/book-appointment', {
                    serviceSlug: doctor.preferredServiceSlug,
                    doctorRole: doctor.roleTitle,
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#679293] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   ALL VETERINARY SERVICES (/services)
============================================================================ */
export function ServicesPage() {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<string>('All');
  const categories = ['All', 'Preventive', 'Diagnostics', 'Surgical & Dental', 'Life-Stage & Urgent'];

  usePageSEO(
    'All Veterinary Services | Verbena Veterinary Clinic',
    'Explore all 10 veterinary services at Verbena Veterinary Clinic: consultations, preventive healthcare, vaccinations, diagnostics, dental, surgery, dermatology, nutrition, urgent and senior pet care.'
  );

  const visibleServices =
    category === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.category === category);

  return (
    <div>
      <section className="bg-[#331E36] text-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-medium text-[#93A8AC]">Clinical Directory</p>
            <h1 className="text-[clamp(2.2rem,4.2vw,3.6rem)] font-bold leading-[1.08]">
              Complete Veterinary Care Across Every Stage of Life.
            </h1>
            <p className="text-base text-white/80 max-w-xl leading-relaxed">
              From preventive wellness and diagnostic testing to gentle dental care and soft-tissue
              surgery, every service is delivered with patience and transparent communication.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => navigate('/preventive-healthcare')}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer"
            >
              Preventive Care Spotlight
            </button>
            <button
              type="button"
              onClick={() => navigate('/diagnostics')}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer"
            >
              Pet Diagnostics Spotlight
            </button>
            <button
              type="button"
              onClick={() => navigate('/surgery-and-treatment')}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer"
            >
              Surgery &amp; Treatment
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10 border-b border-[#93A8AC]/25">
            <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2F5F6] rounded-xl">
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'bg-[#331E36] text-white' : 'text-[#331E36]/75 hover:bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#260F26]/60 tabular-nums">
              Showing {visibleServices.length} of {VETERINARY_SERVICES.length} services
            </p>
          </div>

          <div className="divide-y divide-[#93A8AC]/25">
            {visibleServices.map((service) => (
              <div
                key={service.slug}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
              >
                <div className="lg:col-span-3 overflow-hidden rounded-2xl aspect-[4/3]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    containerClassName="w-full h-full"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="lg:col-span-6 space-y-2.5">
                  <p className="text-xs font-medium text-[#9B6A6C] tabular-nums">
                    {service.number} · {service.category} · {service.typicalDuration}
                  </p>
                  <h2 className="text-2xl font-bold text-[#331E36] group-hover:text-[#4A7172] transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-sm md:text-base text-[#260F26]/75 leading-relaxed">
                    {service.overview}
                  </p>
                </div>
                <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-start lg:items-end gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F2F5F6] text-[#331E36] text-sm font-semibold hover:bg-[#331E36] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/book-appointment', { serviceSlug: service.slug })}
                    className="text-xs font-semibold text-[#4A7172] hover:text-[#331E36] transition-colors cursor-pointer px-1"
                  >
                    Book this service
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   INDIVIDUAL SERVICE DETAIL PAGE (/services/:slug)
============================================================================ */
export function ServiceDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const service = VETERINARY_SERVICES.find((s) => s.slug === slug) || VETERINARY_SERVICES[0];
  const otherServices = VETERINARY_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  usePageSEO(
    `${service.title} | Verbena Veterinary Clinic`,
    service.summary,
    {
      '@context': 'https://schema.org',
      '@type': 'VeterinaryCare',
      name: `${service.title} — Verbena Veterinary Clinic`,
      description: service.overview,
    }
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#F2F5F6] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#4A7172] hover:text-[#331E36] transition-colors cursor-pointer mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Veterinary Services</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#9B6A6C] tabular-nums">
                Service {service.number} · {service.category}
              </p>
              <h1 className="text-[clamp(2.1rem,3.8vw,3.3rem)] font-bold text-[#331E36] leading-[1.1]">
                {service.title}
              </h1>
              <p className="text-base md:text-lg text-[#260F26]/80 leading-relaxed">
                {service.overview}
              </p>
              <div className="flex items-center gap-2 text-sm text-[#4A7172] font-medium pt-1">
                <Clock className="w-4 h-4" />
                <span>Typical appointment duration: {service.typicalDuration}</span>
              </div>
              <div className="pt-3 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment', { serviceSlug: service.slug })}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
                >
                  <span>Book {service.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#331E36]/20 text-[#331E36] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Ask a Question</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden mask-contour-right aspect-[4/3] shadow-sm">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  eager
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits + Step-by-Step Procedure + Preparation */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-12">
            {/* Key Clinical Benefits */}
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-[#331E36]">How This Service Helps Your Pet</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="p-5 rounded-2xl bg-[#F2F5F6]/70 border border-[#93A8AC]/20 flex items-start gap-3"
                  >
                    <Check className="w-4 h-4 text-[#679293] shrink-0 mt-1" />
                    <p className="text-sm text-[#260F26]/80 leading-relaxed">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What to Expect Step by Step */}
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-[#331E36]">What to Expect During Your Visit</h2>
              <div className="divide-y divide-[#93A8AC]/25 border-t border-[#93A8AC]/25">
                {service.procedureSteps.map((step, i) => (
                  <div key={step.title} className="py-6 flex items-start gap-5">
                    <span className="text-lg font-bold text-[#9B6A6C] tabular-nums shrink-0">
                      0{i + 1}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-[#331E36]">{step.title}</h3>
                      <p className="text-sm text-[#260F26]/75 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Preparation Guidance & CTA */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-7 md:p-8 rounded-3xl bg-[#331E36] text-white space-y-5">
              <p className="text-xs font-medium text-[#93A8AC]">Visit Preparation Guidance</p>
              <h2 className="text-xl font-bold">How to Prepare Before Arriving</h2>
              <ul className="space-y-3.5 text-sm text-white/85">
                {service.preparation.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#679293] shrink-0 mt-1" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment', { serviceSlug: service.slug })}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#679293] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
                >
                  Schedule {service.shortTitle}
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[#93A8AC]/30 space-y-4">
              <h3 className="text-sm font-bold text-[#331E36]">Related Veterinary Services</h3>
              <div className="divide-y divide-[#93A8AC]/20">
                {otherServices.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => navigate(rel.dedicatedPagePath || `/services/${rel.slug}`)}
                    className="w-full py-3 flex items-center justify-between text-left hover:text-[#4A7172] transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#331E36]">{rel.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#679293] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PET DIAGNOSTICS (/diagnostics)
============================================================================ */
export function DiagnosticsPage() {
  const { navigate } = useRouter();
  usePageSEO(
    'Pet Diagnostics & Laboratory Testing | Verbena Veterinary Clinic',
    'Timely in-house veterinary laboratory panels, urinalysis, microscopy, and diagnostic imaging to guide confident companion animal treatment.'
  );

  return (
    <div>
      <section className="bg-white py-16 md:py-24 border-b border-[#93A8AC]/25">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#4A7172]">Pet Diagnostics</p>
            <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#331E36] leading-[1.08]">
              Clear Clinical Answers Without Guesswork.
            </h1>
            <p className="text-base md:text-lg text-[#260F26]/75 leading-relaxed">
              Dogs and cats instinctively conceal subtle discomfort. Our diagnostic pathway pairs
              patient physical examination with laboratory panels, microscopy, and non-invasive
              imaging so you receive accurate answers promptly.
            </p>
            <button
              type="button"
              onClick={() =>
                navigate('/book-appointment', { serviceSlug: 'pet-diagnostics-laboratory-testing' })
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
            >
              <span>Book a Diagnostic Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl aspect-[4/3]">
              <SafeImage
                src={MEDIA.serviceDiagnosticsLab}
                alt="Veterinarian reviewing digital diagnostic images beside a calm cat"
                eager
                containerClassName="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2F5F6] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <p className="text-sm font-medium text-[#9B6A6C]">Core Diagnostic Modalities</p>
            <h2 className="text-3xl font-bold text-[#331E36]">Focused Investigations Tailored to Your Pet</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Haematology & Organ Biochemistry',
                desc: 'Evaluating red and white blood cells, kidney filtration, liver enzymes, electrolytes, and pre-anaesthetic safety baselines.',
              },
              {
                title: 'Urinalysis & Cytology Microscopy',
                desc: 'Investigating urinary comfort, hydration balance, skin and ear flora, and subtle cellular changes with gentle sampling.',
              },
              {
                title: 'Diagnostic Imaging Review',
                desc: 'Visual assessment of orthopaedic, thoracic, and abdominal structures walked through clearly on screen with pet parents.',
              },
              {
                title: 'Preventive Senior & Endocrine Screening',
                desc: 'Proactive thyroid, blood pressure, and metabolic panels helping detect manageable age-related shifts before symptoms escalate.',
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="bg-white border border-[#93A8AC]/25 rounded-2xl p-7 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#9B6A6C] tabular-nums">0{idx + 1}</span>
                  <Microscope className="w-5 h-5 text-[#679293]" />
                </div>
                <h3 className="text-xl font-bold text-[#331E36]">{item.title}</h3>
                <p className="text-sm text-[#260F26]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   SURGERY AND TREATMENT (/surgery-and-treatment)
============================================================================ */
export function SurgeryTreatmentPage() {
  const { navigate } = useRouter();
  usePageSEO(
    'Surgery & Treatment | Verbena Veterinary Clinic',
    'Aseptic veterinary surgical procedures, individualised anaesthetic protocols, multimodal pain relief, and attentive post-operative recovery.'
  );

  return (
    <div>
      <section className="bg-[#331E36] text-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#93A8AC]">Surgery &amp; Clinical Treatment</p>
            <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.08]">
              Precision Surgical Care Anchored in Safety and Calm Recovery.
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              Every surgical or dental procedure follows a structured safety protocol—from
              pre-anaesthetic health screening and dedicated vital monitoring to warm, closely
              observed recovery and thorough home-care guidance.
            </p>
            <button
              type="button"
              onClick={() => navigate('/book-appointment', { serviceSlug: 'surgical-procedures' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#679293] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
            >
              <span>Schedule Pre-Surgical Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl aspect-[4/3] border border-white/10">
              <SafeImage
                src={MEDIA.serviceSurgeryRecovery}
                alt="Clean modern veterinary surgical suite with overhead lighting and botanical teal cabinetry"
                eager
                containerClassName="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                stage: 'Before Surgery',
                title: 'Pre-Anaesthetic Screening',
                points: [
                  'Full physical check and tailored organ bloodwork',
                  'Individualised anaesthetic plan for age and breed',
                  'Clear written fasting and morning drop-off guide',
                ],
              },
              {
                stage: 'During Procedure',
                title: 'Monitored Aseptic Care',
                points: [
                  'Dedicated surgical space with strict hygiene standards',
                  'Continuous heart rate, oxygen, and temperature tracking',
                  'Multimodal pain management before, during, and after',
                ],
              },
              {
                stage: 'After Surgery',
                title: 'Gentle Recovery & Follow-Up',
                points: [
                  'Warm, quiet species-separated recovery spaces',
                  'Clear phone update as soon as your pet wakes comfortably',
                  'Written discharge instructions and post-op recheck visits',
                ],
              },
            ].map((col) => (
              <div
                key={col.stage}
                className="p-7 rounded-2xl bg-[#F2F5F6] border border-[#93A8AC]/25 space-y-4"
              >
                <p className="text-xs font-semibold text-[#9B6A6C]">{col.stage}</p>
                <h2 className="text-xl font-bold text-[#331E36]">{col.title}</h2>
                <ul className="space-y-2.5 text-sm text-[#260F26]/80">
                  {col.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#679293] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PREVENTIVE HEALTHCARE (/preventive-healthcare)
============================================================================ */
export function PreventiveHealthcarePage() {
  const { navigate } = useRouter();
  const [stage, setStage] = useState<'young' | 'adult' | 'senior'>('young');

  usePageSEO(
    'Preventive Pet Healthcare | Verbena Veterinary Clinic',
    'Tailored puppy, kitten, adult, and senior preventive healthcare plans covering wellness checks, vaccinations, parasite protection, nutrition, and dental health.'
  );

  const stagePlans = {
    young: {
      label: 'Puppies & Kittens (0 – 12 Months)',
      headline: 'Building Strong Immunity and Confident Vet Visits',
      summary:
        'Early appointments establish lifelong protection while teaching your young pet that the clinic is a calm, positive place.',
      milestones: [
        'Primary core vaccination series & gentle physical milestone checks',
        'Internal and external parasite protection calibrated to growth weight',
        'Microchipping, socialisation guidance, and nutrition for healthy development',
        'Individualised discussion on optimal desexing timing',
      ],
    },
    adult: {
      label: 'Adult Dogs & Cats (1 – 7 Years)',
      headline: 'Maintaining Vitality and Catching Subtle Shifts Early',
      summary:
        'Annual nose-to-tail reviews track healthy baseline measurements so even small changes in dental, coat, or metabolic health are addressed early.',
      milestones: [
        'Annual comprehensive physical examination & body condition scoring',
        'Tailored booster vaccinations based on genuine lifestyle exposure',
        'Oral health grading and practical home dental maintenance',
        'Year-round flea, tick, and intestinal parasite guidance',
      ],
    },
    senior: {
      label: 'Senior Companions (7+ Years)',
      headline: 'Proactive Comfort, Mobility, and Organ Support',
      summary:
        'Twice-yearly senior wellness checks help keep joints comfortable, preserve kidney and thyroid health, and protect peaceful daily routines.',
      milestones: [
        'Semi-annual clinical reviews focusing on comfort, heart, and mobility',
        'Baseline blood panels, urinalysis, and gentle blood pressure checks',
        'Osteoarthritis comfort planning and home ergonomic adjustments',
        'Senior nutrition calibration for muscle preservation and hydration',
      ],
    },
  };

  const activePlan = stagePlans[stage];

  return (
    <div>
      <section className="bg-[#F2F5F6] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#4A7172]">Preventive Medicine</p>
            <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#331E36] leading-[1.08]">
              Thoughtful Prevention Protects Every Chapter Ahead.
            </h1>
            <p className="text-base md:text-lg text-[#260F26]/75 leading-relaxed">
              The kindest veterinary medicine happens before discomfort begins. Explore how our
              preventive care evolves naturally from playful early months to dignified senior years.
            </p>
            <div className="relative pt-2">
              <button
                type="button"
                onClick={() => navigate('/book-appointment', { serviceSlug: 'preventive-healthcare' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
              >
                <span>Book a Wellness Exam</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="overflow-hidden rounded-3xl aspect-[4/3]">
              <SafeImage
                src={MEDIA.servicePreventiveDental}
                alt="Veterinarian gently performing a preventive wellness check on a calm dog"
                eager
                containerClassName="w-full h-full"
              />
            </div>
            <div className="hidden md:block absolute -bottom-8 -right-6 pointer-events-none">
              <SculpturalContourAccent className="w-24 h-24" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Life-Stage Preventive Planner */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#9B6A6C]">Life-Stage Care Guide</p>
              <h2 className="text-3xl font-bold text-[#331E36]">Select Your Pet’s Life Stage</h2>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2F5F6] rounded-xl self-start">
              {[
                { key: 'young', label: 'Puppy & Kitten' },
                { key: 'adult', label: 'Adult Pet' },
                { key: 'senior', label: 'Senior Pet' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStage(tab.key as 'young' | 'adult' | 'senior')}
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    stage === tab.key
                      ? 'bg-[#331E36] text-white'
                      : 'text-[#331E36]/75 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#F2F5F6] border border-[#93A8AC]/30 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#4A7172]">{activePlan.label}</p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#331E36] leading-snug">
                {activePlan.headline}
              </h3>
              <p className="text-sm md:text-base text-[#260F26]/75 leading-relaxed">
                {activePlan.summary}
              </p>
            </div>
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 md:p-8 border border-[#93A8AC]/20 space-y-4">
              <p className="text-xs font-semibold text-[#9B6A6C]">Key Preventive Focus Areas</p>
              <ul className="space-y-3.5 text-sm text-[#260F26]/85">
                {activePlan.milestones.map((m) => (
                  <li key={m} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#679293] shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Care Journey Reminder */}
          <div className="mt-16 pt-12 border-t border-[#93A8AC]/25 grid grid-cols-1 md:grid-cols-5 gap-6">
            {CARE_JOURNEY_STEPS.map((s) => (
              <div key={s.step} className="space-y-1.5">
                <span className="text-sm font-bold text-[#679293] tabular-nums">{s.step}</span>
                <h4 className="text-sm font-bold text-[#331E36]">{s.title}</h4>
                <p className="text-xs text-[#260F26]/70 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
