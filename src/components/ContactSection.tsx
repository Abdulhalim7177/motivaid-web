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
    <section id="contact" className="py-24 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#D6246E] mb-3">
                Partner With Us
              </p>
              <h2 className="font-display font-bold text-[clamp(32px,4.5vw,48px)] leading-[1.08] tracking-tight text-slate-900">
                Help us move from prototype to proof.
              </h2>
              <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-[500px]">
                We are looking for hospitals, ministries, clinical researchers, and partners who can open doors in maternal health.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#D6246E] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D6246E]" />
                  {SITE_CONFIG.email}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D6246E]" />
                  {SITE_CONFIG.location}
                </span>
              </div>

              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PARTNERSHIP_ASKS.map((ask) => (
                  <div
                    key={ask.title}
                    className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#FF8FB8] transition-all"
                  >
                    <h3 className="font-display font-bold text-base text-slate-900">
                      {ask.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{ask.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={100}>
              <form
                onSubmit={handleSubmit}
                className="rounded-[28px] bg-white p-7 sm:p-9 shadow-xl shadow-slate-900/5 border border-slate-200"
              >
                <h3 className="font-display font-bold text-2xl text-slate-900">
                  Request a pilot or introduction
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Send a brief note and we will follow up directly.
                </p>

                <div className="mt-6 flex flex-col gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D94]"
                  />

                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Hospital, ministry, research group, or fund"
                    aria-label="Facility or organization"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D94]"
                  />

                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    aria-label="Collaboration area"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FF4D94]"
                  >
                    {PARTNERSHIP_ASKS.map((ask) => (
                      <option key={ask.title} value={ask.title}>
                        {ask.title}
                      </option>
                    ))}
                    <option value="General Inquiry">General Inquiry</option>
                  </select>

                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How would you like to collaborate?"
                    aria-label="Message"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D94] resize-none"
                  />

                  <button
                    type="submit"
                    className="mt-1 inline-flex items-center justify-center gap-2 w-full rounded-full py-3.5 px-6 font-semibold text-sm text-[#2A0A1B] bg-rose-gradient shadow-[0_12px_28px_-8px_rgba(255,77,148,0.8)] hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Send Inquiry
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {submitted && (
                    <p className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 font-medium">
                      <CheckCircle2 className="w-4 h-4 flex-none text-emerald-600" />
                      Email draft opened to {SITE_CONFIG.email}.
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
