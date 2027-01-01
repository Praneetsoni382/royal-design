import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SERVICES } from '../config/servicesConfig';
import { STUDIO_CONFIG, hasWhatsAppConfigured } from '../config/studioConfig';
import {
  ConsultationPayload,
  buildRequirementMessage,
  buildWhatsAppUrl,
  downloadSummaryFile,
} from '../lib/whatsapp';

interface ConsultationFormProps {
  defaultProjectType?: string;
  defaultStyle?: string;
  defaultDescription?: string;
  compact?: boolean;
}

const DESIGN_STYLES = [
  'Modern',
  'Ultra Modern',
  'Classic',
  'Traditional',
  'Kerala Pattern',
  'Undecided — Seeking Guidance',
];

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  defaultProjectType = '',
  defaultStyle = '',
  defaultDescription = '',
  compact = false,
}) => {
  const [form, setForm] = useState<ConsultationPayload>({
    name: '',
    phone: '',
    email: '',
    projectType: defaultProjectType || SERVICES[0].title,
    plotSize: '',
    designStyle: defaultStyle || DESIGN_STYLES[0],
    city: '',
    description: defaultDescription,
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      projectType: defaultProjectType || prev.projectType,
      designStyle: defaultStyle || prev.designStyle,
      description: defaultDescription || prev.description,
    }));
  }, [defaultProjectType, defaultStyle, defaultDescription]);

  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationPayload, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'fallback' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [preparedMessage, setPreparedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ConsultationPayload, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.city.trim().length < 2) {
      next.city = 'Please enter your city or project location.';
    }
    if (form.description.trim().length < 12) {
      next.description = 'Please share a brief description of your requirements (at least 12 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field: keyof ConsultationPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      setFeedback('Please review the highlighted fields before continuing.');
      return;
    }

    const message = buildRequirementMessage(form);
    setPreparedMessage(message);
    setStatus('submitting');
    setFeedback('');

    if (STUDIO_CONFIG.formEndpoint.trim()) {
      try {
        const res = await fetch(STUDIO_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, submittedAt: new Date().toISOString() }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus('sent');
        setFeedback('Your consultation request was submitted to the configured studio endpoint.');
      } catch {
        setStatus('fallback');
        setFeedback(
          'The form endpoint could not be reached right now. Your inquiry was NOT saved automatically—please use the prepared WhatsApp message, copy it, or download the summary below.'
        );
      }
      return;
    }

    await new Promise((r) => setTimeout(r, 420));
    setStatus('fallback');
    setFeedback(
      hasWhatsAppConfigured()
        ? 'Your requirement brief is ready below to send directly via WhatsApp, copy, or download.'
        : 'No backend service or official WhatsApp number is configured yet, so this form has NOT sent or saved your message. Your formatted requirement brief is ready below to copy or download.'
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = preparedMessage ? buildWhatsAppUrl(preparedMessage) : null;

  const inputBase =
    'w-full rounded-xl bg-[#F8FCFB] border border-[#E5ECEF] px-4 py-3.5 text-[16px] text-[#263746] placeholder:text-[#8796A2] focus:outline-none focus:bg-white focus:border-[#079B91] focus:ring-2 focus:ring-[#079B91]/18 transition-colors';

  const errorInput = 'border-red-500 focus:border-red-500 focus:ring-red-500/20';

  return (
    <div
      id="consultation-form"
      className={`rounded-3xl bg-white border border-[#E5ECEF] shadow-[0_18px_48px_rgba(38,55,70,0.08)] ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-9 lg:p-11'
      }`}
    >
      <div className="mb-7">
        <p className="type-eyebrow uppercase text-[#079B91] mb-2">
          Start a Consultation
        </p>
        <h2 className="type-subheading font-bold text-[#263746]">
          Your Dream Space Starts With One Conversation.
        </h2>
        <p className="mt-2.5 type-body text-[#657582] max-w-3xl">
          Share your initial requirements to prepare a structured architectural brief and send it straight to our design team.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <div>
            <label htmlFor="cf-name" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
              Full Name <span className="text-[#079B91]">*</span>
            </label>
            <input
              id="cf-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'cf-name-err' : undefined}
              placeholder="Your full name"
              className={`${inputBase} ${errors.name ? errorInput : ''}`}
            />
            {errors.name && (
              <p id="cf-name-err" role="alert" className="mt-1.5 text-[14.5px] text-red-600 font-medium">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cf-phone" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
              Phone Number <span className="text-[#079B91]">*</span>
            </label>
            <input
              id="cf-phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'cf-phone-err' : undefined}
              placeholder="Include country/area code"
              className={`${inputBase} ${errors.phone ? errorInput : ''}`}
            />
            {errors.phone && (
              <p id="cf-phone-err" role="alert" className="mt-1.5 text-[14.5px] text-red-600 font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cf-email" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
              Email Address <span className="text-[#079B91]">*</span>
            </label>
            <input
              id="cf-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'cf-email-err' : undefined}
              placeholder="you@domain.com"
              className={`${inputBase} ${errors.email ? errorInput : ''}`}
            />
            {errors.email && (
              <p id="cf-email-err" role="alert" className="mt-1.5 text-[14.5px] text-red-600 font-medium">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cf-type" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
              Project Type
            </label>
            <select
              id="cf-type"
              value={form.projectType}
              onChange={(e) => handleChange('projectType', e.target.value)}
              className={`${inputBase} appearance-none cursor-pointer`}
            >
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Custom Consultation">Custom Consultation</option>
            </select>
          </div>

          <div>
            <label htmlFor="cf-plot" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
              Property / Plot Size <span className="text-[#8796A2] font-normal">(optional)</span>
            </label>
            <input
              id="cf-plot"
              type="text"
              value={form.plotSize}
              onChange={(e) => handleChange('plotSize', e.target.value)}
              placeholder="e.g., 1200 sq ft, 30x40 ft"
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor="cf-style" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
              Preferred Design Style
            </label>
            <select
              id="cf-style"
              value={form.designStyle}
              onChange={(e) => handleChange('designStyle', e.target.value)}
              className={`${inputBase} appearance-none cursor-pointer`}
            >
              {DESIGN_STYLES.map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="cf-city" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
            City / Location <span className="text-[#079B91]">*</span>
          </label>
          <input
            id="cf-city"
            type="text"
            value={form.city}
            onChange={(e) => handleChange('city', e.target.value)}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? 'cf-city-err' : undefined}
            placeholder="City, district, or region of your site"
            className={`${inputBase} ${errors.city ? errorInput : ''}`}
          />
          {errors.city && (
            <p id="cf-city-err" role="alert" className="mt-1.5 text-[14.5px] text-red-600 font-medium">
              {errors.city}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-desc" className="block text-[15.5px] font-bold text-[#263746] mb-1.5">
            Project Description <span className="text-[#079B91]">*</span>
          </label>
          <textarea
            id="cf-desc"
            rows={4}
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'cf-desc-err' : undefined}
            placeholder="Tell us about rooms/floors you envision, lifestyle needs, site orientation, or questions..."
            className={`${inputBase} resize-y ${errors.description ? errorInput : ''}`}
          />
          {errors.description && (
            <p id="cf-desc-err" role="alert" className="mt-1.5 text-[14.5px] text-red-600 font-medium">
              {errors.description}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-[15.5px] text-[#657582]">
            Fields marked <span className="text-[#079B91] font-bold">*</span> are required.
          </p>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="btn-teal inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl type-btn font-semibold cursor-pointer disabled:opacity-70"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                <span>Preparing Brief...</span>
              </>
            ) : (
              <>
                <Send className="w-4.5 h-4.5" />
                <span>{STUDIO_CONFIG.formEndpoint.trim() ? 'Submit Consultation Request' : 'Prepare Inquiry Brief'}</span>
              </>
            )}
          </button>
        </div>

        {status === 'error' && feedback && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-4 text-[15.5px] text-red-800"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
            <span>{feedback}</span>
          </div>
        )}

        {status === 'sent' && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl bg-[#EFFBF9] border border-[#079B91]/35 p-4 text-[15.5px] text-[#087F86]"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#079B91]" />
            <span>{feedback}</span>
          </div>
        )}

        {status === 'fallback' && preparedMessage && (
          <div
            role="status"
            className="rounded-2xl bg-[#EFFBF9] border border-[#079B91]/30 p-5 space-y-4"
          >
            <div className="flex items-start gap-2.5 text-[16px] text-[#263746]">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#079B91]" />
              <div>
                <p className="font-bold text-[#087F86]">Requirement Brief Ready</p>
                <p className="text-[#657582] mt-1 leading-relaxed">{feedback}</p>
              </div>
            </div>

            <pre className="whitespace-pre-wrap break-words rounded-xl bg-white border border-[#E5ECEF] p-4 text-[14.5px] font-mono text-[#263746] max-h-56 overflow-y-auto">
              {preparedMessage}
            </pre>

            <div className="flex flex-wrap gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1DA851] hover:bg-[#178d44] text-white text-[16px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  <span>Send on WhatsApp</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="btn-outline-teal inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[16px] font-semibold cursor-pointer"
              >
                {copied ? <CheckCircle2 className="w-4.5 h-4.5" /> : <Copy className="w-4.5 h-4.5" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Summary'}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadSummaryFile(form, preparedMessage)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#E5ECEF] text-[#263746] hover:border-[#079B91]/45 text-[16px] font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4.5 h-4.5 text-[#079B91]" />
                <span>Download .txt Brief</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
