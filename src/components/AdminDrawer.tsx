import { Minus, Plus, RotateCcw, X } from 'lucide-react';
import {
  RIVERBEND_DATA,
  type MaterialId,
} from '../data/gameData';
import type { PersistedGameState } from '../hooks/useRiverbendGame';
import { BotanicalIllustration } from './BotanicalIcons';

interface AdminDrawerProps {
  open: boolean;
  state: PersistedGameState;
  storageAvailable: boolean;
  simulateNoStorage: boolean;
  completedQuestsCount: number;
  totalBagCount: number;
  onClose: () => void;
  onAdjustMaterial: (matId: MaterialId, delta: number) => void;
  onToggleSimulateNoStorage: (val: boolean) => void;
  onRequestReset: () => void;
}

export function AdminDrawer({
  open,
  state,
  storageAvailable,
  simulateNoStorage,
  completedQuestsCount,
  totalBagCount,
  onClose,
  onAdjustMaterial,
  onToggleSimulateNoStorage,
  onRequestReset,
}: AdminDrawerProps) {
  if (!open) return null;

  return (
    <aside
      id="prototype-admin-drawer"
      aria-label="Interactive prototype admin panel"
      className="max-w-[1200px] mx-auto px-3 sm:px-5 mb-4"
    >
      <div className="rounded-xl bg-parchment-page border-2 border-brass-mid shadow-[0_14px_32px_rgba(0,0,0,0.42)] p-4 sm:p-5 text-ink-primary">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 mb-4 border-b border-parchment-line">
          <div>
            <h2 className="text-lg font-semibold text-ink-primary leading-snug">
              Prototype Admin Panel
            </h2>
            <p className="text-sm text-ink-secondary mt-0.5">
              Adjust prototype material counts, inspect live quest progress, or test unavailable browser saving.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-parchment-recess border border-parchment-line text-sm font-semibold text-ink-primary hover:bg-parchment-edge/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            Close
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Material Stock Controls */}
          <section
            aria-label="Material inventory controls"
            className="lg:col-span-7 rounded-lg bg-parchment-base border border-parchment-line p-3.5"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-base font-semibold text-ink-primary">
                Material Stock Controls
              </h3>
              <span className="text-xs text-ink-secondary">
                All numbers are prototype values
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {RIVERBEND_DATA.materialOrder.map((matId) => {
                const mat = RIVERBEND_DATA.materials[matId];
                const qty = state.inventory[matId] ?? 0;
                return (
                  <div
                    key={matId}
                    className="flex items-center justify-between gap-2 rounded-lg bg-parchment-page border border-parchment-line px-2.5 py-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-8 h-8 rounded-md bg-parchment-base border border-parchment-line flex items-center justify-center shrink-0">
                        <BotanicalIllustration
                          type={mat.iconType}
                          className="w-6 h-6"
                        />
                      </div>
                      <span className="text-sm font-semibold text-ink-primary truncate">
                        {mat.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onAdjustMaterial(matId, -1)}
                        disabled={qty <= 0}
                        aria-label={`Remove 1 ${mat.name}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-parchment-recess border border-parchment-line text-ink-primary hover:bg-parchment-edge/70 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center text-sm font-bold tabular-nums text-ink-primary">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAdjustMaterial(matId, 1)}
                        aria-label={`Add 1 ${mat.name}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-forest-mid text-white border border-forest-deep hover:bg-forest-deep cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Live State & Storage Testing */}
          <section
            aria-label="Live progress and storage testing"
            className="lg:col-span-5 rounded-lg bg-parchment-base border border-parchment-line p-3.5 flex flex-col justify-between gap-4"
          >
            <div>
              <h3 className="text-base font-semibold text-ink-primary mb-2.5">
                Live State Inspector
              </h3>
              <dl className="space-y-1.5 text-sm text-ink-primary">
                <div className="flex justify-between gap-2 py-1 border-b border-parchment-line/70">
                  <dt className="text-ink-secondary">Active View</dt>
                  <dd className="font-semibold capitalize">
                    {state.viewMode === 'station'
                      ? 'Crafting Station'
                      : `Book · ${state.activeTab}`}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 py-1 border-b border-parchment-line/70">
                  <dt className="text-ink-secondary">Quests Completed</dt>
                  <dd className="font-semibold tabular-nums">
                    {completedQuestsCount} / {RIVERBEND_DATA.quests.length}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 py-1 border-b border-parchment-line/70">
                  <dt className="text-ink-secondary">Crafted Items</dt>
                  <dd className="font-semibold tabular-nums">
                    {state.crafted.soft_cushion} Cushion ·{' '}
                    {state.crafted.confidence_potion} Potion
                  </dd>
                </div>
                <div className="flex justify-between gap-2 py-1 border-b border-parchment-line/70">
                  <dt className="text-ink-secondary">Total Bag Items</dt>
                  <dd className="font-semibold tabular-nums">{totalBagCount}</dd>
                </div>
                <div className="flex justify-between gap-2 py-1">
                  <dt className="text-ink-secondary">Browser Saving</dt>
                  <dd className="font-semibold">
                    {storageAvailable ? 'Available' : 'Unavailable'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3 pt-2 border-t border-parchment-line">
              <label className="flex items-center gap-2.5 min-h-[44px] text-sm font-medium text-ink-primary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={simulateNoStorage}
                  onChange={(e) => onToggleSimulateNoStorage(e.target.checked)}
                  className="w-4 h-4 accent-forest-mid cursor-pointer"
                />
                <span>Simulate browser saving unavailable</span>
              </label>

              <button
                type="button"
                onClick={onRequestReset}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-danger-base text-white text-sm font-semibold hover:bg-danger-dark transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset demo
              </button>
            </div>
          </section>
        </div>
      </div>
    </aside>
  );
}
