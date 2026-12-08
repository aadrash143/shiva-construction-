import { ArrowRight, FileText, Mail, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO, HERO_METRICS } from '../data/companyData';
import { SitePhoto } from './SitePhoto';

interface HeroSectionProps {
  onOpenProfilePdf: () => void;
}

export function HeroSection({ onOpenProfilePdf }: HeroSectionProps) {
  return (
    <section id="top" className="bg-slate-950 text-white border-b border-slate-800">
      {/* Flagship Full-Bleed Architectural Industrial Stage */}
      <div className="relative overflow-hidden">
        {/* Background Industrial Site Photography */}
        <div className="absolute inset-0">
          <SitePhoto
            src="/images/plant-structure-hero.jpg"
            alt="Large-scale refinery structural steel and overhead process piping erected by Shiva Construction Company"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/92 to-slate-950/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-16 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            {/* Primary Proposition Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-xs sm:text-sm font-medium tracking-wide text-sky-300">
                <span>Established {COMPANY_INFO.founded}</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                <span>Karnal &amp; Jamnagar</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                <span>Pan-India Industrial EPC Partner</span>
              </p>

              <h1
                className="mt-4 font-extrabold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.5vw, 3.85rem)', lineHeight: 1.05 }}
              >
                Building India&apos;s Core Refinery, Steel &amp; Power Infrastructure
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Trusted for over 11 years in Above-Ground &amp; Underground Piping, Heavy
                Structural Steel, Static Equipment Erection, Electrical &amp; Instrumentation, and
                40 m Industrial Scaffolding—delivered safely and on schedule.
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Project Inquiry</span>
                </a>

                <a
                  href="#projects"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-slate-600 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span>View 25+ Executed Contracts</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Direct Connect Line */}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-800 pt-6 text-sm text-slate-300">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 font-medium text-white hover:text-sky-300 transition-colors"
                >
                  <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <a
                  href={`tel:+91${COMPANY_INFO.phones[0]}`}
                  className="inline-flex items-center gap-2 font-medium text-white hover:text-sky-300 transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>+91 {COMPANY_INFO.phones[0]}</span>
                </a>
                <span className="inline-flex items-center gap-2 text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>GST, EPF, ESIC &amp; MSME Registered</span>
                </span>
              </div>
            </motion.div>

            {/* Right Executive Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="rounded-lg border border-slate-700/80 bg-slate-900/90 backdrop-blur-md p-6">
                <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div className="h-9 overflow-hidden rounded bg-white px-2 py-1 flex items-center">
                    <img
                      src={COMPANY_INFO.logoUrl}
                      alt="SCC Logo"
                      referrerPolicy="no-referrer"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <span className="text-xs font-semibold text-sky-300 whitespace-nowrap">
                    Est. Jan 2015
                  </span>
                </div>

                <dl className="mt-2 divide-y divide-slate-800 text-sm">
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-400">Managing Director</dt>
                    <dd className="font-semibold text-white text-right">Mr. Ranjan Singh</dd>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-400">R.C.M</dt>
                    <dd className="font-semibold text-white text-right">
                      Mr. Shubham Kumar Singh
                    </dd>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-400">AY 2025–26 Turnover</dt>
                    <dd className="font-mono font-semibold text-sky-300 tabular-nums text-right">
                      ₹30.52 Crore
                    </dd>
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-400">Active Site States</dt>
                    <dd className="font-medium text-slate-200 text-right">
                      GJ · HR · RJ · MH · OD
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={onOpenProfilePdf}
                    className="flex w-full min-h-[40px] items-center justify-center gap-2 rounded-md border border-slate-600 bg-slate-800/80 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                  >
                    <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>Open Company Profile (PDF)</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Enterprise KPI Strip */}
      <div className="bg-white text-slate-900 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{metric.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
