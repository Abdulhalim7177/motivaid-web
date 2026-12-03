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
    const subject = encodeURIComponent(`[MotivAid Pilot Inquiry] ${interest} — ${organization || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${organization}\nArea of interest: ${interest}\n\n${message}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-28 animate-contact-flow text-[#2A0A1B]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-sm tracking-[0.16em] uppercase font-semibold text-[#3A0F26] mb-4">
                Partner with us
              </p>
              <h2 className="font-display font-bold text-[clamp(34px,5vw,52px)] leading-[1.08] tracking-[-0.015em] text-[#2A0A1B]">
                Help us move from prototype to proof.
              </h2>
              <p className="mt-6 text-lg sm:text-xl text-[#3A0F26] leading-relaxed max-w-[540px]">
                We are looking for partners who can open doors in maternal health. Introductions are as valuable to us as funding.
              </p>

              <div className="mt-8 flex flex-col gap-2.5 text-[16.5px] font-medium text-[#2A0A1B]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 hover:underline w-fit"
                >
                  <Mail className="w-5 h-5" />
                  {SITE_CONFIG.email}
                </a>
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="w-5 h-5" />
                  {SITE_CONFIG.location}
                </span>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PARTNERSHIP_ASKS.map((ask) => (
                  <div
                    key={ask.title}
                    className="bg-white/88 hover:bg-white rounded-[20px] p-5 transition-all duration-300 hover:-translate-y-1 shadow-sm"
                  >
                    <h3 className="font-display font-bold text-lg text-[#3A1028] mb-1">
                      {ask.title}
                    </h3>
                    <p className="text-sm text-[#6A3A55] leading-relaxed">{ask.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <form
                onSubmit={handleSubmit}
                className="bg-white/95 rounded-[28px] p-7 sm:p-9 shadow-[0_28px_60px_-24px_rgba(42,10,27,0.45)] border border-white"
              >
                <h3 className="font-display font-bold text-2xl text-[#3A1028]">
                  Request a pilot or introduction
                </h3>
                <p className="mt-1.5 text-[15px] text-[#6A3A55]">
                  Tell us how you would like to collaborate and we will follow up directly.
                </p>

                <div className="mt-6 flex flex-col gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#3A1028] mb-1.5">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Amina Bello"
                      className="w-full rounded-xl border border-[#FFC7DC] bg-[#FFF8FB] px-4 py-3 text-[#2A0A1B] placeholder:text-[#9A6A82] focus:outline-none focus:ring-2 focus:ring-[#D6246E]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-sm font-semibold text-[#3A1028] mb-1.5">
                      Facility or organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Hospital, NGO, Ministry, or Research Group"
                      className="w-full rounded-xl border border-[#FFC7DC] bg-[#FFF8FB] px-4 py-3 text-[#2A0A1B] placeholder:text-[#9A6A82] focus:outline-none focus:ring-2 focus:ring-[#D6246E]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="block text-sm font-semibold text-[#3A1028] mb-1.5">
                      How can we work together?
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-xl border border-[#FFC7DC] bg-[#FFF8FB] px-4 py-3 text-[#2A0A1B] focus:outline-none focus:ring-2 focus:ring-[#D6246E]"
                    >
                      {PARTNERSHIP_ASKS.map((ask) => (
                        <option key={ask.title} value={ask.title}>
                          {ask.title}
                        </option>
                      ))}
                      <option value="General inquiry">General inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-sm font-semibold text-[#3A1028] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a brief note about your facility, research focus, or pilot goals..."
                      className="w-full rounded-xl border border-[#FFC7DC] bg-[#FFF8FB] px-4 py-3 text-[#2A0A1B] placeholder:text-[#9A6A82] focus:outline-none focus:ring-2 focus:ring-[#D6246E] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 w-full rounded-full py-3.5 px-6 font-semibold text-base text-white bg-[#2A0A1B] hover:bg-[#3A1028] transition-colors cursor-pointer"
                  >
                    Open email inquiry
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {submitted && (
                    <p className="flex items-center gap-2 text-sm text-[#B3125A] font-medium">
                      <CheckCircle2 className="w-4 h-4 flex-none" />
                      Your email client should open with a pre-filled message to {SITE_CONFIG.email}.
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
