import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BOOK_TABS,
  RIVERBEND_DATA,
  type BookTabId,
  type CraftedItemId,
  type MaterialId,
  type QuestId,
  type RecipeDef,
  type RecipeId,
} from '../data/gameData';

export type ViewMode = 'book' | 'station';

export interface FeedbackMessage {
  text: string;
  tone: 'info' | 'success' | 'warn';
}

export interface MissingIngredient {
  materialId: MaterialId;
  name: string;
  need: number;
  have: number;
  missingQty: number;
}

export interface RecipeStatus {
  isReady: boolean;
  missing: MissingIngredient[];
}

export interface PersistedGameState {
  activeTab: BookTabId;
  viewMode: ViewMode;
  selectedRecipeId: RecipeId;
  inventory: Record<MaterialId, number>;
  crafted: Record<CraftedItemId, number>;
  quests: Record<QuestId, number>;
  staged: Record<RecipeId, Partial<Record<MaterialId, number>>>;
}

export function createDefaultState(): PersistedGameState {
  const inventory = {} as Record<MaterialId, number>;
  RIVERBEND_DATA.materialOrder.forEach((id) => {
    inventory[id] = RIVERBEND_DATA.materials[id].startingQty;
  });

  const crafted: Record<CraftedItemId, number> = {
    confidence_potion: 0,
    soft_cushion: 0,
  };

  const quests: Record<QuestId, number> = {
    quest_soft_cushion: 0,
    quest_confidence_potion: 0,
  };

  const staged: Record<RecipeId, Partial<Record<MaterialId, number>>> = {
    confidence_potion: {},
    soft_cushion: {},
  };

  return {
    activeTab: 'recipes',
    viewMode: 'book',
    selectedRecipeId: 'confidence_potion',
    inventory,
    crafted,
    quests,
    staged,
  };
}

