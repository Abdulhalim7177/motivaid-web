'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Smartphone, X } from 'lucide-react';
import { SITE_CONFIG } from '@/data/content';

type StorePlatform = 'ios' | 'android';

interface AppStoreButtonsProps {
  variant?: 'rose' | 'dark' | 'light';
}

function AppleLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
    </svg>
  );
}

function GooglePlayLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92z" />
      <path fill="#34A853" d="M17.207 8.586L13.793 12l-10.18-10.186c.35-.15.77-.11 1.15.11l12.444 6.662z" />
      <path fill="#FBBC05" d="M20.69 10.45c.86.46.86 1.64 0 2.1l-3.483 1.864L13.793 12l3.414-3.414 3.483 1.864z" />
      <path fill="#EA4335" d="M13.793 12l3.414 3.414-12.444 6.662c-.38.22-.8.26-1.15.11L13.793 12z" />
    </svg>
  );
}

export function AppStoreButtons({ variant = 'rose' }: AppStoreButtonsProps) {
  const [modalPlatform, setModalPlatform] = useState<StorePlatform | null>(null);
  const [mounted, setMounted] = useState(false);
  const [facility, setFacility] = useState('');
  const [role, setRole] = useState('Midwife / Nurse');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!modalPlatform) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalPlatform(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalPlatform]);

  const primaryStyle =
    variant === 'rose'
      ? 'bg-rose-gradient text-[#2A0A1B] shadow-[0_12px_28px_-10px_rgba(255,77,148,0.75)] hover:shadow-[0_16px_34px_-8px_rgba(255,77,148,0.9)]'
      : variant === 'light'
      ? 'bg-white text-slate-900 border border-white/80 hover:bg-rose-50 shadow-lg shadow-slate-950/15'
      : 'bg-slate-900 text-white border border-slate-800 hover:bg-slate-800 shadow-lg shadow-slate-900/15';

  const secondaryStyle =
    variant === 'light'
      ? 'bg-slate-900/90 text-white border border-white/20 hover:bg-slate-900'
      : 'bg-white text-slate-900 border border-slate-200 hover:border-[#FF4D94] shadow-sm';

  const handleRequest = (e: FormEvent) => {
    e.preventDefault();
    const platformLabel = modalPlatform === 'ios' ? 'iOS (App Store / TestFlight)' : 'Android (Google Play / APK)';
    const subject = encodeURIComponent(`[MotivAid App Download] ${platformLabel} Access Request`);
    const body = encodeURIComponent(
      `Platform: ${platformLabel}\nRole: ${role}\nFacility / Organization: ${facility || 'Not specified'}\n\nPlease send the MotivAid pilot download link and onboarding guide.`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const modal =
    modalPlatform && mounted
      ? createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="download-modal-title"
            onClick={() => setModalPlatform(null)}
          >
            <div
              className="relative w-full max-w-md rounded-3xl bg-white text-slate-900 p-7 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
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

              <div className="flex items-center gap-3 mb-4 pr-8">
                <img
                  src="/images/icon.png"
                  alt="MotivAid icon"
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-2xl shadow-md shadow-[#FF4D94]/25 flex-none"
                />
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#D6246E]">
                    <Smartphone className="w-3.5 h-3.5" />
                    {modalPlatform === 'ios' ? 'iOS · App Store / TestFlight' : 'Android · Google Play Beta'}
                  </span>
                  <h3 id="download-modal-title" className="font-display font-bold text-xl text-slate-900">
                    Get MotivAid Pilot Build
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Request access to our{' '}
                <strong className="text-slate-900">
                  {modalPlatform === 'ios' ? 'iOS TestFlight' : 'Android Play Beta / APK'}
                </strong>{' '}
                for your maternity ward or facility evaluation.
              </p>

              <form onSubmit={handleRequest} className="flex flex-col gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Your Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#FF4D94]"
                  >
                    <option>Midwife / Nurse</option>
                    <option>Obstetrician / Doctor</option>
                    <option>Hospital Lead</option>
                    <option>Ministry / NGO Partner</option>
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
                    placeholder="Hospital, clinic, or organization"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D94]"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-1 inline-flex items-center justify-center gap-2 w-full rounded-full py-3 px-5 font-semibold text-sm text-[#2A0A1B] bg-rose-gradient shadow-[0_10px_24px_-8px_rgba(255,77,148,0.8)] hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Request {modalPlatform === 'ios' ? 'iOS' : 'Android'} Access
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
                  Works offline on the ward. No internet required during care.
                </p>
              </form>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="flex flex-wrap items-center gap-3.5">
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setModalPlatform('ios');
          }}
          className={`inline-flex items-center gap-3 rounded-full px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-left ${primaryStyle}`}
        >
          <AppleLogo className="w-5 h-5 flex-none" />
          <span className="flex flex-col leading-none">
            <span className="text-[10px] uppercase tracking-wider opacity-80 font-medium">
              Download on the
            </span>
            <span className="font-display font-bold text-[15px] mt-0.5">App Store</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setSent(false);
            setModalPlatform('android');
          }}
          className={`inline-flex items-center gap-3 rounded-full px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-left ${secondaryStyle}`}
        >
          <GooglePlayLogo className="w-5 h-5 flex-none" />
          <span className="flex flex-col leading-none">
            <span className="text-[10px] uppercase tracking-wider opacity-80 font-medium">
              Get it on
            </span>
            <span className="font-display font-bold text-[15px] mt-0.5">Google Play</span>
          </span>
        </button>
      </div>

      {modal}
    </>
  );
}
