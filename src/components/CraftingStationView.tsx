import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Backpack,
  CheckCircle2,
  Eraser,
  Info,
  Minus,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  RIVERBEND_DATA,
  type BookTabId,
  type MaterialId,
  type RecipeDef,
  type RecipeId,
} from '../data/gameData';
import {
  getRecipeById,
  type FeedbackMessage,
  type PersistedGameState,
  type RecipeStatus,
} from '../hooks/useRiverbendGame';
import { BotanicalIllustration } from './BotanicalIcons';

interface CraftingStationViewProps {
  state: PersistedGameState;
  stationFeedback: FeedbackMessage | null;
  lastCraftedRecipeId: RecipeId | null;
  isCrafting: boolean;
  getRecipeStatus: (recipe: RecipeDef) => RecipeStatus;
  getStagedQty: (recipeId: RecipeId, matId: MaterialId) => number;
  isRecipeStagedComplete: (recipe: RecipeDef) => boolean;
  onBackToBook: (targetTab?: BookTabId) => void;
  onSelectRecipe: (recipeId: RecipeId) => void;
  onAddOneMaterial: (matId: MaterialId) => void;
  onRemoveOneFromSlot: (matId: MaterialId) => void;
  onAddWhatINeed: () => void;
  onClearSlots: () => void;
  onCraft: () => void;
  onOpenLocationCard: (matId: MaterialId) => void;
  onOpenAlmanacModal: (matId: MaterialId) => void;
}

