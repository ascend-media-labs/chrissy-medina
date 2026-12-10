import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Globe,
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

type FieldName = keyof FormValues;

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  inquiryType?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_PATTERN = /^[A-Za-zÀ-ÿ\s.'-]+$/;
const HAS_TWO_LETTERS = /(?:[A-Za-zÀ-ÿ].*){2,}/;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name': {
      if (!trimmed) {
        return 'Please enter your full name.';
      }
      if (!NAME_PATTERN.test(trimmed)) {
        return 'Name should contain letters only (no numbers or symbols).';
      }
      if (trimmed.length < 2 || !HAS_TWO_LETTERS.test(trimmed)) {
        return 'Please enter a valid full name (at least 2 letters).';
      }
      if (trimmed.length > 80) {
        return 'Name must be 80 characters or fewer.';
      }
      return undefined;
    }

    case 'email': {
      if (!trimmed) {
        return 'Please enter your email address.';
      }
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Please enter a valid email address (e.g., name@company.com).';
      }
      return undefined;
    }

    case 'company': {
      if (!trimmed) {
        return undefined; // Optional field
      }
      if (trimmed.length < 2 || !HAS_TWO_LETTERS.test(trimmed)) {
        return 'Company name must include at least 2 letters.';
      }
      if (trimmed.length > 100) {
        return 'Company name must be 100 characters or fewer.';
      }
      return undefined;
    }

    case 'inquiryType': {
      if (!trimmed) {
        return 'Please select an inquiry type.';
      }
      return undefined;
    }

    case 'message': {
      if (!trimmed) {
        return 'Please enter a message.';
      }
      if (trimmed.length < 15) {
        return `Please share at least 15 characters (${15 - trimmed.length} more needed).`;
      }
      if (!HAS_TWO_LETTERS.test(trimmed)) {
        return 'Please describe your inquiry using words.';
      }
      if (trimmed.length > 2000) {
        return 'Message must be 2,000 characters or fewer.';
      }
      return undefined;
    }
  }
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
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedInquiry) {
      setValues((prev) => ({ ...prev, inquiryType: preselectedInquiry }));
      setValidatedSummary(null);
    }
  }, [preselectedInquiry]);

  const validateAll = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    (Object.keys(form) as FieldName[]).forEach((field) => {
      const err = validateField(field, form[field]);
      if (err) nextErrors[field] = err;
    });
    return nextErrors;
  };

  const handleFieldChange = (field: FieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (touched[field] || errors[field]) {
      const err = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleFieldBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched: Record<FieldName, boolean> = {
      name: true,
      email: true,
      company: true,
      inquiryType: true,
      message: true,
    };
    setTouched(allTouched);

    const validationErrors = validateAll(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedSummary({
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim(),
        inquiryType: values.inquiryType,
        message: values.message.trim(),
      });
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

  const getInputClass = (field: FieldName) => {
    const hasError = Boolean(errors[field]);
    const isValid = Boolean(touched[field] && !hasError && values[field].trim());
    return `w-full min-h-[42px] rounded-lg border px-3.5 py-2 text-[13.5px] text-[#064C49] placeholder:text-[#233837]/50 bg-[#FAF9F6]/45 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
        : isValid
          ? 'border-[#0A635F]/55 focus:border-[#B88A32] focus:ring-[#B88A32]/20'
          : 'border-[#064C49]/18 focus:border-[#B88A32] focus:ring-[#B88A32]/20'
    }`;
  };

  const messageLen = values.message.trim().length;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAF9F6] py-3 sm:py-4"
    >
      <div className="w-full px-3 sm:px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          {/* Left Column: Premium Deep Emerald Executive Contact Card */}
          <div
            className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-[#C99C3F]/45 p-6 sm:p-8 text-white shadow-[0_20px_46px_-18px_rgba(3,36,34,0.45)] flex flex-col justify-between"
            style={{
              background:
                'linear-gradient(135deg, #022724 0%, #043A34 55%, #02201E 100%)',
            }}
          >
            {/* Subtle Ambient Gold Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#E6BA5E]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[#0A635F]/25 blur-3xl"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2.5">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E6BA5E] whitespace-nowrap">
                  Let&apos;s Talk
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-14 bg-gradient-to-r from-[#E6BA5E] to-[#E6BA5E]/25"
                />
              </div>

              <h2
                id="contact-heading"
                className="font-serif font-semibold text-white leading-[1.12] tracking-[-0.015em] mb-3"
                style={{ fontSize: 'clamp(1.75rem, 2.7vw, 2.45rem)' }}
              >
                Let&apos;s Build{' '}
                <em className="italic font-normal text-[#E6BA5E]">
                  What&apos;s Next.
                </em>
              </h2>

              <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#DCE6E4]/92 mb-7">
                {CONTACT_DETAILS.subheadline}
              </p>

              <div className="space-y-5 pt-5 border-t border-white/15">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6BA5E]/50 bg-[#032422]/70 text-[#E6BA5E]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#E6BA5E] mb-0.5">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_DETAILS.emailPlaceholder}`}
                      className="text-[14.5px] font-medium text-white hover:text-[#F4D484] transition-colors"
                    >
                      {CONTACT_DETAILS.emailPlaceholder}
                    </a>
                    <p className="text-[12px] text-[#DCE6E4]/70 mt-0.5">
                      {CONTACT_DETAILS.emailNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6BA5E]/50 bg-[#032422]/70 text-[#E6BA5E]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#E6BA5E] mb-0.5">
                      Executive Network
                    </p>
                    <a
                      href={CONTACT_DETAILS.linkedinUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('contact-form-name')?.focus();
                      }}
                      className="text-[14px] font-medium text-white hover:text-[#F4D484] transition-colors"
                    >
                      {CONTACT_DETAILS.linkedinLabel}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6BA5E]/50 bg-[#032422]/70 text-[#E6BA5E]">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#E6BA5E] mb-0.5">
                      Availability
                    </p>
                    <p className="text-[13px] text-[#DCE6E4]/85 leading-[1.45]">
                      {CONTACT_DETAILS.locationNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Luxury Validated Contact Form Card */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#B88A32]/40 bg-white p-6 sm:p-8 shadow-[0_18px_42px_-18px_rgba(6,76,73,0.16)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#064C49] via-[#CDA659] to-[#064C49]"
            />

            {validatedSummary ? (
              <div className="space-y-4" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-[#064C49] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-[22px] font-medium text-[#064C49]">
                      Inquiry Prepared &amp; Validated
                    </h3>
                    <p className="text-[13.5px] leading-[1.55] text-[#233837] mt-1">
                      Your inquiry details have been validated and formatted below so you can send them directly via your email client or copy them.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#FAF9F6] border border-[#B88A32]/30 p-4 text-[13.5px] space-y-1.5 text-[#162A29]">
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
                  <p className="pt-2.5 mt-2 border-t border-[#064C49]/10 whitespace-pre-wrap">
                    {validatedSummary.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#064C49] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#043634] transition-colors shadow-sm"
                  >
                    <Mail className="h-4 w-4 text-[#E6BA5E]" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#064C49]/25 px-5 py-2 text-[13px] font-semibold text-[#064C49] hover:border-[#B88A32] hover:text-[#B88A32] transition-colors"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? 'Copied to Clipboard' : 'Copy Inquiry Text'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValidatedSummary(null)}
                    className="min-h-[42px] px-4 py-2 text-[13px] font-medium text-[#233837] hover:text-[#064C49] transition-colors"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-form-name"
                      className="block text-[12px] font-semibold text-[#064C49] mb-1.5"
                    >
                      Name <span className="text-[#B88A32]">*</span>
                    </label>
                    <input
                      id="contact-form-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={() => handleFieldBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className={getInputClass('name')}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-700"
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
                      className="block text-[12px] font-semibold text-[#064C49] mb-1.5"
                    >
                      Email Address <span className="text-[#B88A32]">*</span>
                    </label>
                    <input
                      id="contact-form-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleFieldBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@company.com"
                      className={getInputClass('email')}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="contact-form-company"
                      className="block text-[12px] font-semibold text-[#064C49] mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="contact-form-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      onBlur={() => handleFieldBlur('company')}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'error-company' : undefined}
                      placeholder="Organization name (optional)"
                      className={getInputClass('company')}
                    />
                    {errors.company && (
                      <p
                        id="error-company"
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.company}</span>
                      </p>
                    )}
                  </div>

                  {/* Inquiry Type */}
                  <div>
                    <label
                      htmlFor="contact-form-inquiry-type"
                      className="block text-[12px] font-semibold text-[#064C49] mb-1.5"
                    >
                      Inquiry Type <span className="text-[#B88A32]">*</span>
                    </label>
                    <select
                      id="contact-form-inquiry-type"
                      name="inquiryType"
                      value={values.inquiryType}
                      onChange={(e) => handleFieldChange('inquiryType', e.target.value)}
                      onBlur={() => handleFieldBlur('inquiryType')}
                      aria-invalid={Boolean(errors.inquiryType)}
                      aria-describedby={errors.inquiryType ? 'error-inquiry' : undefined}
                      className={getInputClass('inquiryType')}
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
                        className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.inquiryType}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-form-message"
                      className="block text-[12px] font-semibold text-[#064C49]"
                    >
                      Message <span className="text-[#B88A32]">*</span>
                    </label>
                    <span
                      className={`text-[11px] tabular-nums ${
                        messageLen >= 15 ? 'text-[#064C49]/75 font-medium' : 'text-[#233837]/60'
                      }`}
                    >
                      {messageLen >= 15
                        ? `${messageLen} / 2000`
                        : `${messageLen} / 15 min`}
                    </span>
                  </div>
                  <textarea
                    id="contact-form-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleFieldBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Share context on your strategic goals, timeline, or speaking engagement."
                    className={`${getInputClass('message')} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-700"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <p className="text-[11.5px] text-[#233837]/80">
                    Static frontend validation — formats your inquiry for direct email dispatch.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#064C49] to-[#043634] px-6 py-2.5 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_22px_-8px_rgba(6,76,73,0.45)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_14px_26px_-8px_rgba(6,76,73,0.55)]"
                  >
                    <span>Prepare Inquiry</span>
                    <Send
                      className="h-3.5 w-3.5 text-[#E6BA5E] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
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
