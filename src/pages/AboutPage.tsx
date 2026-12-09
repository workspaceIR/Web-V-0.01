import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  copy: TranslationContent['about'];
}

const STUDIO_IMAGE = '/src/assets/images/about_studio_atelier_1796749504378.jpg';

export const AboutPage: React.FC<AboutPageProps> = ({ copy }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !validEmail || !message.trim()) {
      setError(copy.validationError);
      return;
    }
    setError('');
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      {/* Studio Lead */}
      <section className="pt-10 pb-12 md:pt-16 md:pb-16">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-medium text-wave-700">{copy.meta}</p>
          <h1
            className="font-display font-semibold tracking-tight text-dawn-900 headline-balance leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            {copy.title}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-dawn-600 max-w-2xl">
            {copy.lead}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-dawn-300 bg-dawn-50">
          <ResilientImage
            src={STUDIO_IMAGE}
            alt={copy.studioImageAlt}
            aspectClassName="aspect-[16/9]"
            fallbackTitle="WaveloT.tech · Amsterdam"
            className="w-full aspect-[16/9] max-h-[540px] object-cover block"
          />
        </div>

        {/* Studio Facts Strip */}
        <div className="mt-10 pt-8 border-t border-dawn-300 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {copy.facts.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <span className="block text-xs text-dawn-600">{fact.label}</span>
              <span className="block font-display text-base font-semibold text-dawn-900 tabular-nums">
                {fact.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Story */}
      <section className="py-14 md:py-20 border-t border-dawn-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
              {copy.storyTitle}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 max-w-2xl">
            {copy.storyParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-dawn-700">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-14 md:py-20 border-t border-dawn-300">
        <div className="space-y-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
            {copy.principlesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {copy.principles.map((principle) => (
              <div key={principle.index} className="space-y-2.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-medium text-wave-700 tabular-nums">
                    {principle.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-dawn-900">
                    {principle.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-dawn-600">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-14 md:py-20 border-t border-dawn-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
                {copy.contactTitle}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-dawn-600">
                {copy.contactBody}
              </p>
            </div>

            <dl className="space-y-4 pt-4 border-t border-dawn-300 text-sm">
              <div>
                <dt className="text-xs text-dawn-600">{copy.addressLabel}</dt>
                <dd className="text-dawn-900 font-medium mt-0.5">{copy.addressValue}</dd>
              </div>
              <div>
                <dt className="text-xs text-dawn-600">{copy.directEmailLabel}</dt>
                <dd className="text-wave-700 font-medium mt-0.5">contact@wavelot.tech</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-dawn-300 bg-dawn-50 p-6 sm:p-8">
              {sent ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg bg-wave-50 border border-wave-200 px-4 py-4 text-sm text-wave-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-wave-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{copy.successMessage}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="about-name" className="block text-xs font-medium text-dawn-700">
                        {copy.nameLabel}
                      </label>
                      <input
                        id="about-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder={copy.namePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-dawn-100 border border-dawn-300 text-sm text-dawn-900 placeholder:text-dawn-600/70 focus:outline-none focus:border-wave-700 focus:ring-1 focus:ring-wave-700"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="about-email" className="block text-xs font-medium text-dawn-700">
                        {copy.emailLabel}
                      </label>
                      <input
                        id="about-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder={copy.emailPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-dawn-100 border border-dawn-300 text-sm text-dawn-900 placeholder:text-dawn-600/70 focus:outline-none focus:border-wave-700 focus:ring-1 focus:ring-wave-700"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="about-message" className="block text-xs font-medium text-dawn-700">
                      {copy.messageLabel}
                    </label>
                    <textarea
                      id="about-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder={copy.messagePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-dawn-100 border border-dawn-300 text-sm text-dawn-900 placeholder:text-dawn-600/70 focus:outline-none focus:border-wave-700 focus:ring-1 focus:ring-wave-700 resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-lg bg-wave-700 text-dawn-50 text-sm font-medium hover:bg-wave-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
                    >
                      {copy.submitLabel}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
