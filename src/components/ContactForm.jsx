import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, CheckCircle2, Download, RotateCcw, ShieldCheck } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import { Eyebrow } from './ui';
import { siteConfig } from '../data';

const initialValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  details: '',
  consent: false,
};
const serviceOptions = [
  'Brand Strategy & Design',
  'Website Design & Development',
  'E-commerce Development',
  'SEO, AEO & GEO',
  'Google Ads',
  'Performance Marketing',
  'Other',
];

export default function ContactForm({ compact = false }) {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const form = useRef(null);
  const success = useRef(null);
  useEffect(() => {
    const selectedService = searchParams.get('service');
    if (serviceOptions.includes(selectedService)) {
      setValues((previous) => ({ ...previous, service: selectedService }));
    }
  }, [searchParams]);
  const change = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };
  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = 'Enter a valid business email address.';
    if (
      values.phone.trim() &&
      (!/^[+()\d\s.\-]{6,24}$/.test(values.phone.trim()) ||
        values.phone.replace(/\D/g, '').length < 6)
    )
      next.phone = 'Please enter a valid phone number or leave this blank.';
    if (!serviceOptions.includes(values.service))
      next.service = 'Choose the service you are interested in.';
    if (values.details.trim().length < 20)
      next.details = 'Tell us a little more about your project (at least 20 characters).';
    if (!values.consent) next.consent = 'Please confirm that you have read the privacy policy.';
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        form.current?.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus(),
      );
      return;
    }
    setSubmitted(true);
    requestAnimationFrame(() => success.current?.focus());
  };
  const downloadBrief = () => {
    const brief = `STACKFLORA — Project brief\n\nName: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || 'Not supplied'}\nCompany: ${values.company || 'Not supplied'}\nService: ${values.service}\nBudget: ${values.budget || 'To be discussed'}\n\nProject details\n${values.details}\n\nThis brief was created on your device. It has not been sent to STACKFLORA or a website server.`;
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'stackflora-project-brief.txt';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const field = (name, label, type = 'text', optional = false) => (
    <div className={name === 'details' ? 'sm:col-span-2' : ''}>
      <label htmlFor={`contact-${name}`} className="mb-2.5 block text-[11px] font-medium">
        {label}
        {optional && <span className="ml-2 font-normal text-ink/65">(optional)</span>}
        {!optional && <span className="ml-1 text-[#78578e]">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={`contact-${name}`}
          name={name}
          rows={4}
          value={values[name]}
          onChange={change}
          required
          maxLength={3000}
          placeholder="Tell us about your business, your goals, and what you’d like to build..."
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `error-${name}` : undefined}
          className="form-input resize-y"
        />
      ) : (
        <input
          id={`contact-${name}`}
          name={name}
          type={type}
          value={values[name]}
          onChange={change}
          required={!optional}
          autoComplete={
            name === 'name'
              ? 'name'
              : name === 'email'
                ? 'email'
                : name === 'phone'
                  ? 'tel'
                  : name === 'company'
                    ? 'organization'
                    : 'off'
          }
          maxLength={name === 'phone' ? 24 : 160}
          placeholder={
            name === 'name'
              ? 'Your full name'
              : name === 'email'
                ? 'you@company.com'
                : name === 'phone'
                  ? '+91 9236301998'
                  : 'Your company'
          }
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `error-${name}` : undefined}
          className="form-input"
        />
      )}
      {errors[name] && (
        <p id={`error-${name}`} className="mt-2 text-[11px] text-red-700" role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section
      id="contact-form"
      className={`scroll-mt-28 bg-[#efeee9] ${compact ? 'pb-24 pt-8' : 'section-space'}`}
    >
      <div className="page-container">
        <div className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32" data-reveal>
            <Eyebrow className="mb-7">Tell us what you’re thinking</Eyebrow>
            <h2 className="max-w-[470px] text-[clamp(43px,4.8vw,68px)] font-medium leading-[1.06] tracking-[-.065em]">
              Let’s make
              <br />
              the next move
              <br />a good one.
            </h2>
            <p className="mt-7 max-w-[350px] text-[14px] leading-[1.85] text-ink/65">
              A fresh idea, a new website, or a bigger ambition. Start by sharing a little about
              what you have in mind.
            </p>
            <div className="mt-9 space-y-4 border-t border-ink/15 pt-7">
              <div className="flex gap-3 text-[12px] text-ink/65">
                <Check size={15} className="shrink-0 text-[#8b769e]" />A thoughtful conversation,
                not a sales pitch.
              </div>
              <div className="flex gap-3 text-[12px] text-ink/65">
                <Check size={15} className="shrink-0 text-[#8b769e]" />A clear scope, shaped around
                your goals.
              </div>
              <div className="flex gap-3 text-[12px] text-ink/65">
                <Check size={15} className="shrink-0 text-[#8b769e]" />A shared ambition to make it
                matter.
              </div>
            </div>
            {siteConfig.email ? (
              <a
                className="mt-8 inline-flex items-center gap-5 border-b border-ink/30 pb-2 text-sm"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email} <ArrowUpRight size={16} />
              </a>
            ) : (
              <p className="mt-8 text-[11px] leading-6 text-ink/65">
                Direct email contact is not configured. You can still prepare a project brief here.
              </p>
            )}
          </div>
          <div className="rounded-[20px] bg-cream p-6 sm:p-9 lg:p-10" data-reveal>
            {submitted ? (
              <div ref={success} tabIndex={-1} className="py-10 outline-none" role="status">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#e1e8d9] text-[#55694b]">
                  <CheckCircle2 size={25} strokeWidth={1.5} />
                </div>
                <Eyebrow className="mb-5">Your next chapter, outlined</Eyebrow>
                <h3 className="text-4xl font-medium tracking-[-.06em]">
                  Your project brief is ready, {values.name.trim().split(' ')[0]}.
                </h3>
                <p className="mt-5 text-[14px] leading-7 text-ink/65">
                  Your form passed validation, but{' '}
                  <strong className="font-semibold text-ink">
                    no message was sent and no details were stored on a server.
                  </strong>{' '}
                  Download the brief and email it to STACKFLORA, or edit your answers.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={downloadBrief}
                    className="inline-flex items-center gap-5 rounded-full bg-ink px-6 py-3.5 text-[12px] text-white"
                  >
                    Download your brief <Download size={16} />
                  </button>
                  {siteConfig.email && (
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent('STACKFLORA project enquiry')}`}
                      className="inline-flex items-center gap-3 rounded-full border border-ink/20 px-5 py-3.5 text-[12px]"
                    >
                      Email STACKFLORA <ArrowUpRight size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      requestAnimationFrame(() => form.current?.querySelector('input')?.focus());
                    }}
                    className="inline-flex items-center gap-3 rounded-full border border-ink/20 px-5 py-3.5 text-[12px]"
                  >
                    Edit details <RotateCcw size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <form ref={form} onSubmit={submit} noValidate>
                <div className="mb-8 flex items-center justify-between border-b border-ink/10 pb-5">
                  <h3 className="text-[20px] font-medium tracking-[-.035em]">Start your project</h3>
                  <span className="rounded-full border border-ink/15 px-3 py-1 text-[8px] tracking-widest">
                    PROJECT BRIEF
                  </span>
                </div>
                <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                  {field('name', 'Full Name')}
                  {field('email', 'Business Email', 'email')}
                  {field('phone', 'Phone Number', 'tel', true)}
                  {field('company', 'Company Name', 'text', true)}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-2.5 block text-[11px] font-medium"
                    >
                      Service Required <span className="text-[#78578e]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={change}
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className="form-input appearance-none"
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="error-service" className="mt-2 text-[11px] text-red-700" role="alert">
                        {errors.service}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="mb-2.5 block text-[11px] font-medium"
                    >
                      Estimated Budget{' '}
                      <span className="ml-1 font-normal text-ink/65">(optional)</span>
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={values.budget}
                      onChange={change}
                      className="form-input appearance-none"
                    >
                      <option value="">Let’s discuss</option>
                      {[
                        'Under ₹50,000',
                        '₹50,000–₹1,00,000',
                        '₹1,00,000–₹2,50,000',
                        '₹2,50,000–₹5,00,000',
                        '₹5,00,000+',
                        'Not sure yet',
                      ].map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  {field('details', 'Project Details', 'textarea')}
                </div>
                <div className="mt-6">
                  <label
                    htmlFor="contact-consent"
                    className="flex cursor-pointer items-start gap-3 text-[11px] leading-[1.7] text-ink/65"
                  >
                    <input
                      id="contact-consent"
                      type="checkbox"
                      name="consent"
                      checked={values.consent}
                      onChange={change}
                      required
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? 'error-consent' : undefined}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#7e6595]"
                    />
                    <span>
                      I’ve read the{' '}
                      <Link
                        to="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2"
                      >
                        privacy policy (opens a new tab)
                      </Link>{' '}
                      and understand this form keeps your details in this browser. They are shared only if you choose to email or send the downloaded brief.
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="error-consent" role="alert" className="mt-2 text-[11px] text-red-700">
                      {errors.consent}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="group mt-7 flex w-full items-center justify-between rounded-full bg-ink px-6 py-4 text-[12px] font-medium text-white transition-colors hover:bg-[#39333e]"
                >
                    Prepare your project brief{' '}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
                <p className="mt-5 flex items-start gap-2 text-[10px] leading-[1.75] text-ink/65">
                  <ShieldCheck size={13} className="mt-0.5 shrink-0" />
                  <span>
                    This form validates in your browser and does not send or store your details on a server. Required fields are marked *.
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
