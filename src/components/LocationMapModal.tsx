import React, { useState, useMemo, useCallback, useEffect, useRef, memo } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "motion/react";
import {
  X,
  MapPin,
  Globe2,
  Layers,
  Compass,
  Maximize2,
  Minimize2,
  ExternalLink,
  Navigation,
  Copy,
  Check,
  Share2,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

export type ViewMode = "map" | "satellite" | "terrain";
export type PresetRegion = "ranchi" | "jharkhand" | "india" | "asia";

export interface RegionConfig {
  label: string;
  query: string;
  zoom: number;
}

export interface LocationMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  address?: string;
  defaultRegion?: PresetRegion;
  customRegions?: Record<PresetRegion, RegionConfig>;
}

const DEFAULT_REGIONS: Record<PresetRegion, RegionConfig> = {
  ranchi: { label: "Ranchi", query: "Ranchi, Jharkhand, India", zoom: 13 },
  jharkhand: { label: "Jharkhand", query: "Jharkhand, India", zoom: 8 },
  india: { label: "India", query: "India", zoom: 5 },
  asia: { label: "Asia", query: "Asia", zoom: 3 },
};

const getGoogleMapEmbedUrl = (viewMode: ViewMode, regionConfig: RegionConfig): string => {
  const typeParam = viewMode === "satellite" ? "k" : viewMode === "terrain" ? "p" : "m";
  return `https://maps.google.com/maps?q=${encodeURIComponent(regionConfig.query)}&t=${typeParam}&z=${regionConfig.zoom}&ie=UTF8&iwloc=&output=embed`;
};

const getExternalMapDirectionsUrl = (query: string): string =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;

const getExternalMapSearchUrl = (query: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

function useModalAccessibility({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousActiveElement.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = setTimeout(() => modalRef.current?.focus(), 40);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousActiveElement.current?.focus();
    };
  }, [isOpen, onClose]);

  return modalRef;
}

const MapView = memo(({ embedUrl, title }: { embedUrl: string; title: string }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Reset status whenever map layer or region changes
  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [embedUrl]);

  return (
    <div className="relative h-full w-full flex-1 overflow-hidden bg-[#04070d]">
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#04070d]/90">
          <Loader2 className="h-7 w-7 animate-spin text-sky-300" />
          <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Loading map viewport...
          </span>
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#04070d] p-6 text-center">
          <div className="rounded-full border border-white/15 bg-white/5 p-3 text-slate-200">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-medium text-white">Map preview unavailable</h3>
          <p className="max-w-sm text-xs text-slate-400">
            Check your network connection or open the location directly in Google Maps below.
          </p>
          <button
            onClick={() => {
              setHasError(false);
              setIsLoading(true);
            }}
            type="button"
            className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      ) : (
        <iframe
          key={embedUrl}
          title={`Map view for ${title}`}
          src={embedUrl}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className={`h-full w-full border-0 transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"}`}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
});
MapView.displayName = "MapView";

export default function LocationMapModal({
  isOpen,
  onClose,
  title = "Ranchi, Jharkhand, India",
  subtitle = "Primary Operations Base & Engineering Hub",
  address = "Ranchi, Jharkhand, India",
  defaultRegion = "ranchi",
  customRegions,
}: LocationMapModalProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("map");
  const [activeRegion, setActiveRegion] = useState<PresetRegion>(defaultRegion);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const shouldReduceMotion = useReducedMotion();
  const modalRef = useModalAccessibility({ isOpen, onClose });

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const mergedRegions = useMemo(() => ({ ...DEFAULT_REGIONS, ...customRegions }), [customRegions]);
  const activeRegionConfig = mergedRegions[activeRegion] ?? mergedRegions.ranchi;
  const embedUrl = useMemo(() => getGoogleMapEmbedUrl(viewMode, activeRegionConfig), [viewMode, activeRegionConfig]);

  const handleCopyAddress = useCallback(async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(address);
      setIsCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setIsCopied(false), 2000);
    } catch {
      setIsCopied(false);
    }
  }, [address]);

  const handleShare = useCallback(async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title,
        text: subtitle,
        url: getExternalMapSearchUrl(activeRegionConfig.query),
      });
    } catch {
      // User dismissed share sheet
    }
  }, [title, subtitle, activeRegionConfig.query]);

  const handleToggleFullscreen = useCallback(() => {
    const container = modalRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      void container.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, [modalRef]);

  const modalVariants: Variants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.96, y: shouldReduceMotion ? 0 : 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } },
    exit: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.96, y: shouldReduceMotion ? 0 : 8, transition: { duration: 0.15 } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-modal-title"
            aria-describedby="location-modal-description"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 flex h-[86vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#060b16] shadow-2xl focus:outline-none md:h-[680px]"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#050914]/90 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sky-200">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 id="location-modal-title" className="text-base font-semibold text-white">
                      {title}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                      <Globe2 className="h-3 w-3" /> Open to Remote
                    </span>
                  </div>
                  <p id="location-modal-description" className="mt-0.5 text-xs text-slate-400">
                    {subtitle}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                type="button"
                aria-label="Close location map modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="relative flex min-h-0 flex-1 flex-col">
              {/* Floating controls */}
              <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center gap-2 rounded-2xl border border-white/15 bg-[#070d19]/90 p-1.5 backdrop-blur-md md:right-auto">
                <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#04070d]/70 p-0.5">
                  <Layers className="ml-2 mr-1 hidden h-3.5 w-3.5 text-slate-400 sm:block" />
                  {(["map", "satellite", "terrain"] as ViewMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setViewMode(mode)}
                      type="button"
                      className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium capitalize transition ${
                        viewMode === mode ? "bg-white text-[#04070d]" : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#04070d]/70 p-0.5">
                  <Compass className="ml-2 mr-1 hidden h-3.5 w-3.5 text-slate-400 sm:block" />
                  {(Object.keys(mergedRegions) as PresetRegion[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => setActiveRegion(key)}
                      type="button"
                      className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        activeRegion === key ? "bg-sky-200 text-[#04070d]" : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {mergedRegions[key].label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleToggleFullscreen}
                  type="button"
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  className="ml-auto hidden cursor-pointer rounded-xl border border-white/10 bg-[#04070d]/70 p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white md:flex"
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
              </div>

              <MapView embedUrl={embedUrl} title={activeRegionConfig.label} />

              <div className="absolute bottom-3 left-1/2 z-20 flex max-w-[94%] -translate-x-1/2 items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/15 bg-[#070d19]/92 p-1.5 backdrop-blur-md">
                <a
                  href={getExternalMapSearchUrl(activeRegionConfig.query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open Maps
                </a>
                <a
                  href={getExternalMapDirectionsUrl(activeRegionConfig.query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  <Navigation className="h-3.5 w-3.5 text-sky-200" /> Directions
                </a>
                <button
                  onClick={() => void handleCopyAddress()}
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5 text-slate-300" />}
                  {isCopied ? "Copied" : "Copy Address"}
                </button>
                {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
                  <button
                    onClick={() => void handleShare()}
                    type="button"
                    aria-label="Share location"
                    className="cursor-pointer rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
