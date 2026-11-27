import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { servicesData, type ServiceItem } from '../../data/services';
import { buildWhatsAppUrl, siteConfig } from '../../data/site';
import { EDITORIAL_EASE } from '../../lib/animations';
import { cn } from '../../lib/utils';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { SectionLabel } from '../ui/SectionLabel';
import { MagneticButton } from '../ui/MagneticButton';
import { InstagramIcon } from '../ui/Icons';

type EventTypeOption = 'Bridal' | 'Engagement' | 'Party' | 'Photoshoot' | 'Lesson' | 'Other';

interface BookingFormValues {
  name: string;
  phone: string;
  email: string;
  eventType: EventTypeOption;
  eventDate: string;
  location: string;
  service: string;
  message: string;
}

interface ContactProps {
  selectedService: ServiceItem | null;
  selectedLookNote: string;
}

const EVENT_TYPES: EventTypeOption[] = [
  'Bridal',
  'Engagement',
  'Party',
  'Photoshoot',
  'Lesson',
  'Other',
];

function AnimatedFocusLine({ hasError }: { hasError?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-editorial peer-focus:scale-x-100',
        hasError ? 'bg-rose scale-x-100' : 'bg-rose'
      )}
    />
  );
}

export function Contact({ selectedService, selectedLookNote }: ContactProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<BookingFormValues | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    mode: 'onBlur',
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      eventType: 'Bridal',
      eventDate: '',
      location: '',
      service: servicesData[0]?.title ?? 'Bridal Makeup (HD & Airbrush)',
      message: '',
    },
  });

  // Sync service pre-fill when triggered from the Services drawer/accordion
  useEffect(() => {
    if (!selectedService) return;
    setSubmitState('idle');
    setValue('service', selectedService.title, { shouldDirty: true });
    setValue('eventType', selectedService.eventTypeMatch, { shouldDirty: true });
  }, [selectedService, setValue]);

  // Sync look note when triggered from the Portfolio lightbox
  useEffect(() => {
    if (!selectedLookNote) return;
    setSubmitState('idle');
    setValue('message', selectedLookNote, { shouldDirty: true });
  }, [selectedLookNote, setValue]);

  const buildFormWhatsAppMessage = (values: Partial<BookingFormValues>) => {
    const lines = [
      `Hello ${siteConfig.artistName}! I would like to enquire about a booking:`,
      values.name ? `• Name: ${values.name}` : null,
      values.phone ? `• Phone: ${values.phone}` : null,
      values.email ? `• Email: ${values.email}` : null,
      values.eventType ? `• Event Type: ${values.eventType}` : null,
      values.service ? `• Service: ${values.service}` : null,
      values.eventDate ? `• Event Date: ${values.eventDate}` : null,
      values.location ? `• Venue / Location: ${values.location}` : null,
      values.message ? `• Notes: ${values.message}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleWhatsAppFallback = () => {
    const values = getValues();
    const message = buildFormWhatsAppMessage(values);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const onSubmit = async (data: BookingFormValues) => {
    setSubmitState('submitting');
    setErrorMessage('');

    const isPlaceholderEndpoint =
      !siteConfig.formspreeEndpoint || siteConfig.formspreeEndpoint.includes('placeholder');

    try {
      if (isPlaceholderEndpoint) {
        // Preview mode while Formspree endpoint is still the default placeholder
        await new Promise((resolve) => window.setTimeout(resolve, 950));
        setSubmittedSnapshot(data);
        setSubmitState('success');
        return;
      }

      const response = await fetch(siteConfig.formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          _subject: `New ${data.eventType} Enquiry — ${data.name}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission could not be completed right now.');
      }

      setSubmittedSnapshot(data);
      setSubmitState('success');
    } catch {
      setSubmitState('error');
      setErrorMessage(
        'We could not submit the form right now. Please try again or send your details directly on WhatsApp.'
      );
    }
  };

  const handleResetForm = () => {
    reset();
    setSubmittedSnapshot(null);
    setSubmitState('idle');
    setErrorMessage('');
  };

  const contactItems = [
    {
      label: 'Phone · Tap to Call',
      value: siteConfig.phoneDisplay,
      href: `tel:${siteConfig.phoneRaw}`,
      icon: Phone,
      external: false,
    },
    {
      label: 'WhatsApp · Direct Chat',
      value: 'Message with prefilled enquiry',
      href: buildWhatsAppUrl(),
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'Email',
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      className="relative bg-espresso text-ivory py-24 md:py-36 border-t border-hairline-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Editorial intro, interactive contact details & styled map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <SectionLabel label={siteConfig.contact.label} dark className="mb-7" />

              <h2 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light leading-[0.96] tracking-tight text-ivory">
                {siteConfig.contact.headingPrefix}
                <span className="italic text-rose">{siteConfig.contact.headingAccent}</span>
              </h2>

              <p className="mt-6 max-w-md text-sm sm:text-[15px] leading-relaxed text-ivory/65">
                {siteConfig.contact.subheading}
              </p>

              {/* Interactive contact links */}
              <div className="mt-10 border-t border-hairline-light">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      data-cursor="book"
                      className="group relative flex items-center justify-between gap-4 border-b border-hairline-light py-5 transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-rose transition-transform duration-500 ease-editorial group-hover:scale-x-100"
                      />

                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline-light text-rose transition-colors duration-500 group-hover:border-rose group-hover:bg-rose group-hover:text-ivory">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <span className="block text-[10px] uppercase tracking-label text-ivory/45">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block font-serif text-xl sm:text-2xl font-light text-ivory transition-transform duration-500 ease-editorial group-hover:translate-x-1.5">
                            {item.value}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ivory/40 transition-all duration-500 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose" />
                    </a>
                  );
                })}
              </div>

              {/* Studio area & hours */}
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-label text-ivory/45">
                      Studio &amp; Travel
                    </span>
                    <p className="mt-1 text-ivory/75 leading-relaxed">{siteConfig.serviceAreas}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-label text-ivory/45">
                      Working Hours
                    </span>
                    <p className="mt-1 text-ivory/75 leading-relaxed">{siteConfig.workingHours}</p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-8 flex items-center gap-3">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2.5 rounded-full border border-hairline-light px-4 py-2 text-[11px] uppercase tracking-label text-ivory/80 transition-colors hover:border-rose hover:text-rose"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>

            {/* Editorial dark-tinted studio location map */}
            <div className="overflow-hidden border border-hairline-light bg-ivory/5">
              <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                <iframe
                  title={`${siteConfig.studioName} Studio Location — ${siteConfig.city}`}
                  src={siteConfig.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-75 transition-opacity duration-500 hover:opacity-95"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-espresso via-espresso/75 to-transparent px-4 py-3 text-[10px] uppercase tracking-label text-ivory/85">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                    {siteConfig.city}, Telangana
                  </span>
                  <span className="text-ivory/55">On-Venue &amp; Studio</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Booking Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-hairline-light bg-ivory/[0.03] p-6 sm:p-10 md:p-12">
              <AnimatePresence mode="wait">
                {submitState === 'success' ? (
                  <motion.div
                    key="booking-success"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                    className="flex min-h-[520px] flex-col items-center justify-center text-center py-8"
                  >
                    {/* Self-drawing animated SVG checkmark */}
                    <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
                      <svg
                        viewBox="0 0 80 80"
                        className="h-full w-full"
                        fill="none"
                        aria-hidden="true"
                      >
                        <motion.circle
                          cx="40"
                          cy="40"
                          r="36"
                          stroke="#B76E79"
                          strokeWidth="1.5"
                          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                        />
                        <motion.path
                          d="M25 41.5L35.5 51.5L56 30"
                          stroke="#F6F1EA"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.55, delay: 0.45, ease: EDITORIAL_EASE }}
                        />
                      </svg>
                    </div>

                    <p className="text-[11px] uppercase tracking-label text-rose">
                      Enquiry Received
                    </p>

                    <h3 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-ivory">
                      Thank you{submittedSnapshot?.name ? `, ${submittedSnapshot.name.split(' ')[0]}` : ''}.
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70">
                      Your details for{' '}
                      <span className="text-ivory">
                        {submittedSnapshot?.service || 'your upcoming event'}
                      </span>{' '}
                      have been noted. {siteConfig.artistName} will review availability and reply
                      shortly.
                    </p>

                    <div className="mt-9 flex flex-col sm:flex-row items-center gap-4">
                      <MagneticButton
                        variant="rose"
                        onClick={() => {
                          const msg = buildFormWhatsAppMessage(submittedSnapshot ?? {});
                          window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
                        }}
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Also Send on WhatsApp
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="border-b border-ivory/30 pb-1 text-xs uppercase tracking-label text-ivory/75 transition-colors hover:border-rose hover:text-rose"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline-light pb-6">
                      <div>
                        <p className="text-[11px] uppercase tracking-label text-rose">
                          Booking Enquiry
                        </p>
                        <p className="mt-1 font-serif text-2xl sm:text-3xl font-light text-ivory">
                          Reserve your date
                        </p>
                      </div>

                      {selectedService && (
                        <span className="inline-flex items-center gap-1.5 border border-rose/40 bg-rose/10 px-3 py-1.5 text-[10px] uppercase tracking-label text-ivory">
                          <Sparkles className="h-3 w-3 text-rose" />
                          Pre-filled: {selectedService.eventTypeMatch}
                        </span>
                      )}
                    </div>

                    {/* Row 1: Name & Phone */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <div className="relative border-b border-hairline-light">
                          <input
                            id="booking-name"
                            type="text"
                            placeholder=" "
                            autoComplete="name"
                            aria-invalid={Boolean(errors.name)}
                            {...register('name', {
                              required: 'Please enter your name.',
                              minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                            })}
                            className="peer w-full bg-transparent pt-6 pb-2.5 text-[15px] text-ivory placeholder-transparent focus:outline-none"
                          />
                          <label
                            htmlFor="booking-name"
                            className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-all duration-300 ease-editorial peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ivory/45 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-rose"
                          >
                            Full Name *
                          </label>
                          <AnimatedFocusLine hasError={Boolean(errors.name)} />
                        </div>
                        {errors.name && (
                          <p role="alert" className="mt-2 text-xs text-rose">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="relative border-b border-hairline-light">
                          <input
                            id="booking-phone"
                            type="tel"
                            placeholder=" "
                            autoComplete="tel"
                            aria-invalid={Boolean(errors.phone)}
                            {...register('phone', {
                              required: 'Please share a phone or WhatsApp number.',
                              pattern: {
                                value: /^[+]?[\d\s()-]{8,18}$/,
                                message: 'Please enter a valid phone number.',
                              },
                            })}
                            className="peer w-full bg-transparent pt-6 pb-2.5 text-[15px] text-ivory placeholder-transparent focus:outline-none"
                          />
                          <label
                            htmlFor="booking-phone"
                            className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-all duration-300 ease-editorial peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ivory/45 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-rose"
                          >
                            Phone / WhatsApp *
                          </label>
                          <AnimatedFocusLine hasError={Boolean(errors.phone)} />
                        </div>
                        {errors.phone && (
                          <p role="alert" className="mt-2 text-xs text-rose">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Email & Event Date */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <div className="relative border-b border-hairline-light">
                          <input
                            id="booking-email"
                            type="email"
                            placeholder=" "
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            {...register('email', {
                              required: 'Please enter your email address.',
                              pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Please enter a valid email address.',
                              },
                            })}
                            className="peer w-full bg-transparent pt-6 pb-2.5 text-[15px] text-ivory placeholder-transparent focus:outline-none"
                          />
                          <label
                            htmlFor="booking-email"
                            className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-all duration-300 ease-editorial peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ivory/45 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-rose"
                          >
                            Email Address *
                          </label>
                          <AnimatedFocusLine hasError={Boolean(errors.email)} />
                        </div>
                        {errors.email && (
                          <p role="alert" className="mt-2 text-xs text-rose">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="relative border-b border-hairline-light">
                          <input
                            id="booking-date"
                            type="date"
                            min={todayIso}
                            aria-invalid={Boolean(errors.eventDate)}
                            {...register('eventDate', {
                              required: 'Please pick your event date.',
                            })}
                            className="peer w-full bg-transparent pt-6 pb-2.5 text-[15px] text-ivory [color-scheme:dark] focus:outline-none"
                          />
                          <label
                            htmlFor="booking-date"
                            className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-colors duration-300 peer-focus:text-rose"
                          >
                            Event Date *
                          </label>
                          <AnimatedFocusLine hasError={Boolean(errors.eventDate)} />
                        </div>
                        {errors.eventDate && (
                          <p role="alert" className="mt-2 text-xs text-rose">
                            {errors.eventDate.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Event Type & Service */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div className="relative border-b border-hairline-light">
                        <select
                          id="booking-event-type"
                          {...register('eventType', { required: true })}
                          className="peer w-full appearance-none bg-transparent pt-6 pb-2.5 pr-6 text-[15px] text-ivory focus:outline-none"
                        >
                          {EVENT_TYPES.map((type) => (
                            <option key={type} value={type} className="bg-espresso text-ivory">
                              {type}
                            </option>
                          ))}
                        </select>
                        <label
                          htmlFor="booking-event-type"
                          className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-colors duration-300 peer-focus:text-rose"
                        >
                          Event Type
                        </label>
                        <AnimatedFocusLine />
                      </div>

                      <div className="relative border-b border-hairline-light">
                        <select
                          id="booking-service"
                          {...register('service')}
                          className="peer w-full appearance-none bg-transparent pt-6 pb-2.5 pr-6 text-[15px] text-ivory focus:outline-none"
                        >
                          {servicesData.map((srv) => (
                            <option
                              key={srv.id}
                              value={srv.title}
                              className="bg-espresso text-ivory"
                            >
                              {srv.title}
                            </option>
                          ))}
                          <option value="Custom Package / Multiple Events" className="bg-espresso text-ivory">
                            Custom Package / Multiple Events
                          </option>
                        </select>
                        <label
                          htmlFor="booking-service"
                          className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-colors duration-300 peer-focus:text-rose"
                        >
                          Service Interested In
                        </label>
                        <AnimatedFocusLine />
                      </div>
                    </div>

                    {/* Row 4: Location */}
                    <div>
                      <div className="relative border-b border-hairline-light">
                        <input
                          id="booking-location"
                          type="text"
                          placeholder=" "
                          aria-invalid={Boolean(errors.location)}
                          {...register('location', {
                            required: 'Please share your venue or area.',
                          })}
                          className="peer w-full bg-transparent pt-6 pb-2.5 text-[15px] text-ivory placeholder-transparent focus:outline-none"
                        />
                        <label
                          htmlFor="booking-location"
                          className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-all duration-300 ease-editorial peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ivory/45 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-rose"
                        >
                          Venue / Area / City *
                        </label>
                        <AnimatedFocusLine hasError={Boolean(errors.location)} />
                      </div>
                      {errors.location && (
                        <p role="alert" className="mt-2 text-xs text-rose">
                          {errors.location.message}
                        </p>
                      )}
                    </div>

                    {/* Row 5: Message */}
                    <div>
                      <div className="relative border-b border-hairline-light">
                        <textarea
                          id="booking-message"
                          rows={3}
                          placeholder=" "
                          {...register('message')}
                          className="peer w-full resize-none bg-transparent pt-6 pb-2.5 text-[15px] text-ivory placeholder-transparent focus:outline-none"
                        />
                        <label
                          htmlFor="booking-message"
                          className="pointer-events-none absolute left-0 top-1 text-[10px] uppercase tracking-label text-ivory/55 transition-all duration-300 ease-editorial peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ivory/45 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-rose"
                        >
                          Tell us about your look, outfit colors, or group size (Optional)
                        </label>
                        <AnimatedFocusLine />
                      </div>
                    </div>

                    {/* Error alert */}
                    {submitState === 'error' && errorMessage && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 border border-rose/40 bg-rose/10 px-4 py-3 text-xs text-ivory/90"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Submit + WhatsApp Fallback CTAs */}
                    <div className="flex flex-col gap-4 pt-3 sm:flex-row sm:items-center sm:justify-between">
                      <MagneticButton
                        type="submit"
                        variant="rose"
                        disabled={submitState === 'submitting'}
                        className="w-full sm:w-auto min-w-[210px]"
                      >
                        {submitState === 'submitting' ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Sending Enquiry...
                          </>
                        ) : (
                          <>
                            Send Enquiry
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </MagneticButton>

                      <button
                        type="button"
                        onClick={handleWhatsAppFallback}
                        className="group inline-flex items-center justify-center gap-2 border-b border-ivory/30 pb-1.5 text-[11px] uppercase tracking-label text-ivory/80 transition-colors hover:border-rose hover:text-rose"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-rose" />
                        Send on WhatsApp instead
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}