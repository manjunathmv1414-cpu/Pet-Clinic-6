import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  ArrowUpRight,
  Phone,
  Mail,
  Clock,
  MapPin,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { BrandMark } from './Graphics';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../data/clinicData';

const FEATURED_DROPDOWN_LINKS = [
  { label: 'All Veterinary Services', path: '/services', desc: 'Complete clinical directory across every life stage' },
  { label: 'Preventive Healthcare', path: '/preventive-healthcare', desc: 'Wellness exams, vaccinations & life-stage plans' },
  { label: 'Pet Diagnostics & Lab', path: '/diagnostics', desc: 'In-house laboratory panels & diagnostic imaging' },
  { label: 'Surgery & Treatment', path: '/surgery-and-treatment', desc: 'Soft-tissue procedures, anaesthesia & recovery' },
  { label: 'Dental Care', path: '/services/dental-care', desc: 'Oral grading, ultrasonic scaling & home guidance' },
  { label: 'Senior Pet Care', path: '/services/senior-pet-care', desc: 'Mobility comfort & twice-yearly senior reviews' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { path, navigate } = useRouter();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
        setWhatsappOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLink = (to: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  const isServicesActive =
    path.startsWith('/services') ||
    path === '/diagnostics' ||
    path === '/surgery-and-treatment' ||
    path === '/preventive-healthcare';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#260F26]">
      {/* Sticky Top Navigation Bar — Strict 3-Zone Contract */}
      <header
        className={`sticky top-0 z-40 h-16 md:h-[74px] transition-colors duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#93A8AC]/25'
            : 'bg-white border-b border-[#93A8AC]/18'
        }`}
      >
        <div className="max-w-[1360px] mx-auto h-full px-5 md:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLink('/')}
            className="inline-flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0 group"
          >
            <BrandMark className="w-7 h-7 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-[family-name:var(--font-display)] text-[17px] font-bold tracking-tight text-[#331E36]">
              {CLINIC_INFO.name}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            <button
              type="button"
              onClick={() => handleLink('/')}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                path === '/'
                  ? 'text-[#331E36] border-[#679293]'
                  : 'text-[#260F26]/75 border-transparent hover:text-[#331E36] hover:border-[#93A8AC]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLink('/about')}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                path === '/about'
                  ? 'text-[#331E36] border-[#679293]'
                  : 'text-[#260F26]/75 border-transparent hover:text-[#331E36] hover:border-[#93A8AC]'
              }`}
            >
              About
            </button>

            {/* Accessible Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                  isServicesActive
                    ? 'text-[#331E36] border-[#679293]'
                    : 'text-[#260F26]/75 border-transparent hover:text-[#331E36] hover:border-[#93A8AC]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180 text-[#679293]' : ''
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[520px] bg-white border border-[#93A8AC]/30 rounded-2xl shadow-xl p-5 grid grid-cols-2 gap-2"
                >
                  {FEATURED_DROPDOWN_LINKS.map((item) => (
                    <button
                      key={item.path}
                      role="menuitem"
                      type="button"
                      onClick={() => handleLink(item.path)}
                      className="text-left p-3 rounded-xl hover:bg-[#F2F5F6] transition-colors cursor-pointer group"
                    >
                      <p className="text-sm font-semibold text-[#331E36] group-hover:text-[#4A7172] transition-colors">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#260F26]/65 mt-0.5 leading-snug">{item.desc}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLink('/doctors')}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                path.startsWith('/doctors')
                  ? 'text-[#331E36] border-[#679293]'
                  : 'text-[#260F26]/75 border-transparent hover:text-[#331E36] hover:border-[#93A8AC]'
              }`}
            >
              Doctors
            </button>
            <button
              type="button"
              onClick={() => handleLink('/facilities')}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                path === '/facilities'
                  ? 'text-[#331E36] border-[#679293]'
                  : 'text-[#260F26]/75 border-transparent hover:text-[#331E36] hover:border-[#93A8AC]'
              }`}
            >
              Facilities
            </button>
            <button
              type="button"
              onClick={() => handleLink('/blog')}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                path.startsWith('/blog')
                  ? 'text-[#331E36] border-[#679293]'
                  : 'text-[#260F26]/75 border-transparent hover:text-[#331E36] hover:border-[#93A8AC]'
              }`}
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => handleLink('/contact')}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                path === '/contact'
                  ? 'text-[#331E36] border-[#679293]'
                  : 'text-[#260F26]/75 border-transparent hover:text-[#331E36] hover:border-[#93A8AC]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Single Primary Action (+ Mobile Menu Trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLink('/book-appointment')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#331E36] hover:bg-[#F2F5F6] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-[#93A8AC]/30 shadow-lg px-5 py-6 space-y-5 max-h-[82vh] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'About the Clinic', to: '/about' },
                { label: 'All Veterinary Services', to: '/services' },
                { label: 'Preventive Healthcare', to: '/preventive-healthcare' },
                { label: 'Pet Diagnostics', to: '/diagnostics' },
                { label: 'Surgery & Treatment', to: '/surgery-and-treatment' },
                { label: 'Our Veterinary Doctors', to: '/doctors' },
                { label: 'Facilities & Clinic Gallery', to: '/facilities' },
                { label: 'Pet Health Blog', to: '/blog' },
                { label: 'Pet Health FAQs', to: '/faqs' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleLink(item.to)}
                  className={`text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    path === item.to
                      ? 'bg-[#F2F5F6] text-[#331E36] font-semibold'
                      : 'text-[#260F26]/80 hover:bg-[#F2F5F6]/70'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-[#93A8AC]/25">
              <button
                type="button"
                onClick={() => handleLink('/book-appointment')}
                className="w-full py-3.5 px-5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer"
              >
                Book an Appointment
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Section 13: Premium Dark Aubergine Footer */}
      <footer className="bg-[#260F26] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/12">
            {/* Brand Intro */}
            <div className="lg:col-span-4 space-y-5 pr-4">
              <button
                type="button"
                onClick={() => handleLink('/')}
                className="inline-flex items-center gap-2.5 cursor-pointer"
              >
                <BrandMark light className="w-8 h-8" />
                <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
                  {CLINIC_INFO.fullName}
                </span>
              </button>
              <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                Modern companion animal healthcare built around calm handling, diagnostic clarity, and
                thoughtful lifelong partnerships with dogs, cats, and the families who love them.
              </p>
              <div className="pt-1 flex items-center gap-5 text-xs font-medium text-white/75">
                <a
                  href="#instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink('/contact');
                  }}
                  className="hover:text-[#93A8AC] transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true" className="text-white/25">/</span>
                <a
                  href="#linkedin"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink('/contact');
                  }}
                  className="hover:text-[#93A8AC] transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="text-white/25">/</span>
                <a
                  href="#facebook"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink('/contact');
                  }}
                  className="hover:text-[#93A8AC] transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-semibold text-[#93A8AC]">Clinic</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About the Clinic', to: '/about' },
                  { label: 'Our Veterinary Doctors', to: '/doctors' },
                  { label: 'Facilities & Gallery', to: '/facilities' },
                  { label: 'Pet Health Blog', to: '/blog' },
                  { label: 'Pet Health FAQs', to: '/faqs' },
                  { label: 'Book Appointment', to: '/book-appointment' },
                ].map((item) => (
                  <li key={item.to}>
                    <button
                      type="button"
                      onClick={() => handleLink(item.to)}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Veterinary Services */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-sm font-semibold text-[#93A8AC]">Veterinary Services</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {VETERINARY_SERVICES.slice(0, 7).map((service) => (
                  <li key={service.slug}>
                    <button
                      type="button"
                      onClick={() => handleLink(service.dedicatedPagePath || `/services/${service.slug}`)}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {service.shortTitle}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => handleLink('/services')}
                    className="text-[#9B6A6C] hover:text-white transition-colors cursor-pointer font-medium"
                  >
                    View all 10 services
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact & Opening Hours */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-sm font-semibold text-[#93A8AC]">Contact & Hours</h3>
              <div className="space-y-3 text-sm text-white/75">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#679293] shrink-0 mt-0.5" />
                  <span>{CLINIC_INFO.addressLine}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#679293] shrink-0 mt-0.5" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#679293] shrink-0 mt-0.5" />
                  <span>{CLINIC_INFO.emailDisplay}</span>
                </p>
                <div className="pt-2 border-t border-white/10 space-y-1.5">
                  <p className="flex items-center gap-2 text-xs font-medium text-[#93A8AC]">
                    <Clock className="w-3.5 h-3.5 text-[#9B6A6C]" />
                    <span>Standard Consultation Hours</span>
                  </p>
                  {CLINIC_INFO.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-2 text-xs text-white/70 tabular-nums">
                      <span>{h.day}</span>
                      <span className="text-white/90">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.fullName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => handleLink('/privacy-policy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => handleLink('/terms-and-conditions')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms & Conditions
              </button>
              <button
                type="button"
                onClick={() => handleLink('/faqs')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                FAQs
              </button>
              <button
                type="button"
                onClick={() => handleLink('/404')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                404 Page
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Enquiry Button */}
      <div className="fixed bottom-5 right-5 z-30">
        {whatsappOpen && (
          <div className="mb-3 w-72 bg-white border border-[#93A8AC]/35 rounded-2xl shadow-xl p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[#4A7172]">Quick Clinic Message</p>
                <h4 className="text-sm font-bold text-[#331E36] mt-0.5">WhatsApp Reception</h4>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappOpen(false)}
                aria-label="Close WhatsApp enquiry box"
                className="p-1 rounded-md text-[#260F26]/50 hover:text-[#331E36] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#260F26]/70 mt-2 leading-relaxed">
              Have a question about preparing your pet for a consultation or checking appointment availability?
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setWhatsappOpen(false);
                  handleLink('/book-appointment');
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#4A7172] text-white text-xs font-semibold hover:bg-[#331E36] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <span>Start Appointment Request</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setWhatsappOpen(false);
                  handleLink('/contact');
                }}
                className="w-full py-2 px-4 rounded-xl bg-[#F2F5F6] text-[#331E36] text-xs font-medium hover:bg-[#E5ECEE] transition-colors cursor-pointer"
              >
                View Clinic Contact Details
              </button>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setWhatsappOpen((prev) => !prev)}
          aria-label="Open WhatsApp clinic reception enquiry"
          className="w-12 h-12 rounded-full bg-[#4A7172] text-white shadow-lg hover:bg-[#331E36] transition-colors flex items-center justify-center cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