export function CraftingStationView({
  state,
  stationFeedback,
  lastCraftedRecipeId,
  isCrafting,
  getRecipeStatus,
  getStagedQty,
  isRecipeStagedComplete,
  onBackToBook,
  onSelectRecipe,
  onAddOneMaterial,
  onRemoveOneFromSlot,
  onAddWhatINeed,
  onClearSlots,
  onCraft,
  onOpenLocationCard,
  onOpenAlmanacModal,
}: CraftingStationViewProps) {
  const [dragOver, setDragOver] = useState(false);

  const selected = getRecipeById(state.selectedRecipeId);
  const selectedStatus = getRecipeStatus(selected);
  const stagedComplete = isRecipeStagedComplete(selected);
  const outputItem = RIVERBEND_DATA.craftedItems[selected.outputId];
  const mentor = RIVERBEND_DATA.people.find((p) => p.id === selected.mentorId);
  const justCrafted = lastCraftedRecipeId === selected.id;

  const hasAnyStaged = selected.ingredients.some(
    (ing) => getStagedQty(selected.id, ing.materialId) > 0
  );

  // Order materials so ingredients required for the active recipe appear first,
  // while remaining materials stay accessible to test safe wrong-ingredient return.
  const requiredSet = new Set(selected.ingredients.map((i) => i.materialId));
  const orderedMaterials: MaterialId[] = [
    ...selected.ingredients.map((i) => i.materialId),
    ...RIVERBEND_DATA.materialOrder.filter((id) => !requiredSet.has(id)),
  ];

  // Determine default helpful status message when no transient action message is active
  const activeFeedback: FeedbackMessage =
    stationFeedback ??
    (selectedStatus.isReady
      ? stagedComplete
        ? { text: 'You have everything.', tone: 'success' }
        : {
            text: 'Add the materials first, or choose "Add what I need."',
            tone: 'info',
          }
      : {
          text: `Need ${selectedStatus.missing[0].missingQty} ${selectedStatus.missing[0].name}.`,
          tone: 'warn',
        });

  return (
    <div className="space-y-4">
      {/* Station Top Bar */}
      <div className="book-page-sheet rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onBackToBook()}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-parchment-base border border-parchment-line text-sm font-semibold text-ink-primary hover:bg-parchment-recess transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to book
        </button>

        <div className="flex-1 min-w-[210px] text-center">
          <div className="font-book-display text-base sm:text-lg font-semibold text-forest-deep">
            {selected.stationName}
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary italic mt-0.5">
            {mentor?.name}: “{selected.mentorQuote}”
          </p>
        </div>

        <button
          type="button"
          onClick={() => onBackToBook('bag')}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-parchment-base border border-forest-line text-sm font-semibold text-forest-deep hover:bg-forest-soft transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Backpack className="w-4 h-4" aria-hidden="true" />
          View Bag
        </button>
      </div>

      {/* Three Connected Panels — stacks Recipes → Make → Materials on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT — RECIPES */}
        <section
          aria-labelledby="station-heading-recipes"
          className="lg:col-span-3 book-page-sheet rounded-xl overflow-hidden min-w-0"
        >
          <header className="px-4 py-2.5 bg-parchment-recess border-b border-parchment-line flex items-center gap-2.5">
            <span
              className="w-6 h-6 rounded-full bg-forest-mid text-white text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums"
              aria-hidden="true"
            >
              1
            </span>
            <h2
              id="station-heading-recipes"
              className="text-base font-semibold text-ink-primary"
            >
              Recipes
            </h2>
          </header>

          <div className="p-3.5 space-y-2.5">
            {RIVERBEND_DATA.recipes.map((recipe) => {
              const status = getRecipeStatus(recipe);
              const isSelected = recipe.id === selected.id;
              const item = RIVERBEND_DATA.craftedItems[recipe.outputId];

              return (
                <button
                  key={recipe.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectRecipe(recipe.id)}
                  className={`w-full text-left rounded-xl p-3 min-h-[72px] flex items-start gap-3 transition-colors cursor-pointer border-2 ${
                    isSelected
                      ? 'bg-parchment-recess/80 border-forest-mid'
                      : 'bg-parchment-page border-parchment-line hover:border-brass-mid hover:bg-parchment-base/60'
                  }`}
                >
                  <div className="w-12 h-12 rounded-lg bg-parchment-base border border-parchment-line flex items-center justify-center shrink-0 p-1">
                    <BotanicalIllustration
                      type={item.iconType}
                      className="w-9 h-9"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-book-display text-sm font-semibold text-ink-primary">
                      {recipe.name}
                    </div>
                    <p className="text-xs text-ink-secondary mt-0.5 leading-snug">
                      {recipe.purpose}
                    </p>
                    <div
                      className={`mt-1.5 inline-flex items-center gap-1 text-xs font-bold ${
                        status.isReady
                          ? 'text-status-ready-ink'
                          : 'text-status-need-ink'
                      }`}
                    >
                      {status.isReady ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{status.isReady ? 'Ready' : 'Need materials'}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* MIDDLE — MAKE */}
        <section
          aria-labelledby="station-heading-make"
          className="lg:col-span-5 book-page-sheet rounded-xl overflow-hidden min-w-0"
        >
          <header className="px-4 py-2.5 bg-parchment-recess border-b border-parchment-line flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="w-6 h-6 rounded-full bg-forest-mid text-white text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums"
                aria-hidden="true"
              >
                2
              </span>
              <h2
                id="station-heading-make"
                className="text-base font-semibold text-ink-primary"
              >
                Make
              </h2>
            </div>
            <span className="text-xs font-semibold text-ink-secondary tabular-nums">
              In bag: {state.crafted[selected.outputId] ?? 0}
            </span>
          </header>

          <div className="p-4">
            {/* Finished Item Showcase + Optional Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const droppedMat = e.dataTransfer.getData(
                  'text/plain'
                ) as MaterialId;
                if (droppedMat && RIVERBEND_DATA.materials[droppedMat]) {
                  onAddOneMaterial(droppedMat);
                }
              }}
              className={`rounded-xl p-4 text-center flex flex-col items-center transition-colors border-2 ${
                dragOver
                  ? 'bg-forest-soft border-dashed border-forest-mid'
                  : justCrafted
                  ? 'bg-status-ready-bg border-status-ready-line'
                  : 'bg-parchment-base border-parchment-line'
              }`}
            >
              <div className="w-24 h-24 rounded-2xl bg-parchment-page border-2 border-brass-mid flex items-center justify-center p-2">
                <BotanicalIllustration
                  type={outputItem.iconType}
                  className="w-20 h-20"
                />
              </div>

              <h3 className="text-xl font-semibold text-ink-primary mt-2.5">
                {selected.name}
              </h3>
              <p className="text-xs font-semibold text-ink-secondary mt-0.5">
                {selected.stationName} <span aria-hidden="true">·</span>{' '}
                {selected.purpose}
              </p>

              {justCrafted && (
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-bold text-status-ready-ink">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{selected.completionMessage} Added to your bag.</span>
                </div>
              )}
            </div>

            {/* Ingredient Preparation Slots */}
            <div className="mt-4 space-y-2" aria-label="Ingredient slots">
              {selected.ingredients.map((ing) => {
                const mat = RIVERBEND_DATA.materials[ing.materialId];
                const placed = getStagedQty(selected.id, ing.materialId);
                const have = state.inventory[ing.materialId] ?? 0;
                const filled = placed >= ing.qty;

                return (
                  <div
                    key={ing.materialId}
                    className={`rounded-lg px-3 py-2 flex items-center justify-between gap-2 border ${
                      filled
                        ? 'bg-status-ready-bg border-status-ready-line'
                        : 'bg-parchment-recess/70 border-parchment-line'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-md bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0">
                        <BotanicalIllustration
                          type={mat.iconType}
                          className="w-7 h-7"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-ink-primary truncate">
                          {mat.name}
                        </div>
                        <div className="text-xs text-ink-secondary tabular-nums">
                          {filled
                            ? 'Ready on table'
                            : have < ing.qty
                            ? `Need ${ing.qty - have} more in bag`
                            : 'Tap material to place'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-sm font-bold tabular-nums ${
                          filled ? 'text-status-ready-ink' : 'text-ink-primary'
                        }`}
                      >
                        {placed} / {ing.qty}
                      </span>

                      {placed > 0 && (
                        <button
                          type="button"
                          onClick={() => onRemoveOneFromSlot(mat.id)}
                          aria-label={`Remove 1 ${mat.name} from slot`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-parchment-page border border-parchment-line text-ink-primary hover:bg-parchment-recess cursor-pointer"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clear Status / Guidance Banner */}
            <div
              role="status"
              className={`mt-3.5 rounded-lg px-3.5 py-2.5 text-sm font-semibold border flex items-center gap-2 ${
                activeFeedback.tone === 'success'
                  ? 'bg-status-ready-bg border-status-ready-line text-status-ready-ink'
                  : activeFeedback.tone === 'warn'
                  ? 'bg-status-need-bg border-status-need-line text-status-need-ink'
                  : 'bg-parchment-base border-parchment-line text-ink-primary'
              }`}
            >
              {activeFeedback.tone === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : activeFeedback.tone === 'warn' ? (
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : null}
              <span>{activeFeedback.text}</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onAddWhatINeed}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-parchment-base border border-forest-line text-sm font-semibold text-forest-deep hover:bg-forest-soft transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Add what I need
                </button>
                <button
                  type="button"
                  onClick={onClearSlots}
                  disabled={!hasAnyStaged}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-parchment-base border border-parchment-line text-sm font-semibold text-ink-primary hover:bg-parchment-recess disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eraser className="w-4 h-4" aria-hidden="true" />
                  Clear
                </button>
              </div>

              <button
                type="button"
                onClick={onCraft}
                disabled={isCrafting || !selectedStatus.isReady}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg bg-forest-mid text-white text-base font-semibold border border-forest-deep hover:bg-forest-deep disabled:opacity-55 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                {selected.actionLabel}
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT — MATERIALS */}
        <section
          aria-labelledby="station-heading-materials"
          className="lg:col-span-4 book-page-sheet rounded-xl overflow-hidden min-w-0"
        >
          <header className="px-4 py-2.5 bg-parchment-recess border-b border-parchment-line flex items-center gap-2.5">
            <span
              className="w-6 h-6 rounded-full bg-forest-mid text-white text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums"
              aria-hidden="true"
            >
              3
            </span>
            <h2
              id="station-heading-materials"
              className="text-base font-semibold text-ink-primary"
            >
              Materials
            </h2>
          </header>

          <div className="p-3.5">
            <p className="text-xs text-ink-secondary mb-3">
              Click or tap a material to place 1 on the table (dragging also works).
            </p>

            <div className="space-y-2.5">
              {orderedMaterials.map((matId) => {
                const mat = RIVERBEND_DATA.materials[matId];
                const req = selected.ingredients.find(
                  (i) => i.materialId === matId
                );
                const have = state.inventory[matId] ?? 0;
                const isNeededForRecipe = Boolean(req);
                const isMissing = Boolean(req && have < req.qty);

                return (
                  <div
                    key={matId}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', mat.id);
                    }}
                    className={`rounded-xl p-2.5 border transition-colors ${
                      isNeededForRecipe
                        ? 'bg-parchment-page border-brass-mid'
                        : 'bg-parchment-base/80 border-parchment-line'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onAddOneMaterial(mat.id)}
                        className="flex-1 min-w-0 min-h-[48px] flex items-center gap-2.5 text-left rounded-lg px-1.5 py-1 hover:bg-parchment-recess/70 transition-colors cursor-pointer"
                        aria-label={`Add 1 ${mat.name} to ${selected.name}`}
                      >
                        <div className="w-11 h-11 rounded-lg bg-parchment-base border border-parchment-line flex items-center justify-center shrink-0 p-1">
                          <BotanicalIllustration
                            type={mat.iconType}
                            className="w-9 h-9"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-ink-primary truncate">
                            {mat.name}
                          </div>
                          <div className="text-xs text-ink-secondary tabular-nums">
                            {req ? (
                              <>
                                Have{' '}
                                <strong
                                  className={
                                    isMissing
                                      ? 'text-status-need-ink'
                                      : 'text-status-ready-ink'
                                  }
                                >
                                  {have}
                                </strong>{' '}
                                / Need {req.qty}
                              </>
                            ) : (
                              <>In bag: {have} · Not in this recipe</>
                            )}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenAlmanacModal(mat.id)}
                        aria-label={`Almanac info for ${mat.name}`}
                        title={`Almanac entry for ${mat.name}`}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg bg-parchment-base border border-parchment-line text-brass-dark hover:bg-parchment-recess transition-colors cursor-pointer shrink-0"
                      >
                        <Info className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {isMissing && (
                      <div className="mt-2 pt-2 border-t border-parchment-line/70 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-status-need-ink">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Missing {req!.qty - have}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenLocationCard(mat.id)}
                          className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1 rounded-lg bg-brass-mid text-white text-xs font-semibold border border-brass-dark hover:bg-brass-dark transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Search className="w-3.5 h-3.5" aria-hidden="true" />
                          Find it
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
