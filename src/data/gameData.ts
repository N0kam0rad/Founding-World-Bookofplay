/**
 * Pure Game Data Catalog for Founding World: Riverbend.
 * Kept strictly separate from layout & UI components so new categories
 * (food, tools, invention parts) can be added without changing crafting logic.
 */

export type ItemCategoryId =
  | 'material'
  | 'potion'
  | 'home'
  | 'food'
  | 'tool'
  | 'invention';

export type MaterialId =
  | 'moonpetal'
  | 'crystal_honey'
  | 'floral_essence'
  | 'brew_base'
  | 'soft_fiber'
  | 'barkcloth';

export type CraftedItemId = 'confidence_potion' | 'soft_cushion';

export type RecipeId = 'confidence_potion' | 'soft_cushion';

export type QuestId = 'quest_soft_cushion' | 'quest_confidence_potion';

export type PlaceId =
  | 'juns_herb_shelf'
  | 'juns_brewing_station'
  | 'nells_garden'
  | 'market_stall'
  | 'meadow'
  | 'elsis_supply_shelf';

export type PersonId = 'jun' | 'elsi';

export type BookTabId =
  | 'quests'
  | 'places'
  | 'map'
  | 'bag'
  | 'almanac'
  | 'recipes'
  | 'people';

export type BotanicalIconId =
  | MaterialId
  | CraftedItemId
  | PersonId
  | 'place_shelf'
  | 'place_kettle'
  | 'place_garden'
  | 'place_market'
  | 'place_meadow'
  | 'place_workshop';

export interface CategoryDef {
  id: ItemCategoryId;
  label: string;
  active: boolean;
}

export interface MaterialDef {
  id: MaterialId;
  name: string;
  category: ItemCategoryId;
  startingQty: number;
  locationId: PlaceId;
  locationName: string;
  shortNote: string;
  almanacUse: string;
  usedIn: RecipeId[];
  iconType: BotanicalIconId;
}

export interface CraftedItemDef {
  id: CraftedItemId;
  name: string;
  category: ItemCategoryId;
  description: string;
  iconType: BotanicalIconId;
}

export interface RecipeIngredient {
  materialId: MaterialId;
  qty: number;
}

export interface RecipeDef {
  id: RecipeId;
  name: string;
  category: ItemCategoryId;
  purpose: string;
  stationName: string;
  mentorId: PersonId;
  mentorQuote: string;
  actionLabel: string;
  completionMessage: string;
  outputId: CraftedItemId;
  questId: QuestId;
  ingredients: RecipeIngredient[];
}

export interface QuestDef {
  id: QuestId;
  title: string;
  description: string;
  recipeId: RecipeId;
  targetQty: number;
  giverName: string;
}

export interface PlaceMapPin {
  x: number; // percentage 0..100 across the Riverbend map
  y: number; // percentage 0..100 down the Riverbend map
  shortLabel: string;
}

export interface PlaceDef {
  id: PlaceId;
  name: string;
  region: string;
  description: string;
  materialIds: MaterialId[];
  iconType: BotanicalIconId;
  mapPin: PlaceMapPin;
}

export interface NpcMapPosition {
  x: number;
  y: number;
  placeId: PlaceId;
  activity: string;
  recipeId: RecipeId;
  nearbyPlaceIds: PlaceId[];
}

export interface PersonDef {
  id: PersonId;
  name: string;
  role: string;
  stationName: string;
  bio: string;
  specialty: string;
  greeting: string;
  iconType: BotanicalIconId;
  currentMapPosition: NpcMapPosition;
}

export const BOOK_TABS: { id: BookTabId; label: string }[] = [
  { id: 'quests', label: 'Quests' },
  { id: 'places', label: 'Places' },
  { id: 'map', label: 'Map' },
  { id: 'bag', label: 'Bag' },
  { id: 'almanac', label: 'Almanac' },
  { id: 'recipes', label: 'Recipes' },
  { id: 'people', label: 'People' },
];

