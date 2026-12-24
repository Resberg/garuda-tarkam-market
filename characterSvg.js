// Procedural Blocky Character SVG Engine
// Matches the @garudafc.id TikTok video visual style:
// Square/blocky chibi proportions, thick dark outlines (#151926),
// square white eyes with dark pupils, club-patterned jerseys, and unique accessories.

function renderHair(style, color) {
  const stroke = '#151926';
  switch (style) {
    case 'spiky':
      return `
        <path d="M27 26 L29 14 L38 20 L46 11 L54 19 L62 13 L68 20 L73 16 L73 28 L27 28 Z"
              fill="${color}" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>
      `;
    case 'curly':
      return `
        <g fill="${color}" stroke="${stroke}" stroke-width="2.4">
          <circle cx="33" cy="21" r="7"/>
          <circle cx="44" cy="17" r="8"/>
          <circle cx="56" cy="17" r="8"/>
          <circle cx="67" cy="21" r="7"/>
          <rect x="28" y="21" width="44" height="8" rx="2" stroke="none"/>
        </g>
        <path d="M27 28 Q26 16 36 16 Q44 10 54 13 Q65 11 72 19 Q75 23 73 28" fill="none" stroke="${stroke}" stroke-width="2.6"/>
      `;
    case 'sidepart':
      return `
        <path d="M27 29 L27 20 Q27 14 36 14 L66 14 Q73 14 73 22 L73 29 L64 25 L41 25 L35 28 Z"
              fill="${color}" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>
      `;
    case 'messy':
      return `
        <path d="M26 29 L27 18 L34 15 L40 19 L49 13 L56 18 L66 14 L74 20 L73 29 L65 25 L55 27 L44 24 L34 27 Z"
              fill="${color}" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>
      `;
    case 'undercut':
      return `
        <rect x="29" y="14" width="42" height="13" rx="4" fill="${color}" stroke="${stroke}" stroke-width="2.6"/>
        <rect x="27" y="23" width="4" height="8" fill="${color}" opacity="0.65"/>
        <rect x="69" y="23" width="4" height="8" fill="${color}" opacity="0.65"/>
      `;
    case 'buzz':
      return `
        <rect x="28" y="17" width="44" height="10" rx="3" fill="${color}" stroke="${stroke}" stroke-width="2.5"/>
      `;
    case 'fade':
      return `
        <path d="M28 27 L28 19 Q28 15 35 15 L65 15 Q72 15 72 19 L72 27 L67 24 L33 24 Z"
              fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      `;
    case 'middlepart': // belah tengah: two curtains falling from a centre parting
      return `
        <path d="M27 31 L27 19 Q27 13 36 13 L49 13 L49 16 Q42 18 37 25 L33 31 Z"
              fill="${color}" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M73 31 L73 19 Q73 13 64 13 L51 13 L51 16 Q58 18 63 25 L67 31 Z"
              fill="${color}" stroke="${stroke}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M49 13 L50 17 L51 13 Z" fill="${stroke}"/>
      `;
    default: // short
      return `
        <path d="M27 28 L27 19 Q27 15 34 15 L66 15 Q73 15 73 19 L73 28 L66 25 L34 25 Z"
              fill="${color}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      `;
  }
}

