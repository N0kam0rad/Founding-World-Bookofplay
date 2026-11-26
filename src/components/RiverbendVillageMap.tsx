import {
  AlertCircle,
  ArrowRight,
  Compass,
  MapPin,
  User,
} from 'lucide-react';
import {
  RIVERBEND_DATA,
  type MaterialId,
  type RecipeId,
} from '../data/gameData';
import { BotanicalIllustration } from './BotanicalIcons';
import type { MapSelection } from './MapComponent';

interface RiverbendVillageMapProps {
  inventory: Record<MaterialId, number>;
  missingQuestMaterials: Set<MaterialId>;
  selection: MapSelection;
  onSelect: (sel: MapSelection) => void;
  onCollect: (matId: MaterialId) => void;
  onGoToStation: (recipeId: RecipeId) => void;
}

export function RiverbendVillageMap({
  inventory,
  missingQuestMaterials,
  selection,
  onSelect,
  onCollect,
  onGoToStation,
}: RiverbendVillageMapProps) {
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

  return (
    <div className="space-y-3">
      {/* Illustrated Parchment Map of Riverbend */}
      <div
        className="relative w-full aspect-[4/3] rounded-xl border-2 border-parchment-line bg-[#EFE1C2] overflow-hidden shadow-inner"
        role="region"
        aria-label="Interactive map of Riverbend with village places and NPC locators"
      >
        {/* Hand-drawn Cozy Cartography SVG */}
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full block select-none"
          aria-hidden="true"
        >
          {/* Soft parchment land & meadow hills */}
          <rect width="400" height="300" fill="#F2E4C6" />
          <path
            d="M0 198 C65 182, 130 205, 195 232 C230 248, 255 275, 265 300 L0 300 Z"
            fill="#DCE7CE"
            opacity="0.8"
          />
          <path
            d="M0 0 L155 0 C145 55, 118 96, 65 112 C32 122, 12 115, 0 105 Z"
            fill="#E3EAD6"
            opacity="0.7"
          />

          {/* Winding Riverbend Stream */}
          <path
            d="M-10 155 C60 140, 118 112, 178 138 C236 164, 255 215, 315 208 C355 203, 382 184, 412 175"
            fill="none"
            stroke="#9BB8B8"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M-10 155 C60 140, 118 112, 178 138 C236 164, 255 215, 315 208 C355 203, 382 184, 412 175"
            fill="none"
            stroke="#BDD4D2"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Village Dirt Paths */}
          <path
            d="M72 72 Q145 102 184 138 Q220 112 268 88 Q315 70 336 115"
            fill="none"
            stroke="#D6BE95"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <path
            d="M184 138 Q160 195 100 232"
            fill="none"
            stroke="#D6BE95"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <path
            d="M184 138 Q232 172 256 208 Q286 226 314 222"
            fill="none"
            stroke="#D6BE95"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />

          {/* Stone Bridge over Riverbend */}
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

          {/* District Outlines: Apothecary (top-right) & Upholstery Shop (bottom-right) */}
          <rect
            x="236"
            y="34"
            width="138"
            height="108"
            rx="14"
            fill="#E7D8B6"
            fillOpacity="0.65"
            stroke="#9B7E52"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <rect
            x="232"
            y="180"
            width="142"
            height="92"
            rx="14"
            fill="#E7D8B6"
            fillOpacity="0.65"
            stroke="#9B7E52"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />

          {/* Stylized Tiny Trees & Bushes */}
          <g fill="#6E9267" stroke="#365034" strokeWidth="1.2">
            <circle cx="34" cy="48" r="9" />
            <circle cx="48" cy="42" r="7" />
            <circle cx="116" cy="42" r="8" />
            <circle cx="44" cy="245" r="9" />
            <circle cx="58" cy="256" r="7" />
            <circle cx="152" cy="264" r="8" />
            <circle cx="368" cy="156" r="8" />
          </g>

          {/* Subtle District Cartography Labels */}
          <text
            x="305"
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
            x="303"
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
            y="112"
            textAnchor="middle"
            fill="#5C442B"
            fontSize="9"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            Village Square
          </text>
          <text
            x="76"
            y="284"
            textAnchor="middle"
            fill="#3C593A"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            South Bend Meadow
          </text>

          {/* Quiet Brass Compass Rose in Bottom-Left */}
          <g transform="translate(26, 268)" opacity="0.82">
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

        {/* Interactive Location Pins */}
        {RIVERBEND_DATA.places.map((place) => {
          const isSelected =
            selection.kind === 'place' && selection.id === place.id;
          const hasMissing = place.materialIds.some((mId) =>
            missingQuestMaterials.has(mId)
          );

          return (
            <button
              key={place.id}
              type="button"
              onClick={() => onSelect({ kind: 'place', id: place.id })}
              aria-pressed={isSelected}
              aria-label={`${place.name} (${place.region})${
                hasMissing ? ' — missing material here' : ''
              }`}
              style={{ left: `${place.mapPin.x}%`, top: `${place.mapPin.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 group flex flex-col items-center cursor-pointer transition-transform ${
                isSelected ? 'scale-110 z-20' : 'hover:scale-105'
              }`}
            >
              <span
                className={`relative w-9 h-9 rounded-full flex items-center justify-center border-2 shadow-md transition-colors ${
                  isSelected
                    ? 'bg-forest-mid text-white border-parchment-page ring-2 ring-forest-mid'
                    : hasMissing
                    ? 'bg-status-need-bg text-status-need-ink border-status-need-line'
                    : 'bg-parchment-page text-ink-primary border-brass-mid group-hover:bg-parchment-recess'
                }`}
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                {hasMissing && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-status-need-ink text-white text-[10px] font-bold flex items-center justify-center border border-parchment-page"
                  >
                    !
                  </span>
                )}
              </span>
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

        {/* Interactive NPC Locator Pins (Jun & Elsi Threadwick) */}
        {RIVERBEND_DATA.people.map((person) => {
          const isSelected =
            selection.kind === 'npc' && selection.id === person.id;

          return (
            <button
              key={person.id}
              type="button"
              onClick={() => onSelect({ kind: 'npc', id: person.id })}
              aria-pressed={isSelected}
              aria-label={`Locate ${person.name} — ${person.stationName}`}
              style={{
                left: `${person.currentMapPosition.x}%`,
                top: `${person.currentMapPosition.y}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group flex flex-col items-center cursor-pointer transition-transform ${
                isSelected ? 'scale-110 z-30' : 'hover:scale-105'
              }`}
            >
              <span
                className={`w-11 h-11 rounded-full p-0.5 border-2 shadow-md transition-colors flex items-center justify-center ${
                  isSelected
                    ? 'bg-brass-mid border-forest-deep ring-2 ring-brass-light'
                    : 'bg-parchment-page border-brass-dark group-hover:border-forest-mid'
                }`}
              >
                <BotanicalIllustration
                  type={person.iconType}
                  className="w-9 h-9"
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

      {/* Quick NPC Locator Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
        <div className="flex items-center gap-1.5 font-semibold text-ink-primary">
          <Compass className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
          <span>Locate Villagers:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {RIVERBEND_DATA.people.map((person) => {
            const active =
              selection.kind === 'npc' && selection.id === person.id;
            return (
              <button
                key={person.id}
                type="button"
                onClick={() => onSelect({ kind: 'npc', id: person.id })}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-forest-mid text-white border-forest-deep'
                    : 'bg-parchment-base text-ink-primary border-parchment-line hover:bg-parchment-recess'
                }`}
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{person.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Map Pin / NPC Inspector Card */}
      {selectedPlace && (
        <div className="rounded-xl bg-parchment-base border border-parchment-line p-3.5">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-lg bg-parchment-page border border-parchment-line flex items-center justify-center shrink-0 p-1">
              <BotanicalIllustration
                type={selectedPlace.iconType}
                className="w-9 h-9"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-ink-secondary">
                {selectedPlace.region}
              </p>
              <h3 className="text-base font-semibold text-ink-primary">
                {selectedPlace.name}
              </h3>
              <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                {selectedPlace.description}
              </p>
            </div>
          </div>

          <div className="mt-3 space-y-2">
            {selectedPlace.materialIds.map((matId) => {
              const mat = RIVERBEND_DATA.materials[matId];
              const have = inventory[matId] ?? 0;
              const needed = missingQuestMaterials.has(matId);
              return (
                <div
                  key={matId}
                  className="flex items-center justify-between gap-2 rounded-lg bg-parchment-page border border-parchment-line px-3 py-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-md bg-parchment-base border border-parchment-line flex items-center justify-center shrink-0">
                      <BotanicalIllustration
                        type={mat.iconType}
                        className="w-6 h-6"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink-primary truncate">
                        {mat.name}
                      </div>
                      <div className="text-xs text-ink-secondary tabular-nums flex items-center gap-1.5">
                        <span>In bag: {have}</span>
                        {needed && (
                          <span className="inline-flex items-center gap-0.5 font-bold text-status-need-ink">
                            · <AlertCircle className="w-3 h-3" aria-hidden="true" /> Needed
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCollect(mat.id)}
                    className="inline-flex items-center justify-center min-h-[40px] px-3.5 py-1.5 rounded-lg bg-forest-mid text-white text-xs font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Collect 1
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {selectedNpc && (
        <div className="rounded-xl bg-parchment-base border border-brass-mid p-3.5">
          <div className="flex items-start gap-3">
            <div className="w-13 h-13 shrink-0">
              <BotanicalIllustration
                type={selectedNpc.iconType}
                className="w-13 h-13"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-forest-deep">
                {selectedNpc.role} · {selectedNpc.stationName}
              </p>
              <h3 className="text-base font-semibold text-ink-primary">
                {selectedNpc.name}
              </h3>
              <p className="text-xs text-ink-secondary italic mt-1">
                “{selectedNpc.greeting}”
              </p>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-parchment-line flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-ink-secondary">
              Nearby:{' '}
              <strong className="text-ink-primary">
                {selectedNpc.currentMapPosition.nearbyPlaceIds
                  .map(
                    (pId) =>
                      RIVERBEND_DATA.places.find((p) => p.id === pId)?.name
                  )
                  .filter(Boolean)
                  .join(', ')}
              </strong>
            </span>
            <button
              type="button"
              onClick={() =>
                onGoToStation(selectedNpc.currentMapPosition.recipeId)
              }
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg bg-forest-mid text-white text-xs font-semibold border border-forest-deep hover:bg-forest-deep transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Go to station</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
