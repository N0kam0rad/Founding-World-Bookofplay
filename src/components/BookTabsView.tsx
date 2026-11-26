import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  MapPin,
  Search,
} from 'lucide-react';
import {
  BOOK_TABS,
  RIVERBEND_DATA,
  type BookTabId,
  type CraftedItemId,
  type MaterialId,
  type RecipeDef,
  type RecipeId,
} from '../data/gameData';
import {
  getRecipeById,
  type PersistedGameState,
  type RecipeStatus,
} from '../hooks/useRiverbendGame';
import { BotanicalIllustration } from './BotanicalIcons';
import {
  MapComponentLeftPage,
  MapComponentRightPage,
  type MapFilterMode,
  type MapSelection,
} from './MapComponent';
import { RiverbendVillageMap } from './RiverbendVillageMap';

export interface PageTurnState {
  key: number;
  direction: 'forward' | 'backward' | 'open';
  phase: 'lift' | 'turning' | 'settling';
  distance: number;
  intensity: number;
  spineDepth: number;
  spineShift: number;
  stackSurge: number;
}

interface BookTabsViewProps {
  state: PersistedGameState;
  pageTurn: PageTurnState | null;
  almanacHighlightId: MaterialId | null;
  completedQuestsCount: number;
  missingQuestMaterials: Set<MaterialId>;
  placesFeedback: string | null;
  getRecipeStatus: (recipe: RecipeDef) => RecipeStatus;
  onSelectRecipe: (recipeId: RecipeId) => void;
  onGoToStation: (recipeId?: RecipeId) => void;
  onJumpTab: (tabId: BookTabId) => void;
  onOpenLocationCard: (matId: MaterialId) => void;
  onOpenAlmanacModal: (matId: MaterialId) => void;
  onCollectFromPlace: (matId: MaterialId) => void;
}

