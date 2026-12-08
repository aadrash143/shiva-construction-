import { Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SitePhoto } from './SitePhoto';

const ENGINEERING_ROSTER = [
  { count: '26', title: 'Site & Discipline Engineers', note: '16 Mechanical · 10 E&I' },
  { count: '06', title: 'Planning Engineers', note: 'Project scheduling & tracking' },
  { count: '10', title: 'Site Incharges', note: 'Pan-India unit execution' },
  { count: '30', title: 'QA/QC & Safety Officers', note: '15 QC · 15 HSE Safety' },
];

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      {/* Back Page: Field Engineering Team Showcase */}
      <div className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0">
          <SitePhoto
            src="/src/assets/images/industrial_engineers_site_1796749785449.jpg"
            alt="Senior industrial site engineers reviewing piping isometric drawings at a process plant"
            className="h-full w-full object-cover object-center opacity-60"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/92 to-slate-950/55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-sky-300">
                Engineering &amp; Technical Supervision
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
                Backed by Dedicated Field Engineers, Planners &amp; QA/QC Teams
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                Every fabrication yard and plant unit is led by qualified Site Incharges, Planning
                Engineers, Mechanical &amp; E&amp;I Engineers, and certified Safety Officers ensuring
                drawing compliance, NDT quality, and timely box-up.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                    'Engineering & Technical Inquiry — Shiva Construction Company'
                  )}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-500 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Connect With Engineering Team</span>
                </a>
                <span className="text-xs sm:text-sm text-slate-300">
                  Led by Mr. Ranjan Singh (MD) &amp; Mr. Shubham Kumar Singh (R.C.M)
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                {ENGINEERING_ROSTER.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/85 backdrop-blur-sm p-4 sm:p-5"
                  >
                    <p className="font-mono text-2xl sm:text-3xl font-bold text-sky-300 tabular-nums">
                      {item.count}
                    </p>
                    <p className="mt-1 text-sm font-bold text-white">{item.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Closing Company Logo Presentation ("Thanking You" / Last Page) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Official SCC Logo Block */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <p className="text-xs font-semibold tracking-wide text-sky-300">
              Thanking You
            </p>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-800 bg-white p-4">
              <SitePhoto
                src={COMPANY_INFO.logoUrl}
                alt="SCC — Shiva Construction Company Official Logo"
                caption="Shiva Construction Company"
                className="h-24 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm font-semibold text-white">
              {COMPANY_INFO.name} ({COMPANY_INFO.shortName})
            </p>
            <p className="mt-1 text-xs text-slate-400">
              &ldquo;{COMPANY_INFO.motto}&rdquo;
            </p>
          </div>

          {/* Navigation, Leadership & Contact Summary */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-bold text-white">Sections</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#services" className="text-slate-400 hover:text-white transition-colors">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-slate-400 hover:text-white transition-colors">
                    Projects Executed
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="text-slate-400 hover:text-white transition-colors">
                    Field Gallery
                  </a>
                </li>
                <li>
                  <a href="#workforce" className="text-slate-400 hover:text-white transition-colors">
                    Workforce &amp; HSE
                  </a>
                </li>
                <li>
                  <a href="#compliance" className="text-slate-400 hover:text-white transition-colors">
                    Compliance
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-slate-400 hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white">Direct Connect</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-medium text-sky-300 hover:text-sky-200 break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
                {COMPANY_INFO.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:+91${phone}`}
                      className="text-slate-300 hover:text-white tabular-nums"
                    >
                      +91 {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white">Head Office</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {COMPANY_INFO.karnalAddress}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                GST: 24BNWPS3790R2ZM
              </p>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            Managed by Mr. Ranjan Singh (MD) &amp; Mr. Shubham Kumar Singh (R.C.M)
          </p>
        </div>
      </div>
    </footer>
  );
}