function testBrowserStorage(): boolean {
  try {
    const probeKey = '__riverbend_storage_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

function loadSanitizedState(): { state: PersistedGameState; available: boolean } {
  const available = testBrowserStorage();
  const fresh = createDefaultState();
  if (!available) {
    return { state: fresh, available: false };
  }

  try {
    const raw = window.localStorage.getItem(RIVERBEND_DATA.storageKey);
    if (!raw) return { state: fresh, available: true };
    const parsed = JSON.parse(raw) as Partial<PersistedGameState> | null;
    if (!parsed || typeof parsed !== 'object') {
      return { state: fresh, available: true };
    }

    if (
      parsed.activeTab &&
      BOOK_TABS.some((tab) => tab.id === parsed.activeTab)
    ) {
      fresh.activeTab = parsed.activeTab;
    }

    if (parsed.viewMode === 'book' || parsed.viewMode === 'station') {
      fresh.viewMode = parsed.viewMode;
    }

    if (
      parsed.selectedRecipeId &&
      RIVERBEND_DATA.recipes.some((r) => r.id === parsed.selectedRecipeId)
    ) {
      fresh.selectedRecipeId = parsed.selectedRecipeId;
    }

    if (parsed.inventory && typeof parsed.inventory === 'object') {
      RIVERBEND_DATA.materialOrder.forEach((id) => {
        const val = Number(parsed.inventory?.[id]);
        if (Number.isFinite(val) && val >= 0) {
          fresh.inventory[id] = Math.floor(val);
        }
      });
    }

    if (parsed.crafted && typeof parsed.crafted === 'object') {
      (Object.keys(fresh.crafted) as CraftedItemId[]).forEach((id) => {
        const val = Number(parsed.crafted?.[id]);
        if (Number.isFinite(val) && val >= 0) {
          fresh.crafted[id] = Math.floor(val);
        }
      });
    }

    if (parsed.quests && typeof parsed.quests === 'object') {
      (Object.keys(fresh.quests) as QuestId[]).forEach((id) => {
        const val = Number(parsed.quests?.[id]);
        if (Number.isFinite(val) && val >= 0) {
          fresh.quests[id] = Math.floor(val);
        }
      });
    }

    if (parsed.staged && typeof parsed.staged === 'object') {
      RIVERBEND_DATA.recipes.forEach((recipe) => {
        const savedRecipeStage = parsed.staged?.[recipe.id];
        if (savedRecipeStage && typeof savedRecipeStage === 'object') {
          recipe.ingredients.forEach((ing) => {
            const val = Number(savedRecipeStage[ing.materialId]);
            if (Number.isFinite(val) && val >= 0) {
              fresh.staged[recipe.id][ing.materialId] = Math.min(
                Math.floor(val),
                ing.qty,
                fresh.inventory[ing.materialId]
              );
            }
          });
        }
      });
    }

    return { state: fresh, available: true };
  } catch {
    return { state: createDefaultState(), available: true };
  }
}

export function getRecipeById(recipeId: RecipeId): RecipeDef {
  return (
    RIVERBEND_DATA.recipes.find((r) => r.id === recipeId) ??
    RIVERBEND_DATA.recipes[0]
  );
}

export function useRiverbendGame() {
  const initialRef = useRef<{
    state: PersistedGameState;
    available: boolean;
  } | null>(null);
  if (!initialRef.current) {
    initialRef.current = loadSanitizedState();
  }

  const [state, setState] = useState<PersistedGameState>(
    initialRef.current.state
  );
  const [browserStorageOk, setBrowserStorageOk] = useState<boolean>(
    initialRef.current.available
  );
  const [simulateNoStorage, setSimulateNoStorage] = useState<boolean>(false);

  const [almanacHighlightId, setAlmanacHighlightId] =
    useState<MaterialId | null>(null);
  const [stationFeedback, setStationFeedback] =
    useState<FeedbackMessage | null>(null);
  const [locationFeedback, setLocationFeedback] = useState<string | null>(null);
  const [lastCraftedRecipeId, setLastCraftedRecipeId] =
    useState<RecipeId | null>(null);
  const [isCrafting, setIsCrafting] = useState<boolean>(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const [activeLocationMaterialId, setActiveLocationMaterialId] =
    useState<MaterialId | null>(null);
  const [activeAlmanacMaterialId, setActiveAlmanacMaterialId] =
    useState<MaterialId | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState<boolean>(false);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);

  const craftLockRef = useRef<boolean>(false);
  const craftTimerRef = useRef<number | null>(null);
  const stateRef = useRef<PersistedGameState>(state);
  stateRef.current = state;

  const storageAvailable = browserStorageOk && !simulateNoStorage;

  const announce = useCallback((message: string) => {
    setLiveAnnouncement('');
    window.setTimeout(() => {
      setLiveAnnouncement(message);
    }, 16);
  }, []);

  // Persist changes locally whenever state updates and storage is available
  useEffect(() => {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(
        RIVERBEND_DATA.storageKey,
        JSON.stringify(state)
      );
    } catch {
      setBrowserStorageOk(false);
    }
  }, [state, storageAvailable]);

  useEffect(() => {
    return () => {
      if (craftTimerRef.current !== null) {
        window.clearTimeout(craftTimerRef.current);
      }
    };
  }, []);

  const getRecipeStatus = useCallback(
    (recipe: RecipeDef, inv = state.inventory): RecipeStatus => {
      const missing: MissingIngredient[] = [];
      recipe.ingredients.forEach((ing) => {
        const have = inv[ing.materialId] ?? 0;
        if (have < ing.qty) {
          missing.push({
            materialId: ing.materialId,
            name: RIVERBEND_DATA.materials[ing.materialId].name,
            need: ing.qty,
            have,
            missingQty: ing.qty - have,
          });
        }
      });
      return {
        isReady: missing.length === 0,
        missing,
      };
    },
    [state.inventory]
  );

  const getStagedQty = useCallback(
    (
      recipeId: RecipeId,
      matId: MaterialId,
      currentState: PersistedGameState = state
    ): number => {
      const recipe = getRecipeById(recipeId);
      const req = recipe.ingredients.find((i) => i.materialId === matId);
      if (!req) return 0;
      const raw = currentState.staged[recipeId]?.[matId] ?? 0;
      const have = currentState.inventory[matId] ?? 0;
      return Math.max(0, Math.min(raw, req.qty, have));
    },
    [state]
  );

  const isRecipeStagedComplete = useCallback(
    (recipe: RecipeDef, currentState: PersistedGameState = state): boolean => {
      return recipe.ingredients.every((ing) => {
        const have = currentState.inventory[ing.materialId] ?? 0;
        return (
          have >= ing.qty &&
          getStagedQty(recipe.id, ing.materialId, currentState) >= ing.qty
        );
      });
    },
    [getStagedQty, state]
  );

  const setBookTab = useCallback((tabId: BookTabId) => {
    setState((prev) => ({
      ...prev,
      activeTab: tabId,
      viewMode: 'book',
    }));
  }, []);

  const selectRecipe = useCallback((recipeId: RecipeId) => {
    if (recipeId !== stateRef.current.selectedRecipeId) {
      craftLockRef.current = false;
      setIsCrafting(false);
      if (craftTimerRef.current !== null) {
        window.clearTimeout(craftTimerRef.current);
        craftTimerRef.current = null;
      }
    }
    setLastCraftedRecipeId(null);
    setStationFeedback(null);
    setState((prev) => ({
      ...prev,
      selectedRecipeId: recipeId,
    }));
  }, []);

  const goToStation = useCallback(
    (recipeId?: RecipeId) => {
      const targetId = recipeId ?? stateRef.current.selectedRecipeId;
      const targetRecipe = getRecipeById(targetId);
      setLastCraftedRecipeId(null);
      setStationFeedback(null);
      setState((prev) => ({
        ...prev,
        selectedRecipeId: targetRecipe.id,
        viewMode: 'station',
      }));
      announce(`Opened ${targetRecipe.stationName}.`);
    },
    [announce]
  );

  const backToBook = useCallback((targetTab?: BookTabId) => {
    setStationFeedback(null);
    setState((prev) => ({
      ...prev,
      viewMode: 'book',
      activeTab: targetTab ?? prev.activeTab,
    }));
  }, []);

  const addOneMaterialToRecipe = useCallback(
    (matId: MaterialId) => {
      const current = stateRef.current;
      const recipe = getRecipeById(current.selectedRecipeId);
      const mat = RIVERBEND_DATA.materials[matId];
      if (!mat) return;

      setLastCraftedRecipeId(null);

      const req = recipe.ingredients.find((i) => i.materialId === matId);
      if (!req) {
        const unfilled = recipe.ingredients.find(
          (i) => getStagedQty(recipe.id, i.materialId, current) < i.qty
        );
        const neededName = unfilled
          ? RIVERBEND_DATA.materials[unfilled.materialId].name
          : RIVERBEND_DATA.materials[recipe.ingredients[0].materialId].name;
        const msg = `${mat.name} returned safely to your bag. This recipe needs ${neededName}.`;
        setStationFeedback({ text: msg, tone: 'warn' });
        announce(msg);
        return;
      }

      const have = current.inventory[matId] ?? 0;
      const curStaged = getStagedQty(recipe.id, matId, current);

      if (have === 0 || curStaged >= have) {
        const needCount = Math.max(1, req.qty - have);
        const msg = `Need ${needCount} ${mat.name}.`;
        setStationFeedback({ text: msg, tone: 'warn' });
        announce(msg);
        return;
      }

      if (curStaged >= req.qty) {
        const msg = `${mat.name} slot is already full (${req.qty}/${req.qty}).`;
        setStationFeedback({ text: msg, tone: 'info' });
        announce(msg);
        return;
      }

      const nextStagedForRecipe: Partial<Record<MaterialId, number>> = {
        ...current.staged[recipe.id],
        [matId]: curStaged + 1,
      };
      const nextState: PersistedGameState = {
        ...current,
        staged: {
          ...current.staged,
          [recipe.id]: nextStagedForRecipe,
        },
      };

      setState(nextState);

      if (isRecipeStagedComplete(recipe, nextState)) {
        setStationFeedback({ text: 'You have everything.', tone: 'success' });
        announce('You have everything.');
      } else {
        const msg = `Prepared ${curStaged + 1} of ${req.qty} ${mat.name}.`;
        setStationFeedback({ text: msg, tone: 'info' });
        announce(msg);
      }
    },
    [announce, getStagedQty, isRecipeStagedComplete]
  );

  const removeOneMaterialFromSlot = useCallback(
    (matId: MaterialId) => {
      const current = stateRef.current;
      const recipe = getRecipeById(current.selectedRecipeId);
      const curStaged = getStagedQty(recipe.id, matId, current);
      if (curStaged <= 0) return;

      const mat = RIVERBEND_DATA.materials[matId];
      setLastCraftedRecipeId(null);
      setState((prev) => ({
        ...prev,
        staged: {
          ...prev.staged,
          [recipe.id]: {
            ...prev.staged[recipe.id],
            [matId]: curStaged - 1,
          },
        },
      }));
      const msg = `Removed 1 ${mat.name} from the table. Your bag is unchanged.`;
      setStationFeedback({ text: msg, tone: 'info' });
      announce(msg);
    },
    [announce, getStagedQty]
  );

  const addWhatINeed = useCallback(() => {
    const current = stateRef.current;
    const recipe = getRecipeById(current.selectedRecipeId);
    setLastCraftedRecipeId(null);

    const nextSlots: Partial<Record<MaterialId, number>> = {};
    const missingParts: string[] = [];

    recipe.ingredients.forEach((ing) => {
      const have = current.inventory[ing.materialId] ?? 0;
      const placed = Math.min(ing.qty, have);
      nextSlots[ing.materialId] = placed;
      if (placed < ing.qty) {
        missingParts.push(
          `${ing.qty - placed} ${RIVERBEND_DATA.materials[ing.materialId].name}`
        );
      }
    });

    setState((prev) => ({
      ...prev,
      staged: {
        ...prev.staged,
        [recipe.id]: nextSlots,
      },
    }));

    if (missingParts.length > 0) {
      const msg = `Need ${missingParts.join(', ')}.`;
      setStationFeedback({ text: msg, tone: 'warn' });
      announce(msg);
    } else {
      setStationFeedback({ text: 'You have everything.', tone: 'success' });
      announce('You have everything.');
    }
  }, [announce]);

  const clearSlots = useCallback(() => {
    const recipe = getRecipeById(stateRef.current.selectedRecipeId);
    setLastCraftedRecipeId(null);
    setState((prev) => ({
      ...prev,
      staged: {
        ...prev.staged,
        [recipe.id]: {},
      },
    }));
    const msg = 'Cleared the workspace. No materials were lost.';
    setStationFeedback({ text: msg, tone: 'info' });
    announce(msg);
  }, [announce]);

  const craftSelectedRecipe = useCallback(() => {
    if (craftLockRef.current) return;

    const current = stateRef.current;
    const recipe = getRecipeById(current.selectedRecipeId);
    const status = getRecipeStatus(recipe, current.inventory);

    if (!status.isReady) {
      const firstMissing = status.missing[0];
      const msg = `Need ${firstMissing.missingQty} ${firstMissing.name}.`;
      setStationFeedback({ text: msg, tone: 'warn' });
      announce(msg);
      return;
    }

    if (!isRecipeStagedComplete(recipe, current)) {
      const msg = 'Add the materials first.';
      setStationFeedback({ text: msg, tone: 'warn' });
      announce(msg);
      return;
    }

    // Synchronous duplicate-click guard + atomic verification
    craftLockRef.current = true;
    setIsCrafting(true);
    if (craftTimerRef.current !== null) {
      window.clearTimeout(craftTimerRef.current);
    }
    craftTimerRef.current = window.setTimeout(() => {
      craftLockRef.current = false;
      setIsCrafting(false);
      craftTimerRef.current = null;
    }, 280);

    const hasAllStock = recipe.ingredients.every(
      (ing) => (current.inventory[ing.materialId] ?? 0) >= ing.qty
    );
    if (!hasAllStock) {
      craftLockRef.current = false;
      setIsCrafting(false);
      return;
    }

    const nextInventory = { ...current.inventory };
    recipe.ingredients.forEach((ing) => {
      nextInventory[ing.materialId] -= ing.qty;
    });

    setState((prev) => ({
      ...prev,
      inventory: nextInventory,
      staged: {
        ...prev.staged,
        [recipe.id]: {},
      },
      crafted: {
        ...prev.crafted,
        [recipe.outputId]: (prev.crafted[recipe.outputId] ?? 0) + 1,
      },
      quests: {
        ...prev.quests,
        [recipe.questId]: (prev.quests[recipe.questId] ?? 0) + 1,
      },
    }));

    setLastCraftedRecipeId(recipe.id);
    const msg = `${recipe.completionMessage} Added to your bag.`;
    setStationFeedback({ text: msg, tone: 'success' });
    announce(msg);
  }, [announce, getRecipeStatus, isRecipeStagedComplete]);

  const collectMaterial = useCallback(
    (matId: MaterialId, fromModal: boolean) => {
      const mat = RIVERBEND_DATA.materials[matId];
      if (!mat) return;

      setState((prev) => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          [matId]: (prev.inventory[matId] ?? 0) + 1,
        },
      }));

      const msg = `Collected 1 ${mat.name}. Added to your bag.`;
      if (fromModal) {
        setLocationFeedback(msg);
      } else {
        setStationFeedback({ text: msg, tone: 'success' });
      }
      announce(msg);
    },
    [announce]
  );

  const adjustMaterialAdmin = useCallback(
    (matId: MaterialId, delta: number) => {
      const mat = RIVERBEND_DATA.materials[matId];
      if (!mat) return;
      setState((prev) => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          [matId]: Math.max(0, (prev.inventory[matId] ?? 0) + delta),
        },
      }));
      announce(`Updated ${mat.name} count in Admin Panel.`);
    },
    [announce]
  );

  const openLocationCard = useCallback((matId: MaterialId) => {
    setLocationFeedback(null);
    setActiveLocationMaterialId(matId);
  }, []);

  const closeLocationCard = useCallback(() => {
    setActiveLocationMaterialId(null);
    setLocationFeedback(null);
  }, []);

  const openAlmanacModal = useCallback((matId: MaterialId) => {
    setActiveAlmanacMaterialId(matId);
  }, []);

  const closeAlmanacModal = useCallback(() => {
    setActiveAlmanacMaterialId(null);
  }, []);

  const jumpToFullAlmanac = useCallback((matId: MaterialId) => {
    setAlmanacHighlightId(matId);
    setActiveAlmanacMaterialId(null);
    setState((prev) => ({
      ...prev,
      activeTab: 'almanac',
      viewMode: 'book',
    }));
  }, []);

  const confirmResetDemo = useCallback(() => {
    craftLockRef.current = false;
    setIsCrafting(false);
    if (craftTimerRef.current !== null) {
      window.clearTimeout(craftTimerRef.current);
      craftTimerRef.current = null;
    }

    const fresh = createDefaultState();
    setState(fresh);
    setLastCraftedRecipeId(null);
    setStationFeedback(null);
    setLocationFeedback(null);
    setAlmanacHighlightId(null);
    setResetModalOpen(false);

    if (browserStorageOk && !simulateNoStorage) {
      try {
        window.localStorage.removeItem(RIVERBEND_DATA.storageKey);
      } catch {
        // Ignore storage error during reset
      }
    }
    announce('Demo progress has been reset.');
  }, [announce, browserStorageOk, simulateNoStorage]);

  const totalBagCount =
    Object.values(state.inventory).reduce((sum, n) => sum + n, 0) +
    Object.values(state.crafted).reduce((sum, n) => sum + n, 0);

  const completedQuestsCount = RIVERBEND_DATA.quests.filter(
    (q) => (state.quests[q.id] ?? 0) >= q.targetQty
  ).length;

  const missingQuestMaterials = new Set<MaterialId>();
  RIVERBEND_DATA.quests.forEach((q) => {
    if ((state.quests[q.id] ?? 0) < q.targetQty) {
      const recipe = getRecipeById(q.recipeId);
      getRecipeStatus(recipe).missing.forEach((m) =>
        missingQuestMaterials.add(m.materialId)
      );
    }
  });

  return {
    state,
    storageAvailable,
    simulateNoStorage,
    setSimulateNoStorage,
    almanacHighlightId,
    stationFeedback,
    locationFeedback,
    lastCraftedRecipeId,
    isCrafting,
    liveAnnouncement,
    activeLocationMaterialId,
    activeAlmanacMaterialId,
    resetModalOpen,
    setResetModalOpen,
    adminOpen,
    setAdminOpen,
    totalBagCount,
    completedQuestsCount,
    missingQuestMaterials,
    getRecipeStatus,
    getStagedQty,
    isRecipeStagedComplete,
    setBookTab,
    selectRecipe,
    goToStation,
    backToBook,
    addOneMaterialToRecipe,
    removeOneMaterialFromSlot,
    addWhatINeed,
    clearSlots,
    craftSelectedRecipe,
    collectMaterial,
    adjustMaterialAdmin,
    openLocationCard,
    closeLocationCard,
    openAlmanacModal,
    closeAlmanacModal,
    jumpToFullAlmanac,
    confirmResetDemo,
  };
}
