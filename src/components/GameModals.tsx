import { useEffect, useRef } from 'react';
import { BookOpen, CheckCircle2, MapPin, RotateCcw, X } from 'lucide-react';
import { RIVERBEND_DATA, type MaterialId } from '../data/gameData';
import { getRecipeById } from '../hooks/useRiverbendGame';
import { BotanicalIllustration } from './BotanicalIcons';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

function ModalShell({
  title,
  onClose,
  maxWidthClass = 'max-w-lg',
  children,
}: ModalShellProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#170f0a]/75"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidthClass} rounded-xl bg-parchment-page border-2 border-brass-mid shadow-[0_24px_56px_rgba(0,0,0,0.62)] overflow-hidden text-ink-primary`}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-parchment-recess border-b border-parchment-line">
          <h2 className="text-lg font-semibold text-ink-primary">{title}</h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg bg-parchment-page border border-parchment-line text-ink-primary hover:bg-parchment-edge/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-4 sm:p-5">{children}</div>
      </div>
    </div>
  );
}

interface LocationModalProps {
  materialId: MaterialId | null;
  inventory: Record<MaterialId, number>;
  feedback: string | null;
  onCollect: (matId: MaterialId) => void;
  onClose: () => void;
}

export function LocationModal({
  materialId,
  inventory,
  feedback,
  onCollect,
  onClose,
}: LocationModalProps) {
  if (!materialId) return null;

  const mat = RIVERBEND_DATA.materials[materialId];
  const place =
    RIVERBEND_DATA.places.find((p) => p.id === mat.locationId) ??
    RIVERBEND_DATA.places[0];
  const have = inventory[materialId] ?? 0;

  return (
    <ModalShell title={place.name} onClose={onClose}>
      <div className="flex items-start gap-3.5">
        <div className="w-16 h-16 rounded-xl bg-parchment-base border border-parchment-line flex items-center justify-center shrink-0 p-1.5">
          <BotanicalIllustration type={place.iconType} className="w-13 h-13" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
            <MapPin className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
            <span>{place.region}</span>
          </div>
          <h3 className="text-lg font-semibold text-ink-primary mt-0.5">
            Find {mat.name}
          </h3>
          <p className="text-sm text-ink-secondary mt-1">{place.description}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-parchment-base border border-parchment-line p-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0">
            <BotanicalIllustration type={mat.iconType} className="w-8 h-8" />
          </div>
          <div>
            <div className="text-sm font-bold text-ink-primary">{mat.name}</div>
            <div className="text-xs text-ink-secondary tabular-nums">
              In your bag: <strong className="text-ink-primary">{have}</strong>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onCollect(mat.id)}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-forest-mid text-white text-sm font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
        >
          Collect 1
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className="mt-3 flex items-center gap-2 rounded-lg bg-status-ready-bg border border-status-ready-line px-3.5 py-2.5 text-sm font-semibold text-status-ready-ink"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-parchment-recess border border-parchment-line text-sm font-semibold text-ink-primary hover:bg-parchment-edge/70 transition-colors cursor-pointer"
        >
          Return
        </button>
      </div>
    </ModalShell>
  );
}

interface AlmanacModalProps {
  materialId: MaterialId | null;
  inventory: Record<MaterialId, number>;
  onJumpToAlmanac: (matId: MaterialId) => void;
  onClose: () => void;
}

export function AlmanacModal({
  materialId,
  inventory,
  onJumpToAlmanac,
  onClose,
}: AlmanacModalProps) {
  if (!materialId) return null;

  const mat = RIVERBEND_DATA.materials[materialId];
  const recipeNames = mat.usedIn
    .map((rId) => getRecipeById(rId).name)
    .join(', ');

  return (
    <ModalShell title={`Almanac — ${mat.name}`} onClose={onClose}>
      <div className="flex items-center gap-3.5 pb-3 border-b border-parchment-line">
        <div className="w-16 h-16 rounded-xl bg-parchment-base border border-parchment-line flex items-center justify-center shrink-0 p-1.5">
          <BotanicalIllustration type={mat.iconType} className="w-13 h-13" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-ink-primary">{mat.name}</h3>
          <p className="text-sm text-ink-secondary tabular-nums mt-0.5">
            In bag: <strong className="text-ink-primary">{inventory[mat.id] ?? 0}</strong>{' '}
            <span aria-hidden="true">·</span> Found at {mat.locationName}
          </p>
        </div>
      </div>

      <dl className="mt-3.5 space-y-2.5 text-sm">
        <div>
          <dt className="font-semibold text-ink-primary">What it is</dt>
          <dd className="text-ink-secondary mt-0.5">{mat.shortNote}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-primary">Crafting use</dt>
          <dd className="text-ink-secondary mt-0.5">{mat.almanacUse}</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink-primary">Used in</dt>
          <dd className="text-ink-secondary mt-0.5">{recipeNames}</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap justify-end gap-2.5">
        <button
          type="button"
          onClick={() => onJumpToAlmanac(mat.id)}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-parchment-base border border-forest-line text-sm font-semibold text-forest-deep hover:bg-forest-soft transition-colors cursor-pointer whitespace-nowrap"
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          Open Almanac tab
        </button>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-forest-mid text-white text-sm font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalShell>
  );
}

interface ResetConfirmModalProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ResetConfirmModal({
  open,
  onConfirm,
  onCancel,
}: ResetConfirmModalProps) {
  if (!open) return null;

  return (
    <ModalShell
      title="Reset demo progress?"
      onClose={onCancel}
      maxWidthClass="max-w-md"
    >
      <p className="text-sm text-ink-secondary leading-relaxed">
        This will restore your starting materials, clear crafted items from your bag, and reset both tasks back to the beginning.
      </p>

      <div className="mt-5 flex flex-wrap justify-end gap-2.5">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-parchment-recess border border-parchment-line text-sm font-semibold text-ink-primary hover:bg-parchment-edge/70 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-danger-base text-white text-sm font-semibold hover:bg-danger-dark transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Yes, reset demo
        </button>
      </div>
    </ModalShell>
  );
}