function renderJerseyPattern(colors, isGK, uid) {
  const base = isGK ? colors.gk : colors.primary;
  const sec = colors.secondary;
  const acc = colors.accent;
  if (isGK) {
    return `
      <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}" stroke="#151926" stroke-width="2.8"/>
      <path d="M30 68 L70 68" stroke="#151926" stroke-width="2" opacity="0.35"/>
      <rect x="43" y="61" width="14" height="6" rx="2" fill="#151926" opacity="0.25"/>
    `;
  }
  switch (colors.pattern) {
    case 'sash': // Garuda Eleven FC
      return `
        <clipPath id="jclip-${uid}"><rect x="30" y="61" width="40" height="33" rx="5"/></clipPath>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}"/>
        <g clip-path="url(#jclip-${uid})">
          <polygon points="30,61 46,61 70,88 70,94 56,94 30,67" fill="${sec}"/>
          <polygon points="44,61 48,61 70,85 70,89" fill="${acc}"/>
        </g>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="none" stroke="#151926" stroke-width="2.8"/>
      `;
    case 'vstripe': // Kampret United
      return `
        <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}"/>
        <rect x="38" y="62" width="6" height="31" fill="${sec}"/>
        <rect x="56" y="62" width="6" height="31" fill="${sec}"/>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="none" stroke="#151926" stroke-width="2.8"/>
      `;
    case 'hoops': // Dinamo Cimol
      return `
        <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}"/>
        <rect x="31" y="70" width="38" height="6" fill="${sec}"/>
        <rect x="31" y="82" width="38" height="5" fill="${acc}"/>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="none" stroke="#151926" stroke-width="2.8"/>
      `;
    case 'jacket': // Persatuan Ojol
      return `
        <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}"/>
        <rect x="30" y="61" width="40" height="9" rx="3" fill="${sec}"/>
        <rect x="48" y="61" width="4" height="33" fill="${sec}"/>
        <rect x="31" y="74" width="38" height="3" fill="${acc}"/>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="none" stroke="#151926" stroke-width="2.8"/>
      `;
    case 'tiger': // Macan Kandang
      return `
        <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}"/>
        <path d="M31 68 L41 72 L31 76 M69 68 L59 72 L69 76 M31 81 L43 85 L31 89 M69 81 L57 85 L69 89"
              fill="${sec}" stroke="${sec}" stroke-width="2" stroke-linejoin="round"/>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="none" stroke="#151926" stroke-width="2.8"/>
      `;
    case 'royal': // Real Madura
      return `
        <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}"/>
        <rect x="31" y="61" width="38" height="5" fill="${acc}"/>
        <rect x="31" y="88" width="38" height="5" fill="${sec}"/>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="none" stroke="#151926" stroke-width="2.8"/>
      `;
    default: // Banteng Cisalak
      return `
        <rect x="30" y="61" width="40" height="33" rx="5" fill="${base}"/>
        <rect x="30" y="61" width="40" height="7" rx="2" fill="${sec}"/>
        <rect x="31" y="86" width="38" height="4" fill="${acc}"/>
        <rect x="30" y="61" width="40" height="33" rx="5" fill="none" stroke="#151926" stroke-width="2.8"/>
      `;
  }
}

function renderAccessory(accessory, accent) {
  switch (accessory) {
    case 'shades':
      return `
        <g>
          <rect x="33" y="34" width="15" height="9" rx="2" fill="#0F172A" stroke="#F8FAFC" stroke-width="1.6"/>
          <rect x="52" y="34" width="15" height="9" rx="2" fill="#0F172A" stroke="#F8FAFC" stroke-width="1.6"/>
          <line x1="48" y1="38" x2="52" y2="38" stroke="#F8FAFC" stroke-width="2"/>
          <line x1="36" y1="37" x2="40" y2="37" stroke="#38BDF8" stroke-width="1.5"/>
          <line x1="55" y1="37" x2="59" y2="37" stroke="#38BDF8" stroke-width="1.5"/>
        </g>
      `;
    case 'crown':
      return `
        <polygon points="34,15 38,5 45,11 50,3 55,11 62,5 66,15"
                 fill="#FACC15" stroke="#151926" stroke-width="2.2" stroke-linejoin="round"/>
      `;
    case 'headband':
      return `
        <rect x="27" y="25" width="46" height="5.5" rx="1.5" fill="${accent || '#FACC15'}" stroke="#151926" stroke-width="1.8"/>
      `;
    case 'horns':
      return `
        <path d="M29 19 Q18 13 21 5 Q25 11 33 15 Z" fill="#FDE68A" stroke="#151926" stroke-width="2"/>
        <path d="M71 19 Q82 13 79 5 Q75 11 67 15 Z" fill="#FDE68A" stroke="#151926" stroke-width="2"/>
      `;
    case 'speed':
      return `
        <g stroke="#FDE047" stroke-width="2.4" stroke-linecap="round">
          <line x1="6" y1="36" x2="18" y2="36"/>
          <line x1="10" y1="45" x2="20" y2="45"/>
          <line x1="7" y1="54" x2="17" y2="54"/>
        </g>
      `;
    case 'rocket':
      return `
        <g>
          <polygon points="84,22 93,14 91,25" fill="#F97316" stroke="#151926" stroke-width="1.6"/>
          <polygon points="79,28 87,23 84,31" fill="#FDE047"/>
        </g>
      `;
    default:
      return '';
  }
}

let __svgUidCounter = 0;