function StatusIndicator({
  ready,
  readyLabel,
  needLabel,
}: {
  ready: boolean;
  readyLabel: string;
  needLabel: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap ${
        ready ? 'text-status-ready-ink' : 'text-status-need-ink'
      }`}
    >
      {ready ? (
        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
      ) : (
        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      )}
      <span>{ready ? readyLabel : needLabel}</span>
    </span>
  );
}

/**
 * Unified open two-page book layout with physical center spine crease,
 * inward page curve shading, sewn binding stitches, and safe inner gutter margins.
 */
function OpenBookSpread({
  activeTab,
  pageTurn,
  leftAriaLabel,
  rightAriaLabel,
  leftPage,
  rightPage,
  onJumpTab,
}: {
  activeTab: BookTabId;
  pageTurn: PageTurnState | null;
  leftAriaLabel: string;
  rightAriaLabel: string;
  leftPage: React.ReactNode;
  rightPage: React.ReactNode;
  onJumpTab: (tabId: BookTabId) => void;
}) {
  const tabIndex = Math.max(
    0,
    BOOK_TABS.findIndex((t) => t.id === activeTab)
  );
  const maxIndex = Math.max(1, BOOK_TABS.length - 1);
  const progress = tabIndex / maxIndex;

  // Base physical page-stack thickness shifts naturally from right stack to left stack
  const baseLeftStack = 0.52 + progress * 0.96;
  const baseRightStack = 1.48 - progress * 0.96;

  const isLiftPhase = pageTurn?.phase === 'lift';
  const isTurningPhase = pageTurn?.phase === 'turning';
  const intensity = pageTurn?.intensity ?? 1;
  const spineDepth = pageTurn?.spineDepth ?? 1;
  const spineShift = pageTurn?.spineShift ?? 0;
  const stackSurge = pageTurn?.stackSurge ?? 0;

  // Directional momentum thickens the receiving stack and lightens the departing stack
  const leftDelta =
    isTurningPhase || isLiftPhase
      ? pageTurn?.direction === 'forward'
        ? stackSurge
        : pageTurn?.direction === 'backward'
        ? -stackSurge * 0.65
        : stackSurge * 0.85
      : 0;

  const rightDelta =
    isTurningPhase || isLiftPhase
      ? pageTurn?.direction === 'backward'
        ? stackSurge
        : pageTurn?.direction === 'forward'
        ? -stackSurge * 0.65
        : stackSurge * 0.85
      : 0;

  const leftStackDepth = Number(
    Math.max(0.32, baseLeftStack + leftDelta).toFixed(2)
  );
  const rightStackDepth = Number(
    Math.max(0.32, baseRightStack + rightDelta).toFixed(2)
  );

  const prevTab = tabIndex > 0 ? BOOK_TABS[tabIndex - 1] : null;
  const nextTab =
    tabIndex >= 0 && tabIndex < BOOK_TABS.length - 1
      ? BOOK_TABS[tabIndex + 1]
      : null;
  const leftPageNum = tabIndex * 2 + 1;
  const rightPageNum = tabIndex * 2 + 2;

  const directionClass = pageTurn
    ? pageTurn.direction === 'forward'
      ? 'is-turning-forward'
      : pageTurn.direction === 'backward'
      ? 'is-turning-backward'
      : 'is-opening-book'
    : '';

  const phaseClass = pageTurn
    ? pageTurn.phase === 'lift'
      ? 'is-turn-lift'
      : pageTurn.phase === 'turning'
      ? 'is-turn-active'
      : 'is-turn-settling'
    : '';

  return (
    <div className="book-flip-stage px-1.5 sm:px-3.5 pb-2.5">
      <div
        className={`open-book-spread ${directionClass} ${phaseClass}`}
        style={
          {
            '--stack-left': leftStackDepth,
            '--stack-right': rightStackDepth,
            '--stack-surge': stackSurge,
            '--turn-intensity': intensity,
            '--spine-depth': spineDepth,
            '--spine-shift': spineShift,
          } as React.CSSProperties
        }
      >
        {/* Physical 3D stacked parchment page-edge blocks whose thickness animates by direction */}
        <div className="book-stack-edge book-stack-edge-left" aria-hidden="true" />
        <div className="book-stack-edge book-stack-edge-right" aria-hidden="true" />

        <div className="relative overflow-hidden rounded-[9px]">
          {/* Central spine crease with CSS transform deepening/stretching transitions */}
          <div
            className={`book-spine-crease ${directionClass} ${phaseClass}`}
            aria-hidden="true"
          />
          <div
            className={`book-spine-stitches ${pageTurn ? 'is-animating' : ''} ${phaseClass}`}
            aria-hidden="true"
          />
          <div className="book-spine-notch-top" aria-hidden="true" />
          <div className="book-spine-notch-bottom" aria-hidden="true" />
          <div className="page-corner-curl-left" aria-hidden="true" />
          <div className="page-corner-curl-right" aria-hidden="true" />

          {/* 3D Turning Page Leaf Overlay (for forward/backward tab flips) */}
          {pageTurn && pageTurn.direction !== 'open' && (
            <div
              key={pageTurn.key}
              aria-hidden="true"
              className={`page-turn-leaf ${
                pageTurn.direction === 'forward'
                  ? 'page-turn-leaf-forward'
                  : 'page-turn-leaf-backward'
              }`}
            />
          )}

          <div
            key={activeTab}
            className="grid grid-cols-1 lg:grid-cols-2 page-content-enter"
          >
            <section
              aria-label={leftAriaLabel}
              className="book-wing-left p-4 sm:p-6 lg:pr-12 border-b lg:border-b-0 border-parchment-line/80 flex flex-col justify-between min-w-0"
            >
              <div className="flex-1 flex flex-col">{leftPage}</div>

              <div className="mt-5 pt-3 border-t border-parchment-line/70 flex items-center justify-between gap-2 text-xs text-ink-secondary">
                {prevTab ? (
                  <button
                    type="button"
                    onClick={() => onJumpTab(prevTab.id)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1 rounded-lg text-xs font-semibold text-ink-primary hover:bg-parchment-recess/80 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Turn back · {prevTab.label}</span>
                  </button>
                ) : (
                  <span className="italic">First spread</span>
                )}
                <span className="font-book-display font-semibold tabular-nums">
                  p. {leftPageNum}
                </span>
              </div>
            </section>

            <section
              aria-label={rightAriaLabel}
              className="book-wing-right p-4 sm:p-6 lg:pl-12 flex flex-col justify-between min-w-0"
            >
              <div className="flex-1 flex flex-col">{rightPage}</div>

              <div className="mt-5 pt-3 border-t border-parchment-line/70 flex items-center justify-between gap-2 text-xs text-ink-secondary">
                <span className="font-book-display font-semibold tabular-nums">
                  p. {rightPageNum}
                </span>
                {nextTab ? (
                  <button
                    type="button"
                    onClick={() => onJumpTab(nextTab.id)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1 rounded-lg text-xs font-semibold text-ink-primary hover:bg-parchment-recess/80 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Turn page · {nextTab.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="italic">Last spread</span>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookTabsView({
  state,
  pageTurn,
  almanacHighlightId,
  completedQuestsCount,
  missingQuestMaterials,
  placesFeedback,
  getRecipeStatus,
  onSelectRecipe,
  onGoToStation,
  onJumpTab,
  onOpenLocationCard,
  onOpenAlmanacModal,
  onCollectFromPlace,
}: BookTabsViewProps) {
  const [mapSelection, setMapSelection] = useState<MapSelection>({
    kind: 'place',
    id: 'juns_herb_shelf',
  });
  const [mapFilterMode, setMapFilterMode] = useState<MapFilterMode>('all');

  if (state.activeTab === 'recipes') {
    const selected = getRecipeById(state.selectedRecipeId);
    const selectedStatus = getRecipeStatus(selected);
    const mentor = RIVERBEND_DATA.people.find((p) => p.id === selected.mentorId);
    const outputItem = RIVERBEND_DATA.craftedItems[selected.outputId];

    return (
      <OpenBookSpread
        activeTab={state.activeTab}
        pageTurn={pageTurn}
        onJumpTab={onJumpTab}
        leftAriaLabel="Recipe index"
        rightAriaLabel="Selected recipe details"
        leftPage={
          <>
            <div>
              <div className="pb-3 mb-4 border-b border-parchment-line">
                <h2 className="text-xl font-semibold text-ink-primary">
                  Recipes
                </h2>
                <p className="text-sm text-ink-secondary mt-0.5">
                  Inspect any recipe in your book, then head to its station to craft.
                </p>
              </div>

              <div className="space-y-3">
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
                      className={`w-full text-left rounded-xl p-3.5 min-h-[76px] flex items-center gap-3.5 transition-colors cursor-pointer border-2 ${
                        isSelected
                          ? 'bg-parchment-recess/85 border-forest-mid shadow-xs'
                          : 'bg-parchment-base/55 border-parchment-line hover:border-brass-mid hover:bg-parchment-base'
                      }`}
                    >
                      <div className="w-14 h-14 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
                        <BotanicalIllustration
                          type={item.iconType}
                          className="w-11 h-11"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-book-display text-base font-semibold text-ink-primary">
                            {recipe.name}
                          </span>
                          <StatusIndicator
                            ready={status.isReady}
                            readyLabel="Ready"
                            needLabel="Need materials"
                          />
                        </div>
                        <p className="text-sm text-ink-secondary mt-0.5">
                          {recipe.purpose}
                        </p>
                        <p className="text-xs text-ink-secondary/90 mt-1">
                          {recipe.stationName}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-parchment-line/80 flex items-center justify-between text-xs text-ink-secondary">
              <span>
                Tip: Preparing ingredients never spends materials until you confirm the craft.
              </span>
            </div>
          </>
        }
        rightPage={
          <>
            <div>
              <div className="flex flex-wrap items-start gap-4 pb-4 border-b border-parchment-line">
                <div className="w-24 h-24 rounded-2xl bg-parchment-base border-2 border-brass-mid flex items-center justify-center shrink-0 p-2">
                  <BotanicalIllustration
                    type={outputItem.iconType}
                    className="w-20 h-20"
                  />
                </div>

                <div className="flex-1 min-w-[200px]">
                  <p className="text-xs font-semibold text-forest-deep">
                    {selected.stationName}
                  </p>
                  <h2 className="text-2xl font-semibold text-ink-primary mt-0.5">
                    {selected.name}
                  </h2>
                  <p className="text-sm text-ink-secondary mt-1">
                    {selected.purpose}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-ink-secondary">
                    <StatusIndicator
                      ready={selectedStatus.isReady}
                      readyLabel="Ready to make"
                      needLabel="Need materials"
                    />
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-ink-primary tabular-nums">
                      In bag: {state.crafted[selected.outputId] ?? 0}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-parchment-base border border-parchment-line px-3.5 py-2.5 flex items-center gap-3">
                {mentor && (
                  <div className="w-10 h-10 shrink-0">
                    <BotanicalIllustration
                      type={mentor.iconType}
                      className="w-10 h-10"
                    />
                  </div>
                )}
                <p className="text-sm text-ink-primary">
                  <strong className="font-semibold">
                    {mentor?.name ?? 'Guide'}:
                  </strong>{' '}
                  <span className="italic">“{selected.mentorQuote}”</span>
                </p>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold text-ink-primary mb-2.5">
                  Materials Needed
                </h3>
                <div className="space-y-2">
                  {selected.ingredients.map((ing) => {
                    const mat = RIVERBEND_DATA.materials[ing.materialId];
                    const have = state.inventory[ing.materialId] ?? 0;
                    const enough = have >= ing.qty;
                    const shortBy = Math.max(0, ing.qty - have);

                    return (
                      <div
                        key={ing.materialId}
                        className="flex flex-wrap items-center justify-between gap-2.5 rounded-lg bg-parchment-base border border-parchment-line px-3 py-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-md bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0">
                            <BotanicalIllustration
                              type={mat.iconType}
                              className="w-7 h-7"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-ink-primary">
                              {mat.name}
                            </div>
                            <div className="text-xs text-ink-secondary tabular-nums">
                              Have {have} / Need {ing.qty}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <StatusIndicator
                            ready={enough}
                            readyLabel="Enough"
                            needLabel={`Need ${shortBy}`}
                          />
                          {!enough && (
                            <button
                              type="button"
                              onClick={() => onOpenLocationCard(mat.id)}
                              className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-lg bg-brass-mid text-white text-xs font-semibold border border-brass-dark hover:bg-brass-dark transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Search className="w-3.5 h-3.5" aria-hidden="true" />
                              Find it
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-parchment-line flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onGoToStation(selected.id)}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-forest-mid text-white text-sm font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Go to station</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onJumpTab('bag')}
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-parchment-base border border-parchment-line text-sm font-semibold text-ink-primary hover:bg-parchment-recess transition-colors cursor-pointer whitespace-nowrap"
              >
                Check Bag
              </button>
            </div>
          </>
        }
      />
    );
  }

  if (state.activeTab === 'quests') {
    const renderQuestCard = (quest: (typeof RIVERBEND_DATA.quests)[number]) => {
      const made = state.quests[quest.id] ?? 0;
      const done = made >= quest.targetQty;
      const recipe = getRecipeById(quest.recipeId);
      const status = getRecipeStatus(recipe);
      const item = RIVERBEND_DATA.craftedItems[recipe.outputId];
      const pct = Math.min(100, Math.round((made / quest.targetQty) * 100));

      return (
        <article
          key={quest.id}
          className="rounded-xl bg-parchment-base border border-parchment-line p-4 flex flex-col justify-between gap-3.5 flex-1"
        >
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
                  <BotanicalIllustration
                    type={item.iconType}
                    className="w-11 h-11"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-ink-primary">
                    {quest.title}
                  </h3>
                  <p className="text-xs text-ink-secondary">
                    Asked by {quest.giverName}
                  </p>
                </div>
              </div>

              <StatusIndicator
                ready={done}
                readyLabel="Completed"
                needLabel="In progress"
              />
            </div>

            <p className="text-sm text-ink-secondary mt-3 leading-relaxed">
              {quest.description}
            </p>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-ink-secondary tabular-nums mb-1.5">
                <span>
                  Progress:{' '}
                  <strong className="text-ink-primary">
                    {Math.min(made, quest.targetQty)} / {quest.targetQty}
                  </strong>
                </span>
                <span>
                  Total made:{' '}
                  <strong className="text-ink-primary">{made}</strong>
                </span>
              </div>
              <div
                className="h-2.5 w-full rounded-full bg-parchment-recess border border-parchment-line overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-forest-mid transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-parchment-line/80 flex flex-wrap items-center justify-between gap-2">
            <StatusIndicator
              ready={status.isReady}
              readyLabel="Materials ready"
              needLabel={`Missing ${status.missing
                .map((m) => m.name)
                .join(', ')}`}
            />

            <button
              type="button"
              onClick={() => onGoToStation(recipe.id)}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-1.5 rounded-lg bg-forest-mid text-white text-xs font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Go to station</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>
      );
    };

    return (
      <OpenBookSpread
        activeTab={state.activeTab}
        pageTurn={pageTurn}
        onJumpTab={onJumpTab}
        leftAriaLabel="Quests page one"
        rightAriaLabel="Quests page two"
        leftPage={
          <div className="flex flex-col h-full">
            <div className="pb-3 mb-4 border-b border-parchment-line">
              <h2 className="text-xl font-semibold text-ink-primary">Quests</h2>
              <p className="text-sm text-ink-secondary mt-0.5">
                Track your brewing and upholstery tasks around Riverbend.
              </p>
            </div>
            {renderQuestCard(RIVERBEND_DATA.quests[0])}
          </div>
        }
        rightPage={
          <div className="flex flex-col h-full">
            <div className="pb-3 mb-4 border-b border-parchment-line flex items-baseline justify-between gap-2">
              <div>
                <h3 className="text-xl font-semibold text-ink-primary">
                  Task Progress
                </h3>
                <p className="text-sm text-ink-secondary mt-0.5">
                  Craft each item at its station to complete the task.
                </p>
              </div>
              <span className="text-sm font-bold text-ink-primary tabular-nums whitespace-nowrap">
                {completedQuestsCount} / {RIVERBEND_DATA.quests.length} done
              </span>
            </div>
            {renderQuestCard(RIVERBEND_DATA.quests[1])}
          </div>
        }
      />
    );
  }

  if (state.activeTab === 'places') {
    const highlightedPlaceIds = new Set<string>(
      mapSelection.kind === 'place'
        ? [mapSelection.id]
        : RIVERBEND_DATA.people.find((p) => p.id === mapSelection.id)
            ?.currentMapPosition.nearbyPlaceIds ?? []
    );

    const renderPlaceRow = (place: (typeof RIVERBEND_DATA.places)[number]) => {
      const isHighlighted = highlightedPlaceIds.has(place.id);
      return (
        <article
          key={place.id}
          className={`rounded-xl p-3 border transition-colors ${
            isHighlighted
              ? 'bg-parchment-recess/85 border-2 border-forest-mid'
              : 'bg-parchment-base border-parchment-line'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setMapSelection({ kind: 'place', id: place.id })}
              className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer rounded-md hover:opacity-90"
            >
              <div className="w-10 h-10 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
                <BotanicalIllustration
                  type={place.iconType}
                  className="w-8 h-8"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-ink-secondary flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-brass-dark shrink-0" aria-hidden="true" />
                  <span>{place.region}</span>
                </p>
                <h3 className="text-sm font-semibold text-ink-primary truncate">
                  {place.name}
                </h3>
              </div>
            </button>

            {place.materialIds.map((matId) => {
              const mat = RIVERBEND_DATA.materials[matId];
              const have = state.inventory[matId] ?? 0;
              const isNeeded = missingQuestMaterials.has(matId);
              return (
                <div
                  key={matId}
                  className="flex items-center gap-2 shrink-0"
                >
                  <div className="text-right">
                    <div className="text-xs font-semibold text-ink-primary">
                      {mat.name}
                    </div>
                    <div className="text-[11px] text-ink-secondary tabular-nums">
                      Bag: {have}
                      {isNeeded && (
                        <span className="font-bold text-status-need-ink">
                          {' '}· Needed
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMapSelection({ kind: 'place', id: place.id });
                      onCollectFromPlace(mat.id);
                    }}
                    className="inline-flex items-center justify-center min-h-[38px] px-3 py-1 rounded-lg bg-forest-mid text-white text-xs font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Collect 1
                  </button>
                </div>
              );
            })}
          </div>
        </article>
      );
    };

    return (
      <OpenBookSpread
        activeTab={state.activeTab}
        pageTurn={pageTurn}
        onJumpTab={onJumpTab}
        leftAriaLabel="Riverbend village map and NPC locator"
        rightAriaLabel="Riverbend gathering places directory"
        leftPage={
          <div>
            <div className="pb-3 mb-3.5 border-b border-parchment-line">
              <h2 className="text-xl font-semibold text-ink-primary">
                Map of Riverbend
              </h2>
              <p className="text-sm text-ink-secondary mt-0.5">
                Tap a place pin to gather materials, or tap Jun or Elsi to locate their station.
              </p>
            </div>

            <RiverbendVillageMap
              inventory={state.inventory}
              missingQuestMaterials={missingQuestMaterials}
              selection={mapSelection}
              onSelect={setMapSelection}
              onCollect={onCollectFromPlace}
              onGoToStation={(rId) => onGoToStation(rId)}
            />
          </div>
        }
        rightPage={
          <div>
            <div className="pb-3 mb-3.5 border-b border-parchment-line flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-xl font-semibold text-ink-primary">
                  Gathering Places
                </h3>
                <p className="text-sm text-ink-secondary mt-0.5">
                  Select any spot to highlight it on the village map.
                </p>
              </div>
              <StatusIndicator
                ready={missingQuestMaterials.size === 0}
                readyLabel="All task materials stocked"
                needLabel={`${missingQuestMaterials.size} missing material`}
              />
            </div>

            {placesFeedback && (
              <div
                role="status"
                className="mb-3 flex items-center gap-2 rounded-lg bg-status-ready-bg border border-status-ready-line px-3.5 py-2 text-sm font-semibold text-status-ready-ink"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{placesFeedback}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {RIVERBEND_DATA.places.map(renderPlaceRow)}
            </div>
          </div>
        }
      />
    );
  }

  if (state.activeTab === 'map') {
    return (
      <OpenBookSpread
        activeTab={state.activeTab}
        pageTurn={pageTurn}
        onJumpTab={onJumpTab}
        leftAriaLabel="City of Riverbend interactive map"
        rightAriaLabel="Selected location and NPC position details"
        leftPage={
          <MapComponentLeftPage
            missingQuestMaterials={missingQuestMaterials}
            selection={mapSelection}
            filterMode={mapFilterMode}
            onFilterChange={setMapFilterMode}
            onSelect={setMapSelection}
          />
        }
        rightPage={
          <MapComponentRightPage
            inventory={state.inventory}
            missingQuestMaterials={missingQuestMaterials}
            selection={mapSelection}
            feedbackMessage={placesFeedback}
            onSelect={setMapSelection}
            onCollect={onCollectFromPlace}
            onGoToStation={(rId) => onGoToStation(rId)}
          />
        }
      />
    );
  }

  if (state.activeTab === 'bag') {
    const craftedIds: CraftedItemId[] = ['soft_cushion', 'confidence_potion'];

    return (
      <OpenBookSpread
        activeTab={state.activeTab}
        pageTurn={pageTurn}
        onJumpTab={onJumpTab}
        leftAriaLabel="Crafted items in bag"
        rightAriaLabel="Materials in bag"
        leftPage={
          <div>
            <div className="pb-3 mb-4 border-b border-parchment-line">
              <h2 className="text-xl font-semibold text-ink-primary">
                Crafted Items
              </h2>
              <p className="text-sm text-ink-secondary mt-0.5">
                Finished potions and home goods you have made.
              </p>
            </div>

            <div className="space-y-3">
              {craftedIds.map((id) => {
                const item = RIVERBEND_DATA.craftedItems[id];
                const count = state.crafted[id] ?? 0;

                return (
                  <div
                    key={id}
                    className="rounded-xl bg-parchment-base border border-parchment-line p-3.5 flex items-center gap-3.5"
                  >
                    <div className="w-14 h-14 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
                      <BotanicalIllustration
                        type={item.iconType}
                        className="w-11 h-11"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-base font-semibold text-ink-primary">
                          {item.name}
                        </h3>
                        <span className="text-sm font-bold tabular-nums text-ink-primary">
                          × {count}
                        </span>
                      </div>
                      <p className="text-sm text-ink-secondary mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        }
        rightPage={
          <div>
            <div className="pb-3 mb-4 border-b border-parchment-line">
              <h2 className="text-xl font-semibold text-ink-primary">
                Materials in Bag
              </h2>
              <p className="text-sm text-ink-secondary mt-0.5">
                Raw herbs, honey, fibers, and cloth ready for crafting.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RIVERBEND_DATA.materialOrder.map((matId) => {
                const mat = RIVERBEND_DATA.materials[matId];
                const count = state.inventory[matId] ?? 0;

                return (
                  <div
                    key={matId}
                    className="rounded-xl bg-parchment-base border border-parchment-line p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
                        <BotanicalIllustration
                          type={mat.iconType}
                          className="w-8 h-8"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-1">
                          <h3 className="text-sm font-bold text-ink-primary truncate">
                            {mat.name}
                          </h3>
                          <span className="text-sm font-bold tabular-nums text-ink-primary shrink-0">
                            × {count}
                          </span>
                        </div>
                        <p className="text-xs text-ink-secondary mt-0.5 truncate">
                          {mat.locationName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenAlmanacModal(mat.id)}
                        className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1 rounded-lg bg-parchment-page border border-parchment-line text-xs font-semibold text-ink-primary hover:bg-parchment-recess transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Info className="w-3.5 h-3.5" aria-hidden="true" />
                        Info
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenLocationCard(mat.id)}
                        className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1 rounded-lg bg-brass-mid text-white text-xs font-semibold border border-brass-dark hover:bg-brass-dark transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Search className="w-3.5 h-3.5" aria-hidden="true" />
                        Find it
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        }
      />
    );
  }

  if (state.activeTab === 'almanac') {
    const leftMats = RIVERBEND_DATA.materialOrder.slice(0, 3);
    const rightMats = RIVERBEND_DATA.materialOrder.slice(3);

    const renderAlmanacCard = (matId: MaterialId) => {
      const mat = RIVERBEND_DATA.materials[matId];
      const isHighlighted = almanacHighlightId === matId;
      const usedInNames = mat.usedIn
        .map((rId) => getRecipeById(rId).name)
        .join(', ');

      return (
        <article
          key={matId}
          className={`rounded-xl p-3.5 flex flex-col justify-between gap-2.5 border ${
            isHighlighted
              ? 'bg-parchment-recess/90 border-2 border-forest-mid'
              : 'bg-parchment-base border-parchment-line'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-parchment-line/80">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
                  <BotanicalIllustration
                    type={mat.iconType}
                    className="w-9 h-9"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-ink-primary">
                    {mat.name}
                  </h3>
                  <p className="text-xs text-ink-secondary tabular-nums">
                    In bag:{' '}
                    <strong className="text-ink-primary">
                      {state.inventory[matId] ?? 0}
                    </strong>{' '}
                    · {mat.locationName}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenLocationCard(mat.id)}
                className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1 rounded-lg bg-brass-mid text-white text-xs font-semibold border border-brass-dark hover:bg-brass-dark transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                Find it
              </button>
            </div>

            <p className="text-sm text-ink-primary mt-2.5">{mat.shortNote}</p>
            <p className="text-xs text-ink-secondary mt-1.5 leading-relaxed">
              <strong className="text-ink-primary">Use:</strong> {mat.almanacUse}{' '}
              <span aria-hidden="true">·</span>{' '}
              <strong className="text-ink-primary">Recipe:</strong> {usedInNames}
            </p>
          </div>
        </article>
      );
    };

    return (
      <OpenBookSpread
        activeTab={state.activeTab}
        pageTurn={pageTurn}
        onJumpTab={onJumpTab}
        leftAriaLabel="Almanac botanicals"
        rightAriaLabel="Almanac bases and fibers"
        leftPage={
          <div>
            <div className="pb-3 mb-4 border-b border-parchment-line">
              <h2 className="text-xl font-semibold text-ink-primary">Almanac</h2>
              <p className="text-sm text-ink-secondary mt-0.5">
                Blossoms, honey, and delicate brewing ingredients.
              </p>
            </div>
            <div className="space-y-3">{leftMats.map(renderAlmanacCard)}</div>
          </div>
        }
        rightPage={
          <div>
            <div className="pb-3 mb-4 border-b border-parchment-line">
              <h3 className="text-xl font-semibold text-ink-primary">
                Workshop &amp; Meadow Goods
              </h3>
              <p className="text-sm text-ink-secondary mt-0.5">
                Spring water bases, meadow fibers, and woven cloth.
              </p>
            </div>
            <div className="space-y-3">{rightMats.map(renderAlmanacCard)}</div>
          </div>
        }
      />
    );
  }

  // People Tab — Jun on left page, Elsi Threadwick on right page
  const renderPersonPage = (
    person: (typeof RIVERBEND_DATA.people)[number],
    headingTitle: string,
    headingSubtitle: string
  ) => {
    const recipe = RIVERBEND_DATA.recipes.find(
      (r) => r.mentorId === person.id
    );

    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div>
          <div className="pb-3 mb-4 border-b border-parchment-line">
            <h2 className="text-xl font-semibold text-ink-primary">
              {headingTitle}
            </h2>
            <p className="text-sm text-ink-secondary mt-0.5">
              {headingSubtitle}
            </p>
          </div>

          <article className="rounded-xl bg-parchment-base border border-parchment-line p-4 sm:p-5">
            <div className="flex items-center gap-4">
              <div className="w-18 h-18 shrink-0">
                <BotanicalIllustration
                  type={person.iconType}
                  className="w-18 h-18"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-forest-deep">
                  {person.role}
                </p>
                <h3 className="text-xl font-semibold text-ink-primary">
                  {person.name}
                </h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  {person.stationName}
                </p>
              </div>
            </div>

            <p className="text-sm text-ink-primary mt-3.5 leading-relaxed">
              {person.bio}
            </p>

            <p className="text-sm text-ink-secondary mt-2.5">
              <strong className="text-ink-primary">Specialty:</strong>{' '}
              {person.specialty}
            </p>

            <blockquote className="mt-3.5 rounded-lg bg-parchment-page border border-parchment-line px-3.5 py-2.5 text-sm italic text-ink-primary">
              “{person.greeting}”
            </blockquote>
          </article>
        </div>

        {recipe && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onGoToStation(recipe.id)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-forest-mid text-white text-sm font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Visit {person.stationName}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <OpenBookSpread
      activeTab={state.activeTab}
      pageTurn={pageTurn}
      onJumpTab={onJumpTab}
      leftAriaLabel="Jun profile"
      rightAriaLabel="Elsi Threadwick profile"
      leftPage={renderPersonPage(
        RIVERBEND_DATA.people[0],
        'People of Riverbend',
        'Meet the herbalist at Riverbend Apothecary.'
      )}
      rightPage={renderPersonPage(
        RIVERBEND_DATA.people[1],
        'Threadwick Upholstery',
        'Meet the druid who crafts fibers, plant dyes, and cushions.'
      )}
    />
  );
}
