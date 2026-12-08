import { ArrowUpRight } from 'lucide-react';
import { SitePhoto } from './SitePhoto';

const TRUSTED_EPC_CLIENTS = [
  { name: 'Tata Projects Ltd.', sector: 'HPCL Refinery Units' },
  { name: 'B&R (India) Ltd.', sector: 'IOCL, HMEL & HPCL' },
  { name: 'L&T Energy Hydrocarbon', sector: 'Modular Fabrication (MFF)' },
  { name: 'AM/NS India', sector: 'BF-2, Coke Oven & HSM-2' },
  { name: 'Essar Construction', sector: 'JSPL Steel Plant' },
  { name: 'Tuaman Engineering', sector: 'Ethanol & Offsite Piping' },
  { name: 'Offshore Infrastructure', sector: 'IOCL, MRPL & Gas Lines' },
  { name: 'Lloyds Metals & Energy', sector: 'Steel & Grinding Units' },
];

const ACTIVE_MEGA_HUBS = [
  {
    region: 'Panipat, Haryana',
    project: 'IOCL Refinery (AVU Site, P-25)',
    client: 'B&R (India) Ltd.',
    value: '₹22.12 Cr',
    summary:
      'Ongoing fabrication and erection of heavy process piping, equipment, and structural works.',
    image: '/images/piping-manifold.jpg',
    imageAlt: 'High-pressure flanged process piping and industrial gate valve installation',
  },
  {
    region: 'Pachpadra, Rajasthan',
    project: 'HPCL Rajasthan Refinery (CDU/VDU & VGOHDT)',
    client: 'Tata Projects Ltd. & B&R',
    value: '₹27.23 Cr+',
    summary:
      'Combined multi-unit mechanical piping, scaffolding, and tools-and-tackles execution.',
    image: '/images/heavy-pipe-erection.jpg',
    imageAlt: 'Heavy crane rigging lifting fabricated piping section at refinery site',
  },
  {
    region: 'Hazira, Surat, Gujarat',
    project: 'AM/NS Steel Plant & L&T Hydrocarbon (MFF)',
    client: 'AM/NS India & L&T',
    value: '₹16.06 Cr+',
    summary:
      'Blast Furnace-2, Coke Oven piping, Hot Strip Mill-2 civil works, and ONGC/Linde H2 modules.',
    image: '/images/heat-exchanger-equipment.jpg',
    imageAlt: 'Multi-tier industrial heat exchanger equipment erected on concrete foundations',
  },
];

export function EnterpriseProofBand() {
  return (
    <section className="bg-slate-50 border-b border-slate-200 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Trusted EPC & Industrial Clients Grid */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-sky-700">
              Proven Track Record Since 2015
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Trusted by India&apos;s Leading EPC &amp; Industrial Enterprises
            </h2>
          </div>
          <a
            href="#projects"
            className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
          >
            <span>See full contract ledger</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white sm:grid-cols-4">
          {TRUSTED_EPC_CLIENTS.map((client) => (
            <div key={client.name} className="p-4 sm:p-5">
              <p className="text-sm font-bold text-slate-900 leading-snug">{client.name}</p>
              <p className="mt-1 text-xs text-slate-500">{client.sector}</p>
            </div>
          ))}
        </div>

        {/* Active Mega-Project Hubs */}
        <div className="mt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-sky-700">
                Active National Footprint
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Key Ongoing Project Hubs
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              Simultaneous multi-crore site operations across North and West India
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ACTIVE_MEGA_HUBS.map((hub) => (
              <article
                key={hub.project}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <div className="relative h-48 bg-slate-900">
                  <SitePhoto
                    src={hub.image}
                    alt={hub.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                    <span className="text-xs font-medium text-sky-200">{hub.region}</span>
                    <span className="font-mono text-sm font-bold tabular-nums text-white">
                      {hub.value}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 border-t border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-slate-500">{hub.client}</p>
                    <h4 className="mt-1 text-base font-bold text-slate-900 leading-snug">
                      {hub.project}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{hub.summary}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
