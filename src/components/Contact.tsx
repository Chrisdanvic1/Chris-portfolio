import React, { useState } from 'react';
import { Mail, Phone, MapPin, Download, Send, Check } from 'lucide-react';
import { DEVELOPER_INFO } from '../constants';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setStatus('sending');
    // Simulate contact submission
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-black transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-800 dark:text-neutral-300">
            Connect
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Get in Touch
          </h2>
          <p className="text-slate-500 dark:text-neutral-500 font-normal">
            Have a project in mind, a junior role, or an internship opportunity? Reach out!
          </p>
        </div>

        {/* Contact Block Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Let's build something together
              </h3>
              <p className="text-sm text-slate-550 dark:text-neutral-450 leading-relaxed font-normal">
                I am currently looking for full-stack JavaScript roles, backend engineering roles, and internships. I am responsive to email inquiries and available to jump on a call.
              </p>
            </div>

            {/* List Details */}
            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-900 bg-slate-50/50 dark:bg-[#030712]/40">
                <div className="flex-shrink-0 p-2.5 rounded-lg bg-white dark:bg-neutral-900 text-emerald-600 dark:text-emerald-450 border border-slate-200/50 dark:border-neutral-800 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-neutral-500 font-semibold uppercase tracking-wider">Email</p>
                  <button
                    onClick={() => copyToClipboard(DEVELOPER_INFO.email)}
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors text-left"
                    title="Click to copy"
                  >
                    {DEVELOPER_INFO.email}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-900 bg-slate-50/50 dark:bg-[#030712]/40">
                <div className="flex-shrink-0 p-2.5 rounded-lg bg-white dark:bg-neutral-900 text-emerald-600 dark:text-emerald-450 border border-slate-200/50 dark:border-neutral-800 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-neutral-500 font-semibold uppercase tracking-wider">Phone</p>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {DEVELOPER_INFO.phone}
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-900 bg-slate-50/50 dark:bg-[#030712]/40">
                <div className="flex-shrink-0 p-2.5 rounded-lg bg-white dark:bg-neutral-900 text-emerald-600 dark:text-emerald-450 border border-slate-200/50 dark:border-neutral-800 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-neutral-500 font-semibold uppercase tracking-wider">Location</p>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {DEVELOPER_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Resume button */}
            <div>
              <a
                href={DEVELOPER_INFO.resumeUrl}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-slate-900 text-white dark:bg-white dark:text-black hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-sm"
              >
                Download Resume
                <Download className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-neutral-900 bg-white dark:bg-[#030712] shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-black text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-1 focus:ring-emerald-500/10 dark:focus:ring-emerald-450/10 transition-colors duration-200"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-black text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-1 focus:ring-emerald-500/10 dark:focus:ring-emerald-450/10 transition-colors duration-200"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Your message details..."
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-black text-slate-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-1 focus:ring-emerald-500/10 dark:focus:ring-emerald-450/10 transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className="group flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-555 dark:hover:bg-emerald-500 text-white disabled:opacity-50 transition-colors w-full cursor-pointer"
              >
                {status === 'sending' ? (
                  <>Sending...</>
                ) : status === 'success' ? (
                  <>
                    Sent Successfully
                    <Check className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
