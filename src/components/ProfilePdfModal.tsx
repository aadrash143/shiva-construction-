import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { COMPANY_INFO } from '../data/companyData';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface ProfilePdfModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfilePdfModal({ isOpen, onClose }: ProfilePdfModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [renderingPage, setRenderingPage] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  // Load PDF document when modal opens
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const loadingTask = pdfjsLib.getDocument({ url: COMPANY_INFO.profilePdfUrl });

    const loadPdf = async () => {
      setLoadingDoc(true);
      setErrorMsg(null);
      try {
        const doc = await loadingTask.promise;
        if (cancelled) {
          await doc.cleanup();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setCurrentPage(1);
      } catch {
        if (!cancelled) {
          setErrorMsg('Unable to render preview inline. Use Open PDF or Download below.');
        }
      } finally {
        if (!cancelled) {
          setLoadingDoc(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
    };
  }, [isOpen]);

  // Clean up PDF proxy when modal closes
  useEffect(() => {
    if (!isOpen && pdfDoc) {
      pdfDoc.cleanup().catch(() => {});
      setPdfDoc(null);
      setNumPages(0);
    }
  }, [isOpen, pdfDoc]);

  // Render active page onto canvas
  useEffect(() => {
    if (!isOpen || !pdfDoc || !canvasRef.current) return;
    let cancelled = false;

    const renderPage = async () => {
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // Ignore cancel error
        }
      }

      setRenderingPage(true);
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled || !canvasRef.current) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);

        const task = page.render({
          canvas,
          canvasContext: context,
          viewport,
        });
        renderTaskRef.current = task;
        await task.promise;
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        if (name !== 'RenderingCancelledException' && !cancelled) {
          setErrorMsg('Page rendering was interrupted. Try changing zoom or downloading the PDF.');
        }
      } finally {
        if (!cancelled) {
          setRenderingPage(false);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
    };
  }, [isOpen, pdfDoc, currentPage, scale]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentPage < numPages) {
        setCurrentPage((p) => p + 1);
      } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        setCurrentPage((p) => p - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, currentPage, numPages]);

  const handleDownloadPdf = useCallback(async () => {
    setDownloading(true);
    try {
      const response = await fetch(COMPANY_INFO.profilePdfUrl);
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = 'Shiva_Construction_Company_Profile.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch {
      const fallback = document.createElement('a');
      fallback.href = COMPANY_INFO.profilePdfUrl;
      fallback.target = '_blank';
      fallback.rel = 'noopener noreferrer';
      fallback.click();
    } finally {
      setDownloading(false);
    }
  }, []);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shiva Construction Company Profile PDF Viewer"
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/90 backdrop-blur-sm"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3 text-white sm:px-6">
        <div className="min-w-0">
          <p className="text-xs font-medium text-sky-300">Official Company Profile</p>
          <h2 className="truncate text-sm sm:text-base font-bold text-white">
            Shiva Construction Company {numPages > 0 ? `(${numPages} Slides)` : ''}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Page Controls */}
          {numPages > 0 && (
            <div className="flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-1.5 py-1">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                aria-label="Previous page"
                className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-xs text-slate-200 tabular-nums whitespace-nowrap">
                {currentPage} / {numPages}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
                disabled={currentPage >= numPages}
                aria-label="Next page"
                className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Zoom Controls */}
          {numPages > 0 && (
            <div className="hidden sm:flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-1.5 py-1">
              <button
                type="button"
                onClick={() => setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))}
                disabled={scale <= 0.5}
                aria-label="Zoom out"
                className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="px-1.5 font-mono text-xs text-slate-200 tabular-nums">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setScale((s) => Math.min(2.25, +(s + 0.25).toFixed(2)))}
                disabled={scale >= 2.25}
                aria-label="Zoom in"
                className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Download & Open Raw PDF */}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-sky-600 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-sky-500 transition-colors whitespace-nowrap"
          >
            {downloading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Download PDF</span>
          </button>

          <a
            href={COMPANY_INFO.profilePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New Tab</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF viewer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      <div className="flex-1 overflow-auto p-4 sm:p-8 flex flex-col items-center">
        {loadingDoc ? (
          <div className="my-auto flex flex-col items-center gap-3 text-slate-300">
            <Loader2 className="h-8 w-8 animate-spin text-sky-400" />
            <p className="text-sm font-medium">Loading Shiva Construction Company Profile...</p>
          </div>
        ) : errorMsg ? (
          <div className="my-auto max-w-md rounded-lg border border-slate-700 bg-slate-900 p-6 text-center text-white">
            <p className="text-sm text-slate-300">{errorMsg}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
              <a
                href={COMPANY_INFO.profilePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open PDF in New Tab</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="relative rounded bg-white shadow-2xl">
            {renderingPage && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/60">
                <Loader2 className="h-6 w-6 animate-spin text-sky-700" />
              </div>
            )}
            <canvas ref={canvasRef} className="block max-w-full h-auto rounded" />
          </div>
        )}
      </div>

      {/* Quick Page Strip Footer */}
      {numPages > 0 && (
        <div className="border-t border-slate-800 bg-slate-900 px-4 py-2.5 flex items-center justify-center gap-1.5 overflow-x-auto">
          {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => setCurrentPage(pageNum)}
              className={`min-w-[32px] h-8 rounded px-2 font-mono text-xs tabular-nums transition-colors ${
                pageNum === currentPage
                  ? 'bg-sky-600 font-bold text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
