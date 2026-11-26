import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { AdminDrawer } from './components/AdminDrawer';
import { BookTabsView, type PageTurnState } from './components/BookTabsView';
import { CraftingStationView } from './components/CraftingStationView';
import {
  AlmanacModal,
  LocationModal,
  ResetConfirmModal,
} from './components/GameModals';
import { BOOK_TABS, RIVERBEND_DATA, type BookTabId } from './data/gameData';
import { useRiverbendGame } from './hooks/useRiverbendGame';

export default function App() {
  const game = useRiverbendGame();
  const [pageTurn, setPageTurn] = useState<PageTurnState | null>(null);
  const rafRef = useRef<number | null>(null);
  const activeTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const clearBookTimers = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (activeTimerRef.current !== null) {
      window.clearTimeout(activeTimerRef.current);
      activeTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  const triggerBookTransition = useCallback(
    (direction: PageTurnState['direction'], distance = 1) => {
      clearBookTimers();
      const clampedDistance = Math.max(
        1,
        Math.min(distance, BOOK_TABS.length - 1)
      );
      const intensity = Number(
        (1 + (clampedDistance - 1) * 0.16).toFixed(2)
      );
      const key = Date.now();
      const spineShift =
        direction === 'forward' ? -1 : direction === 'backward' ? 1 : 0;
      const peakSpineDepth = Number(
        (direction === 'open'
          ? 1.54
          : Math.min(1.64, 1.26 + (clampedDistance - 1) * 0.08)
        ).toFixed(2)
      );
      const peakStackSurge = Number(
        (direction === 'open'
          ? 0.3
          : Math.min(0.42, 0.24 + (clampedDistance - 1) * 0.045)
        ).toFixed(2)
      );

      // Phase 1 (lift): crisp pre-turn reset so even rapid consecutive clicks re-flex cleanly
      setPageTurn({
        key,
        direction,
        phase: 'lift',
        distance: clampedDistance,
        intensity,
        spineDepth: 1.08,
        spineShift: spineShift * 0.35,
        stackSurge: Number((peakStackSurge * 0.45).toFixed(2)),
      });

      const turningDuration = direction === 'open' ? 240 : 270;
      const settleDuration = direction === 'open' ? 320 : 350;

      // Phase 2 (turning): next frame engages full spine crease deepening & parchment stack swell
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        setPageTurn((prev) =>
          prev && prev.key === key
            ? {
                ...prev,
                phase: 'turning',
                spineDepth: peakSpineDepth,
                spineShift,
                stackSurge: peakStackSurge,
              }
            : prev
        );

        // Phase 3 (settling): release CSS transitions smoothly back to open-book resting depth
        activeTimerRef.current = window.setTimeout(() => {
          setPageTurn((prev) =>
            prev && prev.key === key
              ? {
                  ...prev,
                  phase: 'settling',
                  spineDepth: 1,
                  spineShift: 0,
                  stackSurge: 0,
                }
              : prev
          );
          activeTimerRef.current = null;
        }, turningDuration);

        settleTimerRef.current = window.setTimeout(() => {
          setPageTurn((prev) => (prev && prev.key === key ? null : prev));
          settleTimerRef.current = null;
        }, turningDuration + settleDuration);
      });
    },
    [clearBookTimers]
  );

  // Subtle tactile book-opening settle when the field book first opens
  useEffect(() => {
    triggerBookTransition('open', 2);
    return clearBookTimers;
  }, [triggerBookTransition, clearBookTimers]);

  const handleTurnToTab = useCallback(
    (nextTab: BookTabId) => {
      const currentIdx = BOOK_TABS.findIndex(
        (t) => t.id === game.state.activeTab
      );
      const nextIdx = BOOK_TABS.findIndex((t) => t.id === nextTab);

      if (game.state.viewMode !== 'book') {
        triggerBookTransition('open', 2);
      } else if (nextTab !== game.state.activeTab) {
        const distance = Math.abs(nextIdx - currentIdx);
        triggerBookTransition(
          nextIdx >= currentIdx ? 'forward' : 'backward',
          distance
        );
      }
      game.setBookTab(nextTab);
    },
    [game, triggerBookTransition]
  );

  const handleBackToBook = useCallback(
    (targetTab?: BookTabId) => {
      triggerBookTransition('open', 2);
      game.backToBook(targetTab);
    },
    [game, triggerBookTransition]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-book-workspace"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-parchment-page focus:text-ink-primary focus:border-2 focus:border-brass-mid focus:font-semibold"
      >
        Skip to field book
      </a>

      {/* Clean Single-Row Top Utility Bar */}
      <header className="max-w-[1200px] w-full mx-auto px-3 sm:px-5 pt-4 pb-3 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-book-display text-lg sm:text-xl font-semibold text-[#F7EBD5] tracking-tight whitespace-nowrap shrink-0">
          {RIVERBEND_DATA.gameTitle}
        </h1>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            aria-expanded={game.adminOpen}
            aria-controls="prototype-admin-drawer"
            onClick={() => game.setAdminOpen((prev) => !prev)}
            className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              game.adminOpen
                ? 'bg-brass-mid text-white border-brass-light'
                : 'bg-[#F4E6CC]/10 text-[#F7EBD5] border-brass-light/70 hover:bg-[#F4E6CC]/20'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            Admin Panel
          </button>

          <button
            type="button"
            onClick={() => game.setResetModalOpen(true)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-semibold border border-[#D88B7B]/80 bg-[#95372A]/25 text-[#FFE2DB] hover:bg-[#95372A]/45 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset demo
          </button>
        </div>
      </header>

      {/* Unavailable Storage Warning Banner */}
      {!game.storageAvailable && (
        <div
          role="status"
          aria-live="polite"
          className="max-w-[1200px] w-full mx-auto px-3 sm:px-5 mb-3"
        >
          <div className="rounded-xl bg-[#FFF2D6] border-2 border-[#C78332] px-4 py-2.5 flex items-center gap-3 text-sm font-semibold text-[#4F2B08]">
            <AlertTriangle className="w-5 h-5 shrink-0 text-[#A85B0F]" aria-hidden="true" />
            <span>
              Browser saving is unavailable right now. Your progress will work during this visit, but will reset if you refresh the page.
            </span>
          </div>
        </div>
      )}

      {/* Collapsible Prototype Admin Drawer */}
      <AdminDrawer
        open={game.adminOpen}
        state={game.state}
        storageAvailable={game.storageAvailable}
        simulateNoStorage={game.simulateNoStorage}
        completedQuestsCount={game.completedQuestsCount}
        totalBagCount={game.totalBagCount}
        onClose={() => game.setAdminOpen(false)}
        onAdjustMaterial={game.adjustMaterialAdmin}
        onToggleSimulateNoStorage={game.setSimulateNoStorage}
        onRequestReset={() => game.setResetModalOpen(true)}
      />

      {/* Screen-Reader Live Announcer */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {game.liveAnnouncement}
      </div>

      {/* Main Weathered Field Book Frame */}
      <main
        id="main-book-workspace"
        className="max-w-[1200px] w-full mx-auto px-3 sm:px-5 pb-10 flex-1"
      >
        <div className="relative p-1.5 sm:p-2.5">
          {/* Small magical edge accents kept strictly outside reading areas */}
          <span
            className="magic-edge-mote hidden sm:block absolute top-0 left-7 text-brass-light text-sm select-none pointer-events-none z-10"
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="magic-edge-mote hidden sm:block absolute top-2 right-8 text-brass-light text-xs select-none pointer-events-none z-10"
            aria-hidden="true"
          >
            ✧
          </span>
          <span
            className="magic-edge-mote hidden sm:block absolute bottom-1 left-10 text-brass-light text-xs select-none pointer-events-none z-10"
            aria-hidden="true"
          >
            ✧
          </span>
          <span
            className="magic-edge-mote hidden sm:block absolute bottom-0 right-7 text-brass-light text-sm select-none pointer-events-none z-10"
            aria-hidden="true"
          >
            ✦
          </span>

          {/* Muted Brass Corner Clasps */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1 w-5 h-5 border-t-[3px] border-l-[3px] border-brass-light rounded-tl-xl z-10"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 right-1 w-5 h-5 border-t-[3px] border-r-[3px] border-brass-light rounded-tr-xl z-10"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1 w-5 h-5 border-b-[3px] border-l-[3px] border-brass-light rounded-bl-xl z-10"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 right-1 w-5 h-5 border-b-[3px] border-r-[3px] border-brass-light rounded-br-xl z-10"
          />

          {/* Worn Leather Binding with central spine ridge accents */}
          <div className="relative book-leather-shell rounded-2xl p-2 sm:p-3.5 border border-[#342013]">
            {/* Top & bottom leather spine cap bumps aligned with the center book crease */}
            <span
              aria-hidden="true"
              className={`book-spine-cap hidden lg:block pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 w-16 h-2.5 rounded-t-md bg-gradient-to-r from-[#452b1b] via-[#6b4831] to-[#452b1b] border border-b-0 border-[#2d1a0f] shadow-sm ${
                pageTurn?.phase === 'turning' ? 'is-spine-flexing' : ''
              }`}
            />
            <span
              aria-hidden="true"
              className={`book-spine-cap hidden lg:block pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-16 h-2.5 rounded-b-md bg-gradient-to-r from-[#452b1b] via-[#6b4831] to-[#452b1b] border border-t-0 border-[#2d1a0f] shadow-sm ${
                pageTurn?.phase === 'turning' ? 'is-spine-flexing' : ''
              }`}
            />
            {/* Layered Parchment Pages */}
            <div
              className={`book-parchment-stack rounded-xl border-2 border-forest-mid overflow-hidden ${
                pageTurn?.phase === 'turning'
                  ? pageTurn.direction === 'open'
                    ? 'is-book-opening'
                    : 'is-book-turning'
                  : ''
              }`}
            >
              {/* Six Labelled Book Menu Tabs */}
              <nav
                aria-label="Field book sections"
                className="bg-gradient-to-b from-[#3A5A3C] to-[#2B462D] border-b-2 border-brass-mid px-2.5 sm:px-4 pt-2.5"
              >
                <div
                  role="tablist"
                  aria-label="Book menu"
                  className="flex flex-wrap gap-1.5"
                >
                  {BOOK_TABS.map((tab) => {
                    const isSelected =
                      game.state.viewMode === 'book' &&
                      game.state.activeTab === tab.id;
                    const countText =
                      tab.id === 'quests'
                        ? `${game.completedQuestsCount}/${RIVERBEND_DATA.quests.length}`
                        : tab.id === 'bag'
                        ? `${game.totalBagCount}`
                        : null;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`book-tab-${tab.id}`}
                        aria-selected={isSelected}
                        onClick={() => handleTurnToTab(tab.id)}
                        className={`min-h-[44px] px-3 sm:px-4 py-2 rounded-t-lg text-sm font-semibold border border-b-0 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-parchment-base text-ink-primary border-brass-mid relative top-[2px]'
                            : 'bg-[#F4E6CC]/14 text-[#FBF2E1] border-brass-light/35 hover:bg-[#F4E6CC]/24'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {countText !== null && (
                          <span
                            className={`text-xs font-bold tabular-nums ${
                              isSelected
                                ? 'text-forest-deep'
                                : 'text-[#EAD6AE]'
                            }`}
                          >
                            ({countText})
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </nav>

              {/* Active Page Content or Connected Crafting Station */}
              <div className="p-3 sm:p-5">
                {game.state.viewMode === 'book' ? (
                  <div
                    role="tabpanel"
                    aria-labelledby={`book-tab-${game.state.activeTab}`}
                  >
                    <BookTabsView
                      state={game.state}
                      pageTurn={pageTurn}
                      almanacHighlightId={game.almanacHighlightId}
                      completedQuestsCount={game.completedQuestsCount}
                      missingQuestMaterials={game.missingQuestMaterials}
                      placesFeedback={
                        (game.state.activeTab === 'places' ||
                          game.state.activeTab === 'map') &&
                        game.stationFeedback?.tone === 'success'
                          ? game.stationFeedback.text
                          : null
                      }
                      getRecipeStatus={game.getRecipeStatus}
                      onSelectRecipe={game.selectRecipe}
                      onGoToStation={game.goToStation}
                      onJumpTab={handleTurnToTab}
                      onOpenLocationCard={game.openLocationCard}
                      onOpenAlmanacModal={game.openAlmanacModal}
                      onCollectFromPlace={(matId) =>
                        game.collectMaterial(matId, false)
                      }
                    />
                  </div>
                ) : (
                  <CraftingStationView
                    state={game.state}
                    stationFeedback={game.stationFeedback}
                    lastCraftedRecipeId={game.lastCraftedRecipeId}
                    isCrafting={game.isCrafting}
                    getRecipeStatus={game.getRecipeStatus}
                    getStagedQty={game.getStagedQty}
                    isRecipeStagedComplete={game.isRecipeStagedComplete}
                    onBackToBook={handleBackToBook}
                    onSelectRecipe={game.selectRecipe}
                    onAddOneMaterial={game.addOneMaterialToRecipe}
                    onRemoveOneFromSlot={game.removeOneMaterialFromSlot}
                    onAddWhatINeed={game.addWhatINeed}
                    onClearSlots={game.clearSlots}
                    onCraft={game.craftSelectedRecipe}
                    onOpenLocationCard={game.openLocationCard}
                    onOpenAlmanacModal={game.openAlmanacModal}
                  />
                )}
              </div>

              {/* Subtle Book Footer Note */}
              <footer className="px-4 sm:px-5 py-2.5 bg-parchment-recess/65 border-t border-parchment-line flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
                <span>Founding World: Riverbend · Field Book Prototype</span>
                <span>All counts and recipe numbers are prototype values.</span>
              </footer>
            </div>
          </div>

          {/* Decorative Silk Bookmark Ribbons beneath the leather cover */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-start justify-center gap-16 -mt-1 pointer-events-none select-none"
          >
            <div className="w-6 h-7 bg-[#3B6B5C] border-x border-b border-[#25443A] rounded-b-sm shadow-md opacity-90" />
            <div className="w-6 h-9 bg-[#9B4232] border-x border-b border-[#63251B] rounded-b-sm shadow-md opacity-90" />
            <div className="w-6 h-6 bg-[#B2873A] border-x border-b border-[#73541E] rounded-b-sm shadow-md opacity-90" />
          </div>
        </div>
      </main>

      {/* Modals */}
      <LocationModal
        materialId={game.activeLocationMaterialId}
        inventory={game.state.inventory}
        feedback={game.locationFeedback}
        onCollect={(matId) => game.collectMaterial(matId, true)}
        onClose={game.closeLocationCard}
      />

      <AlmanacModal
        materialId={game.activeAlmanacMaterialId}
        inventory={game.state.inventory}
        onJumpToAlmanac={game.jumpToFullAlmanac}
        onClose={game.closeAlmanacModal}
      />

      <ResetConfirmModal
        open={game.resetModalOpen}
        onConfirm={game.confirmResetDemo}
        onCancel={() => game.setResetModalOpen(false)}
      />
    </div>
  );
}
