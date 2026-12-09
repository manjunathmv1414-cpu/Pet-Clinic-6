import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Search,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  X,
  Maximize2,
} from 'lucide-react';
import { useRouter, usePageSEO } from '../context/RouterContext';
import {
  MEDIA,
  CLINIC_INFO,
  CLINIC_FACILITIES,
  BLOG_ARTICLES,
  FAQ_ITEMS,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import { SafeImage, ClinicAccessMap, CompanionLineArt } from '../components/Graphics';
import { AppointmentForm } from '../components/AppointmentForm';

/* ============================================================================
   FACILITIES & CLINIC GALLERY (/facilities)
============================================================================ */
export function FacilitiesPage() {
  const { navigate } = useRouter();
  const [selectedSpace, setSelectedSpace] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; title: string } | null>(null);

  usePageSEO(
    'Clinic Facilities & Gallery | Verbena Veterinary Clinic',
    'Explore Verbena Veterinary Clinic’s calm waiting lounge, private consultation suites, diagnostic laboratory, surgical suite, and quiet recovery areas.'
  );

  const zones = ['All', ...CLINIC_FACILITIES.map((f) => f.zone)];
  const items =
    selectedSpace === 'All'
      ? CLINIC_FACILITIES
      : CLINIC_FACILITIES.filter((f) => f.zone === selectedSpace);

  return (
    <div>
      <section className="bg-[#F2F5F6] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 space-y-6">
          <p className="text-sm font-medium text-[#4A7172]">Clinic Spaces &amp; Architecture</p>
          <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#331E36] leading-[1.08] max-w-3xl">
            Designed Around Calm Movement, Hygiene, and Daylight.
          </h1>
          <p className="text-base md:text-lg text-[#260F26]/75 max-w-2xl leading-relaxed">
            Every area in our clinic is planned for companion-animal comfort—separating canine and
            feline sensory zones while giving clinicians clean, well-lit spaces for thorough care.
          </p>

          <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-[#93A8AC]/25 rounded-xl w-fit">
            {zones.map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedSpace(zone)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedSpace === zone
                    ? 'bg-[#331E36] text-white'
                    : 'text-[#331E36]/75 hover:bg-[#F2F5F6]'
                }`}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 space-y-16">
          {items.map((facility, idx) => (
            <div
              key={facility.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-7 relative group ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden rounded-3xl aspect-[16/10] bg-[#F2F5F6]">
                  <SafeImage
                    src={facility.image}
                    alt={facility.imageAlt}
                    containerClassName="w-full h-full"
                    className="transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: facility.image,
                      alt: facility.imageAlt,
                      title: facility.name,
                    })
                  }
                  aria-label={`View full size photo of ${facility.name}`}
                  className="absolute bottom-4 right-4 px-3.5 py-2 rounded-xl bg-white/95 text-[#331E36] text-xs font-semibold shadow-sm hover:bg-[#331E36] hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand View</span>
                </button>
              </div>

              <div className={`lg:col-span-5 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-xs font-semibold text-[#9B6A6C]">
                  0{idx + 1} · {facility.zone}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-[#331E36]">{facility.name}</h2>
                <p className="text-base text-[#260F26]/75 leading-relaxed">{facility.summary}</p>
                <ul className="pt-3 border-t border-[#93A8AC]/25 space-y-2 text-sm text-[#260F26]/80">
                  {facility.details.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="p-8 md:p-12 rounded-3xl bg-[#331E36] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl font-bold">Would You Like to Visit With Your Pet?</h2>
              <p className="text-sm text-white/75 leading-relaxed">
                We welcome calm introductory visits for puppies, kittens, or sensitive pets prior to
                their first clinical consultation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/book-appointment')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#679293] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-[#260F26]/90 backdrop-blur-xs flex items-center justify-center p-5"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <div
            className="max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#93A8AC]/25">
              <p className="text-sm font-bold text-[#331E36]">{lightboxImage.title}</p>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close expanded view"
                className="p-1.5 rounded-lg text-[#331E36] hover:bg-[#F2F5F6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/10] bg-[#F2F5F6]">
              <SafeImage
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                containerClassName="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   PET HEALTH BLOG LISTING (/blog)
============================================================================ */
export function BlogPage() {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  usePageSEO(
    'Pet Health Blog & Guides | Verbena Veterinary Clinic',
    'Practical veterinary education on dog and cat vaccinations, nutrition, dental care, dermatology, senior wellness, and recognising urgent symptoms.'
  );

  const categories = [
    'All',
    'Preventive Care',
    'Senior Care',
    'Nutrition',
    'Dental Health',
    'Dermatology',
    'Urgent Signs',
  ];

  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchesCat = activeCategory === 'All' || article.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <section className="bg-[#F2F5F6] py-16 md:py-22 border-b border-[#93A8AC]/25">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-sm font-medium text-[#9B6A6C]">Pet Health Journal</p>
              <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#331E36] leading-[1.08]">
                Helping You Make Better Decisions for Their Health.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <label htmlFor="blog-search" className="sr-only">
                Search pet health articles
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#679293] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search vaccinations, dental, senior care..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-[#93A8AC]/40 text-sm text-[#260F26] focus:outline-none focus:border-[#679293]"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-[#93A8AC]/25 rounded-xl w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#331E36] text-white'
                    : 'text-[#331E36]/75 hover:bg-[#F2F5F6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-22">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8">
          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-4 bg-[#F2F5F6] rounded-3xl p-8">
              <p className="text-lg font-bold text-[#331E36]">No matching articles found</p>
              <p className="text-sm text-[#260F26]/70">
                Try clearing your search term or selecting another pet-care topic.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#331E36] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filtered.map((article) => (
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
                  className="group cursor-pointer flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-2xl aspect-[4/3]">
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt}
                        containerClassName="w-full h-full"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#260F26]/60">
                      <span className="font-semibold text-[#4A7172]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="text-xl font-bold text-[#331E36] group-hover:text-[#4A7172] transition-colors leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm text-[#260F26]/75 leading-relaxed">{article.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#331E36] pt-2">
                    <span>Read full guide</span>
                    <ArrowUpRight className="w-4 h-4 text-[#679293]" />
                  </span>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   INDIVIDUAL BLOG ARTICLE (/blog/:slug)
============================================================================ */
export function BlogArticlePage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const relatedService = VETERINARY_SERVICES.find((s) => s.slug === article.relatedServiceSlug);

  usePageSEO(
    `${article.title} | Verbena Veterinary Clinic`,
    article.excerpt
  );

  return (
    <article className="bg-white py-12 md:py-20">
      <div className="max-w-[1040px] mx-auto px-5 md:px-8">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4A7172] hover:text-[#331E36] transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pet Health Blog</span>
        </button>

        <header className="space-y-5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-[#260F26]/65">
            <span className="font-semibold text-[#9B6A6C]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
          </div>
          <h1 className="text-[clamp(2rem,3.8vw,3.15rem)] font-bold text-[#331E36] leading-[1.12]">
            {article.title}
          </h1>
          <p className="text-lg text-[#260F26]/75 leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="mt-10 overflow-hidden rounded-3xl aspect-[16/9]">
          <SafeImage
            src={article.image}
            alt={article.imageAlt}
            eager
            containerClassName="w-full h-full"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            {/* Key Clinical Takeaway */}
            <div className="p-6 md:p-7 rounded-2xl bg-[#F2F5F6] border border-[#93A8AC]/30 space-y-2">
              <p className="text-xs font-semibold text-[#4A7172]">Clinical Key Takeaway</p>
              <p className="text-sm md:text-base text-[#331E36] font-medium leading-relaxed">
                {article.keyTakeaway}
              </p>
            </div>

            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-2xl font-bold text-[#331E36]">{sec.heading}</h2>
                <p className="text-base text-[#260F26]/80 leading-relaxed">{sec.body}</p>
              </section>
            ))}

            <p className="text-xs text-[#260F26]/55 pt-6 border-t border-[#93A8AC]/25 leading-relaxed">
              Educational guidance only: every dog and cat has individual health needs. Please
              consult a qualified veterinarian for diagnosis and tailored treatment advice.
            </p>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            {relatedService && (
              <div className="p-6 rounded-2xl bg-[#331E36] text-white space-y-4">
                <p className="text-xs font-medium text-[#93A8AC]">Related Clinical Service</p>
                <h3 className="text-lg font-bold">{relatedService.title}</h3>
                <p className="text-xs text-white/80 leading-relaxed">{relatedService.summary}</p>
                <div className="flex flex-col gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/book-appointment', { serviceSlug: relatedService.slug })
                    }
                    className="w-full py-3 px-4 rounded-xl bg-[#679293] text-white text-xs font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
                  >
                    Book {relatedService.shortTitle}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/services/${relatedService.slug}`)}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    Explore Service Details
                  </button>
                </div>
              </div>
            )}

            <div className="p-6 rounded-2xl border border-[#93A8AC]/30 space-y-4">
              <h3 className="text-sm font-bold text-[#331E36]">Related Articles</h3>
              <div className="divide-y divide-[#93A8AC]/20">
                {related.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => navigate(`/blog/${rel.slug}`)}
                    className="w-full py-3.5 text-left space-y-1 hover:text-[#4A7172] transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-[#9B6A6C] font-medium">{rel.category}</p>
                    <p className="text-sm font-semibold text-[#331E36] leading-snug">{rel.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
   PET HEALTH FAQS (/faqs)
============================================================================ */
export function FaqsPage() {
  const { navigate } = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Appointments & Visits', 'Preventive Care', 'Diagnostics & Surgery', 'Urgent & Senior Care'];

  usePageSEO(
    'Pet Health FAQs | Verbena Veterinary Clinic',
    'Answers to common pet parent questions on veterinary visits, preparing anxious pets, vaccination intervals, diagnostics, surgery comfort, and urgent care.',
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }
  );

  const visibleFaqs =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === activeCategory);

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="max-w-[1100px] mx-auto px-5 md:px-8 space-y-12">
        <div className="space-y-4 max-w-2xl">
          <p className="text-sm font-medium text-[#4A7172]">Frequently Asked Questions</p>
          <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold text-[#331E36] leading-[1.1]">
            Clear Answers Before You Step Through Our Doors.
          </h1>
          <p className="text-base text-[#260F26]/75 leading-relaxed">
            Practical guidance on preparing dogs and cats for visits, preventive care timelines,
            and surgical comfort.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 bg-[#F2F5F6] rounded-xl w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setOpenIndex(0);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#331E36] text-white'
                  : 'text-[#331E36]/75 hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-[#93A8AC]/25 border-y border-[#93A8AC]/25">
          {visibleFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-medium text-[#9B6A6C] mb-1">{faq.category}</p>
                    <h2 className="text-base md:text-lg font-bold text-[#331E36]">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#679293] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-4 text-sm md:text-base text-[#260F26]/75 leading-relaxed max-w-3xl">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-8 rounded-3xl bg-[#F2F5F6] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-[#331E36]">Still have a question about your pet?</h2>
            <p className="text-sm text-[#260F26]/75 mt-1">
              Reach out to our reception team or schedule a gentle introductory consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-5 py-3 rounded-xl border border-[#331E36]/20 text-[#331E36] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              Contact Clinic
            </button>
            <button
              type="button"
              onClick={() => navigate('/book-appointment')}
              className="px-5 py-3 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   BOOK AN APPOINTMENT (/book-appointment)
============================================================================ */
export function BookAppointmentPage() {
  const { bookingPreset } = useRouter();

  usePageSEO(
    'Book an Appointment | Verbena Veterinary Clinic',
    'Request a veterinary consultation, vaccination, diagnostic check, dental exam, or senior pet wellness review at Verbena Veterinary Clinic.'
  );

  return (
    <div className="bg-[#F2F5F6] py-14 md:py-22">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-sm font-medium text-[#4A7172]">Online Booking Request</p>
          <h1 className="text-[clamp(2.2rem,4vw,3.3rem)] font-bold text-[#331E36] leading-[1.08]">
            Book a Calm, Unhurried Veterinary Visit.
          </h1>
          <p className="text-base text-[#260F26]/75 leading-relaxed">
            Share a few details about your dog or cat and your preferred date. Our reception team
            will confirm your exact consultation time and note any fear-reduced handling requests.
          </p>

          <div className="bg-white border border-[#93A8AC]/25 rounded-2xl p-6 space-y-4">
            <h2 className="text-sm font-bold text-[#331E36]">Consultation Hours</h2>
            <div className="space-y-2 text-xs tabular-nums">
              {CLINIC_INFO.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4">
                  <span className="text-[#260F26]/70">{h.day}</span>
                  <span className="font-semibold text-[#331E36]">{h.time}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#9B6A6C] pt-2 border-t border-[#93A8AC]/20 leading-relaxed">
              If your pet is experiencing breathing difficulty, collapse, or suspected toxin
              ingestion, please call reception immediately rather than waiting for online confirmation.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm
            initialServiceSlug={bookingPreset.serviceSlug}
            initialDoctorNote={bookingPreset.doctorRole}
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   CONTACT US (/contact)
============================================================================ */
export function ContactPage() {
  const { navigate } = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Clinic Enquiry');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  usePageSEO(
    'Contact Us | Verbena Veterinary Clinic',
    'Get in touch with Verbena Veterinary Clinic for appointment questions, clinic access details, opening hours, and WhatsApp reception support.'
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !notes.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div>
      <section className="bg-white py-14 md:py-20 border-b border-[#93A8AC]/25">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-[#9B6A6C]">Contact Our Team</p>
            <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold text-[#331E36] leading-[1.08]">
              We Are Here to Listen and Guide You.
            </h1>
            <p className="text-base text-[#260F26]/75 leading-relaxed">
              Reach out with questions about preparing for your pet’s visit, transferring previous
              veterinary records, or discussing suitable care services.
            </p>

            <div className="space-y-4 pt-2 text-sm text-[#260F26]/80">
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
              <div className="flex items-start gap-3 pt-3 border-t border-[#93A8AC]/25">
                <Clock className="w-4 h-4 text-[#9B6A6C] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs tabular-nums w-full">
                  {CLINIC_INFO.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <span>{h.day}</span>
                      <span className="font-semibold text-[#331E36]">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/book-appointment')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`mailto:${CLINIC_INFO.emailDisplay}?subject=Veterinary%20Clinic%20Enquiry`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EEF4F4] text-[#331E36] text-sm font-semibold hover:bg-[#4A7172] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Direct Email Enquiry</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {sent ? (
              <div className="p-8 md:p-10 rounded-3xl bg-[#F2F5F6] border border-[#679293]/35 space-y-4">
                <div className="w-11 h-11 rounded-xl bg-white text-[#4A7172] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#331E36]">Message Received, {name}</h2>
                <p className="text-sm text-[#260F26]/75 leading-relaxed">
                  Thank you for contacting Verbena Veterinary Clinic regarding <strong>{topic}</strong>.
                  Our reception team will reply to {email} promptly during clinic hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#331E36] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="p-7 md:p-10 rounded-3xl bg-[#F2F5F6] border border-[#93A8AC]/25 space-y-5"
              >
                <h2 className="text-xl font-bold text-[#331E36]">Send a Clinic Enquiry</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#331E36] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#93A8AC]/40 text-sm focus:outline-none focus:border-[#679293]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#331E36] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#93A8AC]/40 text-sm focus:outline-none focus:border-[#679293]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-[#331E36] mb-1.5">
                    Enquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#93A8AC]/40 text-sm focus:outline-none focus:border-[#679293]"
                  >
                    <option>General Clinic Enquiry</option>
                    <option>Transferring Pet Medical Records</option>
                    <option>Preparing an Anxious Dog or Cat</option>
                    <option>Preventive Care &amp; Vaccinations</option>
                    <option>Diagnostics or Surgical Information</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-notes" className="block text-sm font-medium text-[#331E36] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How can our veterinary team help?"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#93A8AC]/40 text-sm focus:outline-none focus:border-[#679293]"
                  />
                </div>

                {error && (
                  <p className="flex items-center gap-2 text-xs font-medium text-[#805254]">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 overflow-hidden rounded-2xl aspect-[16/11]">
            <SafeImage
              src={MEDIA.facilityWaitingLounge}
              alt="Verbena Veterinary Clinic sunlit reception lounge"
              containerClassName="w-full h-full"
            />
          </div>
          <div className="lg:col-span-7">
            <ClinicAccessMap />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PRIVACY POLICY (/privacy-policy)
============================================================================ */
export function PrivacyPolicyPage() {
  usePageSEO(
    'Privacy Policy | Verbena Veterinary Clinic',
    'How Verbena Veterinary Clinic collects, protects, and manages pet parent contact information and veterinary patient records.'
  );

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="max-w-[820px] mx-auto px-5 md:px-8 space-y-8">
        <header className="space-y-3 pb-6 border-b border-[#93A8AC]/25">
          <p className="text-sm font-medium text-[#4A7172]">Legal &amp; Client Trust</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#331E36]">Privacy Policy</h1>
          <p className="text-sm text-[#260F26]/65">
            Verbena Veterinary Clinic respects the confidentiality of every pet parent and companion
            animal medical record.
          </p>
        </header>

        {[
          {
            title: '1. Information We Collect',
            body: 'When you request an appointment or submit an enquiry, we collect only the contact details (name, phone number, email address) and pet care details (species, pet name, preferred service, and clinical notes) necessary to coordinate veterinary care.',
          },
          {
            title: '2. How Your Information Is Used',
            body: 'We use your details strictly to confirm appointments, communicate clinical updates, send requested preventive care reminders, and maintain accurate veterinary patient histories.',
          },
          {
            title: '3. Client Testimonials & Pet Photography Consent',
            body: 'We never publish a client’s name, quote, or pet photograph on our website or social channels without explicit prior written authorisation from the pet parent.',
          },
          {
            title: '4. Data Security & Access Requests',
            body: 'Clinical records and client details are safeguarded under strict access controls. You may request copies of your pet’s medical history or update your communication preferences at any time via clinic reception.',
          },
        ].map((sec) => (
          <section key={sec.title} className="space-y-2">
            <h2 className="text-xl font-bold text-[#331E36]">{sec.title}</h2>
            <p className="text-sm md:text-base text-[#260F26]/75 leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   TERMS AND CONDITIONS (/terms-and-conditions)
============================================================================ */
export function TermsPage() {
  usePageSEO(
    'Terms & Conditions | Verbena Veterinary Clinic',
    'Website terms of use, appointment booking terms, and clinical educational disclaimer for Verbena Veterinary Clinic.'
  );

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="max-w-[820px] mx-auto px-5 md:px-8 space-y-8">
        <header className="space-y-3 pb-6 border-b border-[#93A8AC]/25">
          <p className="text-sm font-medium text-[#4A7172]">Legal &amp; Practice Terms</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#331E36]">Terms &amp; Conditions</h1>
          <p className="text-sm text-[#260F26]/65">
            Clear terms governing use of our website, appointment requests, and educational health guides.
          </p>
        </header>

        {[
          {
            title: '1. Educational Content Disclaimer',
            body: 'Articles, FAQs, and service descriptions on this website are provided for general educational awareness and do not substitute for an in-person clinical examination by a qualified veterinarian.',
          },
          {
            title: '2. Appointment Requests & Cancellations',
            body: 'Submitting an online appointment request initiates scheduling with our reception team. Appointments are finalised upon direct confirmation. If your plans change, please provide at least 24 hours’ notice so we can offer the slot to another pet in need.',
          },
          {
            title: '3. Urgent & Emergency Care Notice',
            body: 'Online booking forms are not monitored continuously for medical emergencies. If your dog or cat requires immediate urgent care, please telephone clinic reception directly during operating hours or contact an accredited 24-hour emergency veterinary hospital.',
          },
          {
            title: '4. Clinical Estimates & Consent',
            body: 'Before performing diagnostic tests, dental procedures, or surgery, our veterinary team provides a transparent clinical explanation and cost estimate for your informed consent.',
          },
        ].map((sec) => (
          <section key={sec.title} className="space-y-2">
            <h2 className="text-xl font-bold text-[#331E36]">{sec.title}</h2>
            <p className="text-sm md:text-base text-[#260F26]/75 leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   404 ERROR PAGE (/404 & fallback)
============================================================================ */
export function NotFoundPage() {
  const { navigate } = useRouter();
  usePageSEO(
    'Page Not Found | Verbena Veterinary Clinic',
    'The page you were looking for could not be found. Return to Verbena Veterinary Clinic home, services, or appointment booking.'
  );

  return (
    <div className="bg-[#F2F5F6] py-20 md:py-28">
      <div className="max-w-[760px] mx-auto px-5 md:px-8 text-center space-y-6">
        <div className="max-w-xs mx-auto">
          <CompanionLineArt className="w-full h-auto" />
        </div>
        <p className="text-sm font-semibold text-[#9B6A6C] tabular-nums">Error 404</p>
        <h1 className="text-3xl md:text-5xl font-bold text-[#331E36]">
          This Page Has Wandered Off-Leash.
        </h1>
        <p className="text-base text-[#260F26]/75 max-w-lg mx-auto leading-relaxed">
          The page you are looking for may have moved or no longer exists. Use one of the links
          below to return to our veterinary services or book an appointment.
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
          >
            <span>Return to Home</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="px-6 py-3.5 rounded-xl border border-[#331E36]/20 bg-white text-[#331E36] text-sm font-semibold hover:bg-[#EEF4F4] transition-colors cursor-pointer"
          >
            Explore Services
          </button>
          <button
            type="button"
            onClick={() => navigate('/book-appointment')}
            className="px-6 py-3.5 rounded-xl bg-[#679293] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
