'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { PARTNERSHIP_ASKS, SITE_CONFIG } from '@/data/content';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [interest, setInterest] = useState<string>(PARTNERSHIP_ASKS[0].title);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[MotivAid Partnership] ${interest} — ${organization || name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${organization}\nArea of interest: ${interest}\n\n${message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-28 bg-brand-gradient-soft border-t border-fuchsia-100">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-fuchsia-100 text-[#A21CAF] mb-4">
                Partner &amp; Invest
              </span>
              <h2 className="font-display font-extrabold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900">
                Help us move from <span className="text-brand-gradient">prototype to proof.</span>
              </h2>
              <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-[540px]">
                We are partnering with hospitals, ministries of health, clinical researchers, and impact investors to validate MotivAid at scale across Africa.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#9333EA] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C026D3]" />
                  {SITE_CONFIG.email}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C026D3]" />
                  {SITE_CONFIG.location}
                </span>
              </div>

              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PARTNERSHIP_ASKS.map((ask) => (
                  <div
                    key={ask.title}
                    className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs hover:border-fuchsia-300 hover:-translate-y-0.5 transition-all"
                  >
                    <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                      {ask.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{ask.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={100}>
              <form
                onSubmit={handleSubmit}
                className="rounded-[28px] bg-white p-7 sm:p-9 border border-slate-200 shadow-xl shadow-purple-900/5"
              >
                <h3 className="font-display font-bold text-2xl text-slate-900">
                  Start a conversation
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  Request a hospital pilot, clinical research collaboration, or investor deck.
                </p>

                <div className="mt-6 flex flex-col gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Amina Bello"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Facility, Ministry, or Organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Hospital, NGO, Research Group, or Fund"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Collaboration Area
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                    >
                      {PARTNERSHIP_ASKS.map((ask) => (
                        <option key={ask.title} value={ask.title}>
                          {ask.title}
                        </option>
                      ))}
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your maternity ward, research program, or partnership goals..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D946EF] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-1 inline-flex items-center justify-center gap-2 w-full rounded-xl py-3.5 px-6 font-semibold text-sm text-white bg-brand-gradient shadow-lg shadow-fuchsia-500/25 hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Send Partnership Inquiry
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {submitted && (
                    <p className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 font-medium">
                      <CheckCircle2 className="w-4 h-4 flex-none text-emerald-600" />
                      Your email client should open with a pre-filled inquiry to {SITE_CONFIG.email}.
                    </p>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
