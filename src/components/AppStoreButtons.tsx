'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Smartphone, X } from 'lucide-react';
import { SITE_CONFIG } from '@/data/content';

type StorePlatform = 'ios' | 'android';

interface AppStoreButtonsProps {
  variant?: 'dark' | 'light';
  size?: 'md' | 'lg';
}

function AppleLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
    </svg>
  );
}

function GooglePlayLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92z" />
      <path fill="#34A853" d="M17.207 8.586L13.793 12l-10.18-10.186c.35-.15.77-.11 1.15.11l12.444 6.662z" />
      <path fill="#FBBC05" d="M20.69 10.45c.86.46.86 1.64 0 2.1l-3.483 1.864L13.793 12l3.414-3.414 3.483 1.864z" />
      <path fill="#EA4335" d="M13.793 12l3.414 3.414-12.444 6.662c-.38.22-.8.26-1.15.11L13.793 12z" />
    </svg>
  );
}

export function AppStoreButtons({ variant = 'dark', size = 'md' }: AppStoreButtonsProps) {
  const [modalPlatform, setModalPlatform] = useState<StorePlatform | null>(null);
  const [facility, setFacility] = useState('');
  const [role, setRole] = useState('Midwife / Nurse');
  const [sent, setSent] = useState(false);

  const buttonClasses =
    variant === 'dark'
      ? 'bg-[#0F172A] text-white border border-slate-800 hover:bg-slate-800 shadow-lg shadow-slate-900/15'
      : 'bg-white text-[#0F172A] border border-white/80 hover:bg-slate-50 shadow-lg shadow-purple-950/20';

  const padClasses = size === 'lg' ? 'px-5 py-3.5' : 'px-4 py-3';

  const handleRequest = (e: FormEvent) => {
    e.preventDefault();
    const platformLabel = modalPlatform === 'ios' ? 'iOS (App Store / TestFlight)' : 'Android (Google Play / APK)';
    const subject = encodeURIComponent(`[MotivAid App Download] ${platformLabel} Access Request`);
    const body = encodeURIComponent(
      `Platform: ${platformLabel}\nRole: ${role}\nFacility / Organization: ${facility || 'Not specified'}\n\nPlease send the MotivAid pilot download link and onboarding instructions.`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-3.5">
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setModalPlatform('ios');
          }}
          className={`inline-flex items-center gap-3 rounded-2xl ${padClasses} ${buttonClasses} transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-left`}
        >
          <AppleLogo className="w-6 h-6 flex-none" />
          <span className="flex flex-col leading-none">
            <span className="text-[10.5px] uppercase tracking-wider opacity-75 font-medium">
              Download on the
            </span>
            <span className="font-display font-bold text-[16px] mt-0.5">App Store</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setSent(false);
            setModalPlatform('android');
          }}
          className={`inline-flex items-center gap-3 rounded-2xl ${padClasses} ${buttonClasses} transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-left`}
        >
          <GooglePlayLogo className="w-6 h-6 flex-none" />
          <span className="flex flex-col leading-none">
            <span className="text-[10.5px] uppercase tracking-wider opacity-75 font-medium">
              Get it on
            </span>
            <span className="font-display font-bold text-[16px] mt-0.5">Google Play</span>
          </span>
        </button>
      </div>

      {modalPlatform && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          onClick={() => setModalPlatform(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-white text-slate-900 p-7 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalPlatform(null)}
              aria-label="Close download modal"
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/icon.png"
                alt="MotivAid icon"
                width={44}
                height={44}
                className="w-11 h-11 rounded-2xl shadow-md shadow-fuchsia-500/20"
              />
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#C026D3]">
                  <Smartphone className="w-3.5 h-3.5" />
                  {modalPlatform === 'ios' ? 'iOS · App Store / TestFlight' : 'Android · Google Play Beta'}
                </span>
                <h3 id="download-modal-title" className="font-display font-bold text-xl text-slate-900">
                  Get MotivAid Pilot Access
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              MotivAid is currently rolling out to maternity wards and clinical partners. Request your{' '}
              <strong>{modalPlatform === 'ios' ? 'iOS TestFlight' : 'Google Play / Android APK'}</strong>{' '}
              invite and our team in Kano will send your build link directly.
            </p>

            <form onSubmit={handleRequest} className="flex flex-col gap-3.5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Your Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                >
                  <option>Midwife / Nurse</option>
                  <option>Obstetrician / Doctor</option>
                  <option>Hospital Administrator</option>
                  <option>NGO / Ministry Partner</option>
                  <option>Investor / Researcher</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Facility or Organization
                </label>
                <input
                  type="text"
                  required
                  value={facility}
                  onChange={(e) => setFacility(e.target.value)}
                  placeholder="e.g. Murtala Muhammad Specialist Hospital"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D946EF]"
                />
              </div>

              <button
                type="submit"
                className="mt-1 inline-flex items-center justify-center gap-2 w-full rounded-xl py-3 px-5 font-semibold text-sm text-white bg-brand-gradient shadow-lg shadow-fuchsia-500/25 hover:opacity-95 transition-opacity cursor-pointer"
              >
                Request {modalPlatform === 'ios' ? 'iOS' : 'Android'} Download Link
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {sent && (
                <p className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 flex-none text-emerald-600" />
                  Email draft opened to {SITE_CONFIG.email}.
                </p>
              )}

              <p className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400 flex-none" />
                Offline-first build · Zero patient data leaves the device without sync consent.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
