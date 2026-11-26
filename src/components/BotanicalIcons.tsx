import type { BotanicalIconId } from '../data/gameData';

interface BotanicalIllustrationProps {
  type: BotanicalIconId;
  className?: string;
}

/**
 * Hand-crafted botanical and cozy-fantasy SVG illustrations for Founding World: Riverbend.
 * Elsi Threadwick is portrayed as a grounded earth-druid upholstery artisan in a green
 * work apron with fabric swatches and natural leaf accents.
 */
export function BotanicalIllustration({
  type,
  className = 'w-11 h-11',
}: BotanicalIllustrationProps) {
  switch (type) {
    case 'moonpetal':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 55V30" stroke="#395B3D" strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M32 46C24.5 45 20.5 40 19.5 34.5C25.5 34.5 29.8 38.5 32 46Z"
            fill="#5C8258"
            stroke="#2B442D"
            strokeWidth="1.7"
          />
          <path
            d="M32 42.5C39.5 41.5 44 37 45 32C39 32 34.2 36 32 42.5Z"
            fill="#70966B"
            stroke="#2B442D"
            strokeWidth="1.7"
          />
          <path
            d="M32 9C25.5 14.5 23.5 23 32 30.5C40.5 23 38.5 14.5 32 9Z"
            fill="#E2ECF9"
            stroke="#364B66"
            strokeWidth="1.8"
          />
          <path
            d="M17.5 16.5C15.5 23.5 20.5 30 31 30.5C28 22 23.5 16.5 17.5 16.5Z"
            fill="#C7DAF2"
            stroke="#364B66"
            strokeWidth="1.8"
          />
          <path
            d="M46.5 16.5C48.5 23.5 43.5 30 33 30.5C36 22 40.5 16.5 46.5 16.5Z"
            fill="#C7DAF2"
            stroke="#364B66"
            strokeWidth="1.8"
          />
          <circle cx="32" cy="23.5" r="3.5" fill="#E3B659" stroke="#7A5617" strokeWidth="1.4" />
          <path d="M32 16V19.5" stroke="#7A5617" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'crystal_honey':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <polygon
            points="32,9 48,20.5 44.5,44.5 32,54 19.5,44.5 16,20.5"
            fill="#E8A938"
            stroke="#6B4310"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="32,9 48,20.5 32,30 16,20.5"
            fill="#F9D274"
            stroke="#6B4310"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="32,30 48,20.5 44.5,44.5 32,54"
            fill="#D48B22"
            stroke="#6B4310"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="23,22 30,16.5 28,28.5 21.5,29" fill="#FFF6CE" opacity="0.85" />
          <path d="M32 30V54" stroke="#6B4310" strokeWidth="1.4" />
        </svg>
      );

    case 'floral_essence':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="27" y="9" width="10" height="7" rx="2" fill="#B58954" stroke="#4D3319" strokeWidth="1.8" />
          <path
            d="M25.5 16H38.5L36.5 22.5C43.5 25.5 48.5 32.5 48.5 40.5C48.5 49 41.5 54.5 32 54.5C22.5 54.5 15.5 49 15.5 40.5C15.5 32.5 20.5 25.5 27.5 22.5L25.5 16Z"
            fill="#FBF2E9"
            stroke="#4D3319"
            strokeWidth="2"
          />
          <path
            d="M18.5 40.5C18.5 47 24 51.5 32 51.5C40 51.5 45.5 47 45.5 40.5C45.5 37.5 43.2 34.5 40 33.5C36 36.5 28 36.5 24 33.5C20.8 34.5 18.5 37.5 18.5 40.5Z"
            fill="#DF95A4"
          />
          <circle cx="32" cy="41.5" r="4.8" fill="#F8D8E1" stroke="#894454" strokeWidth="1.4" />
          <circle cx="32" cy="41.5" r="1.6" fill="#D49A3E" />
          <path d="M23 30C21.5 32.5 21 35 21.5 38" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case 'brew_base':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="25" y="9" width="14" height="5.5" rx="2" fill="#9E7647" stroke="#462F1A" strokeWidth="1.8" />
          <path
            d="M27 14.5H37V23.5L47.5 36C49.5 39 50.5 43 48.5 47C46.5 51.5 40.5 54.5 32 54.5C23.5 54.5 17.5 51.5 15.5 47C13.5 43 14.5 39 16.5 36L27 23.5V14.5Z"
            fill="#EFF5ED"
            stroke="#3B4A38"
            strokeWidth="2"
          />
          <path
            d="M17.5 41.5C21.5 39.5 26.8 41.8 32 41.8C37.2 41.8 42.5 39.5 46.5 41.5C47.5 46 43 51.5 32 51.5C21 51.5 16.5 46 17.5 41.5Z"
            fill="#8BB07F"
          />
          <circle cx="27.5" cy="45.5" r="2.2" fill="#E1EFE0" />
          <circle cx="36" cy="44" r="1.5" fill="#E1EFE0" />
          <path d="M29 29C31.5 31 34 31 36 28.5" stroke="#5A7D51" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'soft_fiber':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.5 21.5C15.5 21.5 12.5 27.5 15.5 33C12.5 38.5 16.5 45.5 23.5 44.5C27.5 49.5 36.5 49.5 40.5 44.5C47 45.5 51.5 38.5 48.5 33C51.5 27 46.5 21 40 21.5C36 15.5 26.5 15.5 21.5 21.5Z"
            fill="#FCF6EA"
            stroke="#6C5842"
            strokeWidth="2"
          />
          <path d="M21.5 32.5C26 29.2 38 29.2 42.5 32.5" stroke="#C5B193" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M25 26.5C28.5 24.5 35.5 24.5 39 26.5" stroke="#D5C4A7" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="27" y="42.5" width="10" height="5.5" rx="2" fill="#789667" stroke="#354B2B" strokeWidth="1.6" />
        </svg>
      );

    case 'barkcloth':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="13" y="20" width="38" height="25" rx="5" fill="#C79F70" stroke="#573B21" strokeWidth="2" />
          <ellipse cx="18" cy="32.5" rx="5" ry="12.5" fill="#E1C095" stroke="#573B21" strokeWidth="2" />
          <ellipse cx="18" cy="32.5" rx="2.1" ry="5.5" fill="#7A5230" />
          <path d="M24 27H49M24 38H49" stroke="#A67D4F" strokeWidth="1.4" strokeDasharray="3 2.5" />
          <rect x="31.5" y="18.5" width="7.5" height="28" rx="2" fill="#4E754D" stroke="#2D462C" strokeWidth="1.8" />
        </svg>
      );

    case 'confidence_potion':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="26" y="7.5" width="12" height="6" rx="2" fill="#B58B42" stroke="#4D3514" strokeWidth="1.8" />
          <rect x="23.5" y="13.5" width="17" height="4" rx="2" fill="#CCA557" stroke="#4D3514" strokeWidth="1.6" />
          <path
            d="M27 17.5H37L36 23.5C44 26.5 49.5 33.5 49.5 42C49.5 51 42.5 56.5 32 56.5C21.5 56.5 14.5 51 14.5 42C14.5 33.5 20 26.5 28 23.5L27 17.5Z"
            fill="#FFF8E8"
            stroke="#54381A"
            strokeWidth="2.2"
          />
          <path
            d="M17.5 42C17.5 49 23.5 53.5 32 53.5C40.5 53.5 46.5 49 46.5 42C46.5 37.8 43.5 34.8 39.2 33.8C35 36.2 29 36.2 24.8 33.8C20.5 34.8 17.5 37.8 17.5 42Z"
            fill="#E6A134"
          />
          <path
            d="M32 33.5L34.3 38.9L40 39.7L35.7 43.6L36.9 49.4L32 46.4L27.1 49.4L28.3 43.6L24 39.7L29.7 38.9Z"
            fill="#FFF3BC"
            stroke="#8B5712"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M21 31C19.5 33.5 19 36 19.5 39" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
        </svg>
      );

    case 'soft_cushion':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M13 23.5C13 17.5 20 14.5 32 14.5C44 14.5 51 17.5 51 23.5L53 41C53 47 45 50.5 32 50.5C19 50.5 11 47 11 41L13 23.5Z"
            fill="#567E57"
            stroke="#2B442C"
            strokeWidth="2.2"
          />
          <path
            d="M16 24.5C16 19.8 22 17.5 32 17.5C42 17.5 48 19.8 48 24.5L49 38.5C49 43.2 42 45.5 32 45.5C22 45.5 15 43.2 15 38.5L16 24.5Z"
            fill="#7AA077"
          />
          <path
            d="M23.5 21L40.5 42M40.5 21L23.5 42"
            stroke="#ECDCBD"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          <circle cx="32" cy="31.5" r="3.4" fill="#D5A856" stroke="#5A4016" strokeWidth="1.5" />
          <circle cx="14" cy="20" r="2.2" fill="#C79F70" stroke="#573B21" strokeWidth="1.2" />
          <circle cx="50" cy="20" r="2.2" fill="#C79F70" stroke="#573B21" strokeWidth="1.2" />
        </svg>
      );

    case 'jun':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <circle cx="36" cy="36" r="33" fill="#EAE0CA" stroke="#9C7A42" strokeWidth="2.2" />
          <path d="M16 62C18 49 26 44 36 44C46 44 54 49 56 62" fill="#4B6B4B" stroke="#293D29" strokeWidth="2" />
          <path d="M27 45L36 53L45 45" stroke="#DFC89F" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="36" cy="29" r="12" fill="#F0C7A3" stroke="#5A3E28" strokeWidth="2" />
          <path d="M24 27C24 19 30 15 37 15C44 15 48 20 48 27C44 23 30 22 24 27Z" fill="#3B2E28" />
          <circle cx="32" cy="29" r="1.5" fill="#2A1D15" />
          <circle cx="40" cy="29" r="1.5" fill="#2A1D15" />
          <path d="M32 34.2C34 36.2 38 36.2 40 34.2" stroke="#6E4432" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M47 52C50 49 53 49 54 52C51 54 48 54 47 52Z" fill="#7EA374" stroke="#2D452B" strokeWidth="1.2" />
        </svg>
      );

    case 'elsi':
      return (
        <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
          <circle cx="36" cy="36" r="33" fill="#EAE0CA" stroke="#9C7A42" strokeWidth="2.2" />
          <path d="M15 62C17 49 25 44 36 44C47 44 55 49 57 62" fill="#6D4B33" stroke="#3D281A" strokeWidth="2" />
          <path d="M21 48C27 53 45 53 51 48L54 62H18L21 48Z" fill="#466948" stroke="#293E2B" strokeWidth="1.8" />
          <circle cx="36" cy="29" r="12" fill="#F2CCB0" stroke="#5A3E28" strokeWidth="2" />
          <path
            d="M23 30C23 19 29 14 36 14C43 14 49 19 49 30C46 24 41 21 36 21C31 21 26 24 23 30Z"
            fill="#7D4E32"
          />
          <path d="M44 19C47 17 50 19 49 22C46 23 44 21 44 19Z" fill="#638A5A" stroke="#2D452A" strokeWidth="1.2" />
          <circle cx="32" cy="29" r="1.5" fill="#2A1D15" />
          <circle cx="40" cy="29" r="1.5" fill="#2A1D15" />
          <path d="M32 34.5C34.5 36.5 37.5 36.5 40 34.5" stroke="#6E4432" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="43" y="51" width="8" height="7" rx="1.5" fill="#D1A661" stroke="#573B1A" strokeWidth="1.3" />
          <path d="M44.5 54.5H49.5" stroke="#573B1A" strokeWidth="1.1" strokeDasharray="1.5 1.5" />
        </svg>
      );

    case 'place_shelf':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="14" width="40" height="36" rx="3" fill="#D5B58A" stroke="#5A3C22" strokeWidth="2" />
          <path d="M12 31H52" stroke="#5A3C22" strokeWidth="2.5" />
          <rect x="18" y="19" width="8" height="10" rx="2" fill="#DF95A4" stroke="#5A3C22" strokeWidth="1.5" />
          <rect x="31" y="21" width="8" height="8" rx="2" fill="#8BB07F" stroke="#5A3C22" strokeWidth="1.5" />
          <rect x="20" y="36" width="10" height="11" rx="2" fill="#E8A938" stroke="#5A3C22" strokeWidth="1.5" />
          <rect x="35" y="37" width="9" height="10" rx="2" fill="#DCE8F7" stroke="#5A3C22" strokeWidth="1.5" />
        </svg>
      );

    case 'place_kettle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 32C18 24 24 20 32 20C40 20 46 24 46 32C46 43 41 49 32 49C23 49 18 43 18 32Z"
            fill="#B87A45"
            stroke="#4D2E16"
            strokeWidth="2"
          />
          <ellipse cx="32" cy="23" rx="11" ry="4" fill="#8BB07F" stroke="#4D2E16" strokeWidth="1.8" />
          <path d="M22 25C22 14.5 42 14.5 42 25" stroke="#6E4E2E" strokeWidth="2.2" />
          <path d="M28 14C28 11.5 30 11 30 9.5M35 14C35 11.5 37 11 37 9.5" stroke="#8C9E88" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'place_garden':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 47H54" stroke="#4E6B47" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 47C18 33 24 26 32 26C40 26 46 33 46 47" fill="#6F9469" stroke="#2D462F" strokeWidth="2" />
          <circle cx="25" cy="34" r="4.2" fill="#E2ECF9" stroke="#364A63" strokeWidth="1.4" />
          <circle cx="38" cy="32" r="4.2" fill="#E2ECF9" stroke="#364A63" strokeWidth="1.4" />
          <circle cx="32" cy="40" r="3.5" fill="#E2ECF9" stroke="#364A63" strokeWidth="1.4" />
        </svg>
      );

    case 'place_market':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 24L18 14H46L52 24H12Z" fill="#C46E44" stroke="#542C19" strokeWidth="2" strokeLinejoin="round" />
          <rect x="16" y="24" width="32" height="25" fill="#EFE0C2" stroke="#542C19" strokeWidth="2" />
          <circle cx="25" cy="34" r="4.2" fill="#E8A938" stroke="#6B4411" strokeWidth="1.4" />
          <circle cx="38" cy="34" r="4.2" fill="#E8A938" stroke="#6B4411" strokeWidth="1.4" />
          <path d="M16 42H48" stroke="#8F6A44" strokeWidth="2" />
        </svg>
      );

    case 'place_meadow':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 44C20 35 42 35 54 44V52H10V44Z" fill="#7DA16E" stroke="#364E2E" strokeWidth="2" />
          <path d="M22 42V28M32 41V24M42 42V29" stroke="#4D6E42" strokeWidth="2" strokeLinecap="round" />
          <circle cx="22" cy="26" r="4.6" fill="#FBF5E8" stroke="#6E5A43" strokeWidth="1.5" />
          <circle cx="32" cy="22" r="5" fill="#FBF5E8" stroke="#6E5A43" strokeWidth="1.5" />
          <circle cx="42" cy="27" r="4.6" fill="#FBF5E8" stroke="#6E5A43" strokeWidth="1.5" />
        </svg>
      );

    case 'place_workshop':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="16" width="40" height="34" rx="3" fill="#B5895A" stroke="#4D3219" strokeWidth="2" />
          <path d="M12 33H52" stroke="#4D3219" strokeWidth="2.2" />
          <rect x="18" y="21" width="14" height="8" rx="2" fill="#C79F70" stroke="#4D3219" strokeWidth="1.5" />
          <rect x="36" y="21" width="10" height="8" rx="2" fill="#5A825B" stroke="#2D452E" strokeWidth="1.5" />
          <rect x="19" y="38" width="12" height="7" rx="2" fill="#E1C095" stroke="#4D3219" strokeWidth="1.4" />
          <rect x="35" y="38" width="11" height="7" rx="2" fill="#7DA16E" stroke="#2D452E" strokeWidth="1.4" />
        </svg>
      );
  }
}
