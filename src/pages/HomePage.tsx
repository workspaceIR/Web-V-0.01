import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageRoute, TranslationContent } from '../i18n/translations';
import { EyeTrackerScene, EyeTrackerSceneCopy } from '../components/EyeTrackerScene';

interface HomePageProps {
  copy: TranslationContent['home'];
  scene3dCopy: EyeTrackerSceneCopy;
  onNavigate: (page: PageRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  copy,
  scene3dCopy,
  onNavigate,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError(copy.notifyError);
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      {/* Hero Section with Interactive 3D Eye-Tracking Assembly */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <p className="text-xs font-medium text-wave-700 tracking-wide">
                {copy.kicker}
              </p>
              <h1
                className="font-display font-semibold tracking-tight text-dawn-900 headline-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)' }}
              >
                {copy.heroTitle}
              </h1>
              <p className="text-base leading-relaxed text-dawn-600 max-w-md">
                {copy.heroBody}
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('product')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-wave-700 text-dawn-50 text-sm font-medium hover:bg-wave-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 focus-visible:ring-offset-2 focus-visible:ring-offset-dawn-100"
              >
                <span>{copy.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="py-2.5 text-sm font-medium text-dawn-700 hover:text-wave-700 transition-colors duration-150 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-dawn-300 hover:decoration-wave-700"
              >
                {copy.heroSecondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EyeTrackerScene copy={scene3dCopy} />
          </div>
        </div>

        {/* Full-width 3-pillar architectural strip */}
        <div className="mt-14 pt-10 border-t border-dawn-300 grid grid-cols-1 md:grid-cols-3 gap-8">
          {copy.pillars.map((pillar) => (
            <div key={pillar.index} className="space-y-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-medium text-wave-700 tabular-nums">
                  {pillar.index}
                </span>
                <h2 className="font-display text-base font-semibold text-dawn-900">
                  {pillar.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-dawn-600">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 3D Explanation & Product Status Bridge */}
      <section className="py-14 md:py-16 border-t border-dawn-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-medium text-dawn-600">
              {copy.interactiveSectionEyebrow}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900 headline-balance">
              {copy.interactiveSectionTitle}
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 max-w-2xl">
            <p className="text-base leading-relaxed text-dawn-600">
              {copy.interactiveSectionBody}
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('product')}
                className="inline-flex items-center gap-2 text-sm font-medium text-wave-700 hover:text-wave-900 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{copy.interactiveSectionCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Launch Notification Strip */}
      <section className="py-12 md:py-16 border-t border-dawn-300">
        <div className="rounded-xl bg-dawn-50 border border-dawn-300 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <h2 className="font-display text-xl font-semibold text-dawn-900">
              {copy.notifyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-dawn-600">
              {copy.notifyBody}
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            {submitted ? (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg bg-wave-50 border border-wave-200 px-4 py-3 text-sm text-wave-900"
              >
                <CheckCircle2 className="w-4 h-4 text-wave-700 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{copy.notifySuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleNotifySubmit} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="home-notify-email" className="sr-only">
                    {copy.notifyPlaceholder}
                  </label>
                  <input
                    id="home-notify-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={copy.notifyPlaceholder}
                    className="flex-1 min-w-0 px-4 py-2.5 rounded-lg bg-dawn-100 border border-dawn-300 text-sm text-dawn-900 placeholder:text-dawn-600/70 focus:outline-none focus:border-wave-700 focus:ring-1 focus:ring-wave-700"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-wave-700 text-dawn-50 text-sm font-medium hover:bg-wave-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
                  >
                    {copy.notifySubmit}
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-xs text-red-700">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
