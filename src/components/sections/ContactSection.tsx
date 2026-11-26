'use client';

import React, { useRef, useState } from 'react';
import { useForm, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, ArrowUpRight, Check, Copy, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { contactSchema, type ContactFormData } from '@/lib/validations/contact';
import { personalData } from '@/data/personal';
import { cn } from '@/lib/utils';
import { Eyebrow } from '@/components/ui/Section';

const SCOPES: Array<{ value: ContactFormData['scope']; label: string }> = [
  { value: 'enterprise-role', label: 'IT Manager / enterprise role' },
  { value: 'automation', label: 'OCR & QuickBooks automation' },
  { value: 'erp-odoo', label: 'Odoo ERP & BI dashboards' },
  { value: 'infrastructure', label: 'Networks, security & DR' },
  { value: 'seo-web', label: 'Web engineering & SEO / AEO' },
];

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-[13px] text-danger">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export const ContactSection: React.FC = () => {
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    defaultValues: { name: '', email: '', scope: 'enterprise-role', message: '', website_honeypot: '' },
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked — the mailto link still works.
    }
  };

  const onInvalid = (formErrors: FieldErrors<ContactFormData>) => {
    if (Object.keys(formErrors).length > 0) setTimeout(() => errorSummaryRef.current?.focus(), 20);
  };

  const onSubmit = async (data: ContactFormData) => {
    setToast(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Message could not be sent. Please try again.');
      setToast({ type: 'success', message: json.message || 'Thanks — your message is in. Expect a reply within a day.' });
      reset();
    } catch (err: unknown) {
      setToast({ type: 'error', message: err instanceof Error ? err.message : 'Something went wrong. Please try again.' });
    }
  };

  const errorEntries = Object.entries(errors).filter(([k]) => k !== 'website_honeypot') as Array<
    [keyof ContactFormData, { message?: string }]
  >;

  const fieldClass = (hasError: boolean) => cn('field', hasError && 'border-danger focus:border-danger');

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line">
      <div className="shell py-20 sm:py-28 lg:py-32">
        <div data-reveal>
          <Eyebrow index="08" label="Contact" />
        </div>

        <div className="relative mt-8" data-reveal>
          <h2
            id="contact-heading"
            className="font-display text-[2.6rem] font-black leading-[0.92] tracking-[-0.055em] text-fg sm:text-8xl lg:text-[8.5rem]"
          >
            Let&apos;s build
            <br />
            <span className="text-fg-subtle">something</span> <span className="accent font-normal text-signal">reliable.</span>
          </h2>
          <a
            href={`mailto:${personalData.email}`}
            aria-label="Say hello by email"
            className="group absolute -top-6 right-0 hidden h-36 w-36 place-items-center lg:grid"
          >
            <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-fg-muted font-mono" style={{ fontSize: 9, letterSpacing: 3 }}>
                <textPath href="#badge-circle">SAY HELLO · LET&apos;S TALK · SAY HELLO · LET&apos;S TALK ·</textPath>
              </text>
            </svg>
            <span className="grid h-14 w-14 place-items-center rounded-full bg-signal text-signal-ink transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6" data-reveal>
            <p className="max-w-md text-base leading-relaxed text-fg-muted sm:text-lg">
              Hiring an IT Manager, stabilising a network, rolling out Odoo, or automating a manual
              workflow — tell me what you&apos;re working on.
            </p>

            <div className="mt-12 border-t border-line">
              <div className="flex items-center justify-between gap-3 border-b border-line py-5">
                <div className="min-w-0 flex-1">
                  <p className="eyebrow">Write to me</p>
                  <a
                    href={`mailto:${personalData.email}`}
                    className="mt-2 block truncate font-display text-lg font-bold tracking-[-0.02em] text-fg underline decoration-line-strong decoration-2 underline-offset-[10px] transition-colors hover:text-signal hover:decoration-signal sm:text-3xl"
                  >
                    {personalData.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-full border border-line-strong px-4 text-sm text-fg-muted transition-colors hover:border-fg-muted hover:text-fg"
                >
                  {copied ? <Check className="h-4 w-4 text-signal" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 border-b border-line sm:grid-cols-2">
                <div className="border-b border-line py-5 sm:border-b-0 sm:pr-4">
                  <p className="eyebrow">Phone / WhatsApp</p>
                  <a href={`tel:${personalData.phone}`} className="mt-1 block font-mono text-[14px] text-fg transition-colors hover:text-signal sm:text-[15px]">
                    {personalData.phone}
                  </a>
                </div>
                <div className="py-5 sm:border-l sm:border-line sm:pl-5">
                  <p className="eyebrow">LinkedIn</p>
                  <a
                    href={personalData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-[14px] text-fg transition-colors hover:text-signal sm:text-[15px]"
                  >
                    /in/szmughal
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6" data-reveal>
            <form
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              noValidate
              className="rounded-3xl border border-line bg-panel p-6 sm:p-10"
            >
              {submitCount > 0 && errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="contact-errors-title"
                  className="mb-8 rounded-2xl border border-danger/40 bg-danger-dim p-4 text-sm text-fg"
                >
                  <p id="contact-errors-title" className="font-medium">
                    Please fix {errorEntries.length === 1 ? 'this field' : 'these fields'}:
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-fg-muted">
                    {errorEntries.map(([field, err]) => (
                      <li key={field}>
                        <a href={`#${field}`} className="underline underline-offset-2 hover:text-fg">
                          {err?.message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <input
                type="text"
                {...register('website_honeypot')}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute h-0 w-0 opacity-0 pointer-events-none"
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-fg">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Henderson"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    {...register('name')}
                    className={fieldClass(Boolean(errors.name))}
                  />
                  <FieldError id="name-error" message={errors.name?.message} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg">
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    {...register('email')}
                    className={fieldClass(Boolean(errors.email))}
                  />
                  <FieldError id="email-error" message={errors.email?.message} />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="scope" className="mb-2 block text-sm font-medium text-fg">
                  What&apos;s it about?
                </label>
                <select id="scope" {...register('scope')} className={cn(fieldClass(false), 'cursor-pointer bg-night')}>
                  {SCOPES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-6">
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Goals, current setup, timeline…"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                  {...register('message')}
                  className={cn(fieldClass(Boolean(errors.message)), 'resize-y')}
                />
                {errors.message ? (
                  <FieldError id="message-error" message={errors.message.message} />
                ) : (
                  <p id="message-hint" className="mt-2 text-[13px] text-fg-subtle">
                    At least 10 characters.
                  </p>
                )}
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary mt-8 w-full">
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <div aria-live="polite">
                {toast && (
                  <div
                    role="status"
                    className={cn(
                      'mt-5 flex items-start gap-2.5 rounded-2xl border p-4 text-sm',
                      toast.type === 'success'
                        ? 'border-signal/40 bg-signal-dim text-fg'
                        : 'border-danger/40 bg-danger-dim text-fg'
                    )}
                  >
                    {toast.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                    )}
                    <span>{toast.message}</span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