function renderPlayerSVG(player, clubColors, options = {}) {
  const uid = options.uid ?? ++__svgUidCounter;
  const size = options.size || 96;
  const isGK = player.pos === 'GK';
  const look = player.look || { hair: 'short', hairColor: '#1E1B1A', skin: '#E5B68D', accessory: 'none' };
  const sleeveColor = isGK ? clubColors.gk : clubColors.primary;
  const shortsColor = clubColors.secondary;
  const numText = player.number && player.number !== '–' ? player.number : '';
  const numColor = (clubColors.pattern === 'royal' && !isGK) ? '#1E3A8A' : '#FFFFFF';
  const numStroke = (clubColors.pattern === 'royal' && !isGK) ? '#FFFFFF' : '#151926';
  const tallScale = player.tall ? 'transform="translate(0,-3) scale(1,1.03)"' : '';
  const gloveFill = isGK ? '#FACC15' : look.skin;
  const glowAura = player.featured || player.newSigning
    ? `<ellipse cx="50" cy="64" rx="34" ry="40" fill="${clubColors.accent}" opacity="0.16"/>`
    : '';

  return `
    <svg viewBox="0 0 100 120" width="${size}" height="${Math.round(size * 1.2)}" xmlns="http://www.w3.org/2000/svg" class="char-svg" aria-label="${player.name}">
      ${glowAura}
      <ellipse cx="50" cy="113" rx="22" ry="5" fill="#000000" opacity="0.32"/>
      <g ${tallScale}>
        <!-- Legs & Boots -->
        <rect x="36" y="96" width="10" height="13" rx="2" fill="${look.skin}" stroke="#151926" stroke-width="2.4"/>
        <rect x="54" y="96" width="10" height="13" rx="2" fill="${look.skin}" stroke="#151926" stroke-width="2.4"/>
        <rect x="34" y="105" width="13" height="7" rx="2.5" fill="#151926"/>
        <rect x="53" y="105" width="13" height="7" rx="2.5" fill="#151926"/>
        <rect x="36" y="101" width="10" height="5" fill="${clubColors.accent}"/>
        <rect x="54" y="101" width="10" height="5" fill="${clubColors.accent}"/>

        <!-- Shorts -->
        <rect x="32" y="90" width="36" height="11" rx="3" fill="${shortsColor}" stroke="#151926" stroke-width="2.6"/>

        <!-- Arms (Blocky TikTok style) -->
        <rect x="19" y="63" width="12" height="22" rx="4" fill="${sleeveColor}" stroke="#151926" stroke-width="2.6"/>
        <rect x="69" y="63" width="12" height="22" rx="4" fill="${sleeveColor}" stroke="#151926" stroke-width="2.6"/>
        <rect x="19" y="79" width="12" height="9" rx="3" fill="${gloveFill}" stroke="#151926" stroke-width="2.4"/>
        <rect x="69" y="79" width="12" height="9" rx="3" fill="${gloveFill}" stroke="#151926" stroke-width="2.4"/>

        <!-- Torso / Jersey -->
        ${renderJerseyPattern(clubColors, isGK, uid)}

        <!-- Jersey Number -->
        ${numText ? `
          <text x="50" y="83" text-anchor="middle" font-family="'Outfit', 'Space Grotesk', sans-serif"
                font-weight="900" font-size="16" fill="${numColor}"
                stroke="${numStroke}" stroke-width="2.5" paint-order="stroke">${numText}</text>
        ` : `
          <circle cx="50" cy="76" r="4" fill="${clubColors.accent}" stroke="#151926" stroke-width="1.8"/>
        `}

        <!-- Neck -->
        <rect x="44" y="56" width="12" height="7" fill="${look.skin}" stroke="#151926" stroke-width="2.2"/>

        <!-- Blocky Square Head (Signature @garudafc.id look!) -->
        <rect x="27" y="18" width="46" height="41" rx="7" fill="${look.skin}" stroke="#151926" stroke-width="2.8"/>

        <!-- Big Square Eyes -->
        ${look.accessory !== 'shades' ? `
          <rect x="35" y="33" width="11" height="11" rx="2" fill="#FFFFFF" stroke="#151926" stroke-width="2.2"/>
          <rect x="54" y="33" width="11" height="11" rx="2" fill="#FFFFFF" stroke="#151926" stroke-width="2.2"/>
          <rect x="39" y="36" width="5" height="6" rx="1" fill="#151926"/>
          <rect x="58" y="36" width="5" height="6" rx="1" fill="#151926"/>
        ` : ''}

        <!-- Mouth -->
        <path d="${player.featured ? 'M43 50 Q50 55 57 50' : 'M44 51 L56 51'}"
              fill="none" stroke="#151926" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Hair -->
        ${renderHair(look.hair, look.hairColor)}

        <!-- Accessory -->
        ${renderAccessory(look.accessory, clubColors.accent)}
      </g>
    </svg>
  `;
}

