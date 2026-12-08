import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { PROJECTS, TURNOVER_HISTORY, type ProjectRecord } from '../data/companyData';

type FilterTab =
  | 'All'
  | 'Ongoing'
  | 'Piping & Mechanical'
  | 'Structural & Equipment'
  | 'E&I & Manpower';

const FILTER_TABS: FilterTab[] = [
  'All',
  'Ongoing',
  'Piping & Mechanical',
  'Structural & Equipment',
  'E&I & Manpower',
];

interface ProjectsSectionProps {
  onInquireSimilar?: (project: ProjectRecord) => void;
}

export function ProjectsSection({ onInquireSimilar }: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRows, setShowAllRows] = useState(false);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesTab =
        activeTab === 'All'
          ? true
          : activeTab === 'Ongoing'
          ? project.status === 'Ongoing'
          : project.category === activeTab;

      if (!matchesTab) return false;
      if (!q) return true;

      return (
        project.client.toLowerCase().includes(q) ||
        project.endClient.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.scope.toLowerCase().includes(q)
      );
    });
  }, [activeTab, searchQuery]);

  const visibleProjects = showAllRows ? filteredProjects : filteredProjects.slice(0, 8);
  const maxTurnover = Math.max(...TURNOVER_HISTORY.map((t) => t.amountCrores));

  return (
    <section id="projects" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading + 3-Year Turnover Proof */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-sky-700">Verified Execution Record</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Major Refinery, Steel &amp; Pipeline Contracts Across India
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Over a decade of sustained delivery for Tata Projects, B&amp;R (India), L&amp;T Energy
              Hydrocarbon, Essar Construction, Tuaman Engineering, and Offshore Infrastructure across
              IOCL, HPCL, HMEL, Reliance, and AM/NS sites.
            </p>
          </div>

          {/* 3-Year Turnover Growth Proof */}
          <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">Annual Turnover (Last 3 Years)</h3>
              <span className="text-xs font-medium text-slate-500">Consistent Scale</span>
            </div>
            <div className="mt-4 space-y-3">
              {TURNOVER_HISTORY.map((item) => {
                const widthPct = Math.round((item.amountCrores / maxTurnover) * 100);
                return (
                  <div key={item.year}>
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-slate-700">{item.year}</span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {item.label}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-slate-200">
                      <div
                        className="h-full bg-slate-900 transition-all duration-300"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs + Search Bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by work category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-200/70 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab);
                    setShowAllRows(false);
                  }}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAllRows(true);
              }}
              placeholder="Search client, refinery, or city..."
              aria-label="Search project track record"
              className="w-full min-h-[40px] rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
            />
          </div>
        </div>

        {/* Projects Data Table */}
        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 pl-4 pr-3 sm:pl-6">Client &amp; Project Site</th>
                  <th className="py-3.5 px-3">Work Scope</th>
                  <th className="py-3.5 px-3 whitespace-nowrap">Location</th>
                  <th className="py-3.5 px-3 whitespace-nowrap">Duration</th>
                  <th className="py-3.5 px-3 text-right whitespace-nowrap">Contract Value</th>
                  {onInquireSimilar && (
                    <th className="py-3.5 pl-3 pr-4 sm:pr-6 text-right whitespace-nowrap">
                      Inquiry
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {visibleProjects.length === 0 ? (
                  <tr>
                    <td
                      colSpan={onInquireSimilar ? 6 : 5}
                      className="py-10 px-6 text-center text-slate-500"
                    >
                      No matching contracts found for &ldquo;{searchQuery}&rdquo;. Try clearing your
                      search or selecting &ldquo;All&rdquo;.
                    </td>
                  </tr>
                ) : (
                  visibleProjects.map((project: ProjectRecord) => (
                    <tr
                      key={project.id}
                      className="hover:bg-slate-50/75 transition-colors align-top"
                    >
                      <td className="py-4 pl-4 pr-3 sm:pl-6">
                        <p className="font-semibold text-slate-900">{project.client}</p>
                        <p className="mt-0.5 text-xs text-slate-600">{project.endClient}</p>
                      </td>
                      <td className="py-4 px-3 text-slate-700 max-w-sm">
                        <p>{project.scope}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          <span>{project.category}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span
                            className={
                              project.status === 'Ongoing'
                                ? 'font-semibold text-sky-700'
                                : 'text-slate-600'
                            }
                          >
                            {project.status}
                          </span>
                        </p>
                      </td>
                      <td className="py-4 px-3 text-slate-700 whitespace-nowrap">
                        {project.location}
                      </td>
                      <td className="py-4 px-3 text-slate-600 whitespace-nowrap tabular-nums">
                        {project.period}
                      </td>
                      <td className="py-4 px-3 text-right font-mono font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                        {project.valueLabel}
                      </td>
                      {onInquireSimilar && (
                        <td className="py-4 pl-3 pr-4 sm:pr-6 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onInquireSimilar(project)}
                            className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-sky-700 hover:text-sky-700 transition-colors whitespace-nowrap"
                          >
                            <span>Similar RFQ</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {filteredProjects.length > 8 && (
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-between text-xs sm:text-sm text-slate-600 sm:px-6">
              <span className="tabular-nums">
                Showing {visibleProjects.length} of {filteredProjects.length} contracts
              </span>
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded px-2"
              >
                {showAllRows ? (
                  <>
                    <span>Show Fewer</span>
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>View All {filteredProjects.length} Contracts</span>
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
