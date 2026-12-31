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

    // If an actual backend form endpoint is configured, attempt real POST submission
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

    // Honest fallback when no backend service is configured
    await new Promise((r) => setTimeout(r, 420));
    setStatus('fallback');
    setFeedback(
      hasWhatsAppConfigured()
        ? 'No backend database is connected, so nothing has been saved automatically. Your requirement brief is ready below to send directly via official WhatsApp, copy, or download.'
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
    'w-full rounded-xl bg-[#1A0408]/75 border border-[#DFB977]/28 px-4 py-3 text-sm text-[#F4E9D8] placeholder:text-[#F4E9D8]/40 focus:outline-none focus:border-[#DFB977] focus:ring-2 focus:ring-[#DFB977]/25 transition-colors';

  const errorInput = 'border-red-400/80 focus:border-red-400 focus:ring-red-400/20';

  return (
    <div
      id="consultation-form"
      className={`rounded-3xl mehroon-surface shadow-[0_20px_54px_rgba(0,0,0,0.4)] ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-9 lg:p-11'
      }`}
    >
      <div className="mb-7">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#DFB977] mb-2">
          Start a Consultation
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#FBF6EE] leading-tight">
          Your Dream Space Starts With One Conversation.
        </h2>
        <p className="mt-2.5 text-sm text-[#F4E9D8]/75 max-w-2xl leading-relaxed">
          Share your initial requirements to prepare a structured architectural brief.
          {!STUDIO_CONFIG.formEndpoint.trim() && (
            <span className="text-[#EBD09B]/90">
              {' '}
              Note: Without a backend endpoint configured, submissions prepare an honest copyable/WhatsApp brief instead of claiming to send or store data.
            </span>
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Name */}
          <div>
            <label htmlFor="cf-name" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
              Full Name <span className="text-[#DFB977]">*</span>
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
              <p id="cf-name-err" role="alert" className="mt-1 text-xs text-red-300">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="cf-phone" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
              Phone Number <span className="text-[#DFB977]">*</span>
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
              <p id="cf-phone-err" role="alert" className="mt-1 text-xs text-red-300">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="cf-email" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
              Email Address <span className="text-[#DFB977]">*</span>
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
              <p id="cf-email-err" role="alert" className="mt-1 text-xs text-red-300">
                {errors.email}
              </p>
            )}
          </div>

          {/* Project Type */}
          <div>
            <label htmlFor="cf-type" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
              Project Type
            </label>
            <select
              id="cf-type"
              value={form.projectType}
              onChange={(e) => handleChange('projectType', e.target.value)}
              className={`${inputBase} appearance-none cursor-pointer`}
            >
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title} className="bg-[#22050A] text-[#F4E9D8]">
                  {s.title}
                </option>
              ))}
              <option value="Custom Consultation" className="bg-[#22050A] text-[#F4E9D8]">
                Custom Consultation
              </option>
            </select>
          </div>

          {/* Plot Size */}
          <div>
            <label htmlFor="cf-plot" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
              Property / Plot Size <span className="text-[#F4E9D8]/45">(optional)</span>
            </label>
            <input
              id="cf-plot"
              type="text"
              value={form.plotSize}
              onChange={(e) => handleChange('plotSize', e.target.value)}
              placeholder="e.g., sq ft, cents, sq yd, or TBD"
              className={inputBase}
            />
          </div>

          {/* Preferred Style */}
          <div>
            <label htmlFor="cf-style" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
              Preferred Design Style
            </label>
            <select
              id="cf-style"
              value={form.designStyle}
              onChange={(e) => handleChange('designStyle', e.target.value)}
              className={`${inputBase} appearance-none cursor-pointer`}
            >
              {DESIGN_STYLES.map((style) => (
                <option key={style} value={style} className="bg-[#22050A] text-[#F4E9D8]">
                  {style}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* City */}
        <div>
          <label htmlFor="cf-city" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
            City / Location <span className="text-[#DFB977]">*</span>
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
            <p id="cf-city-err" role="alert" className="mt-1 text-xs text-red-300">
              {errors.city}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="cf-desc" className="block text-xs font-medium text-[#EBD09B] mb-1.5">
            Project Description <span className="text-[#DFB977]">*</span>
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
            <p id="cf-desc-err" role="alert" className="mt-1 text-xs text-red-300">
              {errors.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-xs text-[#F4E9D8]/55">
            Fields marked <span className="text-[#DFB977]">*</span> are required for preparing a clear project brief.
          </p>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold gold-pill-btn cursor-pointer disabled:opacity-70"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Preparing Brief...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{STUDIO_CONFIG.formEndpoint.trim() ? 'Submit Consultation Request' : 'Prepare Inquiry Brief'}</span>
              </>
            )}
          </button>
        </div>

        {/* Genuine status feedback */}
        {status === 'error' && feedback && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-red-950/60 border border-red-400/40 p-4 text-sm text-red-200"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{feedback}</span>
          </div>
        )}

        {status === 'sent' && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl bg-emerald-950/60 border border-emerald-400/40 p-4 text-sm text-emerald-100"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-300" />
            <span>{feedback}</span>
          </div>
        )}

        {status === 'fallback' && preparedMessage && (
          <div
            role="status"
            className="rounded-2xl bg-[#160306]/90 border border-[#DFB977]/45 p-5 space-y-4"
          >
            <div className="flex items-start gap-2.5 text-sm text-[#EBD09B]">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#DFB977]" />
              <div>
                <p className="font-semibold">Requirement Brief Prepared (Not Sent Automatically)</p>
                <p className="text-[#F4E9D8]/80 mt-1 leading-relaxed">{feedback}</p>
              </div>
            </div>

            <pre className="whitespace-pre-wrap break-words rounded-xl bg-[#22050A] border border-[#DFB977]/20 p-4 text-xs font-mono text-[#F4E9D8]/88 max-h-56 overflow-y-auto">
              {preparedMessage}
            </pre>

            <div className="flex flex-wrap gap-2.5">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1e8e4d] hover:bg-[#17783d] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open in WhatsApp</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DFB977]/30 text-xs text-[#F4E9D8]/65">
                  <MessageCircle className="w-4 h-4 text-[#DFB977]/70" />
                  <span>WhatsApp link activates once official number is added in studioConfig.ts</span>
                </span>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#DFB977]/50 text-[#EBD09B] hover:bg-[#DFB977]/12 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Requirement Summary'}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadSummaryFile(form, preparedMessage)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F4E9D8]/25 text-[#F4E9D8]/85 hover:bg-white/10 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download .txt Brief</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
