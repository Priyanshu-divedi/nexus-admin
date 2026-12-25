import { useCallback, useEffect, useRef, useState } from "react";
import {
  X,
  Check,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

/* Page wrapper + header ------------------------------------------------ */
export const Page = ({ children }) => (
  <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
    {children}
  </div>
);

export const PageHeader = ({ title, subtitle, action }) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="min-w-0">
      <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-mute">{subtitle}</p>}
    </div>
    {action}
  </div>
);

/* Buttons -------------------------------------------------------------- */
export const PrimaryButton = ({ children, className = "", ...props }) => (
  <button
    {...props}
    className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent to-violet-500 px-4 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
  >
    {children}
  </button>
);

export const GhostButton = ({ children, className = "", ...props }) => (
  <button
    {...props}
    className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink transition hover:border-accent/40 hover:bg-accent/5 hover:text-accent active:scale-[0.98] ${className}`}
  >
    {children}
  </button>
);

/* Card ----------------------------------------------------------------- */
export const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-line bg-surface shadow-sm shadow-accent/5 ${className}`}>
    {children}
  </div>
);

/* Stat cards: a coloured icon tile each ------------------------------- */
const stripCols = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 xl:grid-cols-4",
};

const tones = {
  indigo: { tile: "from-indigo-500 to-violet-600", glow: "bg-indigo-500/10", text: "text-indigo-600" },
  sky: { tile: "from-sky-400 to-blue-600", glow: "bg-sky-500/10", text: "text-sky-600" },
  emerald: { tile: "from-emerald-400 to-teal-600", glow: "bg-emerald-500/10", text: "text-emerald-600" },
  amber: { tile: "from-amber-400 to-orange-500", glow: "bg-amber-500/10", text: "text-amber-600" },
  rose: { tile: "from-rose-400 to-pink-600", glow: "bg-rose-500/10", text: "text-rose-600" },
  violet: { tile: "from-fuchsia-500 to-purple-600", glow: "bg-fuchsia-500/10", text: "text-fuchsia-600" },
};
const toneOrder = ["indigo", "sky", "emerald", "amber"];

export const StatStrip = ({ items, cols = 4 }) => (
  <div className={`grid gap-3 sm:gap-4 ${stripCols[cols]}`}>
    {items.map((s, i) => {
      const t = tones[s.tone ?? toneOrder[i % toneOrder.length]];
      const Icon = s.icon;
      return (
        <div
          key={s.label}
          className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-sm shadow-accent/5 sm:p-5"
        >
          <div className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full ${t.glow}`} />
          <div className="relative flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-mute">{s.label}</p>
            {Icon && (
              <div className={`rounded-xl bg-gradient-to-br ${t.tile} p-2 text-white shadow-md`}>
                <Icon size={18} />
              </div>
            )}
          </div>
          <p className="relative mt-3 text-2xl font-bold tracking-tight tabular-nums text-ink sm:text-[28px]">
            {s.value}
          </p>
          {(s.delta || s.note) && (
            <p className="relative mt-1.5 text-xs text-mute">
              {s.delta && (
                <span className="mr-1.5 rounded-md bg-emerald-100 px-1.5 py-0.5 font-semibold text-emerald-700">
                  {s.delta}
                </span>
              )}
              {s.note}
            </p>
          )}
        </div>
      );
    })}
  </div>
);

/* Segmented control ---------------------------------------------------- */
export const Segmented = ({ options, value, onChange, label }) => (
  <div
    role="tablist"
    aria-label={label}
    className="inline-flex max-w-full overflow-x-auto rounded-xl bg-accent/10 p-1"
  >
    {options.map((o) => {
      const val = typeof o === "string" ? o : o.value;
      const text = typeof o === "string" ? o : o.label;
      const active = value === val;
      return (
        <button
          key={val}
          role="tab"
          aria-selected={active}
          onClick={() => onChange(val)}
          className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
            active
              ? "bg-accent text-white shadow-md shadow-accent/30"
              : "text-accent/80 hover:text-accent"
          }`}
        >
          {text}
        </button>
      );
    })}
  </div>
);

/* Badge ---------------------------------------------------------------- */
const badgeTones = {
  green: "bg-emerald-100 text-emerald-700",
  red: "bg-rose-100 text-rose-700",
  amber: "bg-amber-100 text-amber-800",
  blue: "bg-sky-100 text-sky-700",
  violet: "bg-violet-100 text-violet-700",
  slate: "bg-slate-100 text-slate-600",
};

