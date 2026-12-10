import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_DETAILS } from '../data/brandContent';

interface ContactSectionProps {
  preselectedInquiry: string;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  inquiryType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  inquiryType?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedInquiry,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    inquiryType: preselectedInquiry || CONTACT_DETAILS.inquiryTypes[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedInquiry) {
      setValues((prev) => ({ ...prev, inquiryType: preselectedInquiry }));
      setValidatedSummary(null);
    }
  }, [preselectedInquiry]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g., name@company.com).';
    }
    if (!form.inquiryType) {
      nextErrors.inquiryType = 'Please select an inquiry type.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief note of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedSummary({ ...values });
      setCopied(false);
    }
  };

  const handleCopySummary = async () => {
    if (!validatedSummary) return;
    const formatted = [
      `Name: ${validatedSummary.name}`,
      `Email: ${validatedSummary.email}`,
      `Company: ${validatedSummary.company || 'Not specified'}`,
      `Inquiry Type: ${validatedSummary.inquiryType}`,
      '',
      validatedSummary.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = validatedSummary
    ? `mailto:${CONTACT_DETAILS.emailPlaceholder}?subject=${encodeURIComponent(
        `${validatedSummary.inquiryType} — ${validatedSummary.name}`
      )}&body=${encodeURIComponent(
        `Name: ${validatedSummary.name}\nEmail: ${validatedSummary.email}\nCompany: ${
          validatedSummary.company || 'N/A'
        }\n\n${validatedSummary.message}`
      )}`
    : `mailto:${CONTACT_DETAILS.emailPlaceholder}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAF9F6] py-3 sm:py-4"
    >
      <div className="w-full px-3 sm:px-5 lg:px-8">
        {/* Left-Aligned Single-Line Section Header */}
        <div className="mb-4 pb-2.5 border-b border-[#064C49]/12 text-left">
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-1 lg:whitespace-nowrap">
            Let&apos;s Talk
          </p>
          <h2
            id="contact-heading"
            className="font-serif font-medium text-[#064C49] leading-[1.2] tracking-[-0.01em] lg:whitespace-nowrap"
            style={{ fontSize: 'clamp(1.35rem, 2vw, 1.85rem)' }}
          >
            {CONTACT_DETAILS.headline}
          </h2>
          <p className="mt-1 text-[13.5px] sm:text-[14px] leading-[1.45] text-[#233837]">
            {CONTACT_DETAILS.subheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Direct Advisory Contact Details */}
          <div className="lg:col-span-5">
            <div className="space-y-3.5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B88A32] mb-1">
                  Direct Email
                </p>
                <a
                  href={`mailto:${CONTACT_DETAILS.emailPlaceholder}`}
                  className="inline-flex items-center gap-2 text-[14.5px] font-medium text-[#064C49] hover:text-[#B88A32] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#B88A32]" aria-hidden="true" />
                  <span>{CONTACT_DETAILS.emailPlaceholder}</span>
                </a>
                <p className="text-[12px] text-[#233837] mt-0.5">
                  {CONTACT_DETAILS.emailNote}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B88A32] mb-1">
                  Executive Network
                </p>
                <a
                  href={CONTACT_DETAILS.linkedinUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('contact-form-name');
                    el?.focus();
                  }}
                  className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#064C49] hover:text-[#B88A32] transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[#B88A32]" aria-hidden="true" />
                  <span>{CONTACT_DETAILS.linkedinLabel}</span>
                </a>
              </div>

              <div className="pt-0.5">
                <p className="text-[12.5px] text-[#233837]">
                  {CONTACT_DETAILS.locationNote}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Static Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#064C49]/12 p-5 sm:p-6">
            {validatedSummary ? (
              <div className="space-y-4" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 text-[#064C49] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-[20px] font-medium text-[#064C49]">
                      Inquiry Prepared &amp; Validated
                    </h3>
                    <p className="text-[13px] leading-[1.55] text-[#233837] mt-1">
                      This is a static frontend website with no server-side submission or storage. Your inquiry details have been validated and formatted below so you can send them directly via your email client or copy them.
                    </p>
                  </div>
                </div>

                <div className="bg-[#FAF9F6] border border-[#064C49]/10 p-3.5 text-[13px] space-y-1.5 text-[#162A29]">
                  <p>
                    <span className="font-semibold text-[#064C49]">Name:</span>{' '}
                    {validatedSummary.name}
                  </p>
                  <p>
                    <span className="font-semibold text-[#064C49]">Email:</span>{' '}
                    {validatedSummary.email}
                  </p>
                  {validatedSummary.company && (
                    <p>
                      <span className="font-semibold text-[#064C49]">Company:</span>{' '}
                      {validatedSummary.company}
                    </p>
                  )}
                  <p>
                    <span className="font-semibold text-[#064C49]">Inquiry Type:</span>{' '}
                    {validatedSummary.inquiryType}
                  </p>
                  <p className="pt-2 border-t border-[#064C49]/10 whitespace-pre-wrap">
                    {validatedSummary.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[40px] items-center gap-2 bg-[#064C49] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#043634] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#B88A32]" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[40px] items-center gap-2 border border-[#064C49]/25 px-4 py-2 text-[12.5px] font-semibold text-[#064C49] hover:border-[#B88A32] hover:text-[#B88A32] transition-colors"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? 'Copied to Clipboard' : 'Copy Inquiry Text'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValidatedSummary(null)}
                    className="min-h-[40px] px-3.5 py-2 text-[12.5px] font-medium text-[#233837] hover:text-[#064C49] transition-colors"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-form-name"
                      className="block text-[12px] font-semibold text-[#064C49] mb-1"
                    >
                      Name <span className="text-[#B88A32]">*</span>
                    </label>
                    <input
                      id="contact-form-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className={`w-full min-h-[40px] border px-3 py-1.5 text-[13.5px] text-[#064C49] placeholder:text-[#233837]/60 bg-white transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#064C49]/20 focus:border-[#B88A32]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        className="mt-1 flex items-center gap-1.5 text-[12px] text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-form-email"
                      className="block text-[12px] font-semibold text-[#064C49] mb-1"
                    >
                      Email Address <span className="text-[#B88A32]">*</span>
                    </label>
                    <input
                      id="contact-form-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@company.com"
                      className={`w-full min-h-[40px] border px-3 py-1.5 text-[13.5px] text-[#064C49] placeholder:text-[#233837]/60 bg-white transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#064C49]/20 focus:border-[#B88A32]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1 flex items-center gap-1.5 text-[12px] text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="contact-form-company"
                      className="block text-[12px] font-semibold text-[#064C49] mb-1"
                    >
                      Company Name
                    </label>
                    <input
                      id="contact-form-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder="Organization name (optional)"
                      className="w-full min-h-[40px] border border-[#064C49]/20 px-3 py-1.5 text-[13.5px] text-[#064C49] placeholder:text-[#233837]/60 bg-white transition-colors focus:border-[#B88A32] focus:outline-none"
                    />
                  </div>

                  {/* Inquiry Type */}
                  <div>
                    <label
                      htmlFor="contact-form-inquiry-type"
                      className="block text-[12px] font-semibold text-[#064C49] mb-1"
                    >
                      Inquiry Type <span className="text-[#B88A32]">*</span>
                    </label>
                    <select
                      id="contact-form-inquiry-type"
                      name="inquiryType"
                      value={values.inquiryType}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, inquiryType: e.target.value }));
                        if (errors.inquiryType) {
                          setErrors((prev) => ({ ...prev, inquiryType: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.inquiryType)}
                      aria-describedby={errors.inquiryType ? 'error-inquiry' : undefined}
                      className="w-full min-h-[40px] border border-[#064C49]/20 px-3 py-1.5 text-[13.5px] text-[#064C49] bg-white transition-colors focus:border-[#B88A32] focus:outline-none"
                    >
                      {CONTACT_DETAILS.inquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.inquiryType && (
                      <p
                        id="error-inquiry"
                        className="mt-1 flex items-center gap-1.5 text-[12px] text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.inquiryType}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-form-message"
                    className="block text-[12px] font-semibold text-[#064C49] mb-1"
                  >
                    Message <span className="text-[#B88A32]">*</span>
                  </label>
                  <textarea
                    id="contact-form-message"
                    name="message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Share context on your strategic goals, timeline, or speaking engagement."
                    className={`w-full border px-3 py-2 text-[13.5px] text-[#064C49] placeholder:text-[#233837]/60 bg-white transition-colors focus:outline-none resize-y ${
                      errors.message
                        ? 'border-red-700 focus:border-red-700'
                        : 'border-[#064C49]/20 focus:border-[#B88A32]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1 flex items-center gap-1.5 text-[12px] text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-[11.5px] text-[#233837]">
                    Static frontend validation only — formats your inquiry for direct email dispatch.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#064C49] px-5 py-2 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#043634]"
                  >
                    <span>Prepare Inquiry</span>
                    <Send className="h-3.5 w-3.5 text-[#B88A32]" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
