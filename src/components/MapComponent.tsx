import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  Users,
} from 'lucide-react';
import {
  RIVERBEND_DATA,
  type MaterialId,
  type PersonId,
  type PlaceId,
  type RecipeId,
} from '../data/gameData';
import { BotanicalIllustration } from './BotanicalIcons';

export type MapFilterMode = 'all' | 'locations' | 'npcs';

export type MapSelection =
  | { kind: 'place'; id: PlaceId }
  | { kind: 'npc'; id: PersonId };

export interface MapComponentProps {
  inventory: Record<MaterialId, number>;
  missingQuestMaterials: Set<MaterialId>;
  selection?: MapSelection;
  feedbackMessage?: string | null;
  onSelect?: (selection: MapSelection) => void;
  onCollect: (matId: MaterialId) => void;
  onGoToStation: (recipeId: RecipeId) => void;
}

/**
 * Left book page of MapComponent:
 * Illustrated visual representation of Riverbend with interactive location
 * pinpoints and current NPC position markers.
 */
export function MapComponentLeftPage({
  missingQuestMaterials,
  selection,
  filterMode,
  onFilterChange,
  onSelect,
}: {
  missingQuestMaterials: Set<MaterialId>;
  selection: MapSelection;
  filterMode: MapFilterMode;
  onFilterChange: (mode: MapFilterMode) => void;
  onSelect: (selection: MapSelection) => void;
}) {
  const showLocations = filterMode === 'all' || filterMode === 'locations';
  const showNpcs = filterMode === 'all' || filterMode === 'npcs';

  const activeNpc =
    selection.kind === 'npc'
      ? RIVERBEND_DATA.people.find((p) => p.id === selection.id) ?? null
      : null;

  const activeNpcTetherTarget = activeNpc
    ? RIVERBEND_DATA.places.find(
        (pl) => pl.id === activeNpc.currentMapPosition.placeId
      ) ?? null
    : null;

  return (
    <div className="space-y-3.5">
      <div className="pb-3 border-b border-parchment-line flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold text-ink-primary">
            Map of Riverbend
          </h2>
          <p className="text-sm text-ink-secondary mt-0.5">
            Tap a location pinpoint or villager marker to see who is there and gather supplies.
          </p>
        </div>

        {/* Interactive Pinpoint Filter */}
        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-parchment-recess border border-parchment-line"
          role="group"
          aria-label="Filter map pinpoints"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'locations', label: 'Locations' },
              { id: 'npcs', label: 'NPCs' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={filterMode === opt.id}
              onClick={() => onFilterChange(opt.id)}
              className={`min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === opt.id
                  ? 'bg-parchment-page text-ink-primary shadow-xs border border-parchment-line'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Parchment Cartography Canvas of Riverbend */}
      <div
        className="relative w-full aspect-[4/3] rounded-xl border-2 border-parchment-line bg-[#EFE1C2] overflow-hidden shadow-inner"
        role="region"
        aria-label="Interactive map of Riverbend with location pinpoints and current NPC positions"
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full block select-none"
          aria-hidden="true"
        >
          {/* Warm aged cartography base */}
          <rect width="400" height="300" fill="#F2E4C6" />

          {/* Subtle map border frame */}
          <rect
            x="6"
            y="6"
            width="388"
            height="288"
            rx="8"
            fill="none"
            stroke="#C7AE83"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* South Bend Meadow Hillside */}
          <path
            d="M0 196 C65 180, 130 204, 196 232 C230 248, 256 274, 266 300 L0 300 Z"
            fill="#DCE7CE"
            opacity="0.85"
          />
          {/* Meadow grass tufts */}
          <path
            d="M52 216 q3 -6 6 0 M58 216 q3 -5 5 0 M132 238 q3 -6 6 0 M138 238 q3 -5 5 0 M112 268 q3 -6 6 0"
            fill="none"
            stroke="#7B9B70"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Nell's Stone-Walled Garden Corner */}
          <path
            d="M0 0 L156 0 C146 56, 118 96, 65 112 C32 122, 12 115, 0 105 Z"
            fill="#E3EAD6"
            opacity="0.78"
          />
          <path
            d="M22 96 Q78 106 124 62"
            fill="none"
            stroke="#A19378"
            strokeWidth="2.4"
            strokeDasharray="5 3"
            strokeLinecap="round"
          />

          {/* Winding Riverbend River with gentle water ripples */}
          <path
            d="M-10 155 C60 140, 118 112, 178 138 C236 164, 255 215, 315 208 C355 203, 382 184, 412 175"
            fill="none"
            stroke="#94B2B2"
            strokeWidth="23"
            strokeLinecap="round"
          />
          <path
            d="M-10 155 C60 140, 118 112, 178 138 C236 164, 255 215, 315 208 C355 203, 382 184, 412 175"
            fill="none"
            stroke="#BDD5D3"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d="M26 149 Q44 144 60 140 M122 128 Q138 126 152 131 M218 164 Q232 174 244 185 M328 202 Q346 198 362 190"
            fill="none"
            stroke="#E7F2F0"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Cobblestone & Footpath Network */}
          <path
            d="M72 72 Q145 102 184 138 Q220 112 268 88 Q315 70 338 115"
            fill="none"
            stroke="#D3BA8F"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <path
            d="M184 138 Q160 195 98 232"
            fill="none"
            stroke="#D3BA8F"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <path
            d="M184 138 Q232 172 256 208 Q286 226 316 222"
            fill="none"
            stroke="#D3BA8F"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />

          {/* Village Square Cobble Plaza */}
          <ellipse
            cx="184"
            cy="136"
            rx="34"
            ry="20"
            fill="#E5D5B4"
            fillOpacity="0.6"
            stroke="#B4986B"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Stone Bridge over the Riverbend */}
          <rect
            x="170"
            y="124"
            width="28"
            height="28"
            rx="4"
            fill="#C7AF8B"
            stroke="#6C5236"
            strokeWidth="1.6"
          />
          <path
            d="M174 132 H194 M174 144 H194"
            stroke="#7A5F40"
            strokeWidth="1.3"
          />

          {/* District Enclosure: Riverbend Apothecary */}
          <rect
            x="234"
            y="34"
            width="144"
            height="108"
            rx="14"
            fill="#E7D8B6"
            fillOpacity="0.7"
            stroke="#9B7E52"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          {/* Small apothecary roof sketch */}
          <path
            d="M286 76 L306 62 L326 76 Z"
            fill="#B77E58"
            fillOpacity="0.35"
            stroke="#8B5E3C"
            strokeWidth="1"
          />

          {/* District Enclosure: Threadwick Upholstery */}
          <rect
            x="230"
            y="180"
            width="148"
            height="92"
            rx="14"
            fill="#E7D8B6"
            fillOpacity="0.7"
            stroke="#9B7E52"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          {/* Small workshop roof sketch */}
          <path
            d="M276 232 L296 218 L316 232 Z"
            fill="#6E8E68"
            fillOpacity="0.35"
            stroke="#466343"
            strokeWidth="1"
          />

          {/* Trees & Botanical Clusters */}
          <g fill="#6E9267" stroke="#365034" strokeWidth="1.2">
            <circle cx="34" cy="48" r="9" />
            <circle cx="48" cy="42" r="7" />
            <circle cx="116" cy="42" r="8" />
            <circle cx="44" cy="245" r="9" />
            <circle cx="58" cy="256" r="7" />
            <circle cx="152" cy="264" r="8" />
            <circle cx="368" cy="156" r="8" />
          </g>

          {/* Dashed locator line when an NPC is selected showing their current station */}
          {showNpcs && showLocations && activeNpc && activeNpcTetherTarget && (
            <line
              x1={activeNpc.currentMapPosition.x * 4}
              y1={activeNpc.currentMapPosition.y * 3}
              x2={activeNpcTetherTarget.mapPin.x * 4}
              y2={activeNpcTetherTarget.mapPin.y * 3}
              stroke="#3F643E"
              strokeWidth="2"
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
          )}

          {/* District Cartography Typography */}
          <text
            x="306"
            y="26"
            textAnchor="middle"
            fill="#5C442B"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            Riverbend Apothecary
          </text>
          <text
            x="304"
            y="286"
            textAnchor="middle"
            fill="#5C442B"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            Threadwick Upholstery
          </text>
          <text
            x="184"
            y="111"
            textAnchor="middle"
            fill="#5C442B"
            fontSize="9"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            Village Square
          </text>
          <text
            x="78"
            y="284"
            textAnchor="middle"
            fill="#3C593A"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            South Bend Meadow
          </text>

          {/* Brass Compass Rose */}
          <g transform="translate(28, 266)" opacity="0.88">
            <circle
              cx="0"
              cy="0"
              r="14"
              fill="#F8EED8"
              stroke="#8F6D34"
              strokeWidth="1.2"
            />
            <path d="M0 -11 L3 0 L0 11 L-3 0 Z" fill="#8F6D34" />
            <path d="M-11 0 L0 -3 L11 0 L0 3 Z" fill="#B5904F" />
            <text
              x="0"
              y="-16"
              textAnchor="middle"
              fill="#5C442B"
              fontSize="7.5"
              fontWeight="700"
            >
              N
            </text>
          </g>
        </svg>

        {/* Interactive Location Pinpoints */}
        {showLocations &&
          RIVERBEND_DATA.places.map((place) => {
            const isSelected =
              selection.kind === 'place' && selection.id === place.id;
            const hasMissing = place.materialIds.some((mId) =>
              missingQuestMaterials.has(mId)
            );
            const isNearSelectedNpc =
              activeNpc?.currentMapPosition.nearbyPlaceIds.includes(place.id) ??
              false;

            return (
              <button
                key={place.id}
                type="button"
                onClick={() => onSelect({ kind: 'place', id: place.id })}
                aria-pressed={isSelected}
                aria-label={`${place.name} in ${place.region}${
                  hasMissing ? ' — missing material available' : ''
                }`}
                style={{
                  left: `${place.mapPin.x}%`,
                  top: `${place.mapPin.y}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group flex flex-col items-center cursor-pointer transition-transform ${
                  isSelected ? 'scale-110 z-20' : 'hover:scale-105'
                }`}
              >
                <span
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-md transition-colors p-1 ${
                    isSelected
                      ? 'bg-forest-mid border-parchment-page ring-2 ring-forest-mid'
                      : hasMissing
                      ? 'bg-status-need-bg border-status-need-line'
                      : isNearSelectedNpc
                      ? 'bg-parchment-page border-forest-mid ring-2 ring-forest-mid/40'
                      : 'bg-parchment-page border-brass-mid group-hover:bg-parchment-recess'
                  }`}
                >
                  <BotanicalIllustration
                    type={place.iconType}
                    className="w-7 h-7"
                  />
                  {hasMissing && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-status-need-ink text-white text-[10px] font-bold flex items-center justify-center border border-parchment-page"
                    >
                      !
                    </span>
                  )}
                </span>
                {/* Subtle Brass Pinpoint Tip */}
                <span
                  aria-hidden="true"
                  className={`-mt-0.5 w-2 h-2 rotate-45 border-r border-b ${
                    isSelected
                      ? 'bg-forest-mid border-parchment-page'
                      : hasMissing
                      ? 'bg-status-need-bg border-status-need-line'
                      : 'bg-parchment-page border-brass-mid'
                  }`}
                />
                <span
                  className={`mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold leading-none whitespace-nowrap shadow-xs border ${
                    isSelected
                      ? 'bg-forest-deep text-white border-forest-deep'
                      : 'bg-parchment-page/95 text-ink-primary border-parchment-line'
                  }`}
                >
                  {place.mapPin.shortLabel}
                </span>
              </button>
            );
          })}

        {/* Interactive Current NPC Position Markers */}
        {showNpcs &&
          RIVERBEND_DATA.people.map((person) => {
            const isSelected =
              selection.kind === 'npc' && selection.id === person.id;

            return (
              <button
                key={person.id}
                type="button"
                onClick={() => onSelect({ kind: 'npc', id: person.id })}
                aria-pressed={isSelected}
                aria-label={`${person.name}, ${person.role} — currently at ${person.stationName}`}
                style={{
                  left: `${person.currentMapPosition.x}%`,
                  top: `${person.currentMapPosition.y}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group flex flex-col items-center cursor-pointer transition-transform ${
                  isSelected ? 'scale-110 z-30' : 'hover:scale-105'
                }`}
              >
                <span
                  className={`relative w-11 h-11 rounded-full p-0.5 border-2 shadow-md transition-colors flex items-center justify-center ${
                    isSelected
                      ? 'bg-brass-mid border-forest-deep ring-2 ring-brass-light'
                      : 'bg-parchment-page border-brass-dark group-hover:border-forest-mid'
                  }`}
                >
                  <BotanicalIllustration
                    type={person.iconType}
                    className="w-9 h-9"
                  />
                  {/* Live NPC Presence Pin Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-forest-mid border-2 border-parchment-page shadow-xs"
                  />
                </span>
                <span
                  className={`mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold leading-none whitespace-nowrap shadow-xs border ${
                    isSelected
                      ? 'bg-brass-dark text-white border-brass-dark'
                      : 'bg-[#2C472E] text-[#FBF4E6] border-[#1F3521]'
                  }`}
                >
                  {person.id === 'elsi' ? 'Elsi' : person.name}
                </span>
              </button>
            );
          })}
      </div>

      {/* Compact Cartography Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary pt-1">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
          <span>Portrait markers with a green dot show current NPC positions.</span>
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-status-need-ink">
          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>! = Needed material</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Right book page of MapComponent:
 * Selected pinpoint / NPC inspector card, live villager positions list,
 * and quick Riverbend landmark jump directory.
 */
export function MapComponentRightPage({
  inventory,
  missingQuestMaterials,
  selection,
  feedbackMessage,
  onSelect,
  onCollect,
  onGoToStation,
}: {
  inventory: Record<MaterialId, number>;
  missingQuestMaterials: Set<MaterialId>;
  selection: MapSelection;
  feedbackMessage: string | null;
  onSelect: (selection: MapSelection) => void;
  onCollect: (matId: MaterialId) => void;
  onGoToStation: (recipeId: RecipeId) => void;
}) {
  const selectedPlace =
    selection.kind === 'place'
      ? RIVERBEND_DATA.places.find((p) => p.id === selection.id) ??
        RIVERBEND_DATA.places[0]
      : null;

  const selectedNpc =
    selection.kind === 'npc'
      ? RIVERBEND_DATA.people.find((p) => p.id === selection.id) ??
        RIVERBEND_DATA.people[0]
      : null;

  const npcPresentAtPlace = selectedPlace
    ? RIVERBEND_DATA.people.find((p) =>
        p.currentMapPosition.nearbyPlaceIds.includes(selectedPlace.id)
      ) ?? null
    : null;

  return (
    <div className="space-y-4">
      <div className="pb-3 border-b border-parchment-line">
        <h3 className="text-xl font-semibold text-ink-primary">
          {selectedNpc
            ? selectedNpc.name
            : selectedPlace?.name ?? 'Riverbend Guide'}
        </h3>
        <p className="text-sm text-ink-secondary mt-0.5">
          {selectedNpc
            ? `${selectedNpc.role} · Currently at ${selectedNpc.stationName}`
            : selectedPlace?.region ?? 'Village overview'}
        </p>
      </div>

      {feedbackMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg bg-status-ready-bg border border-status-ready-line px-3.5 py-2 text-sm font-semibold text-status-ready-ink"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {/* Selected Location Pinpoint Inspector */}
      {selectedPlace && (
        <div className="rounded-xl bg-parchment-base border border-parchment-line p-4 space-y-3">
          <div className="flex items-start gap-3.5">
            <div className="w-14 h-14 rounded-xl bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
              <BotanicalIllustration
                type={selectedPlace.iconType}
                className="w-11 h-11"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-ink-primary leading-relaxed">
                {selectedPlace.description}
              </p>
              {npcPresentAtPlace && (
                <button
                  type="button"
                  onClick={() =>
                    onSelect({ kind: 'npc', id: npcPresentAtPlace.id })
                  }
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-forest-deep hover:underline cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {npcPresentAtPlace.name} is currently here — locate villager
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-parchment-line/80">
            {selectedPlace.materialIds.map((matId) => {
              const mat = RIVERBEND_DATA.materials[matId];
              const have = inventory[matId] ?? 0;
              const needed = missingQuestMaterials.has(matId);
              return (
                <div
                  key={matId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-parchment-page border border-parchment-line px-3 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-md bg-parchment-base border border-parchment-line flex items-center justify-center shrink-0">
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
                        In bag:{' '}
                        <strong className="text-ink-primary">{have}</strong>
                        {needed && (
                          <span className="font-bold text-status-need-ink">
                            {' '}· Needed for quest
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCollect(mat.id)}
                    className="inline-flex items-center justify-center min-h-[42px] px-4 py-1.5 rounded-lg bg-forest-mid text-white text-xs font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Collect 1
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected NPC Position Inspector */}
      {selectedNpc && (
        <div className="rounded-xl bg-parchment-base border border-brass-mid p-4 space-y-3">
          <div className="flex items-start gap-3.5">
            <div className="w-16 h-16 shrink-0">
              <BotanicalIllustration
                type={selectedNpc.iconType}
                className="w-16 h-16"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-forest-deep">
                Now: {selectedNpc.currentMapPosition.activity}
              </p>
              <p className="text-sm text-ink-primary leading-relaxed mt-1">
                {selectedNpc.bio}
              </p>
              <p className="text-xs text-ink-secondary italic mt-2">
                “{selectedNpc.greeting}”
              </p>
            </div>
          </div>

          <div className="pt-2.5 border-t border-parchment-line flex flex-wrap items-center justify-between gap-2.5">
            <div className="text-xs text-ink-secondary">
              Station:{' '}
              <strong className="text-ink-primary">
                {selectedNpc.stationName}
              </strong>
            </div>
            <button
              type="button"
              onClick={() =>
                onGoToStation(selectedNpc.currentMapPosition.recipeId)
              }
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 rounded-lg bg-forest-mid text-white text-xs font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Go to station</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Current NPC Positions Directory */}
      <div>
        <h4 className="text-sm font-semibold text-ink-primary mb-2 flex items-center gap-1.5">
          <Users className="w-4 h-4 text-forest-deep" aria-hidden="true" />
          <span>Current NPC Positions</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {RIVERBEND_DATA.people.map((person) => {
            const active =
              selection.kind === 'npc' && selection.id === person.id;
            return (
              <button
                key={person.id}
                type="button"
                onClick={() =>
                  onSelect({ kind: 'npc', id: person.id as PersonId })
                }
                aria-pressed={active}
                className={`text-left rounded-lg p-2.5 min-h-[58px] flex items-center gap-2.5 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-parchment-recess border-2 border-forest-mid'
                    : 'bg-parchment-base border-parchment-line hover:bg-parchment-recess/70'
                }`}
              >
                <div className="w-10 h-10 shrink-0">
                  <BotanicalIllustration
                    type={person.iconType}
                    className="w-10 h-10"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink-primary truncate">
                    {person.name}
                  </div>
                  <div className="text-xs text-ink-secondary truncate">
                    At {person.stationName}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Location Pinpoints Directory */}
      <div>
        <h4 className="text-sm font-semibold text-ink-primary mb-2 flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-brass-dark" aria-hidden="true" />
          <span>Riverbend Locations</span>
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {RIVERBEND_DATA.places.map((place) => {
            const active =
              selection.kind === 'place' && selection.id === place.id;
            const missing = place.materialIds.some((mId) =>
              missingQuestMaterials.has(mId)
            );
            return (
              <button
                key={place.id}
                type="button"
                onClick={() =>
                  onSelect({ kind: 'place', id: place.id as PlaceId })
                }
                aria-pressed={active}
                className={`text-left rounded-lg px-2.5 py-2 min-h-[44px] text-xs font-semibold border transition-colors cursor-pointer flex items-center justify-between gap-1.5 ${
                  active
                    ? 'bg-parchment-recess border-forest-mid text-ink-primary'
                    : 'bg-parchment-base border-parchment-line text-ink-primary hover:bg-parchment-recess/70'
                }`}
              >
                <span className="truncate">{place.name}</span>
                {missing && (
                  <AlertCircle
                    className="w-3.5 h-3.5 text-status-need-ink shrink-0"
                    aria-label="Missing material"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Full standalone MapComponent displaying a visual representation of Riverbend
 * with interactive pinpoints for locations and current NPC positions.
 */
export function MapComponent({
  inventory,
  missingQuestMaterials,
  selection: controlledSelection,
  feedbackMessage = null,
  onSelect,
  onCollect,
  onGoToStation,
}: MapComponentProps) {
  const [internalSelection, setInternalSelection] = useState<MapSelection>({
    kind: 'place',
    id: 'juns_herb_shelf',
  });
  const [filterMode, setFilterMode] = useState<MapFilterMode>('all');

  const selection = controlledSelection ?? internalSelection;
  const handleSelect = onSelect ?? setInternalSelection;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <MapComponentLeftPage
        missingQuestMaterials={missingQuestMaterials}
        selection={selection}
        filterMode={filterMode}
        onFilterChange={setFilterMode}
        onSelect={handleSelect}
      />
      <MapComponentRightPage
        inventory={inventory}
        missingQuestMaterials={missingQuestMaterials}
        selection={selection}
        feedbackMessage={feedbackMessage}
        onSelect={handleSelect}
        onCollect={onCollect}
        onGoToStation={onGoToStation}
      />
    </div>
  );
}

export default MapComponent;
