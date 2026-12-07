import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Copy, Check, Github, Linkedin, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Please provide a subject';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please enter a message of at least 10 characters';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setIsSuccess(false);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) {
      return;
    }

    if (botcheck) {
      return;
    }

    const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
    const useEmailJs = Boolean(emailJsServiceId && emailJsTemplateId && emailJsPublicKey);
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();

    if (!useEmailJs && !web3FormsKey) {
      setSubmitError(
        'Contact form is not configured yet. Please add your EmailJS or Web3Forms environment variables.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      if (useEmailJs) {
        const response = await fetch(EMAILJS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: emailJsServiceId,
            template_id: emailJsTemplateId,
            user_id: emailJsPublicKey,
            template_params: {
              name: formData.name.trim(),
              email: formData.email.trim(),
              from_name: formData.name.trim(),
              from_email: formData.email.trim(),
              reply_to: formData.email.trim(),
              subject: formData.subject.trim(),
              title: formData.subject.trim(),
              time: new Date().toLocaleString(),
              message: formData.message.trim(),
            },
          }),
        });

        if (!response.ok) {
          const errorText = await response.text().catch(() => '');
          throw new Error(
            errorText || 'Unable to send message right now. Please try again or email directly.'
          );
        }
      } else {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
            from_name: 'Portfolio Contact Form',
            botcheck,
          }),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result?.success) {
          throw new Error(
            result?.message || 'Unable to send message right now. Please try again or email directly.'
          );
        }
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setBotcheck(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send message right now. Please try again or email directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] dark:bg-[#070708] border-t border-[#E2E8F0] dark:border-white/[0.06] overflow-x-clip transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#059669]/10 dark:bg-white/[0.04] border border-[#059669]/20 dark:border-white/[0.08] text-xs font-mono text-[#059669] dark:text-[#10b981] mb-3">
            <span>CONNECT</span>
            <span className="text-[#94A3B8] dark:text-zinc-600">/</span>
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight">
            Have an idea? Let&apos;s build something meaningful.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#475569] dark:text-zinc-400">
            I&apos;m always interested in connecting with developers, teams, and people building interesting products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Info & Direct Links (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 min-w-0 space-y-6 sm:space-y-8"
          >
            {/* Quick Contact Card */}
            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0c0d11] border border-[#E2E8F0] dark:border-white/[0.08] p-6 space-y-6 shadow-sm dark:shadow-none">
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-white tracking-tight">
                Direct Contact Channels
              </h3>

              {/* Email quick-copy */}
              <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-white/[0.02] border border-[#E2E8F0] dark:border-white/[0.05] space-y-2">
                <span className="text-xs font-mono uppercase text-[#64748B] dark:text-zinc-500">Email Address</span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-sm text-[#0F172A] dark:text-white hover:text-[#059669] dark:hover:text-[#10b981] transition-colors truncate"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg bg-[#FFFFFF] dark:bg-white/5 border border-[#E2E8F0] dark:border-transparent hover:bg-[#F1F5F9] dark:hover:bg-white/10 text-[#475569] dark:text-zinc-400 hover:text-[#059669] dark:hover:text-white transition-colors shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-[#059669] dark:text-[#10b981]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Location & Response Time */}
              <div className="space-y-3 text-xs font-mono text-[#475569] dark:text-zinc-400">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#64748B] dark:text-zinc-500" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#059669] dark:bg-[#10b981]" />
                  <span>Typical response time: within 24 hours</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/[0.06] space-y-3">
                <span className="text-xs font-mono uppercase text-[#64748B] dark:text-zinc-500 block">
                  Professional Networks
                </span>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.08] text-xs font-mono text-[#0F172A] dark:text-zinc-300 hover:text-[#059669] dark:hover:text-white hover:border-[#059669]/40 dark:hover:border-white/20 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#059669] dark:text-[#10b981]" />
                    <span>LinkedIn Profile</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/[0.08] text-xs font-mono text-[#0F172A] dark:text-zinc-300 hover:text-[#059669] dark:hover:text-white hover:border-[#059669]/40 dark:hover:border-white/20 transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#0F172A] dark:text-zinc-300" />
                    <span>GitHub Profile</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0c0d11] border border-[#E2E8F0] dark:border-white/[0.08] p-5 sm:p-8 shadow-sm dark:shadow-none">
              {isSuccess ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#059669]/10 dark:bg-[#10b981]/10 border border-[#059669]/20 dark:border-[#10b981]/20 flex items-center justify-center text-[#059669] dark:text-[#10b981]">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-[#0F172A] dark:text-white">Message Delivered</h4>
                  <p className="text-sm text-[#475569] dark:text-zinc-400 max-w-md">
                    Thank you for reaching out! Your message has been received and I will review and reply within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-mono text-[#0F172A] dark:text-zinc-300 hover:text-[#059669] dark:hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Hidden Web3Forms Botcheck Field */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-[#475569] dark:text-zinc-400">
                        Your Name <span className="text-[#059669] dark:text-[#10b981]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="e.g. Your Name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/[0.03] border text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] dark:placeholder-zinc-600 focus:outline-none focus:ring-2 transition-all ${
                          errors.name
                            ? 'border-red-500/70 focus:ring-red-500/30'
                            : 'border-[#E2E8F0] dark:border-white/10 focus:border-[#059669] dark:focus:border-white/30 focus:ring-[#059669]/15 dark:focus:ring-white/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 dark:text-red-400 font-mono flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-[#475569] dark:text-zinc-400">
                        Your Email <span className="text-[#059669] dark:text-[#10b981]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="abc@gmail.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/[0.03] border text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] dark:placeholder-zinc-600 focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? 'border-red-500/70 focus:ring-red-500/30'
                            : 'border-[#E2E8F0] dark:border-white/10 focus:border-[#059669] dark:focus:border-white/30 focus:ring-[#059669]/15 dark:focus:ring-white/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 dark:text-red-400 font-mono flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-mono text-[#475569] dark:text-zinc-400">
                      Subject <span className="text-[#059669] dark:text-[#10b981]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Project Inquiry / Full-Stack Collaboration"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: '' });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/[0.03] border text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] dark:placeholder-zinc-600 focus:outline-none focus:ring-2 transition-all ${
                        errors.subject
                          ? 'border-red-500/70 focus:ring-red-500/30'
                          : 'border-[#E2E8F0] dark:border-white/10 focus:border-[#059669] dark:focus:border-white/30 focus:ring-[#059669]/15 dark:focus:ring-white/20'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-600 dark:text-red-400 font-mono flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-[#475569] dark:text-zinc-400">
                      Message <span className="text-[#059669] dark:text-[#10b981]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell me about your project, timeline, and architectural requirements..."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/[0.03] border text-sm text-[#0F172A] dark:text-white placeholder-[#94A3B8] dark:placeholder-zinc-600 focus:outline-none focus:ring-2 transition-all resize-y ${
                        errors.message
                          ? 'border-red-500/70 focus:ring-red-500/30'
                          : 'border-[#E2E8F0] dark:border-white/10 focus:border-[#059669] dark:focus:border-white/30 focus:ring-[#059669]/15 dark:focus:ring-white/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 dark:text-red-400 font-mono flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Error */}
                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 text-xs font-mono text-red-700 dark:text-red-300 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#059669] dark:bg-white text-white dark:text-black font-semibold text-sm hover:bg-[#047857] dark:hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm dark:shadow-subtle"
                    >
                      {isSubmitting ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full border-2 border-white dark:border-black border-t-transparent animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
