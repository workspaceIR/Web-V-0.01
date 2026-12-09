import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Construction } from 'lucide-react';
import { PageRoute, TranslationContent } from '../i18n/translations';

interface ProductPageProps {
  copy: TranslationContent['product'];
  onNavigate: (page: PageRoute) => void;
}

/**
 * Modular switch: keep `false` while the product page is under construction.
 * Flip to `true` and populate the ProductCatalogModule below when ready to publish full specs & media.
 */
const PRODUCT_DETAILS_PUBLISHED = false;

export const ProductPage: React.FC<ProductPageProps> = ({ copy, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!isValid) {
      setError(copy.notifyError);
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
  };

  if (PRODUCT_DETAILS_PUBLISHED) {
    // Future modular product catalog & technical sheet slot
    return null;
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      {/* Under Construction Header */}
      <section className="pt-12 pb-14 md:pt-20 md:pb-16">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-wave-700">
            <Construction className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.statusMeta}</span>
          </div>

          <h1
            className="font-display font-semibold tracking-tight text-dawn-900 headline-balance leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            {copy.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-dawn-600 max-w-2xl">
            {copy.lead}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-wave-700 text-dawn-50 text-sm font-medium hover:bg-wave-800 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{copy.backToDemoCta}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="py-2 text-sm font-medium text-dawn-700 hover:text-wave-700 transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-dawn-300 hover:decoration-wave-700"
            >
              {copy.contactStudioCta}
            </button>
          </div>
        </div>
      </section>

      {/* Modular Upcoming Product Slots Preview */}
      <section className="py-12 md:py-16 border-t border-dawn-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 space-y-2.5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
              {copy.constructionNoticeTitle}
            </h2>
            <p className="text-sm leading-relaxed text-dawn-600">
              {copy.constructionNoticeBody}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.upcomingItems.map((item) => (
              <div
                key={item.index}
                className="rounded-xl border border-dashed border-dawn-400 bg-dawn-50/70 p-6 space-y-2.5"
              >
                <span className="block text-xs font-medium text-wave-700 tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-base font-semibold text-dawn-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-dawn-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notification Signup */}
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
                  <label htmlFor="product-notify-email" className="sr-only">
                    {copy.notifyPlaceholder}
                  </label>
                  <input
                    id="product-notify-email"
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