export const RIVERBEND_DATA = {
  gameTitle: 'Founding World: Riverbend',
  storageKey: 'riverbend_field_book_v1',

  categories: {
    material: { id: 'material', label: 'Materials', active: true },
    potion: { id: 'potion', label: 'Potions', active: true },
    home: { id: 'home', label: 'Home Goods', active: true },
    food: { id: 'food', label: 'Food', active: false },
    tool: { id: 'tool', label: 'Tools', active: false },
    invention: { id: 'invention', label: 'Invention Parts', active: false },
  } as Record<ItemCategoryId, CategoryDef>,

  materials: {
    moonpetal: {
      id: 'moonpetal',
      name: 'Moonpetal',
      category: 'material',
      startingQty: 1,
      locationId: 'nells_garden',
      locationName: 'Nell’s garden',
      shortNote: 'A dusk-blooming silver flower with gentle warmth.',
      almanacUse:
        'Steadies calming brews and lends clear focus to Confidence Potions.',
      usedIn: ['confidence_potion'],
      iconType: 'moonpetal',
    },
    crystal_honey: {
      id: 'crystal_honey',
      name: 'Crystal Honey',
      category: 'material',
      startingQty: 1,
      locationId: 'market_stall',
      locationName: 'Market stall',
      shortNote: 'Golden honey hardened into sweet, clear shards.',
      almanacUse:
        'Sweetens herbal tonics and binds delicate flower oils together.',
      usedIn: ['confidence_potion'],
      iconType: 'crystal_honey',
    },
    floral_essence: {
      id: 'floral_essence',
      name: 'Floral Essence',
      category: 'material',
      startingQty: 0,
      locationId: 'juns_herb_shelf',
      locationName: 'Jun’s herb shelf',
      shortNote: 'A fragrant drop pressed from meadow blossoms.',
      almanacUse:
        'Lifts the spirit of a potion and carries soothing herbal scent.',
      usedIn: ['confidence_potion'],
      iconType: 'floral_essence',
    },
    brew_base: {
      id: 'brew_base',
      name: 'Brew Base',
      category: 'material',
      startingQty: 1,
      locationId: 'juns_brewing_station',
      locationName: 'Jun’s brewing station',
      shortNote: 'Warm spring water simmered with mild river herbs.',
      almanacUse: 'Forms the safe, clean base for Jun’s everyday potions.',
      usedIn: ['confidence_potion'],
      iconType: 'brew_base',
    },
    soft_fiber: {
      id: 'soft_fiber',
      name: 'Soft Fiber',
      category: 'material',
      startingQty: 2,
      locationId: 'meadow',
      locationName: 'Meadow',
      shortNote: 'Fluffy sun-dried plant fluff gathered in wide fields.',
      almanacUse:
        'Used as cozy stuffing for pillows, cushions, and warm wraps.',
      usedIn: ['soft_cushion'],
      iconType: 'soft_fiber',
    },
    barkcloth: {
      id: 'barkcloth',
      name: 'Barkcloth',
      category: 'material',
      startingQty: 1,
      locationId: 'elsis_supply_shelf',
      locationName: 'Elsi’s supply shelf',
      shortNote: 'Sturdy woven cloth made from softened tree fibers.',
      almanacUse:
        'Forms durable covers for cushions, satchels, and repaired chairs.',
      usedIn: ['soft_cushion'],
      iconType: 'barkcloth',
    },
  } as Record<MaterialId, MaterialDef>,

  materialOrder: [
    'moonpetal',
    'crystal_honey',
    'floral_essence',
    'brew_base',
    'soft_fiber',
    'barkcloth',
  ] as MaterialId[],

  craftedItems: {
    confidence_potion: {
      id: 'confidence_potion',
      name: 'Confidence Potion',
      category: 'potion',
      description: 'Helps you feel brave.',
      iconType: 'confidence_potion',
    },
    soft_cushion: {
      id: 'soft_cushion',
      name: 'Soft Cushion',
      category: 'home',
      description: 'A soft seat for your home.',
      iconType: 'soft_cushion',
    },
  } as Record<CraftedItemId, CraftedItemDef>,

  recipes: [
    {
      id: 'confidence_potion',
      name: 'Confidence Potion',
      category: 'potion',
      purpose: 'Helps you feel brave.',
      stationName: 'Jun’s brewing station',
      mentorId: 'jun',
      mentorQuote: 'Let’s check what we need.',
      actionLabel: 'Brew potion',
      completionMessage: 'Made 1 Confidence Potion.',
      outputId: 'confidence_potion',
      questId: 'quest_confidence_potion',
      ingredients: [
        { materialId: 'moonpetal', qty: 1 },
        { materialId: 'crystal_honey', qty: 1 },
        { materialId: 'floral_essence', qty: 1 },
        { materialId: 'brew_base', qty: 1 },
      ],
    },
    {
      id: 'soft_cushion',
      name: 'Soft Cushion',
      category: 'home',
      purpose: 'A soft seat for your home.',
      stationName: 'Elsi’s sewing table',
      mentorId: 'elsi',
      mentorQuote: 'Let’s make a soft place to sit.',
      actionLabel: 'Make cushion',
      completionMessage: 'Made 1 Soft Cushion.',
      outputId: 'soft_cushion',
      questId: 'quest_soft_cushion',
      ingredients: [
        { materialId: 'soft_fiber', qty: 2 },
        { materialId: 'barkcloth', qty: 1 },
      ],
    },
  ] as RecipeDef[],

  quests: [
    {
      id: 'quest_soft_cushion',
      title: 'Make a Soft Cushion',
      description:
        'Visit Elsi’s sewing table and stitch a soft seat for your home.',
      recipeId: 'soft_cushion',
      targetQty: 1,
      giverName: 'Elsi Threadwick',
    },
    {
      id: 'quest_confidence_potion',
      title: 'Brew a Confidence Potion',
      description:
        'Gather what is missing and brew a comforting potion with Jun.',
      recipeId: 'confidence_potion',
      targetQty: 1,
      giverName: 'Jun',
    },
  ] as QuestDef[],

  places: [
    {
      id: 'juns_herb_shelf',
      name: 'Jun’s herb shelf',
      region: 'Riverbend Apothecary',
      description:
        'Warm wooden shelves lined with labelled jars and pressed flowers.',
      materialIds: ['floral_essence'],
      iconType: 'place_shelf',
      mapPin: { x: 75, y: 20, shortLabel: 'Herb Shelf' },
    },
    {
      id: 'juns_brewing_station',
      name: 'Jun’s brewing station',
      region: 'Riverbend Apothecary',
      description:
        'Clean copper kettles and simmering spring-water flasks ready for mixing.',
      materialIds: ['brew_base'],
      iconType: 'place_kettle',
      mapPin: { x: 85, y: 39, shortLabel: 'Brewing Station' },
    },
    {
      id: 'nells_garden',
      name: 'Nell’s garden',
      region: 'Riverbend Lane',
      description:
        'A quiet stone-walled garden where dusk flowers open beside mossy paths.',
      materialIds: ['moonpetal'],
      iconType: 'place_garden',
      mapPin: { x: 18, y: 24, shortLabel: 'Nell’s Garden' },
    },
    {
      id: 'market_stall',
      name: 'Market stall',
      region: 'Village Square',
      description:
        'A striped canvas booth stocked with jars of golden honey and dried fruit.',
      materialIds: ['crystal_honey'],
      iconType: 'place_market',
      mapPin: { x: 46, y: 45, shortLabel: 'Market Stall' },
    },
    {
      id: 'meadow',
      name: 'Meadow',
      region: 'South Bend',
      description:
        'A breezy sunlit hillside thick with soft seed-tufts and wild grass.',
      materialIds: ['soft_fiber'],
      iconType: 'place_meadow',
      mapPin: { x: 24, y: 78, shortLabel: 'Meadow' },
    },
    {
      id: 'elsis_supply_shelf',
      name: 'Elsi’s supply shelf',
      region: 'Threadwick Upholstery',
      description:
        'Neat cubbies filled with plant-dyed fabric rolls, spools, and wooden needles.',
      materialIds: ['barkcloth'],
      iconType: 'place_workshop',
      mapPin: { x: 79, y: 74, shortLabel: 'Elsi’s Shelf' },
    },
  ] as PlaceDef[],

  people: [
    {
      id: 'jun',
      name: 'Jun',
      role: 'Village Herbalist',
      stationName: 'Jun’s brewing station',
      bio: 'Jun is the herbalist who tends Riverbend’s apothecary shelves and teaches safe, gentle brewing.',
      specialty: 'Herbal infusions, floral essences, and calming potions.',
      greeting: 'Take your time. Good brewing starts with checking every jar.',
      iconType: 'jun',
      currentMapPosition: {
        x: 63,
        y: 31,
        placeId: 'juns_brewing_station',
        activity: 'Tending simmering spring water at the apothecary',
        recipeId: 'confidence_potion',
        nearbyPlaceIds: ['juns_herb_shelf', 'juns_brewing_station'],
      },
    },
    {
      id: 'elsi',
      name: 'Elsi Threadwick',
      role: 'Druid & Upholstery Crafter',
      stationName: 'Elsi’s sewing table',
      bio: 'Elsi Threadwick is a druid who owns an upholstery shop. She grows fibers, makes plant dyes, and repairs cushions and furniture covers.',
      specialty: 'Plant fibers, natural dyes, and sturdy sewn furnishings.',
      greeting: 'A well-mended cushion makes any cottage feel like home.',
      iconType: 'elsi',
      currentMapPosition: {
        x: 62,
        y: 69,
        placeId: 'elsis_supply_shelf',
        activity: 'Sorting plant-dyed barkcloth at her sewing table',
        recipeId: 'soft_cushion',
        nearbyPlaceIds: ['elsis_supply_shelf'],
      },
    },
  ] as PersonDef[],
};
