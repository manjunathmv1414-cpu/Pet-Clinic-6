import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Calendar, ArrowRight } from 'lucide-react';
import { VETERINARY_SERVICES } from '../data/clinicData';

interface AppointmentFormProps {
  initialServiceSlug?: string;
  initialDoctorNote?: string;
  compact?: boolean;
}

interface FormState {
  petType: string;
  petName: string;
  ownerName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  serviceSlug: string;
  message: string;
}

const PET_TYPES = ['Dog', 'Cat', 'Small Mammal', 'Other'];
const TIME_WINDOWS = ['Morning (08:30 – 12:00)', 'Midday (12:00 – 15:30)', 'Late Afternoon (15:30 – 18:30)'];

export function AppointmentForm({
  initialServiceSlug,
  initialDoctorNote,
  compact = false,
}: AppointmentFormProps) {
  const [form, setForm] = useState<FormState>({
    petType: 'Dog',
    petName: '',
    ownerName: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: TIME_WINDOWS[0],
    serviceSlug: initialServiceSlug || VETERINARY_SERVICES[0].slug,
    message: initialDoctorNote ? `Preferred clinical focus: ${initialDoctorNote}` : '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceSlug) {
      setForm((prev) => ({ ...prev, serviceSlug: initialServiceSlug }));
    }
  }, [initialServiceSlug]);

  useEffect(() => {
    if (initialDoctorNote) {
      setForm((prev) => ({
        ...prev,
        message: prev.message || `Preferred clinical focus: ${initialDoctorNote}`,
      }));
    }
  }, [initialDoctorNote]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.ownerName.trim()) {
      next.ownerName = 'Please enter your full name.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please provide a valid contact phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select a preferred appointment date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refNumber = `VRB-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNumber);
  };

  const selectedService =
    VETERINARY_SERVICES.find((s) => s.slug === form.serviceSlug) || VETERINARY_SERVICES[0];

  if (submittedRef) {
    return (
      <div className="bg-white border border-[#679293]/35 rounded-2xl p-8 md:p-10">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#EEF4F4] text-[#4A7172] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#4A7172]">Appointment Request Received</p>
            <h3 className="text-2xl font-bold text-[#331E36]">
              Thank you, {form.ownerName}
            </h3>
            <p className="text-sm text-[#260F26]/75 leading-relaxed">
              Our reception team has logged your consultation request for your{' '}
              <span className="font-medium text-[#331E36]">
                {form.petName ? `${form.petName} (${form.petType})` : form.petType}
              </span>
              . We will confirm your exact appointment slot by phone or email shortly.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#93A8AC]/25 text-sm">
          <div>
            <p className="text-xs text-[#260F26]/55">Reference Number</p>
            <p className="font-semibold text-[#331E36] tabular-nums mt-0.5">{submittedRef}</p>
          </div>
          <div>
            <p className="text-xs text-[#260F26]/55">Requested Service</p>
            <p className="font-semibold text-[#331E36] mt-0.5">{selectedService.title}</p>
          </div>
          <div>
            <p className="text-xs text-[#260F26]/55">Preferred Date & Window</p>
            <p className="font-semibold text-[#331E36] tabular-nums mt-0.5">
              {form.preferredDate} · {form.preferredTime}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#260F26]/55">Contact Details</p>
            <p className="font-semibold text-[#331E36] mt-0.5 truncate">
              {form.phone} · {form.email}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#260F26]/60">
            For urgent symptoms requiring immediate triage, please telephone clinic reception directly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setErrors({});
            }}
            className="px-5 py-2.5 rounded-lg bg-[#F2F5F6] text-[#331E36] text-sm font-semibold hover:bg-[#331E36] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-[#93A8AC]/30 rounded-2xl ${compact ? 'p-6 md:p-8' : 'p-7 md:p-10'}`}
    >
      {/* Pet Type Segmented Selector */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[#331E36] mb-2.5">
          Pet Type
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-[#F2F5F6] rounded-xl">
          {PET_TYPES.map((type) => {
            const active = form.petType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, petType: type }))}
                className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#331E36] text-white shadow-xs'
                    : 'text-[#331E36]/80 hover:bg-white/80 hover:text-[#331E36]'
                }`}
                aria-pressed={active}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Owner Name */}
        <div>
          <label htmlFor="owner-name" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Pet Parent Full Name <span className="text-[#9B6A6C]">*</span>
          </label>
          <input
            id="owner-name"
            type="text"
            value={form.ownerName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, ownerName: e.target.value }));
              if (errors.ownerName) setErrors((prev) => ({ ...prev, ownerName: undefined }));
            }}
            placeholder="Your full name"
            className={`w-full px-4 py-3 rounded-xl border text-sm text-[#260F26] bg-white transition-colors focus:outline-none focus:border-[#679293] ${
              errors.ownerName ? 'border-[#9B6A6C]' : 'border-[#93A8AC]/45'
            }`}
          />
          {errors.ownerName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#805254]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.ownerName}</span>
            </p>
          )}
        </div>

        {/* Pet Name */}
        <div>
          <label htmlFor="pet-name" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Pet’s Name <span className="text-[#260F26]/45 font-normal">(Optional)</span>
          </label>
          <input
            id="pet-name"
            type="text"
            value={form.petName}
            onChange={(e) => setForm((prev) => ({ ...prev, petName: e.target.value }))}
            placeholder="e.g. Milo or Willow"
            className="w-full px-4 py-3 rounded-xl border border-[#93A8AC]/45 text-sm text-[#260F26] bg-white transition-colors focus:outline-none focus:border-[#679293]"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="owner-phone" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Phone Number <span className="text-[#9B6A6C]">*</span>
          </label>
          <input
            id="owner-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+1 (555) 000-0000"
            className={`w-full px-4 py-3 rounded-xl border text-sm text-[#260F26] bg-white transition-colors focus:outline-none focus:border-[#679293] ${
              errors.phone ? 'border-[#9B6A6C]' : 'border-[#93A8AC]/45'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#805254]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="owner-email" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Email Address <span className="text-[#9B6A6C]">*</span>
          </label>
          <input
            id="owner-email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@example.com"
            className={`w-full px-4 py-3 rounded-xl border text-sm text-[#260F26] bg-white transition-colors focus:outline-none focus:border-[#679293] ${
              errors.email ? 'border-[#9B6A6C]' : 'border-[#93A8AC]/45'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#805254]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Preferred Service */}
        <div className="md:col-span-2">
          <label htmlFor="preferred-service" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Preferred Veterinary Service
          </label>
          <select
            id="preferred-service"
            value={form.serviceSlug}
            onChange={(e) => setForm((prev) => ({ ...prev, serviceSlug: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-[#93A8AC]/45 text-sm text-[#260F26] bg-white transition-colors focus:outline-none focus:border-[#679293]"
          >
            {VETERINARY_SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.number}. {service.title}
              </option>
            ))}
          </select>
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor="preferred-date" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Preferred Appointment Date <span className="text-[#9B6A6C]">*</span>
          </label>
          <div className="relative">
            <input
              id="preferred-date"
              type="date"
              value={form.preferredDate}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, preferredDate: e.target.value }));
                if (errors.preferredDate) setErrors((prev) => ({ ...prev, preferredDate: undefined }));
              }}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#260F26] bg-white tabular-nums transition-colors focus:outline-none focus:border-[#679293] ${
                errors.preferredDate ? 'border-[#9B6A6C]' : 'border-[#93A8AC]/45'
              }`}
            />
          </div>
          {errors.preferredDate && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#805254]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.preferredDate}</span>
            </p>
          )}
        </div>

        {/* Preferred Time Window */}
        <div>
          <label htmlFor="preferred-time" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Preferred Time Window
          </label>
          <select
            id="preferred-time"
            value={form.preferredTime}
            onChange={(e) => setForm((prev) => ({ ...prev, preferredTime: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-[#93A8AC]/45 text-sm text-[#260F26] bg-white transition-colors focus:outline-none focus:border-[#679293]"
          >
            {TIME_WINDOWS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        {/* Additional Message */}
        <div className="md:col-span-2">
          <label htmlFor="appointment-message" className="block text-sm font-medium text-[#331E36] mb-1.5">
            Additional Message or Comfort Notes{' '}
            <span className="text-[#260F26]/45 font-normal">(Optional)</span>
          </label>
          <textarea
            id="appointment-message"
            rows={compact ? 3 : 4}
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
            placeholder="Share any symptoms, calm-handling preferences, or questions for our veterinary team..."
            className="w-full px-4 py-3 rounded-xl border border-[#93A8AC]/45 text-sm text-[#260F26] bg-white transition-colors focus:outline-none focus:border-[#679293] resize-y"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#260F26]/60 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#679293] shrink-0" />
          <span>No prepayment required. Confirmation sent directly by our clinic team.</span>
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#331E36] text-white text-sm font-semibold hover:bg-[#4A7172] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Book an Appointment</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
