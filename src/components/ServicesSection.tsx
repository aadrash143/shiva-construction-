import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_SERVED, SERVICES } from '../data/companyData';
import { SitePhoto } from './SitePhoto';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const leadService = SERVICES[0];
  const secondaryServices = SERVICES.slice(1);

  return (
    <section id="services" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-sky-700">Core Engineering Capabilities</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Mechanical, Structural &amp; E&amp;I Works Under One Roof
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            From shop fabrication and heavy rigging to precision loop checking and pre-commissioning,
            our site teams execute multi-discipline packages with strict QA/QC and hazard control.
          </p>
        </div>

        {/* Asymmetric Bento Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Featured Capability (col-span-7) */}
          <article className="lg:col-span-7 flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
              <div className="relative min-h-[240px] bg-slate-900">
                <SitePhoto
                  src={leadService.image}
                  alt={leadService.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative min-h-[240px] bg-slate-900 border-t sm:border-t-0 sm:border-l border-slate-200">
                <SitePhoto
                  src="/images/piping-manifold.jpg"
                  alt="High-pressure flanged process piping and industrial gate valve assembly"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="p-6 sm:p-8 border-t border-slate-200">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-xl font-bold text-slate-900">
                  {leadService.index}. {leadService.title}
                </h3>
                {onSelectService && (
                  <button
                    type="button"
                    onClick={() => onSelectService(leadService.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
                  >
                    <span>Inquire on this scope</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {leadService.summary}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:grid-cols-2">
                {leadService.scopePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Secondary Featured Capability (col-span-5) */}
          <article className="lg:col-span-5 flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="relative h-60 sm:h-64 bg-slate-900">
              <SitePhoto
                src={secondaryServices[0].image}
                alt={secondaryServices[0].imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 border-t border-slate-200">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {secondaryServices[0].index}. {secondaryServices[0].title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {secondaryServices[0].summary}
                </p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <ul className="space-y-2 text-sm text-slate-700">
                  {secondaryServices[0].scopePoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {onSelectService && (
                  <button
                    type="button"
                    onClick={() => onSelectService(secondaryServices[0].title)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
                  >
                    <span>Request structural / equipment quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>

          {/* Remaining 3 Capabilities in Balanced Row */}
          {secondaryServices.slice(1).map((service) => (
            <article
              key={service.index}
              className="lg:col-span-4 flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              <div className="relative h-48 bg-slate-900">
                <SitePhoto
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 border-t border-slate-200">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {service.index}. {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-4">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {service.scopePoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {onSelectService && (
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
                    >
                      <span>Request quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Industries We Serve */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Industries We Serve</h3>
              <p className="mt-1 text-sm text-slate-600">
                Trusted subcontractor for India&apos;s largest EPC firms and public-sector industrial plants.
              </p>
            </div>
            <a
              href="#contact"
              className="text-sm font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
            >
              Discuss your upcoming shutdown or unit package &rarr;
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 divide-y divide-slate-200 border border-slate-200 bg-slate-50 rounded-lg sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {INDUSTRIES_SERVED.map((industry) => (
              <div key={industry.name} className="p-5">
                <h4 className="text-sm font-bold text-slate-900">{industry.name}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{industry.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