export const Badge = ({ tone = "slate", dot = false, children }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeTones[tone]}`}
  >
    {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
    {children}
  </span>
);

/* Form field ----------------------------------------------------------- */
export const inputClass =
  "h-10 w-full rounded-lg border border-line bg-surface pl-10 pr-3 text-sm text-ink placeholder:text-faint outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15";

export const Field = ({ label, icon: Icon, children, hint }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
    <div className="relative">
      {Icon && (
        <Icon
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint"
          size={17}
        />
      )}
      {children}
    </div>
    {hint && <span className="mt-1.5 block text-xs text-mute">{hint}</span>}
  </label>
);

/* Modal ---------------------------------------------------------------- */
export const Modal = ({ open, onClose, title, description, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-md p-1.5 text-faint hover:bg-canvas hover:text-ink"
        >
          <X size={18} />
        </button>
        <h2 className="pr-8 text-lg font-bold text-ink">{title}</h2>
        {description && <p className="mt-1 text-sm text-mute">{description}</p>}
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
};

/* Confirm dialog ------------------------------------------------------- */
export const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Delete",
}) => (
  <Modal open={open} onClose={onClose} title={title} description={description}>
    <div className="flex justify-end gap-2">
      <GhostButton onClick={onClose}>Cancel</GhostButton>
      <button
        onClick={onConfirm}
        className="inline-flex h-10 items-center rounded-lg bg-rose-600 px-4 text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition hover:bg-rose-700"
      >
        {confirmLabel}
      </button>
    </div>
  </Modal>
);

/* Toast hook ----------------------------------------------------------- */
export const useToast = () => {
  const [message, setMessage] = useState(null);
  const timer = useRef();

  const showToast = useCallback((msg, tone = "success") => {
    setMessage({ text: msg, tone });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 2800);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toast = message ? (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 z-[80] flex items-center gap-2.5 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-xl sm:bottom-6 sm:left-auto sm:right-6"
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          message.tone === "error" ? "bg-rose-500" : "bg-emerald-500"
        }`}
      >
        {message.tone === "error" ? <X size={13} /> : <Check size={13} />}
      </span>
      {message.text}
    </div>
  ) : null;

  return [toast, showToast];
};

/* Avatar: colourful gradient initials ---------------------------------- */
const avatarColors = [
  "from-indigo-500 to-violet-600",
  "from-sky-400 to-blue-600",
  "from-emerald-400 to-teal-600",
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-600",
  "from-fuchsia-500 to-purple-600",
];

export const Avatar = ({ name, size = "h-9 w-9", text = "text-xs" }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const color = avatarColors[name.length % avatarColors.length];
  return (
    <div
      className={`${size} ${text} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${color} font-semibold text-white`}
    >
      {initials}
    </div>
  );
};

/* Empty state ---------------------------------------------------------- */
export const EmptyState = ({ icon: Icon, title, text }) => (
  <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
    <div className="mb-3 rounded-2xl bg-accent/10 p-3.5">
      <Icon className="text-accent" size={24} />
    </div>
    <p className="text-sm font-semibold text-ink">{title}</p>
    <p className="mt-1 text-sm text-mute">{text}</p>
  </div>
);

/* Sortable table heading ------------------------------------------------ */
export const SortHeader = ({ label, k, sortKey, sortDir, onSort, align = "left" }) => {
  const active = sortKey === k;
  const Icon = !active ? ChevronsUpDown : sortDir === "asc" ? ChevronUp : ChevronDown;
  return (
    <th
      className={`px-5 py-3 font-semibold ${align === "right" ? "text-right" : ""}`}
      aria-sort={active ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
    >
      <button
        onClick={() => onSort(k)}
        className={`inline-flex items-center gap-1 ${active ? "text-accent" : "hover:text-ink"}`}
      >
        {label}
        <Icon size={14} />
      </button>
    </th>
  );
};

/* Pagination bar -------------------------------------------------------- */
const pageBtn =
  "flex h-8 w-8 items-center justify-center rounded-lg border border-line text-mute transition hover:border-accent/40 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-mute";

export const Pagination = ({ page, totalPages, total, pageSize, onChange }) => {
  if (total === 0) return null;
  const start = (page - 1) * pageSize;
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
      <p className="text-xs text-mute">
        Showing {start + 1} to {Math.min(start + pageSize, total)} of {total}
      </p>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
          className={pageBtn}
        >
          <ChevronLeft size={16} />
        </button>
        <span className="min-w-[72px] text-center text-xs font-medium text-ink">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
          className={pageBtn}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

/* Loading and error states ---------------------------------------------- */
export const Spinner = ({ size = 18 }) => <Loader2 size={size} className="animate-spin" aria-hidden="true" />;

export const LoadingState = ({ text = "Loading..." }) => (
  <div role="status" className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-mute">
    <Spinner size={28} />
    <p className="text-sm">{text}</p>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <div role="status" aria-label="Loading" className="divide-y divide-line">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center gap-4 px-5 py-4">
        <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-line" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-1/3 animate-pulse rounded bg-line" />
          <div className="h-3 w-1/2 animate-pulse rounded bg-line/70" />
        </div>
        <div className="hidden h-6 w-16 animate-pulse rounded-full bg-line sm:block" />
      </div>
    ))}
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div role="alert" className="flex flex-col items-center gap-3 px-6 py-14 text-center">
    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
      <AlertCircle size={22} />
    </span>
    <div>
      <p className="text-sm font-semibold text-ink">This page could not load</p>
      <p className="mt-1 text-sm text-mute">{message}</p>
    </div>
    {onRetry && (
      <GhostButton onClick={onRetry}>
        <RefreshCw size={15} /> Try again
      </GhostButton>
    )}
  </div>
);