// Coach Character SVG (tinted with club colors & subtle skin variety)
function renderCoachSVG(size = 86, club = null) {
  const isGaruda = !club || club.id === 'garuda-eleven';
  const suit = isGaruda ? '#1E293B' : (club.colors.secondary || '#1E293B');
  const cap = isGaruda ? '#1E293B' : (club.colors.primary || '#1E293B');
  const tie = isGaruda ? '#C81E2E' : (club.colors.accent || '#C81E2E');
  const badge = isGaruda ? '#FACC15' : (club.colors.accent || '#FACC15');
  const skins = ['#E8BC94', '#D9A272', '#C98B5E', '#F0C7A0', '#B97E50'];
  let skin = '#E8BC94';
  if (!isGaruda && club.id) {
    let h = 0;
    for (let i = 0; i < club.id.length; i++) h = (h * 31 + club.id.charCodeAt(i)) >>> 0;
    skin = skins[h % skins.length];
  }
  const label = club && club.coach ? club.coach.name : 'Coach';
  return `
    <svg viewBox="0 0 100 120" width="${size}" height="${Math.round(size * 1.2)}" xmlns="http://www.w3.org/2000/svg" class="char-svg" aria-label="${label}">
      <ellipse cx="50" cy="113" rx="22" ry="5" fill="#000" opacity="0.3"/>
      <rect x="33" y="90" width="34" height="18" rx="3" fill="#1E293B" stroke="#151926" stroke-width="2.6"/>
      <rect x="19" y="64" width="12" height="22" rx="4" fill="${suit}" stroke="#151926" stroke-width="2.6"/>
      <rect x="69" y="54" width="12" height="22" rx="4" transform="rotate(-22 75 65)" fill="${suit}" stroke="#151926" stroke-width="2.6"/>
      <rect x="30" y="61" width="40" height="33" rx="5" fill="${suit}" stroke="#151926" stroke-width="2.8"/>
      <polygon points="44,61 50,74 56,61" fill="#FFFFFF"/>
      <polygon points="48,64 50,78 52,64" fill="${tie}"/>
      <rect x="27" y="20" width="46" height="40" rx="7" fill="${skin}" stroke="#151926" stroke-width="2.8"/>
      <!-- Coach Cap -->
      <path d="M25 26 Q25 11 50 11 Q75 11 75 26 Z" fill="${cap}" stroke="#151926" stroke-width="2.6"/>
      <rect x="24" y="24" width="54" height="5" rx="2" fill="#0F172A" stroke="#151926" stroke-width="2"/>
      <circle cx="50" cy="19" r="3" fill="${badge}"/>
      <!-- Eyes -->
      <rect x="35" y="34" width="11" height="11" rx="2" fill="#FFFFFF" stroke="#151926" stroke-width="2.2"/>
      <rect x="54" y="34" width="11" height="11" rx="2" fill="#FFFFFF" stroke="#151926" stroke-width="2.2"/>
      <rect x="39" y="37" width="5" height="6" rx="1" fill="#151926"/>
      <rect x="58" y="37" width="5" height="6" rx="1" fill="#151926"/>
      <rect x="44" y="50" width="12" height="3.2" rx="1.5" fill="#151926"/>
    </svg>
  `;
}

// Custom Shield Crest SVG for every club
function renderClubCrestSVG(club, size = 48) {
  const { primary, secondary, accent } = club.colors;
  return `
    <svg viewBox="0 0 64 72" width="${size}" height="${Math.round(size * 1.12)}" xmlns="http://www.w3.org/2000/svg" class="club-crest-svg">
      <path d="M32 3 L58 12 L55 44 C53 56 43 65 32 69 C21 65 11 56 9 44 L6 12 Z"
            fill="${secondary}" stroke="${accent}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 8 L52 15 L50 42 C48 52 40 59 32 63 C24 59 16 52 14 42 L12 15 Z"
            fill="${primary}" stroke="#151926" stroke-width="2"/>
      <rect x="14" y="19" width="36" height="12" rx="2" fill="#151926" opacity="0.72"/>
      <text x="32" y="28" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="900" font-size="9.5" fill="${accent}">${club.shortName}</text>
      <text x="32" y="50" text-anchor="middle" font-size="20">${club.emoji}</text>
    </svg>
  `;
}
