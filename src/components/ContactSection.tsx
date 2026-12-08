import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Loader2, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  submit?: string;
}

export interface PrefilledInquiry {
  service: string;
  message?: string;
  location?: string;
  timestamp: number;
}

interface ContactSectionProps {
  prefilledInquiry?: PrefilledInquiry | null;
}

interface SubmittedReceipt {
  referenceId: string;
  subject: string;
  body: string;
  mailtoHref: string;
  gmailHref: string;
  whatsappHref: string;
}

const SERVICE_OPTIONS = [
  'Above-Ground & Underground Piping',
  'Structural Works & Heavy Equipment Erection',
  'Electrical & Instrumentation (E&I)',
  'Specialized Industrial Scaffolding',
  'Civil Construction & Skilled Manpower Supply',
  'Plant Shutdown / Turnaround Maintenance',
];

export function ContactSection({ prefilledInquiry }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    location: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  useEffect(() => {
    if (!prefilledInquiry) return;
    setSubmittedReceipt(null);
    setErrors({});
    setValues((prev) => ({
      ...prev,
      service: SERVICE_OPTIONS.includes(prefilledInquiry.service)
        ? prefilledInquiry.service
        : prev.service,
      location: prefilledInquiry.location ?? prev.location,
      message: prefilledInquiry.message ?? prev.message,
    }));
  }, [prefilledInquiry]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailTrimmed = values.email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!values.message.trim() || values.message.trim().length < 3) {
      nextErrors.message = 'Please include brief project or inquiry details.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    let referenceId = `SCC-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service,
          location: values.location.trim(),
          message: values.message.trim(),
        }),
      });
      if (response.ok) {
        const data = (await response.json()) as { referenceId?: string };
        if (data.referenceId) {
          referenceId = data.referenceId;
        }
      }
    } catch {
      // Static mode fallback still generates confirmation receipt
    }

    const subject = `Project Inquiry (${referenceId}): ${values.service}${
      values.company.trim() ? ` — ${values.company.trim()}` : ''
    }`;
    const body = [
      `Dear Shiva Construction Company Team,`,
      ``,
      `Reference ID: ${referenceId}`,
      `Client Name: ${values.name.trim()}`,
      `Organization: ${values.company.trim() || 'Not specified'}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Work Discipline: ${values.service}`,
      `Project Site / Location: ${values.location.trim() || 'Not specified'}`,
      ``,
      `Project Scope / Details:`,
      values.message.trim(),
      ``,
      `Regards,`,
      values.name.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      COMPANY_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const whatsappHref = `https://wa.me/91${COMPANY_INFO.phones[0]}?text=${encodeURIComponent(
      `Hello Shiva Construction Co.,\nRef: ${referenceId}\nName: ${values.name.trim()}\nCompany: ${
        values.company.trim() || '-'
      }\nEmail: ${values.email.trim()}\nPhone: ${values.phone.trim()}\nScope: ${
        values.service
      }\nSite: ${values.location.trim() || '-'}\nDetails: ${values.message.trim()}`
    )}`;

    setSubmittedReceipt({
      referenceId,
      subject,
      body,
      mailtoHref,
      gmailHref,
      whatsappHref,
    });
    setSubmitting(false);
  };

  const handleCopyCompanyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const handleCopyInquiry = async () => {
    if (!submittedReceipt) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${COMPANY_INFO.email}\nSubject: ${submittedReceipt.subject}\n\n${submittedReceipt.body}`
      );
      setCopiedInquiry(true);
      setTimeout(() => setCopiedInquiry(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const directGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    COMPANY_INFO.email
  )}&su=${encodeURIComponent('Project / Tender Inquiry — Shiva Construction Company')}`;

  return (
    <section id="contact" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-sky-700">Connect With Us</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Discuss Your Project or Request a Tender Quote
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Reach our estimating and construction management team directly by email, WhatsApp, or
              phone for RFQs, vendor registration, shutdown mobilization, or turnkey subcontracting
              packages.
            </p>

            {/* Primary Email Block */}
            <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-slate-500">Official Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block truncate text-base font-bold text-slate-900 hover:text-sky-700 transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={directGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-800 transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Gmail</span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        'Project / Tender Inquiry — Shiva Construction Company'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyCompanyEmail}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone Lines */}
            <div className="mt-4 rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Direct Mobile Lines</p>
                  <div className="mt-1.5 flex flex-col gap-1.5">
                    {COMPANY_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:+91${phone}`}
                        className="font-mono text-sm font-semibold text-slate-900 hover:text-sky-700 tabular-nums"
                      >
                        +91 {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Office Addresses */}
            <div className="mt-4 rounded-lg border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Head Office (Haryana)</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
                    {COMPANY_INFO.karnalAddress}
                  </p>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-3 flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Registered Branch (Gujarat)
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
                    {COMPANY_INFO.jamnagarAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900">Send Your Project Details</h3>
              <p className="mt-1 text-sm text-slate-600">
                Submit your requirement below to log your inquiry and dispatch it directly to{' '}
                <span className="font-semibold text-slate-800">{COMPANY_INFO.email}</span> or
                WhatsApp.
              </p>

              {submittedReceipt ? (
                <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/70 p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base font-bold text-slate-900">
                          Details Recorded Successfully
                        </h4>
                        <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                          Ref: {submittedReceipt.referenceId}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-700">
                        Your inquiry details have been saved. Choose any instant option below to
                        deliver your brief directly to our team:
                      </p>

                      <div className="mt-4 rounded-md border border-slate-200 bg-white p-4 text-xs font-mono text-slate-700 whitespace-pre-wrap max-h-48 overflow-y-auto">
                        {submittedReceipt.body}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={submittedReceipt.gmailHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 transition-colors whitespace-nowrap"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Send via Gmail</span>
                        </a>
                        <a
                          href={submittedReceipt.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors whitespace-nowrap"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <a
                          href={submittedReceipt.mailtoHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyInquiry}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
                        >
                          {copiedInquiry ? (
                            <>
                              <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy Details</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="mt-4 pt-3 border-t border-emerald-200/70">
                        <button
                          type="button"
                          onClick={() => setSubmittedReceipt(null)}
                          className="text-xs font-semibold text-slate-700 hover:text-slate-900 underline underline-offset-4"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-name" className="block text-sm font-medium text-slate-800">
                        Your Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) => setValues({ ...values, name: e.target.value })}
                        placeholder="e.g., Rajesh Sharma"
                        className="mt-1.5 w-full min-h-[42px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="client-company" className="block text-sm font-medium text-slate-800">
                        Company / EPC Organization
                      </label>
                      <input
                        id="client-company"
                        type="text"
                        value={values.company}
                        onChange={(e) => setValues({ ...values, company: e.target.value })}
                        placeholder="e.g., Tata Projects / L&T / B&R"
                        className="mt-1.5 w-full min-h-[42px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-email" className="block text-sm font-medium text-slate-800">
                        Work Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => setValues({ ...values, email: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full min-h-[42px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="client-phone" className="block text-sm font-medium text-slate-800">
                        Phone / WhatsApp Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => setValues({ ...values, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="mt-1.5 w-full min-h-[42px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-service" className="block text-sm font-medium text-slate-800">
                        Required Work Discipline
                      </label>
                      <select
                        id="client-service"
                        value={values.service}
                        onChange={(e) => setValues({ ...values, service: e.target.value })}
                        className="mt-1.5 w-full min-h-[42px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="client-location" className="block text-sm font-medium text-slate-800">
                        Project Site / City
                      </label>
                      <input
                        id="client-location"
                        type="text"
                        value={values.location}
                        onChange={(e) => setValues({ ...values, location: e.target.value })}
                        placeholder="e.g., Panipat, Jamnagar, Hazira, Barmer"
                        className="mt-1.5 w-full min-h-[42px] rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="client-message" className="block text-sm font-medium text-slate-800">
                      Project Scope &amp; Timeline <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="client-message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      placeholder="Share estimated tonnage, inch-meter piping scope, manpower requirement, or expected mobilization schedule..."
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 disabled:opacity-60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Details...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Send Details</span>
                        </>
                      )}
                    </button>
                    <p className="text-xs text-slate-500">
                      Directly addressed to {COMPANY_INFO.email}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
