import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SitePhoto } from './SitePhoto';

interface GalleryItem {
  id: string;
  title: string;
  discipline: 'Piping & Rigging' | 'Equipment & E&I';
  caption: string;
  src: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'structure',
    title: 'Process Plant Structural & Piping Complex',
    discipline: 'Piping & Rigging',
    caption: 'Multi-level structural steel erection, pipe racks, and access platforms at refinery site.',
    src: '/images/plant-structure-hero.jpg',
  },
  {
    id: 'piping-loop',
    title: 'Process Piping Loop & Expansion Alignment',
    discipline: 'Piping & Rigging',
    caption: 'Precision fabrication and bolted flange fit-up executed by certified pipe fitters and welders.',
    src: '/images/piping-loop-work.jpg',
  },
  {
    id: 'crane-rigging',
    title: 'Heavy Crane Rigging & Large-Diameter Pipe Erection',
    discipline: 'Piping & Rigging',
    caption: 'Coordinated tandem lifting and positioning of prefabricated long-span piping spools.',
    src: '/images/heavy-pipe-erection.jpg',
  },
  {
    id: 'valve-manifold',
    title: 'High-Pressure Valve & Flanged Manifold Station',
    discipline: 'Piping & Rigging',
    caption: 'Above-ground process header installation with industrial gate valves and flanged tie-ins.',
    src: '/images/piping-manifold.jpg',
  },
  {
    id: 'heat-exchangers',
    title: 'Shell-and-Tube Heat Exchanger Erection',
    discipline: 'Equipment & E&I',
    caption: 'Multi-tier static equipment installation and grouting alignment on concrete pedestals.',
    src: '/images/heat-exchanger-equipment.jpg',
  },
  {
    id: 'cable-trays',
    title: 'Industrial Power & Control Cable Tray Routing',
    discipline: 'Equipment & E&I',
    caption: 'Structured perforated cable tray fabrication, vertical risers, and armored cable pulling.',
    src: '/images/electrical-cable-trays.jpg',
  },
  {
    id: 'transmitters',
    title: 'Field Instrumentation & Impulse Tubing Manifolds',
    discipline: 'Equipment & E&I',
    caption: 'Calibrated pressure transmitters mounted with stainless steel impulse tubing and isolation manifolds.',
    src: '/images/instrumentation-transmitters.jpg',
  },
];

type GalleryFilter = 'All' | 'Piping & Rigging' | 'Equipment & E&I';

export function FieldGallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.discipline === filter);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const activePhoto = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section id="gallery" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-700">Field Execution Gallery</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              On-Site Workmanship Across Piping, Equipment &amp; E&amp;I
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Inspect actual fabrication, heavy rigging, heat exchanger erection, and
              instrumentation work completed by our field crews.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter site photography"
            className="inline-flex rounded-lg bg-slate-100 p-1 self-start sm:self-auto"
          >
            {(['All', 'Piping & Rigging', 'Equipment & E&I'] as GalleryFilter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group text-left flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-slate-50 transition-colors hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                idx === 0 && filteredItems.length >= 4 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-slate-900 ${
                  idx === 0 && filteredItems.length >= 4 ? 'h-64 sm:h-72' : 'h-52 sm:h-56'
                }`}
              >
                <SitePhoto
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                />
                <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-md bg-slate-950/70 text-white opacity-90 group-hover:bg-sky-700 transition-colors">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xs font-medium text-sky-200">{item.discipline}</p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold leading-snug">
                    {item.title}
                  </p>
                </div>
              </div>
              <div className="p-4 bg-white border-t border-slate-200 flex-1">
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Photo Inspection Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-slate-700 bg-slate-900 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6">
              <div>
                <p className="text-xs font-medium text-sky-300">{activePhoto.discipline}</p>
                <h3 className="text-sm sm:text-base font-bold text-white">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-300 hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[65vh] overflow-hidden">
              <SitePhoto
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-800 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-xs sm:text-sm text-slate-300">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <span className="px-2 font-mono text-xs text-slate-400 tabular-nums">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % filteredItems.length)}
                  aria-label="Next photo"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
