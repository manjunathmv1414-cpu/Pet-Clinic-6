import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Microscope,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { useRouter, usePageSEO } from '../context/RouterContext';
import {
  MEDIA,
  CLINIC_INFO,
  VETERINARY_SERVICES,
  DOCTOR_PROFILES,
  CLINIC_FACILITIES,
  CARE_JOURNEY_STEPS,
  BLOG_ARTICLES,
  INITIAL_FEEDBACK_ENTRIES,
  AuthorisedFeedbackEntry,
} from '../data/clinicData';
import {
  SafeImage,
  CompanionLineArt,
  SculpturalContourAccent,
  OrganicSectionCurve,
  ClinicAccessMap,
} from '../components/Graphics';
import { AppointmentForm } from '../components/AppointmentForm';

export function HomePage() {
  const { navigate } = useRouter();
  const [activeFacilityIndex, setActiveFacilityIndex] = useState(0);
  const [feedbackList, setFeedbackList] = useState<AuthorisedFeedbackEntry[]>(INITIAL_FEEDBACK_ENTRIES);
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [fbName, setFbName] = useState('');
  const [fbPet, setFbPet] = useState('');
  const [fbQuote, setFbQuote] = useState('');
  const [fbConsent, setFbConsent] = useState(false);
  const [fbError, setFbError] = useState('');

  usePageSEO(
    'Verbena Veterinary Clinic | Compassionate Modern Pet Healthcare',
    'Compassionate veterinary consultations, preventive pet healthcare, in-house diagnostics, dental care, and surgical treatment for dogs and cats.'
  );

  const featuredServices = VETERINARY_SERVICES.slice(0, 2);
  const directoryServices = VETERINARY_SERVICES.slice(2);
  const activeFacility = CLINIC_FACILITIES[activeFacilityIndex];
  const featuredArticle = BLOG_ARTICLES[1]; // Senior pet care editorial hero
  const supportingArticles = [BLOG_ARTICLES[0], BLOG_ARTICLES[2], BLOG_ARTICLES[3]];
  const currentQuote = feedbackList[activeQuoteIndex] || feedbackList[0];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbName.trim() || !fbQuote.trim()) {
      setFbError('Please provide your name (or initials) and your experience.');
      return;
    }
    if (!fbConsent) {
      setFbError('Written permission is required before displaying feedback publicly.');
      return;
    }
    const newEntry: AuthorisedFeedbackEntry = {
      id: `client-${Date.now()}`,
      quote: fbQuote.trim(),
      authorLabel: fbName.trim(),
      petContext: fbPet.trim() || 'Companion Animal Family',
      serviceCategory: 'Verified Client Submission',
      verificationStatus: 'Published with explicit consent',
    };
    const nextList = [newEntry, ...feedbackList];
    setFeedbackList(nextList);
    setActiveQuoteIndex(0);
    setFbName('');
    setFbPet('');
    setFbQuote('');
    setFbConsent(false);
    setFbError('');
    setShowFeedbackForm(false);
  };

  return (
    <div>
      {/* SECTION 1: PREMIUM EDITORIAL HERO */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 pt-10 pb-16 md:pt-14 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Typography Column */}
            <div className="lg:col-span-6 space-y-7 relative z-10">
              <p className="text-sm font-medium text-[#4A7172] tracking-normal">
                Companion Animal Medicine · Dogs &amp; Cats
              </p>

              <h1 className="text-[clamp(2.35rem,4.3vw,3.9rem)] font-bold text-[#331E36] leading-[1.08] tracking-tight max-w-xl">
                Exceptional Veterinary Care. Because Every Life Matters.
              </h1>

              <p className="text-base md:text-lg text-[#260F26]/75 leading-relaxed max-w-lg">
                Compassionate care, modern veterinary expertise, and personalised attention for the
                pets who make your family complete.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#331E36]/20 text-[#331E36] text-sm font-semibold hover:border-[#679293] hover:bg-[#EEF4F4]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>

              {/* Subtle Editorial Clinic Highlight (Unboxed, Hairline Separated) */}
              <div className="pt-6 border-t border-[#93A8AC]/30 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg">
                <div>
                  <p className="text-xs font-medium text-[#9B6A6C]">Consultation Approach</p>
                  <p className="text-sm font-semibold text-[#331E36] mt-1">
                    Calm, separate spaces for dogs &amp; cats
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#4A7172]">Standard Clinic Hours</p>
                  <p className="text-sm font-semibold text-[#331E36] tabular-nums mt-1">
                    Mon–Fri 08:30–19:00 · Sat 09:00–16:00
                  </p>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Organic Image Composition */}
            <div className="lg:col-span-6 relative">
              {/* Architectural Deep Plum Organic Backing Layer */}
              <div
                className="absolute -inset-y-4 -right-6 left-10 bg-[#331E36] mask-pebble-soft opacity-95 hidden sm:block"
                aria-hidden="true"
              />
              {/* Soft Botanical Teal Subtle Halo */}
              <div
                className="absolute -bottom-8 -left-6 w-48 h-48 rounded-full bg-[#679293]/18 blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Primary Hero Photograph with Curved Architectural Mask */}
              <div className="relative z-10 overflow-hidden rounded-[2rem] sm:rounded-tl-[5.5rem] sm:rounded-br-[5.5rem] sm:rounded-tr-[1.5rem] sm:rounded-bl-[1.5rem] shadow-xl aspect-[4/3]">
                <SafeImage
                  src={MEDIA.heroVetDogCat}
                  alt="Compassionate veterinarian in deep plum clinical coat caring for a happy golden retriever and calm British shorthair cat"
                  eager
                  objectPosition="object-left"
                  containerClassName="w-full h-full"
                />
              </div>

              {/* Subtle Sculptural 3D-Inspired Accent */}
              <div className="absolute -top-8 -right-4 z-20 hidden md:block pointer-events-none">
                <SculpturalContourAccent className="w-24 h-24" />
              </div>

              {/* Quiet Editorial Appointment Highlight Overlay */}
              <div className="relative sm:absolute sm:-bottom-6 sm:left-4 z-20 mt-4 sm:mt-0 bg-white border border-[#93A8AC]/30 rounded-2xl px-5 py-4 shadow-md max-w-xs">
                <p className="text-xs font-medium text-[#9B6A6C]">New Patients Welcomed</p>
                <p className="text-sm font-semibold text-[#331E36] mt-0.5 leading-snug">
                  Unhurried 30–45 minute consultations tailored to your pet’s comfort.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/book-appointment')}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A7172] hover:text-[#331E36] transition-colors cursor-pointer"
                >
                  <span>Reserve a visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST & CLINIC HIGHLIGHTS (HORIZONTAL ARCHITECTURAL BAND) */}
      <section className="border-y border-[#93A8AC]/25 bg-[#FFFFFF]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#93A8AC]/25">
            {[
              {
                num: '01',
                icon: Stethoscope,
                title: 'Experienced Veterinary Team',
                desc: 'Dedicated companion animal clinicians focused on clear communication and calm handling.',
              },
              {
                num: '02',
                icon: Microscope,
                title: 'Modern Diagnostic Facilities',
                desc: 'In-house laboratory assessment and diagnostic imaging designed for timely answers.',
              },
              {
                num: '03',
                icon: ShieldCheck,
                title: 'Preventive Pet Healthcare',
                desc: 'Life-stage wellness plans, immunisations, dental checks, and nutritional guidance.',
              },
              {
                num: '04',
                icon: HeartHandshake,
                title: 'Compassionate Treatment',
                desc: 'Individualised pain management, gentle examinations, and respectful family support.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.num} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-[#9B6A6C] tabular-nums">{item.num}</span>
                    <Icon className="w-5 h-5 text-[#679293]" strokeWidth={1.6} />
                  </div>
                  <h2 className="text-base font-bold text-[#331E36]">{item.title}</h2>
                  <p className="text-sm text-[#260F26]/70 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: WELCOME TO OUR VETERINARY CLINIC (EDITORIAL OVERLAPPING SPLIT) */}
      <section className="bg-[#F2F5F6] py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Editorial Visual Collage */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-10 sm:col-span-9">
                  <div className="overflow-hidden mask-arch-editorial aspect-[4/4.3] shadow-sm">
                    <SafeImage
                      src={MEDIA.welcomeVetCare}
                      alt="Veterinarian kneeling gently beside a relaxed golden retriever in a sunlit consultation room"
                      containerClassName="w-full h-full"
                    />
                  </div>
                </div>
                <div className="col-span-12 sm:col-span-6 sm:-ml-24 -mt-10 sm:mt-0 sm:mb-8 relative z-10 bg-white border border-[#93A8AC]/30 rounded-2xl p-5 shadow-sm">
                  <CompanionLineArt className="w-full h-24" />
                  <p className="text-xs text-[#260F26]/70 mt-2 leading-relaxed">
                    Designed from the floor up to reduce noise, clinical scent stress, and visual overwhelm for dogs and cats.
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#4A7172]">Welcome to {CLINIC_INFO.fullName}</p>
              <h2 className="text-3xl md:text-[2.65rem] font-bold text-[#331E36] leading-[1.14]">
                More Than Healthcare. A Lifetime of Care for Your Pets.
              </h2>
              <p className="text-base text-[#260F26]/80 leading-relaxed">
                A veterinary visit should never feel hurried or intimidating. We built our practice
                around a simple clinical principle: when a dog or cat feels genuinely safe, every
                examination is calmer, every diagnostic finding is clearer, and every care decision
                becomes easier for their family.
              </p>
              <p className="text-base text-[#260F26]/75 leading-relaxed">
                From your puppy or kitten’s earliest milestones through adult preventive care,
                dental health, surgical support, and dignified senior years, we listen first and
                explain every recommendation with honesty and warmth.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Discover Our Clinic</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/facilities')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#331E36] hover:text-[#4A7172] transition-colors cursor-pointer"
                >
                  <span>Tour our clinical spaces</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OrganicSectionCurve topColor="#F2F5F6" bottomColor="#FFFFFF" />

      {/* SECTION 4: VETERINARY SERVICES (ASYMMETRIC FEATURED + EDITORIAL DIRECTORY) */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#9B6A6C]">Veterinary Services</p>
              <h2 className="text-3xl md:text-[2.75rem] font-bold text-[#331E36] leading-[1.12]">
                Complete Care for Every Stage of Their Life.
              </h2>
            </div>
            <div className="max-w-md space-y-3">
              <p className="text-sm text-[#260F26]/70 leading-relaxed">
                Each service combines thorough veterinary assessment with transparent guidance so
                you always know what to expect before, during, and after every visit.
              </p>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A7172] hover:text-[#331E36] transition-colors cursor-pointer"
              >
                <span>View all 10 veterinary services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Top Asymmetric Featured Service Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-stretch">
            {featuredServices.map((service, idx) => (
              <div
                key={service.slug}
                onClick={() => navigate(service.dedicatedPagePath || `/services/${service.slug}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(service.dedicatedPagePath || `/services/${service.slug}`);
                  }
                }}
                className={`${
                  idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                } group relative overflow-hidden rounded-3xl min-h-[380px] flex flex-col justify-end cursor-pointer`}
              >
                <div className="absolute inset-0">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    containerClassName="w-full h-full"
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#260F26]/90 via-[#260F26]/35 to-transparent" />
                </div>

                <div className="relative z-10 p-7 md:p-9 text-white space-y-3">
                  <p className="text-xs font-medium text-[#E5ECEE] tabular-nums">
                    {service.number} · {service.category}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold leading-tight">{service.title}</h3>
                  <p className="text-sm text-white/85 max-w-lg leading-relaxed">{service.summary}</p>
                  <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#93A8AC] transition-colors">
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Editorial Numbered Services Directory (03 – 10) */}
          <div className="border-t border-[#93A8AC]/30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {directoryServices.map((service) => (
                <div
                  key={service.slug}
                  className="py-7 border-b border-[#93A8AC]/25 flex flex-col sm:flex-row sm:items-start justify-between gap-4 group"
                >
                  <div className="space-y-2 max-w-md">
                    <div className="flex items-center gap-3 text-xs text-[#260F26]/55 tabular-nums">
                      <span className="font-semibold text-[#9B6A6C]">{service.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{service.category}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#331E36] group-hover:text-[#4A7172] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#260F26]/70 leading-relaxed">{service.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(service.dedicatedPagePath || `/services/${service.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#331E36] hover:text-[#4A7172] transition-colors cursor-pointer whitespace-nowrap shrink-0 sm:mt-6"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4 text-[#679293]" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MEET OUR VETERINARY DOCTORS (STAGGERED EDITORIAL PORTRAITS) */}
      <section className="bg-[#F2F5F6]/70 py-20 md:py-28 border-t border-[#93A8AC]/20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-sm font-medium text-[#4A7172]">Our Veterinary Team</p>
              <h2 className="text-3xl md:text-[2.75rem] font-bold text-[#331E36] leading-[1.12]">
                Meet the People Behind Their Care.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm text-[#260F26]/75 leading-relaxed">
                Our clinical roles reflect verified areas of veterinary focus. Statutory clinician
                registrations, academic degrees, and full names are published directly upon clinic
                credential verification.
              </p>
              <button
                type="button"
                onClick={() => navigate('/doctors')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#331E36] hover:text-[#4A7172] transition-colors cursor-pointer"
              >
                <span>View full clinical team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
            {DOCTOR_PROFILES.map((doc, idx) => (
              <article
                key={doc.slug}
                className={`group ${idx === 1 ? 'md:mt-10' : ''}`}
              >
                <div
                  onClick={() => navigate(`/doctors/${doc.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/doctors/${doc.slug}`);
                    }
                  }}
                  className="overflow-hidden rounded-t-[10rem] rounded-b-2xl aspect-[3/3.8] bg-white cursor-pointer"
                >
                  <SafeImage
                    src={doc.portrait}
                    alt={doc.portraitAlt}
                    objectPosition="object-top"
                    containerClassName="w-full h-full"
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-6 space-y-3">
                  <p className="text-xs font-medium text-[#9B6A6C]">{doc.department}</p>
                  <h3 className="text-xl font-bold text-[#331E36] leading-snug">{doc.roleTitle}</h3>
                  <p className="text-xs text-[#260F26]/60 italic">{doc.credentialsNotice}</p>
                  <p className="text-sm text-[#260F26]/75 leading-relaxed">{doc.shortBio}</p>
                  <div className="pt-3 flex flex-wrap items-center gap-5 border-t border-[#93A8AC]/25">
                    <button
                      type="button"
                      onClick={() => navigate(`/doctors/${doc.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#331E36] hover:text-[#4A7172] transition-colors cursor-pointer"
                    >
                      <span>View Profile</span>
                      <ArrowUpRight className="w-4 h-4 text-[#679293]" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/book-appointment', {
                          serviceSlug: doc.preferredServiceSlug,
                          doctorRole: doc.roleTitle,
                        })
                      }
                      className="text-sm font-medium text-[#4A7172] hover:text-[#331E36] transition-colors cursor-pointer"
                    >
                      Book Consultation
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY PET PARENTS CHOOSE US (DEEP PLUM EDITORIAL STATEMENT WALL) */}
      <section className="bg-[#331E36] text-white py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Statement & Inset Photography */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#93A8AC]">Why Pet Parents Choose Us</p>
                <h2 className="text-3xl md:text-[2.75rem] font-bold leading-[1.12] tracking-wide">
                  Care That Begins with Compassion.
                </h2>
                <p className="text-base text-white/80 leading-relaxed">
                  Clinical skill means little without patience and trust. Every protocol in our
                  clinic is built to respect your pet’s emotional comfort and keep you informed at
                  every step.
                </p>
              </div>

              <div className="overflow-hidden mask-contour-right aspect-[4/3] border border-white/10">
                <SafeImage
                  src={MEDIA.servicePreventiveDental}
                  alt="Veterinarian listening gently to a calm terrier's heart during a wellness visit"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>

            {/* Right 6-Point Editorial Commitment Ledger */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 lg:pt-4">
              {[
                {
                  num: '01',
                  title: 'Individual Attention for Every Pet',
                  text: 'We adapt examination pace, room lighting, and handling techniques to each dog or cat’s temperament rather than rushing appointments.',
                },
                {
                  num: '02',
                  title: 'Clear Communication with Pet Parents',
                  text: 'Every clinical observation, diagnostic result, and care option is explained in clear, everyday language—never hurried medical jargon.',
                },
                {
                  num: '03',
                  title: 'Preventive Healthcare Approach',
                  text: 'Focusing on baseline health, nutrition, dental care, and early screening helps protect comfort long before emergencies arise.',
                },
                {
                  num: '04',
                  title: 'Thorough Veterinary Assessment',
                  text: 'Methodical physical exams paired with objective diagnostics ensure treatment recommendations are grounded in clinical evidence.',
                },
                {
                  num: '05',
                  title: 'Comfortable, Welcoming Environment',
                  text: 'Soft acoustic finishes, natural light, and dedicated feline and canine waiting areas make entering the clinic calmer for everyone.',
                },
                {
                  num: '06',
                  title: 'Appropriate Treatment Recommendations',
                  text: 'We propose practical, tailored care plans aligned with your pet’s medical needs and transparent written estimates upfront.',
                },
              ].map((item) => (
                <div key={item.num} className="pt-6 border-t border-white/15 space-y-2.5">
                  <span className="text-xs font-semibold text-[#9B6A6C] tabular-nums">{item.num}</span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-white/75 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CLINIC FACILITIES & TECHNOLOGY (INTERACTIVE ARCHITECTURAL GALLERY) */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#4A7172]">Clinic Environment</p>
              <h2 className="text-3xl md:text-[2.75rem] font-bold text-[#331E36] leading-[1.12]">
                A Modern Space Designed Around Their Well-being.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/facilities')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#331E36]/20 text-[#331E36] text-sm font-semibold hover:bg-[#331E36] hover:text-white transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              <span>Explore Clinic Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Interactive Space Selector List */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-2">
              {CLINIC_FACILITIES.map((space, idx) => {
                const isActive = idx === activeFacilityIndex;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => setActiveFacilityIndex(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#F2F5F6] border-[#679293] shadow-xs'
                        : 'bg-white border-[#93A8AC]/25 hover:bg-[#F2F5F6]/50'
                    }`}
                    aria-pressed={isActive}
                  >
                    <p
                      className={`text-xs font-medium ${
                        isActive ? 'text-[#4A7172]' : 'text-[#260F26]/55'
                      }`}
                    >
                      0{idx + 1} · {space.zone}
                    </p>
                    <h3 className="text-base font-bold text-[#331E36] mt-1">{space.name}</h3>
                  </button>
                );
              })}
            </div>

            {/* Right Active Architectural Photograph & Overlapping Info Panel */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-6">
              <div className="relative overflow-hidden rounded-3xl aspect-[16/10] bg-[#F2F5F6]">
                <SafeImage
                  src={activeFacility.image}
                  alt={activeFacility.imageAlt}
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#F2F5F6] rounded-2xl p-6 md:p-7">
                <div className="md:col-span-7 space-y-2">
                  <p className="text-xs font-medium text-[#9B6A6C]">{activeFacility.zone}</p>
                  <h3 className="text-xl font-bold text-[#331E36]">{activeFacility.name}</h3>
                  <p className="text-sm text-[#260F26]/75 leading-relaxed">{activeFacility.summary}</p>
                </div>
                <ul className="md:col-span-5 space-y-2 text-xs text-[#260F26]/80 border-t md:border-t-0 md:border-l border-[#93A8AC]/30 pt-4 md:pt-0 md:pl-6">
                  {activeFacility.details.map((detail) => (
                    <li key={detail} className="leading-relaxed">
                      — {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: OUR CARE JOURNEY (FLOWING CURVED HORIZONTAL PATHWAY) */}
      <section className="bg-[#F2F5F6] py-20 md:py-24 border-y border-[#93A8AC]/25">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-medium text-[#4A7172]">Our Care Journey</p>
            <h2 className="text-3xl md:text-[2.6rem] font-bold text-[#331E36] leading-[1.12]">
              A Better Healthcare Experience, Step by Step.
            </h2>
          </div>

          <div className="relative">
            {/* Flowing SVG Connecting Wave (Desktop) */}
            <svg
              viewBox="0 0 1200 60"
              fill="none"
              className="hidden lg:block w-full h-12 mb-2"
              aria-hidden="true"
            >
              <path
                d="M40 30 C 180 4, 300 56, 460 30 C 620 4, 760 56, 920 30 C 1020 12, 1100 22, 1160 30"
                stroke="#679293"
                strokeWidth="1.75"
                strokeDasharray="6 6"
              />
              {[40, 320, 600, 880, 1160].map((cx, i) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy="30"
                  r="7"
                  fill={i % 2 === 0 ? '#331E36' : '#9B6A6C'}
                />
              ))}
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {CARE_JOURNEY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#93A8AC]/25 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-2xl font-bold text-[#679293] tabular-nums">{item.step}</span>
                    <h3 className="text-base font-bold text-[#331E36] mt-4">{item.title}</h3>
                    <p className="text-sm text-[#260F26]/70 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: PET HEALTH TIPS & EDUCATIONAL BLOG (MAGAZINE LAYOUT) */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <p className="text-sm font-medium text-[#9B6A6C]">Pet Health Journal</p>
              <h2 className="text-3xl md:text-[2.65rem] font-bold text-[#331E36] leading-[1.12]">
                Helping You Make Better Decisions for Their Health.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#331E36] hover:text-[#4A7172] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Read all articles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Featured Magazine Story */}
            <article
              onClick={() => navigate(`/blog/${featuredArticle.slug}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(`/blog/${featuredArticle.slug}`);
                }
              }}
              className="lg:col-span-7 group cursor-pointer space-y-5"
            >
              <div className="overflow-hidden rounded-3xl aspect-[16/10]">
                <SafeImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  containerClassName="w-full h-full"
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#260F26]/60">
                  <span className="font-semibold text-[#4A7172]">{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.publishedLabel}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#331E36] group-hover:text-[#4A7172] transition-colors leading-snug">
                  {featuredArticle.title}
                </h3>
                <p className="text-base text-[#260F26]/75 leading-relaxed max-w-2xl">
                  {featuredArticle.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#331E36] pt-1">
                  <span>Read article</span>
                  <ArrowUpRight className="w-4 h-4 text-[#679293]" />
                </span>
              </div>
            </article>

            {/* Supporting Editorial List */}
            <div className="lg:col-span-5 divide-y divide-[#93A8AC]/25 border-t lg:border-t-0 border-[#93A8AC]/25">
              {supportingArticles.map((article) => (
                <article
                  key={article.slug}
                  onClick={() => navigate(`/blog/${article.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/blog/${article.slug}`);
                    }
                  }}
                  className="py-6 first:lg:pt-0 group cursor-pointer grid grid-cols-12 gap-4 items-center"
                >
                  <div className="col-span-4 overflow-hidden rounded-2xl aspect-[4/3]">
                    <SafeImage
                      src={article.image}
                      alt={article.imageAlt}
                      containerClassName="w-full h-full"
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="col-span-8 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#260F26]/55">
                      <span className="font-medium text-[#9B6A6C]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#331E36] group-hover:text-[#4A7172] transition-colors leading-snug">
                      {article.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: TESTIMONIALS & PET PARENT STORIES (EDITORIAL VERIFIED QUOTE SHOWCASE) */}
      <section className="bg-[#331E36] text-white py-20 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-sm font-medium text-[#93A8AC]">Verified Client Feedback</p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-wide">
                Loved by Pets. Trusted by Their Families.
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                We only publish authentic experiences from real pet parents with explicit written
                authorisation. Share your visit feedback below to preview how verified client
                stories appear.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveQuoteIndex((prev) => (prev - 1 + feedbackList.length) % feedbackList.length)
                  }
                  aria-label="Previous client story"
                  className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveQuoteIndex((prev) => (prev + 1) % feedbackList.length)}
                  aria-label="Next client story"
                  className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-white/60 tabular-nums ml-2">
                  {activeQuoteIndex + 1} / {feedbackList.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="bg-white/6 border border-white/14 rounded-3xl p-8 md:p-11 space-y-6">
                <p className="text-xs font-medium text-[#93A8AC]">
                  {currentQuote.verificationStatus} · {currentQuote.serviceCategory}
                </p>
                <blockquote className="text-xl md:text-2xl font-medium text-white leading-relaxed">
                  “{currentQuote.quote}”
                </blockquote>
                <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-bold text-white">{currentQuote.authorLabel}</p>
                    <p className="text-xs text-white/70 mt-0.5">{currentQuote.petContext}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowFeedbackForm((prev) => !prev)}
                    className="px-5 py-2.5 rounded-xl bg-[#9B6A6C] text-white text-xs font-semibold hover:bg-[#805254] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
                  >
                    {showFeedbackForm ? 'Close Feedback Form' : 'Share Authorised Feedback'}
                  </button>
                </div>

                {showFeedbackForm && (
                  <form
                    onSubmit={handleFeedbackSubmit}
                    className="pt-6 border-t border-white/15 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={fbName}
                        onChange={(e) => setFbName(e.target.value)}
                        placeholder="Authorised name or initials"
                        className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#679293]"
                      />
                      <input
                        type="text"
                        value={fbPet}
                        onChange={(e) => setFbPet(e.target.value)}
                        placeholder="Pet name & species (optional)"
                        className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#679293]"
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={fbQuote}
                      onChange={(e) => setFbQuote(e.target.value)}
                      placeholder="Share your genuine experience with our veterinary care team..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#679293]"
                    />
                    <label className="flex items-start gap-2.5 text-xs text-white/80 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={fbConsent}
                        onChange={(e) => setFbConsent(e.target.checked)}
                        className="mt-0.5 accent-[#679293]"
                      />
                      <span>
                        I authorise Verbena Veterinary Clinic to display this verified feedback on the clinic website.
                      </span>
                    </label>
                    {fbError && <p className="text-xs text-[#F7F1F1] font-medium">{fbError}</p>}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#679293] text-white text-xs font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Submit Authorised Feedback</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: APPOINTMENT BOOKING CTA */}
      <section id="book-section" className="bg-[#F2F5F6] py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <p className="text-sm font-medium text-[#4A7172]">Schedule a Consultation</p>
              <h2 className="text-3xl md:text-[2.7rem] font-bold text-[#331E36] leading-[1.12]">
                Their Health Can’t Wait. Let’s Take the First Step.
              </h2>
              <p className="text-base text-[#260F26]/75 leading-relaxed">
                Book a veterinary consultation and give your pet the attention and care they
                deserve. Whether it is a routine wellness exam, dental check, or an urgent
                question, our team responds promptly.
              </p>

              <div className="pt-4 border-t border-[#93A8AC]/35 space-y-3 text-sm text-[#260F26]/80">
                <p className="font-semibold text-[#331E36]">What happens after you submit?</p>
                <p>1. Our reception team reviews your pet’s needs and preferred window.</p>
                <p>2. We confirm your exact slot and share simple visit-preparation tips.</p>
                <p>3. Calm-handling requests for anxious dogs or cats are noted ahead of arrival.</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: CONTACT & LOCATION */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Clinic Photo + Structured Contact Information */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="overflow-hidden rounded-3xl aspect-[16/10]">
                <SafeImage
                  src={MEDIA.facilityWaitingLounge}
                  alt="Sunlit Verbena Veterinary Clinic reception and calm waiting lounge"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-sm font-medium text-[#9B6A6C]">Visit or Reach Us</p>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#331E36] mt-1">
                    Contact &amp; Clinic Location
                  </h2>
                </div>

                <div className="space-y-3.5 text-sm text-[#260F26]/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#679293] shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-[#331E36]">{CLINIC_INFO.addressLine}</p>
                      <p className="text-xs text-[#260F26]/60 mt-0.5">{CLINIC_INFO.cityRegion}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#679293] shrink-0" />
                    <span>{CLINIC_INFO.phoneDisplay}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#679293] shrink-0" />
                    <span>{CLINIC_INFO.emailDisplay}</span>
                  </div>
                  <div className="flex items-start gap-3 pt-2 border-t border-[#93A8AC]/25">
                    <Clock className="w-4 h-4 text-[#9B6A6C] shrink-0 mt-0.5" />
                    <div className="w-full space-y-1 text-xs tabular-nums">
                      {CLINIC_INFO.hours.map((row) => (
                        <div key={row.day} className="flex justify-between gap-4">
                          <span className="text-[#260F26]/70">{row.day}</span>
                          <span className="font-semibold text-[#331E36]">{row.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/book-appointment')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EEF4F4] text-[#331E36] text-sm font-semibold hover:bg-[#4A7172] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp &amp; Contact</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Architectural Access Map */}
            <div className="lg:col-span-7">
              <ClinicAccessMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
