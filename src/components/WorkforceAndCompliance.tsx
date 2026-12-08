import { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import {
  COMPANY_INFO,
  EI_MANPOWER,
  MECHANICAL_MANPOWER,
  REGISTRATIONS,
  STRATEGIC_GOALS,
} from '../data/companyData';

interface WorkforceAndComplianceProps {
  onOpenProfilePdf: () => void;
}

export function WorkforceAndCompliance({ onOpenProfilePdf }: WorkforceAndComplianceProps) {
  const [division, setDivision] = useState<'mechanical' | 'ei'>('mechanical');
  const [copiedVendorInfo, setCopiedVendorInfo] = useState(false);

  const activeList = division === 'mechanical' ? MECHANICAL_MANPOWER : EI_MANPOWER;
  const totalHeadcount = activeList.reduce((acc, row) => acc + row.count, 0);
  const maxRoleCount = Math.max(...activeList.map((r) => r.count));

  const handleCopyRegistrations = async () => {
    const summary = [
      `${COMPANY_INFO.name} — Statutory Registrations`,
      ...REGISTRATIONS.map((r) => `${r.department}: ${r.registrationNumber}`),
      `Email: ${COMPANY_INFO.email}`,
      `Head Office: ${COMPANY_INFO.karnalAddress}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedVendorInfo(true);
      setTimeout(() => setCopiedVendorInfo(false), 2500);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <>
      {/* Workforce & Leadership Section */}
      <section id="workforce" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Leadership, Motto & Strategic Goals */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-sky-700">Leadership &amp; Workforce</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  1,266+ Trade-Tested Engineers &amp; Technicians
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Guided by hands-on leadership and dedicated site safety officers, our mobilized
                  workforce scales rapidly for greenfield projects and time-critical refinery
                  turnarounds.
                </p>

                {/* Leadership Block */}
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <h3 className="text-sm font-bold text-slate-900">Executive Leadership</h3>
                  <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                    {COMPANY_INFO.leadership.map((leader) => (
                      <div
                        key={leader.name}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-3.5"
                      >
                        <dt className="text-xs font-medium text-slate-500">{leader.role}</dt>
                        <dd className="mt-0.5 text-base font-bold text-slate-900">{leader.name}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Vision & Motto */}
                <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
                  <p className="text-xs font-semibold text-sky-700">Company Motto</p>
                  <p className="mt-1.5 text-base font-bold text-slate-900">
                    &ldquo;{COMPANY_INFO.motto}&rdquo;
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    We combine field engineering expertise, safety discipline, and resource
                    optimization to deliver projects on time without compromising quality.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Manpower Roster */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
                <div className="border-b border-slate-200 p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Current Manpower Strength</h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-500 tabular-nums">
                      {division === 'mechanical' ? 'Mechanical Department' : 'E&I Division'} ·{' '}
                      {totalHeadcount.toLocaleString('en-IN')} active personnel
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Manpower division selector"
                    className="inline-flex rounded-lg bg-slate-100 p-1 self-start sm:self-auto"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={division === 'mechanical'}
                      onClick={() => setDivision('mechanical')}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                        division === 'mechanical'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Mechanical ({MECHANICAL_MANPOWER.reduce((a, b) => a + b.count, 0)})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={division === 'ei'}
                      onClick={() => setDivision('ei')}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                        division === 'ei'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      E&amp;I Division ({EI_MANPOWER.reduce((a, b) => a + b.count, 0)})
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                    {activeList.map((item) => {
                      const pct = Math.max(4, Math.round((item.count / maxRoleCount) * 100));
                      return (
                        <div key={item.role} className="border-b border-slate-100 pb-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-700">{item.role}</span>
                            <span className="font-mono font-semibold text-slate-900 tabular-nums">
                              {item.count.toString().padStart(2, '0')}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full bg-sky-700/80 transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* HSE & Strategic Goals */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <div className="max-w-2xl">
              <h3 className="text-xl font-bold text-slate-900">
                Quality, Safety &amp; Environmental Responsibility
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Quality assurance and workplace hazard control govern every stage from shop
                fabrication and lifting to hydro-testing and final handover.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STRATEGIC_GOALS.map((goal, idx) => (
                <div key={goal.title} className="rounded-lg border border-slate-200 bg-white p-5">
                  <p className="text-xs font-semibold text-sky-700 tabular-nums">
                    0{idx + 1}. {goal.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {goal.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statutory & Government Compliance Section */}
      <section id="compliance" className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-sky-700">Statutory Compliance</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Verified Government &amp; Tax Registrations
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Shiva Construction Company maintains active PAN, GST, EPF, ESIC, and MSME (Udyam)
                registrations for seamless vendor onboarding across PSU and private-sector EPC
                tenders.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenProfilePdf}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Open Company Profile (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyRegistrations}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  {copiedVendorInfo ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      <span>Copied Vendor Details</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-sky-700" aria-hidden="true" />
                      <span>Copy Tax &amp; Reg. Info</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 pl-4 pr-3 sm:pl-6">Government Department / Certificate</th>
                    <th className="py-3 pl-3 pr-4 sm:pr-6 text-right">Registration Number</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {REGISTRATIONS.map((reg) => (
                    <tr key={reg.department}>
                      <td className="py-3.5 pl-4 pr-3 sm:pl-6 font-medium text-slate-800">
                        {reg.department}
                      </td>
                      <td className="py-3.5 pl-3 pr-4 sm:pr-6 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {reg.registrationNumber}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
